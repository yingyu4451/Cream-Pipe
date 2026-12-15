<script setup>
import { Gamepad2, GripVertical } from '@lucide/vue'
import { t } from '../i18n/index.js'

defineProps({
  app: { type: Object, required: true },
  folder: { type: String, default: '' },
  selected: { type: Boolean, default: false },
  dimmed: { type: Boolean, default: false }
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
      dimmed ? 'opacity-0' : ''
    ]"
    :aria-current="selected ? 'true' : undefined"
    :title="t('拖动调整顺序/分类；点击切换到 {name}', { name: app.dirName })"
    @pointerdown="$emit('pointerdown', $event)"
    @click="$emit('click', $event)"
  >
    <div class="flex items-center gap-2 min-w-0">
      <span
        class="w-6 h-6 shrink-0 grid place-items-center rounded-card border transition-colors"
        :class="selected ? 'border-accent/40 bg-accent/22 text-ink' : 'border-accent/18 bg-accent/10 text-accent'"
      >
        <Gamepad2 :size="14" :stroke-width="1.8" />
      </span>
      <span class="text-body font-normal truncate">{{ app.dirName }}</span>
      <GripVertical class="ml-auto shrink-0 text-faint/60" :size="12" :stroke-width="2" />
    </div>
  </button>
</template>
