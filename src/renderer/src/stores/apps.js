import { state } from './state.js'
import { api } from './api.js'
import { t } from '../i18n/index.js'
import { toast } from './toast.js'
import { rescan, reloadDetail, ensureActiveDepot } from './appData.js'
import { clearVerify } from './sync.js'
import { clearBuildPanel } from './buildPanel.js'
import { clearPreflight } from './preflight.js'

/* ------------------------------------------------------------------ *
 *  选中 App 后预热后台 Depot 的平台信息
 *
 *  只在用户停留在这个 App 上一小段时间后才查；快速在多个 App 之间切换时
 *  旧计时器会被取消，不会给路过的每个 App 都起一次 steamcmd。
 * ------------------------------------------------------------------ */
const PREFETCH_IDLE_MS = 900
let prefetchTimer = null
const prefetchedPlatformApps = new Set()

function cancelPlatformPrefetch() {
  if (prefetchTimer) {
    clearTimeout(prefetchTimer)
    prefetchTimer = null
  }
}

function schedulePlatformPrefetch(dirName, detail) {
  cancelPlatformPrefetch()
  const appId = String(detail?.appId || '').trim()
  if (!dirName || !detail || detail.error || !/^\d+$/.test(appId)) return
  // 没有 Web API 访问时不做预热（会直接起 steamcmd，留给真正导入时再查）
  if (!state.hasApiKey || prefetchedPlatformApps.has(appId)) return
  prefetchTimer = setTimeout(() => {
    prefetchTimer = null
    if (state.selectedDir !== dirName || String(state.detail?.appId || '') !== appId) return
    prefetchedPlatformApps.add(appId)
    const localPlatforms = {}
    for (const d of state.detail?.depots || []) {
      if (d?.id && d?.platformId) localPlatforms[String(d.id)] = d.platformId
    }
    api.steam
      .prefetchDepotPlatforms(appId, localPlatforms)
      .then((r) => {
        if (!r || r.ok === false) prefetchedPlatformApps.delete(appId)
      })
      .catch(() => prefetchedPlatformApps.delete(appId))
  }, PREFETCH_IDLE_MS)
}

/* ---- SDK 里的构建脚本是否需要更新（顶栏提示） ---- */
export async function refreshScriptUpdate() {
  try {
    const r = await api.sdk.scriptsState()
    if (r?.ok) {
      state.scriptUpdate = {
        needsUpdate: !!r.needsUpdate,
        missing: Array.isArray(r.missing) ? r.missing : [],
        stale: Array.isArray(r.stale) ? r.stale : []
      }
    }
  } catch {
    /* 只是提示，读不到就算了 */
  }
}

export async function updateBuildScripts() {
  if (state.running) return toast(t('先等这次任务跑完再更新脚本'), 'bad')
  try {
    const r = await api.sdk.installScripts()
    if (r?.status) state.sdk = r.status
    if (!r?.ok) return toast(r?.error || t('构建脚本写入失败'), 'bad')
    await refreshScriptUpdate()
    const n = (r.written || []).length
    toast(n ? t('已更新 {n} 个构建脚本', { n }) : t('构建脚本已是最新'))
  } catch (e) {
    toast(e.message, 'bad')
  }
}

export async function selectApp(dirName) {
  const dir = String(dirName || '')
  cancelPlatformPrefetch()
  state.selectedDir = dir
  // 从「构建历史 / 设置」点左侧的 App，应该跳回工作台 —— 只换 selectedDir
  // 的话页面还停在原处，看起来像「点了没反应」
  state.view = 'workbench'
  // 「同步 Depot」「检查文件」这些面板的内容是上一个 App 的，跟着切过来会张冠李戴
  clearVerify()
  clearPreflight()
  // 换 App 了，上一个 App 的（每个 Depot 的）文件检查结果不能再挂到新 App 上
  state.preflightByDepot = {}
  clearBuildPanel()
  // 上一个 App 没走完的密码 / 验证码提示不能留到新的 App 上
  state.askPassword = null
  state.askPasswordError = null
  state.askGuard = null
  state.prompt = null
  // 加载期间不能继续显示旧 App 的 detail，否则按钮会把旧 App 的 appId 和新目录混用
  state.detail = null
  if (!dir) {
    state.detailLoading = false
    return
  }
  state.detailLoading = true
  try {
    const d = await api.sdk.app(dir)
    if (state.selectedDir !== dir) return
    state.detail = d
    ensureActiveDepot()
    schedulePlatformPrefetch(dir, d)
    state.settings = { ...state.settings, lastApp: dir }
    api.settings.save({ lastApp: dir })
  } catch (e) {
    if (state.selectedDir === dir) state.detail = { dirName: dir, error: String(e?.message || e) }
  } finally {
    if (state.selectedDir === dir) state.detailLoading = false
  }
}

/** 待处理里某一条「永久忽略 / 恢复提示」—— 写进 settings，重开还在 */
export async function ignoreProblem(text, on = true) {
  const dir = state.selectedDir
  if (!dir || !text) return
  const res = await api.app.ignoreProblem(dir, text, on)
  if (!res?.ok) return toast(res?.error || t('没记下来'), 'bad')
  // 等待期间可能已经切到别的 App：旧 App 的 readApp 结果不能写进当前 detail
  if (res.app && state.selectedDir === dir) state.detail = res.app
  // 侧栏那颗灯也要跟着变
  const row = state.apps.find((a) => a.dirName === dir)
  if (row && res.app) {
    row.problems = res.app.problems
    row.problemsIgnored = res.app.problemsIgnored
  }
  toast(on ? t('永久忽略了，重开也不会再提示') : t('恢复提示'))
}

