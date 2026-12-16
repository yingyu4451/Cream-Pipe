/**
 * Steamworks Web API 客户端。
 *
 * 能读到什么（都需要 Steamworks 后台签发的 Web API 密钥）：
 *   GetPartnerAppListForWebAPIKey  这个密钥有权限的所有 App（AppID + 名字）
 *   GetAppDepotVersions            某个 App 下后台真实存在的所有 Depot + 当前 Manifest
 *   GetAppBetas                    某个 App 的所有分支（public / qa / internal …）
 *   GetAppBuilds                   最近的构建记录
 *
 * 这些在 api.steampowered.com 上叫「PUBLISHER」接口，实际域名是
 * partner.steam-api.com。不带 key 一律 403（不是 404，端点确实存在）。
 *
 * 没有密钥的账号（合作方普通成员）走 `steamcmdinfo.js` 那条路 —— 用 steamcmd
 * 自己的 app_info_print 读同一个 App 的 depot 列表，两条路最后都汇到
 * `summarizeAppDepots()`。
 */
import { oslistToPlatform } from './steamcmdinfo.js'
import { t } from './i18n.js'

const PARTNER = 'https://partner.steam-api.com'
const TIMEOUT_MS = 20000

export class SteamApiError extends Error {
  constructor(message, status = 0) {
    super(message)
    this.name = 'SteamApiError'
    this.status = status
  }
}

function buildUrl(pathname, params, key) {
  const u = new URL(PARTNER + pathname)
  for (const [k, v] of Object.entries(params || {})) {
    if (v === null || v === undefined || v === '') continue
    u.searchParams.set(k, String(v))
  }
  u.searchParams.set('key', key)
  return u
}

/** 出错时把 key 从任何可能回显的文本里抹掉 */
function scrub(text, key) {
  return key ? String(text).split(key).join('********') : String(text)
}

function normalizeAccess(access) {
  if (typeof access === 'string') return { mode: 'local', key: access }
  return access || { mode: 'local', key: '' }
}

/** 真正发请求：本地密钥直连 Steam，或带着服务器访问密钥发到中转服务器 */
async function requestPartner(access, method, pathname, params) {
  const a = normalizeAccess(access)
  if (a.mode === 'relay') {
    if (!a.url || !a.token) throw new SteamApiError(t('还没有配置 Web API 中转服务器'), 0)
    let res
    try {
      res = await fetch(a.url.replace(/\/+$/, '') + '/api/steam', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + a.token
        },
        body: JSON.stringify({ endpoint: pathname, method, params: params || {} }),
        signal: AbortSignal.timeout(TIMEOUT_MS)
      })
    } catch (e) {
      if (e?.name === 'TimeoutError' || e?.name === 'AbortError') {
        throw new SteamApiError(
          t('请求超时（{seconds}s）：{endpoint}', { seconds: TIMEOUT_MS / 1000, endpoint: pathname }),
          0
        )
      }
      throw new SteamApiError(t('连接 Web API 中转服务器失败：{message}', { message: e?.message || String(e) }), 0)
    }
    let data = null
    try {
      data = await res.json()
    } catch {
      /* 非 JSON 响应 */
    }
    if (res.status === 401) {
      throw new SteamApiError(t('中转服务器拒绝访问：服务器访问密钥无效或已失效'), 401)
    }
    if (!res.ok || !data?.ok) {
      const message =
        data?.code === 'steam_key_missing'
          ? t('中转服务器还没有配置 Steamworks Web API 密钥')
          : data?.error || t('请求失败（HTTP {status}）', { status: res.status })
      throw new SteamApiError(message, res.status || 0)
    }
    return { status: Number(data.status) || 0, text: String(data.text ?? '') }
  }

  const key = a.key
  if (!key) throw new SteamApiError(t('还没有配置 Web API 密钥'), 0)
  let res
  try {
    if (method === 'POST') {
      const body = new URLSearchParams()
      for (const [k, v] of Object.entries(params || {})) {
        if (v === null || v === undefined || v === '') continue
        body.set(k, String(v))
      }
      body.set('key', key)
      res = await fetch(PARTNER + pathname, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(TIMEOUT_MS)
      })
    } else {
      res = await fetch(buildUrl(pathname, params, key), { signal: AbortSignal.timeout(TIMEOUT_MS) })
    }
  } catch (e) {
    if (e?.name === 'TimeoutError' || e?.name === 'AbortError') {
      throw new SteamApiError(
        t('请求超时（{seconds}s）：{endpoint}', { seconds: TIMEOUT_MS / 1000, endpoint: pathname }),
        0
      )
    }
    throw new SteamApiError(t('网络错误：{error}', { error: scrub(e?.message || e, key) }), 0)
  }
  return { status: res.status, text: await res.text() }
}

