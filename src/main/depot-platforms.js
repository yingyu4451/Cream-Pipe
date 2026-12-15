/**
 * 后台 Depot 的平台信息缓存与后台补齐。
 *
 * Steam 的 Web API（GetAppDepotVersions）只回 DepotID，不回平台/oslist；
 * 平台只能靠 steamcmd 的 app_info_print 补。这里做三件事：
 *   1. 把「AppID -> depotId -> { platform, ... }」持久化到 userData，重启后仍然有效；
 *   2. resolve() 先同步套用缓存，立即把结果交给调用方；没平台的再在后台跑 steamcmd；
 *   3. 后台补完/失败后通过 onResult 发事件，界面再更新，不阻塞主请求。
 *
 * 对一直补不到平台的 depot 做 10 分钟节流，避免每次点按钮都重新起一次 steamcmd。
 */
import fs from 'node:fs'
import path from 'node:path'

export const DEPOT_PLATFORM_TTL_MS = 7 * 24 * 60 * 60 * 1000
export const DEPOT_PLATFORM_RETRY_MS = 10 * 60 * 1000

/** 把平台映射套到 depot 列表上（只补 platform 为空的项，不覆盖已有值） */
export function applyPlatformMap(list, byId) {
  if (!Array.isArray(list) || !byId) return Array.isArray(list) ? list : []
  return list.map((d) => {
    if (d.platform) return d
    const hit = byId[String(d.depotId)]
    if (!hit?.platform) return d
    return {
      ...d,
      platform: hit.platform,
      platformLabel: hit.platformLabel || hit.platform,
      os: d.os || hit.os || '',
      osarch: d.osarch || hit.osarch || '',
      size: d.size || hit.size || 0
    }
  })
}

/**
 * @param {object} o
 * @param {() => string} o.cacheFile     缓存文件路径（懒取，避免 app ready 前调用 userData）
 * @param {(appId:string, settings:object) => Promise<{ok:boolean, depots?:any[], error?:string, needsKey?:boolean, needsPassword?:boolean}>} o.fetchPlatforms
 * @param {(sender:any, payload:object) => void} o.onResult 后台补完后的通知（成功/失败都会调）
 * @param {(text:string, params?:object) => string} o.t
 * @param {() => number} [o.now]
 * @param {number} [o.ttlMs]
 * @param {number} [o.retryMs]
 */
export function createDepotPlatformService({ cacheFile, fetchPlatforms, onResult, t, now = () => Date.now(), ttlMs = DEPOT_PLATFORM_TTL_MS, retryMs = DEPOT_PLATFORM_RETRY_MS }) {
  const cache = new Map() // appId -> { at, attemptAt, byId, tried }
  const jobs = new Map() // appId -> Promise
  let loaded = false

  function load() {
    if (loaded) return
    loaded = true
    let raw
    try {
      raw = JSON.parse(fs.readFileSync(cacheFile(), 'utf8'))
    } catch {
      return
    }
    for (const [id, e] of Object.entries(raw?.apps || {})) {
      if (!e || typeof e !== 'object') continue
      const byId = e.byId && typeof e.byId === 'object' ? e.byId : {}
      const tried = e.tried && typeof e.tried === 'object' ? e.tried : {}
      if (!Object.keys(byId).length && !Object.keys(tried).length) continue
      cache.set(String(id), {
        at: Number(e.at) || 0,
        attemptAt: Number(e.attemptAt) || 0,
        byId,
        tried
      })
    }
  }

  function save() {
    try {
      const file = cacheFile()
      const apps = {}
      for (const [id, e] of cache) apps[id] = e
      const json = JSON.stringify({ version: 1, apps })
      fs.mkdirSync(path.dirname(file), { recursive: true })
      const tmp = file + '.tmp'
      fs.writeFileSync(tmp, json, 'utf8')
      fs.renameSync(tmp, file)
    } catch {
      /* 缓存写不进去不影响主功能 */
    }
  }

  function entryOf(appId) {
    load()
    const id = String(appId)
    const e = cache.get(id)
    return e
      ? { at: e.at, attemptAt: e.attemptAt, byId: { ...e.byId }, tried: { ...e.tried } }
      : { at: 0, attemptAt: 0, byId: {}, tried: {} }
  }

  function startFill(appId, settings, pendingIds, sender, context) {
    const id = String(appId)
    let job = jobs.get(id)
    if (!job) {
      job = (async () => {
        let r
        try {
          r = await fetchPlatforms(id, settings)
        } catch (e) {
          r = { ok: false, error: String(e?.message || e) }
        }
        if (!r || typeof r !== 'object') r = { ok: false, error: t('steamcmd 没读到平台信息') }
        const entry = entryOf(id)
        const at = now()
        for (const did of pendingIds) entry.tried[String(did)] = at
        entry.attemptAt = at
        if (r.ok) {
          for (const d of r.depots || []) {
            if (d?.platform) entry.byId[String(d.depotId)] = d
          }
          entry.at = at
        }
        cache.set(id, entry)
        save()
        return r.ok
          ? { ok: true, byId: entry.byId }
          : {
              ok: false,
              error: r.error || t('steamcmd 没读到平台信息'),
              needsKey: !!r.needsKey,
              needsPassword: !!r.needsPassword
            }
      })()
      jobs.set(id, job)
      job.then(
        () => {
          if (jobs.get(id) === job) jobs.delete(id)
        },
        () => {
          if (jobs.get(id) === job) jobs.delete(id)
        }
      )
    }
    job.then((result) => onResult?.(sender, { appId: id, ...result, ...(context || {}) }))
    return job
  }

  /**
   * @returns {{ list: any[], pendingCount: number }} 已经套上缓存的列表；平台还在后台补时只返回当前已知值
   */
  function resolve(appId, settings, steamDepots, sender, context) {
    const list = Array.isArray(steamDepots) ? steamDepots : []
    if (!list.length) return { list, pendingCount: 0 }
    const id = String(appId)
    const entry = entryOf(id)
    const merged = applyPlatformMap(list, entry.byId)
    const pending = merged.filter((d) => !d.platform)
    if (!pending.length) return { list: merged, pendingCount: 0 }

    const at = now()
    const fullStale = entry.at > 0 && at - entry.at > ttlMs
    const fullRefreshDue = fullStale && at - (entry.attemptAt || 0) > retryMs
    const need = pending.some((d) => {
      const did = String(d.depotId)
      if (entry.byId[did]?.platform) return false
      return fullRefreshDue || at - (entry.tried[did] || 0) > retryMs
    })
    if (need) startFill(id, settings, pending.map((d) => String(d.depotId)), sender, context)
    // need=false 表示刚试过（10 分钟节流内）补不到平台，没有后台任务在跑，不能报“正在补”，
    // 否则界面会一直停在待补状态等一个永远不会来的事件。
    return { list: merged, pendingCount: need ? pending.length : 0 }
  }

  return { resolve }
}
