import { joinPath } from './api.js'
import { t } from '../i18n/index.js'
import { toast } from './toast.js'

/** 名字 / AppID 变了就重算所有「自动」字段：DepotID 依次 AppID+1、+2…，目录按名字+平台 */
export function autoAssign(w) {
  const name = (w.name || '').trim() || t('<App名>')
  const idOk = /^\d+$/.test(String(w.appId).trim())
  let n = 0
  for (const p of w.platforms) {
    const k = w.picks[p.id]
    if (!k || !k.on) continue
    if (k.autoDepot && idOk) k.depotId = String(Number(w.appId) + 1 + n)
    if (k.autoRoot) k.contentRoot = w.buildsRoot ? joinPath(joinPath(w.buildsRoot, name), p.suffix) : ''
    n++
  }
}

export const emptyLookup = () => ({
  busy: false,
  done: false,
  error: null,
  needsKey: false,
  needsPassword: false,
  via: '',
  appIdKnown: false,
  appName: '',
  awaitingPlatforms: false,
  pendingCount: 0,
  appId: '',
  depots: []
})

/** 把主进程/缓存补到的平台合并进 depot 列表（只补 platform 为空的项） */
export function applyPlatformsToDepotList(list, byId) {
  return (list || []).map((d) => {
    if (d.platform) return d
    const hit = byId?.[String(d.depotId)]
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

/** 把后台某个 depot 填进对应平台的 pick */
export function applySteamDepot(w, d, platform) {
  const target = platform || d.platform
  const k = w.picks[target]
  if (!k) return false
  k.on = true
  // 后台回来的 depotId 是数字，本地一律用字符串 —— 不然 .trim() / === 全乱套
  k.depotId = String(d.depotId)
  k.autoDepot = false // 别让 autoAssign 又按 AppID+1 盖掉
  k.fromSteam = true // 但 AppID 一变就得作废
  d.on = true
  d.appliedAs = target
  return true
}

/** 用完整的后台 depot 列表（平台已经补齐）填向导的平台行 */
export function finishWizardLookup(cur, res) {
  // 重新读之前先撤掉上一次后台填的行，不然再点一次会把 Depot 挤到 win32 / Linux 上
  for (const p of cur.platforms) {
    const k = cur.picks[p.id]
    if (!k?.fromSteam) continue
    k.fromSteam = false
    k.on = false
    k.depotId = ''
    k.autoDepot = true
  }

  // 读回来的 Depot 直接填进平台行（不弹清单、不出现复选框）：
  // 后台认得平台的按平台填；认不得的（Web API 只给 DepotID）按常见平台顺序找空行。
  const list = (res.depots || []).map((d) => ({ ...d, on: false, appliedAs: '' }))
  let filled = 0
  let unmatched = 0
  for (const d of list) {
    const target = d.platform || nextFreePlatform(cur)
    if (target && cur.picks[target]) {
      applySteamDepot(cur, d, target)
      filled++
    } else {
      unmatched++
    }
  }
  autoAssign(cur)

  cur.lookup = {
    ...emptyLookup(),
    via: res.via || '',
    appIdKnown: res.appIdKnown !== false,
    appName: res.appName || '',
    error: unmatched
      ? t('后台还有 {n} 个 Depot 没有平台行可放：先在平台表里加一行，再读一次。', { n: unmatched })
      : null
  }

  toast(
    filled
      ? res.appName
        ? t('已从后台填入 {n} 个 Depot（{app}）', { n: filled, app: res.appName })
        : t('已从后台填入 {n} 个 Depot', { n: filled })
      : t('后台这个 App 下还没有 Depot'),
    filled ? 'ok' : 'bad'
  )
}

/** 后台 depot 没带平台时（Web API 只给 DepotID），按常见平台顺序填进空着的平台行 */
const WIZARD_STEAM_ORDER = ['win64', 'macos', 'linux', 'win32', 'linuxarm64']

export function nextFreePlatform(w) {
  const used = new Set(
    Object.entries(w.picks)
      .filter(([, k]) => k.fromSteam)
      .map(([id]) => id)
  )
  for (const id of WIZARD_STEAM_ORDER) {
    if (w.picks[id] && !used.has(id)) return id
  }
  return w.platforms.map((p) => p.id).find((id) => w.picks[id] && !used.has(id)) || ''
}