async function partnerGet(pathname, params, access) {
  const a = normalizeAccess(access)
  const { status, text } = await requestPartner(a, 'GET', pathname, params)

  if (status === 401 || status === 403) {
    throw new SteamApiError(
      t(
        '密钥被拒绝（{status}）。三种常见原因：① 密钥打错或已作废；② 这个密钥不是从 Steamworks 后台「用户与权限 → API 密钥」签发的；③ 密钥没有这个 App 的权限。',
        { status }
      ),
      status
    )
  }
  if (status < 200 || status >= 300) {
    throw new SteamApiError(
      t('HTTP {status}：{body}', { status, body: scrub(text.slice(0, 200), a.key) }),
      status
    )
  }

  let json
  try {
    json = JSON.parse(text)
  } catch {
    throw new SteamApiError(
      t('返回的不是 JSON：{body}', { body: scrub(text.slice(0, 200), a.key) }),
      status
    )
  }

  // Valve 统一包一层 { response: { ... } }
  return json && typeof json === 'object' && 'response' in json ? json.response : json
}

/** 把非 2xx 响应里的错误说明尽量抠出来（Valve 有时给 JSON，有时给纯文本） */
function describeErrorBody(text) {
  try {
    const json = JSON.parse(text)
    const msg =
      json?.response?.error?.errormsg ??
      json?.response?.error?.message ??
      json?.errormsg ??
      json?.error
    if (typeof msg === 'string' && msg.trim()) return msg.trim()
  } catch {
    /* 不是 JSON 就退回原文 */
  }
  return String(text || '')
}

/**
 * 写操作（POST）。表单里带 key，不把密钥拼进 URL。
 * 返回 { status, pending }：HTTP 201 表示 SetAppBuildLive 已发出确认、等账号在手机 App 上点。
 */
async function partnerPost(pathname, params, access) {
  const a = normalizeAccess(access)
  const { status, text } = await requestPartner(a, 'POST', pathname, params)

  if (status === 401 || status === 403) {
    throw new SteamApiError(
      t(
        '密钥被拒绝（{status}）。三种常见原因：① 密钥打错或已作废；② 这个密钥不是从 Steamworks 后台「用户与权限 → API 密钥」签发的；③ 密钥没有这个 App 的权限。',
        { status }
      ),
      status
    )
  }
  if (status < 200 || status >= 300) {
    throw new SteamApiError(
      t('HTTP {status}：{body}', {
        status,
        body: scrub(describeErrorBody(text).slice(0, 300), a.key)
      }),
      status
    )
  }

  return { status, pending: status === 201 }
}

/* ------------------------------------------------------------------ */

/**
 * Valve 的 partner 接口列表字段有两种包法，两种都得认：
 *   ① 文档示例：数组，或 { app: [...] } / { builds: [...] } 这种带名字的数组
 *   ② 实际响应（2026-10 实测）：**以 ID 为键的对象**
 *        depots → { "2670431": {}, "2670433": {} }
 *        betas  → { public: { BuildID, Description, ReqPassword }, qatest: … }
 *        builds → { "26236948": { BuildID, CreationTime, depots: { "2670431": {…} } } }
 * 所以先摊平成数组，map 的键塞进 `__key`，解析时再回填。
 */
