import { onBeforeUnmount, watch } from 'vue'
import { state, toast } from '../store.js'
import { t } from '../i18n/index.js'

/** 第一次点空白处后，等多久之内再点一次才算数 */
const ARM_MS = 4000
const hint = () => t('再点一次空白处关闭窗口')

/**
 * 弹窗 / 侧边栏的空白遮罩：双击才关闭。
 * 第一次点击只提示、不关闭；超时后再点仍然要重新点两次。
 *
 * @param {() => void} close
 * @param {{ isOpen?: () => boolean, canClose?: () => boolean, armMs?: number }} [options]
 */
export function useBackdropDismiss(close, options = {}) {
  const { isOpen = null, canClose = null, armMs = ARM_MS } = options
  let armed = false
  let timer = null

  function reset() {
    armed = false
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }

  function onBackdropClick() {
    if (canClose && !canClose()) return
    if (!armed) {
      armed = true
      toast(hint())
      clearTimeout(timer)
      timer = setTimeout(reset, armMs)
      return
    }
    reset()
    clearHint()
    close()
  }

  /** 关窗后把这条提示立刻收掉；别把别的 toast 一起清了 */
  function clearHint() {
    if (state.toast?.text === hint()) state.toast = null
  }

  if (isOpen) {
    watch(
      () => !!isOpen(),
      (open) => {
        if (!open) {
          reset()
          clearHint()
        }
      }
    )
  }

  onBeforeUnmount(() => {
    reset()
    clearHint()
  })

  return { onBackdropClick, reset }
}