/** 只忽略这一次 —— 只存在内存里，重开应用就回来 */
export function ignoreProblemThisRun(text) {
  const dir = state.selectedDir
  if (!dir || !text) return
  const list = state.sessionIgnored[dir] || (state.sessionIgnored[dir] = [])
  if (!list.includes(text)) list.push(text)
  toast(t('这次先不提示了（重开应用会回来）'))
}

/** 撤销「本次忽略」 */
export function restoreProblemThisRun(text) {
  const dir = state.selectedDir
  const list = state.sessionIgnored[dir]
  if (!list) return
  const i = list.indexOf(text)
  if (i >= 0) list.splice(i, 1)
}

export function setActiveDepot(id) {
  state.activeDepot = String(id)
  // 检查文件面板里是上一个 Depot 的结果，切走就收起来（每个 Depot 的结果仍缓存在 preflightByDepot）
  // 扫描中（busy=true、data=null）也要清：旧请求会因 stale 直接退出，不清 busy 会永远卡在“检查中”
  state.preflight = { busy: false, error: null, data: null }
}

/** Apps 列表拖动排序：记住 dirName 顺序，下次启动仍按这个顺序显示 */
export function setAppOrder(dirNames) {
  const order = (dirNames || []).map(String)
  state.appOrder = order
  api.settings.save({ appOrder: order }).catch(() => {})
}

/** 这个 Depot 会不会随构建上传（默认会；用户关掉的不上传） */
export function depotUploadEnabled(dirName, depotId) {
  const list = state.uploadOff?.[dirName]
  if (!Array.isArray(list)) return true
  return !list.map(String).includes(String(depotId))
}

/** 切换某个 Depot 的上传开关：写进设置，构建时主进程传给 build.ps1 跳过 */
export async function toggleDepotUpload(depotId) {
  const dirName = state.selectedDir
  if (!dirName) return
  const enabled = !depotUploadEnabled(dirName, depotId)
  let res
  try {
    res = await api.app.setDepotUpload(dirName, String(depotId), enabled)
  } catch (e) {
    res = { ok: false, error: String(e?.message || e) }
  }
  if (!res?.ok) {
    toast(res?.error || t('切换失败'), 'bad')
    return
  }
  const next = { ...(state.uploadOff || {}) }
  const list = Array.isArray(res.uploadOff) ? res.uploadOff.map(String) : []
  if (list.length) next[dirName] = list
  else delete next[dirName]
  state.uploadOff = next
  toast(enabled ? t('这个 Depot 会随构建上传') : t('已关闭这个 Depot 的上传，构建时跳过'))
}

export async function loadHistory() {
  state.history = await api.sdk.history()
}

/* ------------------------------------------------------------------ *
 *  修改 vdf
 * ------------------------------------------------------------------ */

export async function setBranch(branch) {
  if (!state.selectedDir) return { ok: false }
  const res = await api.vdf.setBranch(state.selectedDir, branch)
  if (res.ok) {
    if (branch) {
      const key = String(state.detail?.appId || 'unknown')
      const list = new Set(state.settings.branches?.[key] || [])
      list.add(branch)
      state.settings = { ...state.settings, branches: { ...state.settings.branches, [key]: [...list] } }
    }
    await reloadDetail()
  }
  return res
}

/* ------------------------------------------------------------------ *
 *  改 App 名字（连文件夹一起改）
 * ------------------------------------------------------------------ */

export async function renameApp(dirName, newName) {
  const res = await api.app.rename(dirName, newName)
  if (!res.ok) {
    toast(res.error, 'bad')
    return res
  }
  if (!res.changed) return res
  const oldName = dirName
  const nextName = res.dirName
  // 主进程已经把 settings.json 里按目录名存的键迁移好了；这里同步内存中的副本
  if (state.uploadOff && Object.prototype.hasOwnProperty.call(state.uploadOff, oldName)) {
    const next = { ...state.uploadOff }
    const oldList = Array.isArray(next[oldName]) ? next[oldName].map(String) : []
    const curList = Array.isArray(next[nextName]) ? next[nextName].map(String) : []
    next[nextName] = [...new Set([...oldList, ...curList])]
    delete next[oldName]
    state.uploadOff = next
  }
  if (state.folderMap && Object.prototype.hasOwnProperty.call(state.folderMap, oldName)) {
    state.folderMap[nextName] = state.folderMap[oldName]
    delete state.folderMap[oldName]
  }
  if (Array.isArray(state.appOrder)) {
    state.appOrder = state.appOrder.map((x) => (x === oldName ? nextName : x))
  }
  if (state.sessionIgnored && Object.prototype.hasOwnProperty.call(state.sessionIgnored, oldName)) {
    state.sessionIgnored[nextName] = state.sessionIgnored[oldName]
    delete state.sessionIgnored[oldName]
  }
  state.selectedDir = nextName
  toast(t('已改名为 {name}', { name: res.dirName }))
  await rescan()
  await selectApp(res.dirName)
  return res
}

export function goSettings() {
  state.view = 'settings'
}
