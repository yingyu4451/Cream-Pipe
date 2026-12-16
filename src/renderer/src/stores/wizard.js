import { state } from './state.js'
import { api, joinPath } from './api.js'
import { t } from '../i18n/index.js'
import { toast } from './toast.js'
import { loadKnownApps } from './appMeta.js'
import { rescan } from './appData.js'
import { selectApp } from './apps.js'
import { nextSteamRequestToken, replaySteamExtra } from './steamEvents.js'
import {
  autoAssign,
  emptyLookup,
  applySteamDepot,
  finishWizardLookup,
  nextFreePlatform
} from './wizard-core.js'

/* ------------------------------------------------------------------ *
 *  新建 App 向导
 * ------------------------------------------------------------------ */

/**
 * 打开向导：**先把弹窗放出来**，数据后面补。
 * 以前这里 await 了 api.app.knownApps() —— 那一次要拉 Web API 的 App 列表，
 * 密钥慢的时候点「＋」要等十秒才弹窗，看起来像没响应。
 */
const WIZARD_PLATFORMS_FALLBACK = [
  { id: 'win64', label: 'Windows 64' },
  { id: 'win32', label: 'Windows 32' },
  { id: 'macos', label: 'macOS' },
  { id: 'linux', label: 'Linux' },
  { id: 'linuxarm64', label: 'Linux ARM64' }
]

export function openWizard() {
  if (state.wizard) return
  const picks = {}
  for (const p of WIZARD_PLATFORMS_FALLBACK) {
    picks[p.id] = {
      on: false,
      depotId: '',
      contentRoot: '',
      autoDepot: true,
      autoRoot: true,
      fromSteam: false
    }
  }
  state.wizard = {
    platforms: WIZARD_PLATFORMS_FALLBACK.map((p) => ({ ...p })),
    buildsRoot: state.settings?.buildsRoot || '',
    name: '',
    appId: '',
    desc: '',
    picks,
    lookup: emptyLookup(),
    busy: false,
    error: null,
    loading: true
  }

  // 本地默认值（平台表 / buildsRoot / 排除规则）—— IPC 很快，弹窗已经出来了
  api.app
    .defaults({ platform: 'win64' })
    .then((d) => {
      const w = state.wizard
      if (!w) return
      w.platforms = d.platforms || w.platforms
      w.buildsRoot = d.buildsRoot || w.buildsRoot
      for (const p of w.platforms) {
        if (!w.picks[p.id]) {
          w.picks[p.id] = {
            on: false,
            depotId: '',
            contentRoot: '',
            autoDepot: true,
            autoRoot: true,
            fromSteam: false
          }
        }
      }
      w.loading = false
      autoAssign(w)
    })
    .catch(() => {
      if (state.wizard) state.wizard.loading = false
    })

  // 密钥状态是本地读；App 列表要拉网络，单独放后台，不挡弹窗
  api.steam
    .keyState()
    .then((ks) => (state.hasApiKey = !!ks.has))
    .catch(() => {})
  void loadKnownApps()
}

export function closeWizard() {
  state.wizard = null
}

export function wizardAppIdChanged(appId) {
  const w = state.wizard
  if (!w) return
  const changed = String(w.appId || '') !== String(appId ?? '')
  if (changed) {
    // AppID 一改，之前查到的后台 Depot 就不是这个 App 的了
    wizardClearLookup()
    // 从后台填进来的 DepotID 属于旧 App，必须退回自动值，否则会拿着错的 ID 去建
    for (const p of w.platforms) {
      const k = w.picks[p.id]
      if (k?.fromSteam) {
        k.autoDepot = true
        k.fromSteam = false
      }
    }
  }
  w.appId = appId
  autoAssign(w)
}

export function wizardNameChanged(name) {
  const w = state.wizard
  if (!w) return
  w.name = name
  autoAssign(w)
}

export function wizardTogglePlatform(platform) {
  const w = state.wizard
  if (!w) return
  const k = w.picks[platform]
  if (!k) return
  k.on = !k.on
  autoAssign(w)
}

/**
 * 拖动平台行：把 fromId 插到 toId 的位置。
 * 顺序就是自上而下 +1 的顺序 —— autoAssign 按 w.platforms 的次序发号，所以移动完直接重排。
 * 手填过或从后台读来的 DepotID（autoDepot=false）不会被覆盖。
 */
export function wizardMovePlatform(fromId, toId) {
  const w = state.wizard
  if (!w || !fromId || !toId || fromId === toId) return
  const arr = w.platforms
  const fi = arr.findIndex((p) => p.id === fromId)
  const ti = arr.findIndex((p) => p.id === toId)
  if (fi < 0 || ti < 0) return
  const [moved] = arr.splice(fi, 1)
  arr.splice(ti, 0, moved)
  autoAssign(w)
}

export function wizardSetDepotId(platform, value) {
  const w = state.wizard
  if (!w?.picks[platform]) return
  w.picks[platform].depotId = value
  w.picks[platform].autoDepot = false
  w.picks[platform].fromSteam = false // 用户手打的，AppID 变了也不能自动抹掉
}

export function wizardSetRoot(platform, value) {
  const w = state.wizard
  if (!w?.picks[platform]) return
  w.picks[platform].contentRoot = value
  w.picks[platform].autoRoot = false
}

export async function wizardPickRoot(platform) {
  const w = state.wizard
  const res = await api.settings.pickFolder(
    w?.picks?.[platform]?.contentRoot || state.settings?.buildsRoot
  )
  if (res.ok) wizardSetRoot(platform, res.path)
}

/** 兼容旧调用点 */
export async function pickContentRoot() {
  const plat = state.wizard?.platforms?.find((p) => state.wizard.picks[p.id]?.on)?.id
  return plat ? wizardPickRoot(plat) : null
}

