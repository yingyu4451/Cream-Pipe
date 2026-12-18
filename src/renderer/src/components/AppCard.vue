<script setup>
import { GripVertical } from '../icons.js'
import { t } from '../i18n/index.js'

defineProps({
  app: { type: Object, required: true },
  folder: { type: String, default: '' },
  selected: { type: Boolean, default: false },
  dimmed: { type: Boolean, default: false },
  dragging: { type: Boolean, default: false }
})
defineEmits(['pointerdown', 'click'])
</script>

<template>
  <button
    :data-dir="app.dirName"
    :data-folder="folder"
    class="group w-full text-left rounded-card border px-3 py-3 transition-colors cursor-pointer select-none shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
    :class="[
      selected
        ? 'border-accent bg-accent/16'
        : 'border-rule/45 bg-surface hover:border-rule/75 hover:bg-surface-3/45',
      dimmed ? 'opacity-0' : '',
      dragging ? 'pointer-events-none' : ''
    ]"
    :aria-current="selected ? 'true' : undefined"
    v-tip="t('拖动调整顺序/分类；点击切换到 {name}', { name: app.dirName })"
    @pointerdown="$emit('pointerdown', $event)"
    @click="$emit('click', $event)"
  >
    <div class="flex items-center gap-2 min-w-0 min-h-[42px]">
      <span class="text-body font-normal leading-[1.5] line-clamp-2 break-words">{{ app.dirName }}</span>
      <GripVertical class="ml-auto shrink-0 text-faint/60" :size="12" :stroke-width="2" />
    </div>
  </button>
</template>
