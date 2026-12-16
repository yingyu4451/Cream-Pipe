import { state } from './state.js'

/* ------------------------------------------------------------------ *
 *  轻提示
 * ------------------------------------------------------------------ */

let toastTimer = null
export function toast(text, tone = 'ok') {
  state.toast = { text, tone, at: Date.now() }
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (state.toast = null), 4200)
}