function asArray(value) {
  if (Array.isArray(value)) return value
  if (!value || typeof value !== 'object') return []
  for (const key of [
    'app',
    'apps',
    'beta',
    'betas',
    'build',
    'builds',
    'depot',
    'depots',
    'manifest',
    'manifests',
    'version',
    'versions'
  ]) {
    if (Array.isArray(value[key])) return value[key]
  }
  const entries = Object.entries(value).filter(([, v]) => v && typeof v === 'object' && !Array.isArray(v))
  if (!entries.length || entries.length !== Object.keys(value).length) return []
  return entries.map(([k, v]) => ({ ...v, __key: k }))
}

const str = (v) => (v === null || v === undefined ? '' : String(v))
const num = (v) => {
  const n = Number(v)
  return Number.isFinite(n) ? n : 0
}

/** Steam 的时间戳有秒级 Unix 和 ISO 字符串两种，统一成 ISO 字符串（渲染层直接 new Date）。 */
function toIsoTime(v) {
  if (v === null || v === undefined || v === '') return null
  if (typeof v === 'number' || /^\d{9,11}$/.test(String(v))) {
    const n = Number(v)
    return Number.isFinite(n) && n > 0 ? new Date(n * 1000).toISOString() : null
  }
  return String(v)
}

function parseManifest(m) {
  return {
    manifestid: str(m.manifestid ?? m.ManifestID ?? m.gid ?? m.GID ?? m.DepotVersionGID),
    buildid: str(m.buildid ?? m.BuildID),
    branch: m.branch || m.Branch || '',
    os: m.os || m.OS || '',
    osarch: str(m.osarch ?? m.OSArch),
    size: num(m.size ?? m.Size ?? m.TotalOriginalBytes),
    downloadsize: num(m.downloadsize ?? m.DownloadSize ?? m.TotalCompressedBytes),
    timeupdated: toIsoTime(m.timeupdated ?? m.TimeUpdated ?? m.timeupdated_unix)
  }
}

function parseDepot(d) {
  return {
    depotid: str(d.depotid ?? d.DepotID ?? d.depotId ?? d.__key),
    name: d.name || d.Name || '',
    maxsize: num(d.maxsize ?? d.MaxSize ?? d.size),
    oslist: Array.isArray(d.oslist) ? d.oslist : typeof d.oslist === 'string' ? d.oslist.split(',') : [],
    manifests: asArray(d.manifests ?? d.manifest ?? d.versions ?? d.version).map(parseManifest)
  }
}

function parseBeta(b) {
  return {
    betakey: str(b.betakey ?? b.BetaKey ?? b.__key),
    description: b.description || b.Description || '',
    buildid: str(b.buildid ?? b.BuildID),
    timeupdated: toIsoTime(b.timeupdated ?? b.TimeUpdated),
    reqpassword: !!(b.reqpassword ?? b.ReqPassword ?? b.ReqPasswordRequired)
  }
}

function parseBuild(b) {
  return {
    buildid: str(b.buildid ?? b.BuildID ?? b.__key),
    timeupdated: toIsoTime(b.timeupdated ?? b.TimeUpdated ?? b.CreationTime),
    description: b.description || b.Description || '',
    depots: asArray(b.depots ?? b.depot).map((d) => ({
      depotid: str(d.depotid ?? d.DepotID ?? d.__key),
      manifestid: str(d.manifestid ?? d.ManifestID ?? d.DepotVersionGID),
      size: num(d.size ?? d.Size ?? d.TotalOriginalBytes),
      downloadsize: num(d.downloadsize ?? d.DownloadSize ?? d.TotalCompressedBytes),
      platform: d.platform || d.Platform || ''
    }))
  }
}

/** 这个密钥有权限的所有 App。用来校验 AppID 到底存不存在。 */
export async function getPartnerApps(key) {
  const r = await partnerGet('/ISteamApps/GetPartnerAppListForWebAPIKey/v2/', {}, key)
  // 官方响应示例：{"applist":{"apps":{"app":[{ "appid": 500, "app_type": "game", "app_name": "Left 4 Dead" }]}}}
  const list = asArray(r?.applist?.apps ?? r?.apps ?? r?.applist)
  return list
    .map((a) => ({ appid: String(a.appid ?? ''), name: a.app_name || a.name || '' }))
    .filter((a) => a.appid)
    .sort((a, b) => Number(a.appid) - Number(b.appid))
}

