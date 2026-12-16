import { state } from './state.js'
import { api } from './api.js'
import { t } from '../i18n/index.js'
import { toast } from './toast.js'

/* ------------------------------------------------------------------ *
 *  清空成就（本机 Steam 控制台）
 * ------------------------------------------------------------------ */

/** 打开清空成就弹窗：先把当前 App 的名字 / AppID 固定下来，弹窗只负责确认。 */
export function openClearAchievements() {
  const d = state.detail
  if (!d || d.error || !d.appId) return toast(t('先选一个有 AppID 的 App'), 'bad')
  state.clearAchievements = {
    open: true,
    busy: false,
    error: '',
    done: false,
    appName: d.dirName || state.selectedDir || '',
    dirName: d.dirName || state.selectedDir || '',
    appId: String(d.appId),
    message: ''
  }
}

export function closeClearAchievements() {
  if (state.clearAchievements?.busy) return
  state.clearAchievements = null
}

/**
 * 真正去清空：主进程会短暂把 Steam 切到前台，在 Steam 控制台里执行
 * `reset_all_stats <AppID>`，然后盯 console_log.txt 确认结果，再切回来。
 * 不需要 Web API 密钥，也不联网。
 */
export async function clearAchievementsNow() {
  const c = state.clearAchievements
  const dir = c?.dirName || state.selectedDir
  if (!c || c.busy || !dir) return null
  c.busy = true
  c.error = ''
  c.done = false
  try {
    // 清的是打开弹窗时选定的那个 App，不跟着当前选择变
    const res = await api.steam.clearAchievements(dir)
    if (!res || res.ok === false) {
      c.error = res?.error || t('清空失败')
      return res
    }
    c.done = true
    c.message = res.line || ''
    toast(t('已清空 {app} 的 Steam 成就', { app: c.appName }), 'ok')
    return res
  } catch (e) {
    c.error = e.message
    return { ok: false, error: e.message }
  } finally {
    c.busy = false
  }
}
