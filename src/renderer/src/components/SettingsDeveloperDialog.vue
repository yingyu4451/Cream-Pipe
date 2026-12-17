<script setup>
import { ref } from 'vue'
import { Scale, Users, X } from '../icons.js'
import { useDialogA11y } from '../composables/useDialogA11y.js'
import { useBackdropDismiss } from '../composables/useBackdropDismiss.js'
import { t } from '../i18n/index.js'
import licenseText from '../../../../LICENSE?raw'

/**
 * 开发者信息弹窗：开发者名单 + 项目 MIT 协议全文。
 * 协议正文直接读取仓库根目录的 LICENSE，界面与协议文件共用同一份内容。
 */
const props = defineProps({
  open: { type: Boolean, default: false }
})
const emit = defineEmits(['close'])

const developers = ['YingYu', 'DeepSeek 1017', 'DeepSekk 1214']
const el = ref(null)
const close = () => emit('close')

useDialogA11y(el, close, { isOpen: () => props.open })
const { onBackdropClick } = useBackdropDismiss(close, { isOpen: () => props.open })
</script>

<template>
  <Teleport to="body">
    <Transition name="overlay">
      <div v-if="open" class="fixed inset-0 z-[60] grid place-items-center p-6 no-drag">
        <div class="absolute inset-0 bg-black/25" @click="onBackdropClick" />

        <div
          ref="el"
          role="dialog"
          aria-modal="true"
          aria-labelledby="developer-dialog-title"
          class="relative card s-modal w-full max-w-160 max-h-[86vh] overflow-hidden flex flex-col"
        >
          <header class="px-5 pt-4 pb-3 border-b border-line flex items-center gap-3 shrink-0">
            <Users :size="18" class="text-accent shrink-0" />
            <h2 id="developer-dialog-title" class="text-title font-semibold m-0 min-w-0 flex-1">
              {{ t('开发者信息') }}
            </h2>
            <button
              type="button"
              class="w-7 h-7 grid place-items-center rounded-btn text-faint hover:text-ink hover:bg-surface-3 transition-colors bg-transparent border-0 cursor-pointer shrink-0"
              :aria-label="t('关闭')"
              @click="close"
            >
              <X :size="16" :stroke-width="2" />
            </button>
          </header>

          <div class="px-5 py-4 flex flex-col gap-4 overflow-y-auto scroll-thin">
            <div class="flex flex-wrap gap-2">
              <span
                v-for="name in developers"
                :key="name"
                class="inline-flex items-center gap-2 h-8 px-3 rounded-card border border-line bg-black/15 text-body text-ink"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-accent/80 shrink-0" aria-hidden="true" />
                {{ name }}
              </span>
            </div>

            <section aria-labelledby="developer-license-title">
              <div class="flex items-center gap-2">
                <Scale :size="15" :stroke-width="1.9" class="text-accent shrink-0" />
                <h3 id="developer-license-title" class="text-body font-semibold text-ink m-0">
                  {{ t('开源协议') }}
                </h3>
                <span class="pill ml-auto">MIT</span>
              </div>
              <pre
                role="region"
                aria-labelledby="developer-license-title"
                tabindex="0"
                class="mt-2.5 mb-0 p-3.5 rounded-card border border-line bg-black/20 text-label leading-relaxed text-muted whitespace-pre-wrap break-words max-h-[32vh] overflow-y-auto scroll-thin select-text cursor-text"
              >{{ licenseText }}</pre>
            </section>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