/** 某个 App 下后台真实存在的 Depot 列表（含每个 Depot 当前的 Manifest）。 */
export async function getAppDepotVersions(key, appid) {
  const r = await partnerGet('/ISteamApps/GetAppDepotVersions/v1/', { appid }, key)
  // 有些密钥只拿得到 DepotID（对象值为空），manifest 细节要靠 GetAppBuilds 补；
  // 所以这里不丢空对象，enrichDepotsWithBuilds() 之后会把构建里的 Manifest 挂回去。
  const depots = asArray(r?.depots ?? r?.depot).map(parseDepot)
  return { appid: str(r?.appid ?? appid), depots: depots.filter((d) => d.depotid) }
}

/** 某个 App 的所有分支。 */
export async function getAppBetas(key, appid) {
  const r = await partnerGet('/ISteamApps/GetAppBetas/v1/', { appid }, key)
  const betas = asArray(r?.betas ?? r?.beta).map(parseBeta)
  return { appid: str(r?.appid ?? appid), betas: betas.filter((b) => b.betakey) }
}

/** 最近几次构建。 */
export async function getAppBuilds(key, appid, count = 5) {
  const r = await partnerGet(
    '/ISteamApps/GetAppBuilds/v1/',
    { appid, count, depot_details: 1 },
    key
  )
  const builds = asArray(r?.builds ?? r?.build).map(parseBuild)
  return { appid: str(r?.appid ?? appid), builds: builds.filter((b) => b.buildid) }
}

/**
 * 把某个 Build 设为某个分支的 live 版本（SetAppBuildLive v2）。
 *
 *   betakey 分支名，默认分支传 'public'
 *   steamid 确认账号的 SteamID；已发布 App 的 public 分支必需，
 *           该账号会在 Steam 手机 App 收到确认。返回 201 = 等确认，200 = 已生效。
 *
 * 注意：Valve 文档要求这个写接口由安全服务器调用、不要从客户端直接调用；
 * 本工具是开发者本机工具，密钥由使用者自己保存在本机。
 */
export async function setAppBuildLive(key, { appid, buildid, betakey, steamid } = {}) {
  return partnerPost('/ISteamApps/SetAppBuildLive/v2/', { appid, buildid, betakey, steamid }, key)
}

/**
 * 把 GetAppBuilds 里的 Manifest 信息挂回 GetAppDepotVersions 的 Depot 上。
 *
 * 实测 GetAppDepotVersions 对 publisher 密钥只返回 `{ depotid: {} }`（没有 manifest 细节），
 * 而 GetAppBuilds 的 depot 里有 DepotVersionGID（就是 ManifestID）+ 体积。没有这一步，
 * 「同步 Depot」会把后台明明有内容的 Depot 当成「从没传过内容」。
 *
 * 同时用 GetAppBetas 反查这个 Manifest 属于哪个分支（public 优先）。
 */
export function enrichDepotsWithBuilds(depotsResult, buildsResult, betasResult) {
  const depots = (depotsResult?.depots || []).map((d) => ({ ...d, manifests: [...(d.manifests || [])] }))
  const builds = [...(buildsResult?.builds || [])].sort((a, b) => Number(b.buildid) - Number(a.buildid))
  const betas = betasResult?.betas || []

  const branchOf = (buildid) => {
    const id = str(buildid)
    if (!id) return ''
    const keys = betas.filter((b) => str(b.buildid) === id).map((b) => b.betakey)
    return keys.includes('public') ? 'public' : keys[0] || ''
  }

  for (const d of depots) {
    if (d.manifests.length) {
      for (const m of d.manifests) {
        if (!m.branch && m.buildid) m.branch = branchOf(m.buildid)
      }
      continue
    }
    for (const b of builds) {
      const hit = (b.depots || []).find((x) => str(x.depotid) === str(d.depotid))
      if (!hit) continue
      d.manifests.push({
        manifestid: hit.manifestid || '',
        buildid: b.buildid,
        branch: branchOf(b.buildid),
        os: '',
        osarch: '',
        size: hit.size || 0,
        downloadsize: hit.downloadsize || 0,
        timeupdated: b.timeupdated || null
      })
      break
    }
  }

  return { appid: depotsResult?.appid || '', depots }
}

