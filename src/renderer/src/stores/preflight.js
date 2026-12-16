import { state } from './state.js'
import { api } from './api.js'
import { t } from '../i18n/index.js'
import { toast } from './toast.js'

/* ------------------------------------------------------------------ *
 *  检查文件
 * ------------------------------------------------------------------ */

/**
 * 检查文件：只扫当前选中的这个 Depot（按 Depot 单独检查，不扫全部）。
 * 结果按 Depot 缓存在 preflightByDepot[dir][depotId]，收起弹层不会丢。
 */
export async function runPreflight(dirName, depotId) {
  const dir = dirName || state.selectedDir
  const depot = String(depotId || state.activeDepot || '')
  if (!dir || !depot) return null
  // 跟「同步 Depot」一个道理：扫盘可能很久，扫完时人可能已经切到别的 App / Depot 了，
  // 那份结果不能再往界面上写
  const stale = () => state.selectedDir !== dir || String(state.activeDepot) !== depot
  state.preflight = { busy: true, error: null, data: null, depotId: depot }
  let res = null
  try {
    res = await api.app.preflight(dir, depot)
  } catch (e) {
    if (stale()) return null
    state.preflight = { busy: false, error: e.message, data: null, depotId: depot }
    return null
  }
  if (stale()) return null
  if (!res || res.ok === false) {
    state.preflight = { busy: false, error: res?.error || t('检查文件失败'), data: null, depotId: depot }
    return null
  }
  state.preflight = { busy: false, error: null, data: res, depotId: depot }
  // 弹层可以收起，但 Depot 卡上的「文件」状态得一直有依据
  if (!state.preflightByDepot[dir]) state.preflightByDepot[dir] = {}
  state.preflightByDepot[dir][depot] = res
  const n = res.errors || 0
  const w = res.warns || 0
  toast(
    n
      ? t('Depot {id}：发现 {n} 个会挡住上传的问题', { id: depot, n })
      : w
        ? t('Depot {id}：通过，有 {n} 个警告可以看一眼', { id: depot, n: w })
        : t('Depot {id}：检查通过，没有发现问题', { id: depot }),
    n ? 'warn' : 'ok'
  )
  return res
}

export function clearPreflight() {
  state.preflight = { busy: false, error: null, data: null }
}
