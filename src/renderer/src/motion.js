import gsap from 'gsap'
import { ref, watch, nextTick } from 'vue'

// 产品要求：所有过渡/动效始终按设计时长播放，不跟随系统「减少动画」开关。
const D = (n) => n

/* ------------------------------------------------------------------ *
 *  指令：v-reveal  —— 元素入场
 *  v-reveal           默认从下方 14px 淡入
 *  v-reveal="{ delay: .1, y: 24, scale: .96 }"
 * ------------------------------------------------------------------ */
export const reveal = {
  mounted(el, binding) {
    const o = binding.value || {}
    gsap.fromTo(
      el,
      { opacity: 0, y: o.y ?? 14, x: o.x ?? 0, scale: o.scale ?? 1 },
      {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        duration: D(o.duration ?? 0.5),
        delay: D(o.delay ?? 0),
        ease: o.ease || 'power3.out',
        clearProps: 'transform'
      }
    )
  }
}

/* ------------------------------------------------------------------ *
 *  指令：v-stagger —— 让直接子元素依次入场
 *  v-stagger="{ each: .05, delay: .1 }"
 * ------------------------------------------------------------------ */
export const stagger = {
  mounted(el, binding) {
    const o = binding.value || {}
    const kids = Array.from(el.children)
    if (!kids.length) return
    gsap.fromTo(
      kids,
      { opacity: 0, y: o.y ?? 12 },
      {
        opacity: 1,
        y: 0,
        duration: D(o.duration ?? 0.45),
        delay: D(o.delay ?? 0),
        ease: 'power3.out',
        stagger: D(o.each ?? 0.06),
        clearProps: 'transform'
      }
    )
  }
}

/* ------------------------------------------------------------------ *
 *  指令：v-auto-height —— 弹窗内容增减导致高度变化时平滑过渡
 *
 *  ResizeObserver 先报出新高度，再把它临时拉回旧高度并用 GSAP 过渡到新高度；
 *  只处理高度变化，窗口缩放导致的宽度变化直接更新基线，不做动画。
 *  固定高度的弹窗不需要挂这个指令。
 * ------------------------------------------------------------------ */
export const autoHeight = {
  mounted(el) {
    let lastHeight = null
    let lastWidth = null
    let tween = null

    const ro = new ResizeObserver((entries) => {
      const entry = entries[entries.length - 1]
      const box = entry?.borderBoxSize?.[0]
      const w = box ? box.inlineSize : el.offsetWidth
      const h = box ? box.blockSize : el.offsetHeight

      if (lastHeight === null) {
        lastHeight = h
        lastWidth = w
        return
      }
      // 动画本身改变高度时 ResizeObserver 会继续触发，忽略这些回调
      if (tween) return
      // 仅宽度变化（例如整个窗口缩放引起的换行）不播放高度动画
      if (Math.abs(w - lastWidth) > 0.5) {
        lastWidth = w
        lastHeight = h
        return
      }
      if (Math.abs(h - lastHeight) < 0.5 || lastHeight < 1 || h < 1) {
        lastWidth = w
        lastHeight = h
        return
      }

      const from = lastHeight
      const to = h
      el.style.overflow = 'hidden'
      el.style.height = `${from}px`
      tween = gsap.to(el, {
        height: to,
        duration: 0.24,
        ease: 'power2.out',
        onComplete: () => {
          tween = null
          el.style.height = ''
          el.style.overflow = ''
          lastHeight = to
        }
      })
    })
    ro.observe(el)
    el.__vAutoHeightCleanup = () => {
      ro.disconnect()
      tween?.kill()
      tween = null
    }
  },
  unmounted(el) {
    el.__vAutoHeightCleanup?.()
    delete el.__vAutoHeightCleanup
  }
}

/* ------------------------------------------------------------------ *
 *  数字滚动：值变化时补间过去，而不是硬切
 * ------------------------------------------------------------------ */
export function useCountUp(source, { duration = 0.7 } = {}) {
  const display = ref(typeof source === 'function' ? source() : source.value)
  let tween = null

  const get = () => (typeof source === 'function' ? source() : source.value)

  watch(
    () => get(),
    (to) => {
      const target = Number(to) || 0
      tween?.kill()
      const from = Number(display.value) || 0
      if (from === target) {
        display.value = target
        return
      }
      const box = { v: from }
      tween = gsap.to(box, {
        v: target,
        duration,
        ease: 'power2.out',
        onUpdate: () => {
          display.value = box.v
        },
        onComplete: () => {
          display.value = target
        }
      })
    },
    { immediate: true }
  )

  return display
}

/* ------------------------------------------------------------------ *
 *  列表入场：数据变化后，对新增的子元素做交错动画
 * ------------------------------------------------------------------ */
export function useListStagger(containerRef, getKey, { each = 0.035, max = 24 } = {}) {
  let seen = new Set()

  const run = async () => {
    await nextTick()
    const root = containerRef.value
    if (!root) return
    const kids = Array.from(root.children)
    const fresh = []
    const nextSeen = new Set()

    for (const el of kids) {
      const key = getKey(el)
      nextSeen.add(key)
      if (!seen.has(key)) fresh.push(el)
    }
    seen = nextSeen

    if (!fresh.length) return
    gsap.fromTo(
      fresh.slice(0, max),
      { opacity: 0, x: -10 },
      { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out', stagger: each, clearProps: 'transform' }
    )
  }

  return { run, reset: () => (seen = new Set()) }
}

/* ------------------------------------------------------------------ *
 *  数值变化时闪一下，让「刚刚更新了」这件事可见
 * ------------------------------------------------------------------ */
export function flashValue(el) {
  if (!el) return
  gsap.fromTo(
    el,
    { color: '#66c0f4' },
    { color: '', duration: 0.9, ease: 'power2.out', clearProps: 'color' }
  )
}

/* ------------------------------------------------------------------ *
 *  构建中：卡片上流动的光带 + 呼吸
 * ------------------------------------------------------------------ */
export function pulseLoop(el) {
  if (!el) return { kill() {} }
  return gsap.to(el, {
    opacity: 0.55,
    duration: 1.1,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  })
}