/** 「测试密钥」用：拉一次 App 列表，顺便返回数量。 */
export async function testKey(key) {
  const apps = await getPartnerApps(key)
  return { ok: true, count: apps.length, apps }
}

/* ------------------------------------------------------------------ *
 *  把后台数据和本地 vdf 对起来
 * ------------------------------------------------------------------ */

export const PLATFORM_LABEL = {
  win64: 'Windows 64',
  win32: 'Windows 32',
  macos: 'macOS',
  linux: 'Linux',
  linuxarm64: 'Linux ARM64'
}

/**
 * Steam 的 manifest os / osarch 字段 -> 本地平台 id。
 * 必须看 osarch：Windows 的 32 位 depot 和 64 位 depot 在后台是两条记录，
 * 只看 os 会把 32 位当成 win64。
 */
export function osToPlatform(os, osarch) {
  const o = String(os || '').toLowerCase()
  const a = String(osarch || '').toLowerCase()
  if (o === 'windows') return a === '32' ? 'win32' : 'win64'
  if (o === 'macos' || o === 'osx') return 'macos'
  if (o === 'linux') return a.includes('arm') ? 'linuxarm64' : 'linux'
  return ''
}

/**
 * 把「某个 App 的 depot 原始结构」整理成向导能直接用的形状。
 * 两个来源都汇到这里：
 *   * Web API  `getAppDepotVersions()` —— 平台线索在 manifest 的 os / osarch
 *   * steamcmd `parseDepotsFromAppInfo()` —— 平台线索在 depot 的 config.oslist
 * 每个 depot 挑一个「最有代表性的 manifest」来报构建信息。
 */
export function summarizeAppDepots(depots = []) {
  return depots.map((d) => {
    const ms = d.manifests || []

    // 平台优先级：depot 自己的 oslist（appinfo 走这条）> manifest 的 os
    const fromList = oslistToPlatform(d.oslist || [], d.osarch || '')
    const pick = ms.find((m) => osToPlatform(m.os, m.osarch)) || ms[0] || null
    const platform = fromList || (pick ? osToPlatform(pick.os, pick.osarch) : '')

    // 同一个 depot 在多个平台都有 manifest 的情况（少见）也要能看出来
    const osSet = [
      ...new Set([...ms.map((m) => osToPlatform(m.os, m.osarch)), fromList].filter(Boolean))
    ]

    return {
      depotId: String(d.depotid ?? ''),
      name: d.name || '',
      platform,
      platformLabel: platform ? PLATFORM_LABEL[platform] || platform : '',
      osSet,
      os: pick?.os || (d.oslist || []).join(',') || '',
      osarch: pick?.osarch || '',
      hasBuild: ms.length > 0,
      manifestId: pick?.manifestid || '',
      buildId: pick?.buildid || '',
      branch: pick?.branch || '',
      size: pick?.size || 0,
      maxsize: d.maxsize || 0,
      timeupdated: pick?.timeupdated || null
    }
  })
}

/**
 * 本地 depot 脚本 vs 后台 depot 列表。
 * 返回的每条都能直接显示给用户。
 */
