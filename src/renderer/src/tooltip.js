/**
 * 全局悬浮说明（替代浏览器原生 title 提示）。
 *
 * 用法：模板里给原生元素挂 `v-tip="文字"`。指令只负责把文字写到 data-tip
 * （图标按钮顺便补一个 aria-label）；真正的显示由 TipLayer 统一处理：
 * 延时弹出、贴近触发元素定位、越界自动上下翻转并夹回视口。
 *
 * 悬停检测走全局指针追踪而不是给每个元素绑 mouseenter —— Chromium 里
 * 禁用的按钮不会派发鼠标事件，但 elementFromPoint 仍能命中它，所以说明照样能弹。
 */
import { reactive } from 'vue'

/** 悬停多久才弹出（键盘聚焦时立即弹出） */
const SHOW_DELAY = 320

export const tipState = reactive({
  open: false,
  text: '',
  /** 每次显示/隐藏/换内容都 +1，TipLayer 据此重新测量定位 */
  seq: 0,
  anchor: { left: 0, top: 0, width: 0, height: 0 }
})

let installed = false
let hoverHost = null
let activeHost = null
let dismissedHost = null
let showTimer = null
let rafId = 0
let mouseX = 0
let mouseY = 0

const normalize = (v) => (v == null ? '' : String(v).trim())

function setTipAttr(el, value) {
  const text = normalize(value)
  if (text) el.dataset.tip = text
  else delete el.dataset.tip

  // 只有图标的按钮原先靠原生 title 当无障碍名称；换成 v-tip 后补一个 aria-label。
  // 已有文字或已有 aria-label 的元素不动。
  const interactive =
    typeof el.matches === 'function' &&
    el.matches('button, a[href], [role="button"], input, select, textarea, [tabindex]')
  const hasVisibleText = !!(el.textContent || '').trim()
  if (text && interactive && !hasVisibleText) {
    if (!el.hasAttribute('aria-label') || el.__tipAria) {
      el.setAttribute('aria-label', text)
      el.__tipAria = true
    }
  } else if (el.__tipAria) {
    el.removeAttribute('aria-label')
    el.__tipAria = false
  }
}

function showTip(el, text) {
  const t = normalize(text ?? el?.dataset?.tip)
  if (!t || !el?.isConnected) return
  const r = el.getBoundingClientRect()
  if (!r.width && !r.height) return
  activeHost = el
  tipState.text = t
  tipState.anchor = { left: r.left, top: r.top, width: r.width, height: r.height }
  tipState.open = true
  tipState.seq += 1
}

function clearShowTimer() {
  if (showTimer) {
    clearTimeout(showTimer)
    showTimer = null
  }
}

export function hideTip() {
  clearShowTimer()
  activeHost = null
  if (tipState.open) {
    tipState.open = false
    tipState.seq += 1
  }
}

/** 当前显示的说明内容变了（比如 pending 文案更新）就立刻换掉 */
function refreshActive(el) {
  if (activeHost !== el || !tipState.open) return
  const text = el.dataset.tip || ''
  if (!text) hideTip()
  else if (text !== tipState.text) showTip(el, text)
}

function scheduleShow(host) {
  clearShowTimer()
  showTimer = setTimeout(() => {
    showTimer = null
    if (hoverHost === host && host.isConnected && host.dataset.tip) showTip(host)
  }, SHOW_DELAY)
}

function setHoverHost(host) {
  if (host === hoverHost) return
  hoverHost = host
  if (dismissedHost && dismissedHost !== host) dismissedHost = null
  clearShowTimer()
  if (activeHost && activeHost !== host) hideTip()
  if (host && host !== dismissedHost) scheduleShow(host)
}

function onPointerMove(e) {
  if (e.pointerType === 'touch') return
  mouseX = e.clientX
  mouseY = e.clientY
  if (rafId) return
  rafId = requestAnimationFrame(() => {
    rafId = 0
    const under = document.elementFromPoint(mouseX, mouseY)
    const host = under && typeof under.closest === 'function' ? under.closest('[data-tip]') : null
    setHoverHost(host)
  })
}

function onPointerDown() {
  // 点击后先收起来；鼠标还停在同一个元素上时不重新弹，移开再回来才弹。
  if (hoverHost) dismissedHost = hoverHost
  hoverHost = null
  hideTip()
}

function onPointerLeave() {
  hoverHost = null
  dismissedHost = null
  hideTip()
}

function onScroll() {
  // 元素跟着滚动会跑偏：先收起，等鼠标再动时重新出现
  hideTip()
}

function onKeyDown(e) {
  if (e.key !== 'Escape') return
  if (hoverHost) dismissedHost = hoverHost
  hideTip()
}

function onFocusIn(e) {
  const host = e.target && typeof e.target.closest === 'function' ? e.target.closest('[data-tip]') : null
  if (!host) return
  // 只有键盘聚焦（:focus-visible）才弹；鼠标点击后的聚焦不弹，避免和悬停重复
  if (typeof host.matches === 'function' && !host.matches(':focus-visible')) return
  clearShowTimer()
  showTip(host)
}

function onFocusOut(e) {
  const host = e.target && typeof e.target.closest === 'function' ? e.target.closest('[data-tip]') : null
  if (host && host === activeHost) hideTip()
}

function resetAll() {
  hoverHost = null
  dismissedHost = null
  hideTip()
}

export function installTooltip() {
  if (installed) return
  installed = true
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('pointerdown', onPointerDown, true)
  window.addEventListener('scroll', onScroll, true)
  window.addEventListener('resize', onScroll)
  window.addEventListener('blur', resetAll)
  document.addEventListener('keydown', onKeyDown, true)
  document.addEventListener('focusin', onFocusIn, true)
  document.addEventListener('focusout', onFocusOut, true)
  document.documentElement.addEventListener('pointerleave', onPointerLeave)
}

export function uninstallTooltip() {
  if (!installed) return
  installed = false
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerdown', onPointerDown, true)
  window.removeEventListener('scroll', onScroll, true)
  window.removeEventListener('resize', onScroll)
  window.removeEventListener('blur', resetAll)
  document.removeEventListener('keydown', onKeyDown, true)
  document.removeEventListener('focusin', onFocusIn, true)
  document.removeEventListener('focusout', onFocusOut, true)
  document.documentElement.removeEventListener('pointerleave', onPointerLeave)
  if (rafId) cancelAnimationFrame(rafId)
  rafId = 0
  resetAll()
}

/** v-tip 指令 */
export const vTip = {
  mounted(el, binding) {
    setTipAttr(el, binding.value)
  },
  updated(el, binding) {
    setTipAttr(el, binding.value)
    refreshActive(el)
  },
  unmounted(el) {
    if (activeHost === el) hideTip()
    if (hoverHost === el) hoverHost = null
    if (dismissedHost === el) dismissedHost = null
  }
}
