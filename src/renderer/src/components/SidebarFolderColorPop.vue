<script setup>
import { t } from '../i18n/index.js'

/**
 * 文件夹调色弹窗：自绘拾色器（饱和度/明度 + 色相 + 透明度）。
 * 状态与回写逻辑在 useSidebarFolderColor.js，组件只负责按坐标弹到 body 上并回传滑杆数值。
 */
defineProps({
  pos: { type: Object, required: true },
  hsv: { type: Object, required: true },
  alpha: { type: Number, required: true },
  color: { type: String, required: true },
  hueColor: { type: String, required: true }
})
const emit = defineEmits(['sv', 'hue', 'alpha', 'reset'])

function clamp01(n) {
  return Math.min(1, Math.max(0, n))
}
function svDown(e) {
  if (e.currentTarget.setPointerCapture) e.currentTarget.setPointerCapture(e.pointerId)
  svMove(e)
}
function svMove(e) {
  if (e.buttons !== 1) return
  const r = e.currentTarget.getBoundingClientRect()
  const x = clamp01((e.clientX - r.left) / r.width)
  const y = clamp01((e.clientY - r.top) / r.height)
  emit('sv', { s: x, v: 1 - y })
}
function onHueInput(e) {
  emit('hue', Number(e.target.value) / 360)
}
function onAlphaInput(e) {
  emit('alpha', Number(e.target.value) / 100)
}
</script>

<template>
  <Teleport to="body">
    <div
      class="folder-color-pop"
      :style="{ top: pos.top + 'px', left: pos.left + 'px' }"
      @click.stop
    >
      <div
        class="pick-sv"
        :style="{ backgroundImage: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${hueColor})` }"
        @pointerdown="svDown"
        @pointermove="svMove"
      >
        <div
          class="pick-sv-cursor"
          :style="{ left: hsv.s * 100 + '%', top: (1 - hsv.v) * 100 + '%' }"
        />
      </div>
      <input
        type="range"
        min="0"
        max="360"
        step="1"
        class="pick-range pick-hue mt-2.5"
        :value="Math.round(hsv.h * 360)"
        :aria-label="t('色相')"
        @input="onHueInput"
      />
      <div class="mt-2 flex items-center gap-2">
        <span class="text-micro text-faint shrink-0">{{ t('透明度') }}</span>
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          class="pick-range pick-alpha flex-1"
          :style="{ '--pick-color': color }"
          :value="Math.round(alpha * 100)"
          :aria-label="t('透明度（文件夹边框不透明度）')"
          @input="onAlphaInput"
        />
        <span class="text-micro num text-ink w-9 text-right">{{ Math.round(alpha * 100) }}%</span>
      </div>
      <div class="mt-2.5 flex items-center gap-2">
        <span class="pick-preview" :style="{ background: color }" />
        <span class="text-micro num text-faint">{{ color.toUpperCase() }}</span>
        <button
          class="ml-auto text-micro text-faint hover:text-ink bg-transparent border-0 cursor-pointer whitespace-nowrap"
          @click="emit('reset')"
        >
          {{ t('恢复默认') }}
        </button>
      </div>
    </div>
  </Teleport>
</template>
