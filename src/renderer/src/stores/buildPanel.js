import { state } from './state.js'
import { api } from './api.js'
import { t } from '../i18n/index.js'

/** 设置页保存/清除密钥后刷新全局密钥状态（分支面板、选 App 时自动拉后台都看它） */
export async function refreshApiKeyState() {
  try {
    const ks = await api.steam.keyState()
    state.hasApiKey = !!ks?.has
  } catch {
    /* ignore */
  }
  if (state.hasApiKey && state.selectedDir) void loadBuildPanel(true)
  return state.hasApiKey
}

/** 后台分支按 AppID 缓存进 settings：切换 App / 重启后立刻能看到，不用等网络回来才“冒出来” */
export function cacheBackendBranches(appId, betas) {
  const id = String(appId || '')
  if (!id || !state.settings || !Array.isArray(betas)) return
  const list = betas
    .filter((b) => b && b.betakey)
    .map((b) => ({
      betakey: String(b.betakey),
      buildid: String(b.buildid || ''),
      description: String(b.description || '')
    }))
  const prev = state.settings.branchCache?.[id]
  if (JSON.stringify(prev || null) === JSON.stringify(list)) return
  const next = { ...(state.settings.branchCache || {}), [id]: list }
  state.settings.branchCache = next
  try {
    const plain = JSON.parse(JSON.stringify(next))
    const p = api.settings.save({ branchCache: plain })
    if (p && typeof p.catch === 'function') p.catch(() => {})
  } catch {
    /* 缓存写失败不影响本次使用 */
  }
}

/* ------------------------------------------------------------------ *
 *  后台构建 / 分支面板
 * ------------------------------------------------------------------ */

export async function loadBuildPanel(force = false) {
  const appId = String(state.detail?.appId || '')
  if (!appId) return { ok: false }
  const cur = state.buildPanel
  if (!force && cur.data && cur.appId === appId) return { ok: true }
  if (cur.busy && cur.appId === appId) return { ok: false }

  const forDir = state.selectedDir
  state.buildPanel = { busy: true, error: null, data: null, appId }
  try {
    const res = await api.steam.builds(appId)
    if (state.selectedDir !== forDir) return { ok: false, stale: true }
    if (!res?.ok) {
      state.buildPanel = { busy: false, error: res?.error || t('读取失败'), data: null, appId }
      return res
    }
    state.buildPanel = { busy: false, error: null, data: res, appId }
    cacheBackendBranches(appId, res.betas)
    return res
  } catch (e) {
    if (state.selectedDir === forDir) {
      state.buildPanel = { busy: false, error: e.message, data: null, appId }
    }
    return { ok: false, error: e.message }
  }
}

export function clearBuildPanel() {
  state.buildPanel = { busy: false, error: null, data: null, appId: '' }
}

export function openBuildsDialog(focusBuildId = '') {
  state.buildsDialog = { open: true, focus: String(focusBuildId || '') }
}

export function closeBuildsDialog() {
  state.buildsDialog = { open: false, focus: '' }
}

/** 把某个构建设为某个分支的 live（默认分支传 'public'）。需要 Publisher Web API 密钥。 */
export async function setBuildLive(buildId, branch) {
  const appId = String(state.detail?.appId || '')
  if (!/^\d+$/.test(appId)) return { ok: false, error: t('这个 App 没有可用的 AppID') }
  try {
    const res = await api.steam.setBuildLive(appId, String(buildId), String(branch))
    return res || { ok: false, error: t('上线失败') }
  } catch (e) {
    return { ok: false, error: e?.message || String(e) }
  }
}
