<script setup>
import { ref, onMounted, nextTick } from 'vue'
import gsap from 'gsap'
import { Check, LoaderCircle } from '../icons.js'
import { useDialogA11y } from '../composables/useDialogA11y.js'
import { useBackdropDismiss } from '../composables/useBackdropDismiss.js'
import { useOnboardFlow } from '../composables/useOnboardFlow.js'
import { state, onboardGo, onboardDetect, finishOnboard } from '../store.js'
import { t } from '../i18n/index.js'
import OnboardWelcomeStep from './OnboardWelcomeStep.vue'
import OnboardSdkStep from './OnboardSdkStep.vue'
import OnboardLoginStep from './OnboardLoginStep.vue'

const el = ref(null)
const {
  o,
  STEPS,
  checkPhase,
  needGuard,
  mobileWaiting,
  guardCode,
  machineLogin,
  machineChecking,
  alreadyIn,
  rowShow,
  rowTone,
  rowText,
  btnText,
  next,
  skip
} = useOnboardFlow()

useDialogA11y(el, () => {
  /* 新手教程允许跳过：Esc 等同「跳过教程」 */
  if (state.onboard?.open && checkPhase.value !== 'checking') finishOnboard()
}, { isOpen: () => !!o.value?.open })

onMounted(async () => {
  if (el.value) {
    gsap.fromTo(
      el.value,
      { opacity: 0, y: 20, scale: 0.985 },
      { opacity: 1, y: 0, scale: 1, duration: 0.36, ease: 'power3.out', clearProps: 'transform,opacity' }
    )
  }
  await nextTick()
  if (!o.value.candidates.length) onboardDetect()
})

const { onBackdropClick } = useBackdropDismiss(
  () => {
    if (checkPhase.value !== 'checking') finishOnboard()
  },
  { isOpen: () => !!o.value?.open, canClose: () => checkPhase.value !== 'checking' }
)
</script>

<template>
  <Transition name="overlay">
  <div v-if="o.open" class="fixed inset-0 z-[70] grid place-items-center p-6 no-drag">
    <div class="absolute inset-0 bg-black/25" @click="onBackdropClick" />

    <div ref="el" v-auto-height role="dialog" aria-modal="true" :aria-label="t('新手教程')" class="relative card s-modal w-full max-w-155 overflow-hidden">
      <!-- 步骤条 -->
      <div class="flex items-center gap-x-2 gap-y-1.5 flex-wrap px-6 pt-5">
        <button
          v-for="(name, i) in STEPS"
          :key="name"
          class="flex items-center gap-2 bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap"
          :disabled="checkPhase === 'checking'"
          @click="onboardGo(i)"
        >
          <span
            class="w-6 h-6 grid place-items-center rounded-full text-micro font-semibold transition-colors"
            :class="
              i === o.step
                ? 'bg-accent text-base'
                : i < o.step
                  ? 'bg-accent/18 text-accent'
                  : 'bg-surface-3 text-faint'
            "
          >
            {{ i + 1 }}
          </span>
          <span class="text-label" :class="i === o.step ? 'text-ink' : 'text-faint'">{{ name }}</span>
          <span v-if="i < STEPS.length - 1" class="w-6 h-px bg-line mx-1" />
        </button>
        <button
          class="ml-auto text-label text-accent hover:text-ink bg-transparent border-0 p-0 cursor-pointer transition-colors"
          :disabled="checkPhase === 'checking'"
          @click="skip"
        >
          {{ t('跳过教程') }}
        </button>
      </div>

      <div class="px-6 py-5">
        <!-- ── 0 欢迎 ── -->
        <OnboardWelcomeStep v-if="o.step === 0" />

        <!-- ── 1 SDK 路径 ── -->
        <OnboardSdkStep v-else-if="o.step === 1" />

        <!-- ── 2 Steam 账号 ── -->
        <OnboardLoginStep
          v-else
          :o="o"
          :machine-login="machineLogin"
          :machine-checking="machineChecking"
          :already-in="alreadyIn"
          :row-show="rowShow"
          :row-tone="rowTone"
          :row-text="rowText"
          :mobile-waiting="mobileWaiting"
          :need-guard="needGuard"
          :guard-code="guardCode"
          @update:guard-code="guardCode = $event"
          @next="next"
        />

        <div
          v-if="o.error"
          class="mt-3 rounded-card border border-danger/30 bg-danger/7 px-3 py-2 text-label text-danger"
        >
          {{ o.error }}
        </div>
      </div>

      <footer class="px-6 py-4 border-t border-line flex items-center gap-2">
        <button
          v-if="o.step > 0"
          class="btn"
          :disabled="checkPhase === 'checking'"
          @click="onboardGo(o.step - 1)"
        >
          {{ t('上一步') }}
        </button>
        <div class="flex-1" />
        <button v-if="o.step === 2" class="btn" :disabled="checkPhase === 'checking'" @click="skip">
          {{ t('跳过') }}
        </button>
        <button
          class="btn btn-primary"
          :disabled="o.busy || checkPhase === 'checking' || (o.step === 2 && checkPhase === 'ok')"
          @click="next"
        >
          <LoaderCircle v-if="checkPhase === 'checking'" :size="13" class="mr-1.5 drop-spin" />
          <Check v-else-if="o.step === 2 && checkPhase === 'ok'" :size="13" class="mr-1.5" />
          {{ btnText }}
        </button>
      </footer>
    </div>
  </div>
  </Transition>
</template>
