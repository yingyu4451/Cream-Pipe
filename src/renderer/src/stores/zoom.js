import { state } from './state.js'
import { api } from './api.js'

/* ------------------------------------------------------------------ *
 *  界面缩放（主进程 webContents.setZoomFactor，值同时写进 settings.json）
 * ------------------------------------------------------------------ */

export const ZOOM_MIN_PCT = 80
export const ZOOM_MAX_PCT = 150
export const ZOOM_STEP_PCT = 5

/** 百分比取整并夹到 80–150 */
export function clampZoomPct(pct) {
  const n = Math.round(Number(pct))
  if (!Number.isFinite(n)) return 100
  return Math.min(ZOOM_MAX_PCT, Math.max(ZOOM_MIN_PCT, n))
}

export async function setZoom(factor) {
  const r = await api.ui.zoom(factor)
  if (r?.ok) {
    state.zoom = r.zoomFactor
    state.settings = { ...state.settings, zoomFactor: r.zoomFactor }
  }
  return r
}

/** 设成某个整数百分比（输入框用） */
export function setZoomPercent(pct) {
  return setZoom(clampZoomPct(pct) / 100)
}

/** dir = 1 加 5%，-1 减 5%；先在整数百分比上取整再步进，到头停在 80% / 150% */
export function zoomStep(dir) {
  const curPct = Math.round((Number(state.zoom) || 1) * 100)
  return setZoomPercent(curPct + (dir > 0 ? ZOOM_STEP_PCT : -ZOOM_STEP_PCT))
}

export function zoomReset() {
  return setZoom(1)
}