export function diffDepots(app, steam) {
  const local = (app?.depots || []).filter((d) => !d.missing)
  const remote = new Map((steam?.depots || []).map((d) => [d.depotid, d]))
  const items = []

  for (const l of local) {
    const id = String(l.id)
    const r = remote.get(id)
    if (!r) {
      items.push({
        level: 'error',
        kind: 'localOnly',
        depotId: id,
        title: t('depot {id} 后台没有', { id }),
        text: t(
          '本地脚本 {file} 写的是 depot {id}（{platform}），但后台 AppID {appId} 下不存在这个 Depot。要么 DepotID 写错了，要么这个 Depot 还没在后台建。',
          { file: l.file, id, platform: PLATFORM_LABEL[l.platform] || l.platform, appId: app.appId }
        )
      })
      continue
    }
    remote.delete(id)

    const man = r.manifests || []
    const pub = man.find((m) => m.branch === 'public') || man[0]
    if (!pub) {
      items.push({
        level: 'warn',
        kind: 'matched',
        depotId: id,
        title: t('depot {id} 后台还没有任何 Manifest', { id }),
        text: r.name
          ? t('后台存在这个 Depot（{name}），但从来没传过内容。', { name: r.name })
          : t('后台存在这个 Depot，但从来没传过内容。')
      })
      continue
    }

    // l.platform 是显示名（Windows 64 / macOS…），平台 id 在 platformId 里；
    // 旧数据没有 platformId 时用显示名反推 id。比较时必须带上 osarch（win32）。
    const localPlat =
      l.platformId || Object.keys(PLATFORM_LABEL).find((k) => PLATFORM_LABEL[k] === l.platform) || ''
    const osPlat = osToPlatform(pub.os, pub.osarch)
    const mismatch = osPlat && localPlat && osPlat !== localPlat
    const osPart = pub.os ? ` · ${pub.os}${pub.osarch ? ' ' + pub.osarch : ''}` : ''
    const branchPart = pub.branch ? ' · ' + t('分支 {branch}', { branch: pub.branch }) : ''
    const buildPart = pub.buildid ? ` · build ${pub.buildid}` : ''
    items.push({
      level: mismatch ? 'warn' : 'ok',
      kind: 'matched',
      depotId: id,
      title: t('depot {id} 匹配', { id }),
      text: t('本地：{local}　后台：{remote}{os}{branch}{build}', {
        local: PLATFORM_LABEL[localPlat] || l.platform,
        remote: r.name || t('未命名'),
        os: osPart,
        branch: branchPart,
        build: buildPart
      }),
      hint: mismatch
        ? t(
            '注意：后台这个 Depot 的 Manifest 标的是 {remote}，本地脚本写的是 {local}。平台对不上通常意味着 DepotID 串了。',
            { remote: pub.os, local: PLATFORM_LABEL[localPlat] || l.platform }
          )
        : ''
    })
  }

  for (const r of remote.values()) {
    items.push({
      level: 'warn',
      kind: 'steamOnly',
      depotId: r.depotid,
      title: t('后台多了 depot {id}', { id: r.depotid }),
      text: r.name
        ? t(
            '后台 AppID {appId} 下有 depot {id}（{name}），本地脚本里没有 —— 这次构建不会更新它。要一起传就在 Depot 矩阵里加上。',
            { appId: app.appId, id: r.depotid, name: r.name }
          )
        : t(
            '后台 AppID {appId} 下有 depot {id}，本地脚本里没有 —— 这次构建不会更新它。要一起传就在 Depot 矩阵里加上。',
            { appId: app.appId, id: r.depotid }
          )
    })
  }

  return items
}

/** 本地分支历史 vs 后台分支。 */
export function diffBranches(localBranches, steam) {
  const remote = (steam?.betas || []).map((b) => b.betakey)
  const local = Array.isArray(localBranches) ? localBranches : []
  const items = []

  for (const b of local) {
    if (!remote.includes(b)) {
      items.push({
        level: 'error',
        title: t('分支 {branch} 后台不存在', { branch: b }),
        text: t(
          '本地历史里有这个分支名，但后台读不到。SetLive 写错分支名会静默失败，先确认后台建过它。'
        )
      })
    }
  }
  for (const b of remote) {
    items.push({
      level: 'ok',
      title: t('分支 {branch} 存在', { branch: b }),
      text: t('Steamworks 后台的 beta 分支')
    })
  }
  return items
}
