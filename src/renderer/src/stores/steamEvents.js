import { state } from './state.js'
import { t } from '../i18n/index.js'
import { applyPlatformsToDepotList, emptyLookup, finishWizardLookup } from './wizard-core.js'

/* ------------------------------------------------------------------ *
 *  主进程事件
 * ------------------------------------------------------------------ */

/** 后台平台信息补到了（或补失败）：把结果合并进还在显示的相关界面 */
function applyDepotPlatformEvent(ev) {
  const appId = String(ev?.appId || '')
  if (!appId) return
  const byId = ev?.ok ? ev.byId || {} : {}
  const merged = (list) => applyPlatformsToDepotList(list, byId)

  // 1) 同步 Depot / 与后台对账面板
  const v = state.verify
  if (v?.data && String(v.data.appId) === appId) {
    if (ev.ok) {
      const old = v.data.steamDepots || []
      const oldPending = new Set(old.filter((d) => !d.platform).map((d) => String(d.depotId)))
      const next = merged(old)
      state.verify = {
        ...v,
        data: { ...v.data, steamDepots: next, platformsPending: false, platformsPendingCount: 0, platformsError: null }
      }
      // 用户还没动过勾选时，刚认出平台的 Depot 默认勾上（保持旧版“一次读完就默认勾选”的体验）
      if (!v.picksTouched) {
        const local = new Set((state.detail?.depots || []).map((d) => String(d.id)))
        const picks = { ...state.syncPicks }
        let added = false
        for (const d of next) {
          const id = String(d.depotId)
          if (oldPending.has(id) && d.platform && !local.has(id) && !picks[id]) {
            picks[id] = true
            added = true
          }
        }
        if (added) state.syncPicks = picks
      }
    } else {
      state.verify = {
        ...v,
        data: {
          ...v.data,
          platformsPending: false,
          platformsPendingCount: 0,
          platformsError: ev.error || t('读不到后台')
        }
      }
    }
  }

  // 2) 新建 App 向导：补平台期间先不填行，等结果一次性填
  const w = state.wizard
  const lk = w?.lookup
  if (w && lk?.awaitingPlatforms && String(lk.appId || '') === appId && String(w.appId || '').trim() === appId) {
    if (ev.ok) {
      finishWizardLookup(w, {
        depots: applyPlatformsToDepotList(lk.depots || [], byId),
        via: lk.via,
        appIdKnown: lk.appIdKnown,
        appName: lk.appName
      })
    } else {
      w.lookup = {
        ...emptyLookup(),
        via: lk.via,
        appIdKnown: lk.appIdKnown,
        appName: lk.appName,
        needsKey: !!ev.needsKey,
        needsPassword: !!ev.needsPassword,
        error: t('后台读到了 {n} 个 Depot，但补平台信息失败：{error}', {
          n: (lk.depots || []).length,
          error: ev.error || t('读不到后台')
        })
      }
    }
  }

  // 3) 新建 Depot 侧栏
  const s = state.depotSlide
  if (s && String(s.appId || '') === appId) {
    if (ev.ok) {
      if (Array.isArray(s.backend)) s.backend = merged(s.backend)
      s.platformsPending = false
      s.platformsError = null
    } else {
      s.platformsPending = false
      s.platformsError = ev.error || t('读不到后台')
    }
  }

  // 4) 拖放导入窗口的后台列表
  const box = state.drop?.backend
  if (box && String(box.appId || '') === appId) {
    if (ev.ok) {
      box.allDepots = merged(box.allDepots || [])
      const localIds = new Set((state.detail?.depots || []).map((x) => String(x.id)))
      box.depots = (box.allDepots || []).filter((x) => x.platform && !localIds.has(String(x.depotId)))
      box.platformsPending = false
      box.platformsError = null
    } else {
      box.platformsPending = false
      box.platformsError = ev.error || t('读不到后台')
    }
  }
}

/** App 名字 / 是否在密钥权限内（getPartnerApps 的结果）晚一点到了 */
function applyAppMetaEvent(ev) {
  const appId = String(ev?.appId || '')
  if (!appId) return
  const name = ev?.appName || ''
  const known = !!ev?.appIdKnown

  const v = state.verify
  if (v?.data && String(v.data.appId) === appId) {
    state.verify = {
      ...v,
      data: {
        ...v.data,
        appIdKnown: known,
        appName: name || v.data.appName || '',
        partnerAppCount: ev?.partnerAppCount ?? v.data.partnerAppCount
      }
    }
  }

  const w = state.wizard
  if (w?.lookup && String(w.appId || '').trim() === appId && w.lookup.via === 'webapi') {
    w.lookup.appIdKnown = known
    if (name && !w.lookup.appName) w.lookup.appName = name
  }

  const s = state.depotSlide
  if (s && String(s.appId || '') === appId && !s.appName && name) s.appName = name

  const box = state.drop?.backend
  if (box && String(box.appId || '') === appId && !box.appName && name) box.appName = name
}

/* 主进程的后台事件可能比 IPC 返回值先到；按请求 token 暂存，等调用方建好状态再重放一次 */
const earlyPlatformEvents = new Map()
const earlyMetaEvents = new Map()
let steamRequestSeq = 0
export const nextSteamRequestToken = () => `steam-${Date.now()}-${++steamRequestSeq}`

function keepEarlyEvent(map, ev) {
  const token = ev?.token
  if (!token) return
  map.set(token, ev)
  if (map.size > 50) map.delete(map.keys().next().value)
}

export function handleDepotPlatforms(ev) {
  keepEarlyEvent(earlyPlatformEvents, ev)
  applyDepotPlatformEvent(ev)
}

export function handleAppMeta(ev) {
  keepEarlyEvent(earlyMetaEvents, ev)
  applyAppMetaEvent(ev)
}

/** 调用方刚把等待状态建好：如果事件已经先到了，立刻补一次 */
export function replaySteamExtra(token) {
  if (!token) return
  const platformEvent = earlyPlatformEvents.get(token)
  if (platformEvent) {
    earlyPlatformEvents.delete(token)
    applyDepotPlatformEvent(platformEvent)
  }
  const metaEvent = earlyMetaEvents.get(token)
  if (metaEvent) {
    earlyMetaEvents.delete(token)
    applyAppMetaEvent(metaEvent)
  }
}