/* ---- 从后台读 Depot ---- */


/** 读后台：这个 AppID 下已经配好了哪些 Depot。via='steamcmd' 可强制走免密钥那条路 */
export async function wizardLookup(via) {
  const w = state.wizard
  if (!w) return
  if (w.lookup?.busy) return // 连点两次不要各跑一遍，第二次会把 Depot 挤到别的平台行
  const id = String(w.appId || '').trim()

  if (!/^\d+$/.test(id)) {
    w.lookup = { ...emptyLookup(), error: t('先把 AppID 填成数字') }
    return
  }

  w.lookup = { ...emptyLookup(), busy: true }
  const token = nextSteamRequestToken()
  let res
  try {
    res = await api.steam.appDepots(id, via, token)
  } catch (e) {
    res = { ok: false, error: e.message }
  }

  // 等结果的时候用户可能改了 AppID 或关了弹窗
  const cur = state.wizard
  if (!cur || String(cur.appId || '').trim() !== id) return

  if (!res.ok) {
    cur.lookup = {
      ...emptyLookup(),
      needsKey: !!res.needsKey,
      needsPassword: !!res.needsPassword,
      error: res.error
    }
    return
  }

  // Web API 结果先到了，但平台还要 steamcmd 补：不要先按未知平台乱填行，
  // 等后台补完（steam:depotPlatforms 事件）再一次性填进去。
  if (res.platformsPending) {
    cur.lookup = {
      ...emptyLookup(),
      busy: true,
      awaitingPlatforms: true,
      pendingCount: res.platformsPendingCount || (res.depots || []).filter((d) => !d.platform).length,
      appId: id,
      via: res.via || '',
      appIdKnown: res.appIdKnown !== false,
      appName: res.appName || '',
      depots: res.depots || []
    }
    // 后台补平台的事件有可能比这个返回值先到
    replaySteamExtra(token)
    return
  }

  finishWizardLookup(cur, res)
  replaySteamExtra(token)
}

/** 用户改 AppID 之后，之前查到的结果就不再是这个 App 的了 */
export function wizardClearLookup() {
  const w = state.wizard
  if (w) w.lookup = emptyLookup()
}

/** 勾 / 取消勾一条后台 depot */
export function wizardToggleSteamDepot(depotId, platform) {
  const w = state.wizard
  const d = w?.lookup?.depots?.find((x) => String(x.depotId) === String(depotId))
  if (!d) return

  if (d.on) {
    const key = d.appliedAs || d.platform
    const k = w.picks[key]
    // 只有这个平台当前用的确实是这条 depot 才回退，避免误伤用户手填的值
    if (k && String(k.depotId) === String(d.depotId)) {
      k.autoDepot = true
      k.fromSteam = false
      autoAssign(w)
    }
    d.on = false
    d.appliedAs = ''
    return
  }

  const target = platform || d.platform || nextFreePlatform(w)
  if (!target || !w.picks[target]) {
    w.lookup.error = t('平台行不够用了：先去平台表里加一行，再勾这个后台 Depot。')
    return
  }
  applySteamDepot(w, d, target)
  w.lookup.error = null
  autoAssign(w)
}

export function wizardApplyAllSteam() {
  const w = state.wizard
  if (!w?.lookup?.done) return
  for (const d of w.lookup.depots) {
    if (d.on) continue
    const target = d.platform || nextFreePlatform(w)
    if (target) applySteamDepot(w, d, target)
  }
  autoAssign(w)
}

export function selectedPicks(w) {
  return w.platforms.filter((p) => w.picks[p.id]?.on).map((p) => ({ ...p, ...w.picks[p.id] }))
}

export async function submitWizard() {
  const w = state.wizard
  if (!w || w.busy) return
  const picked = selectedPicks(w)
  w.error = null

  if (!picked.length) {
    w.error = t('至少要选一个平台')
    return
  }
  // 后台回来的 DepotID 是数字，本地是字符串 —— 一律 String() 再判，别假设类型
  const ids = picked.map((p) => String(p.depotId ?? '').trim())
  if (ids.some((x) => !/^\d+$/.test(x))) {
    w.error = t('每个平台的 DepotID 都必须是数字')
    return
  }
  if (new Set(ids).size !== ids.length) {
    w.error = t('DepotID 有重复')
    return
  }
  for (const p of picked) {
    if (!String(p.contentRoot ?? '').trim()) {
      w.error = t('{platform} 的内容目录不能为空', { platform: p.label })
      return
    }
  }

  w.busy = true
  try {
    const res = await api.app.create({
      name: w.name.trim(),
      appId: w.appId.trim(),
      desc: w.desc.trim(),
      // 项目文件夹：各平台构建的父目录。各 Depot 默认取它下面的平台子目录。
      // 用户自己改过某个平台的目录时，那个平台以用户填的为准（下面的 contentRoot）。
      projectDir: w.buildsRoot ? joinPath(w.buildsRoot, w.name.trim()) : '',
      depots: picked.map((p) => ({
        depotId: p.depotId.trim(),
        platform: p.id,
        contentRoot: p.contentRoot.trim()
      }))
    })
    if (!res.ok) {
      w.error = res.error
      return
    }
    const n = res.depots?.length || 0
    state.wizard = null
    await rescan()
    await selectApp(res.dirName)
    const made = (res.contentDirs || []).filter((c) => c.created).length
    toast(
      made
        ? t('已创建 {name}（{n} 个 Depot），并建好 {made} 个内容目录', { name: res.dirName, n, made })
        : t('已创建 {name}（{n} 个 Depot）', { name: res.dirName, n })
    )
  } finally {
    if (state.wizard) state.wizard.busy = false
  }
}
