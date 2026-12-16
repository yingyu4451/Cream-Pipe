<script setup>
import { ref, reactive, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { tipState, installTooltip, uninstallTooltip } from '../tooltip.js'

/* 悬浮说明气泡：始终挂在 body 下，不占布局、不被弹窗/抽屉裁剪。
   位置按触发元素的矩形实时计算：优先在上方，放不下就翻到下方，
   左右夹在视口里，箭头始终指着触发元素的中心。 */
const GAP = 9
const MARGIN = 8

const bubble = ref(null)
const box = reactive({
  left: 0,
  top: 0,
  placement: 'top',
  arrowX: 0,
  visible: false
})

async function layout() {
  if (!tipState.open || !tipState.text) {
    box.visible = false
    return
  }
  await nextTick()
  const el = bubble.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const tw = r.width
  const th = r.height
  const vw = window.innerWidth
  const vh = window.innerHeight
  const a = tipState.anchor
  const cx = a.left + a.width / 2
  const spaceAbove = a.top - GAP - MARGIN
  const spaceBelow = vh - (a.top + a.height) - GAP - MARGIN

  let placement = 'top'
  if (th > spaceAbove) placement = th <= spaceBelow ? 'bottom' : spaceAbove >= spaceBelow ? 'top' : 'bottom'
  let top = placement === 'top' ? a.top - GAP - th : a.top + a.height + GAP
  top = Math.max(MARGIN, Math.min(vh - MARGIN - th, top))
  const left = Math.max(MARGIN, Math.min(vw - MARGIN - tw, cx - tw / 2))
  box.placement = placement
  box.left = Math.round(left)
  box.top = Math.round(top)
  box.arrowX = Math.round(Math.max(12, Math.min(tw - 12, cx - left)))
  box.visible = true
}

watch(() => tipState.seq, layout)

onMounted(installTooltip)
onUnmounted(uninstallTooltip)
</script>

<template>
  <Teleport to="body">
    <div
      ref="bubble"
      role="tooltip"
      aria-hidden="true"
      class="tip-bubble"
      :class="[box.placement === 'top' ? 'is-top' : 'is-below', { 'is-visible': box.visible }]"
      :style="{
        left: box.left + 'px',
        top: box.top + 'px',
        '--tip-arrow-x': box.arrowX + 'px'
      }"
    >
      {{ tipState.text }}
    </div>
  </Teleport>
</template>
