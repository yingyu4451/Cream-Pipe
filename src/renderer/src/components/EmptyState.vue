<script setup>
defineProps({
  /** lucide 图标组件（如 Terminal），可空 */
  icon: { type: [Object, Function], default: null },
  title: { type: String, default: '' },
  hint: { type: String, default: '' },
  /** 紧凑版：面板里的小空态 */
  compact: { type: Boolean, default: false },
  /** default | danger */
  tone: { type: String, default: 'default' },
  /** 自定义图标像素尺寸；0 = 使用默认值 */
  iconSize: { type: Number, default: 0 },
  /** 不要图标底框：去掉边框和背景色，只保留图标本身 */
  plain: { type: Boolean, default: false },
})
</script>

<template>
  <div class="empty-state" :class="compact?'empty-state-compact':''">
    <div v-if="icon" class="empty-icon" :class="[tone==='danger'?'empty-icon-danger':'', plain?'empty-icon-plain':'']">
      <component :is="icon" :size="iconSize || (compact ? 16 : 20)" :stroke-width="1.8" />
    </div>
    <div v-if="title" class="empty-title">{{ title }}</div>
    <p v-if="hint" class="empty-hint">{{ hint }}</p>
    <div v-if="$slots.default" class="empty-actions">
      <slot />
    </div>
  </div>
</template>
