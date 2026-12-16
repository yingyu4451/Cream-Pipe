<script setup>
import { computed } from 'vue'
import { Download, RefreshCw, Check } from '@lucide/vue'
import { state, onboardDetect, onboardPickFolder, onboardApplySdk, onboardMode } from '../store.js'
import { t } from '../i18n/index.js'

/**
 * 新手引导第 1 步：SDK 路径（自动识别候选 / 手动指定 / 下载入口）。
 * 直接读写 store 里的 state.onboard，行为与抽离前 OnboardGuide.vue 里的这一段一致。
 */
const o = computed(() => state.onboard)
/** 'auto' = 选的是自动找到的那个；'manual' = 手动填的 */
const mode = computed(() => onboardMode())

const same = (a, b) => String(a || '').toLowerCase() === String(b || '').toLowerCase()

/** 手动一改，选中的来源就从「自动」变成「手动」，界面上的标记要立刻跟着走 */
function onManualInput(e) {
  o.value.manual = e.target.value
}

/** Steamworks SDK 只能从后台下（要登录），没有匿名直链 */
const openSdkDownload = () =>
  window.api.shell.openExternal('https://partner.steamgames.com/downloads/list')

async function pickAndApply() {
  const r = await onboardPickFolder()
  if (r?.ok && r.path) await onboardApplySdk(r.path)
}

function useCandidate(c) {
  o.value.manual = c.root
  onboardApplySdk(c.root)
}
</script>

<template>
  <!-- ── 1 SDK 路径 ── -->
  <div class="flex items-center gap-3">
    <h2 class="text-title font-semibold m-0">{{ t('SteamSDK 路径') }}</h2>
    <button
      class="ml-auto btn px-3 "
      :disabled="o.busy"
      v-tip="t('重新扫一遍常见位置')"
      @click="onboardDetect"
    >
      <RefreshCw :size="13" class="mr-1.5" :class="o.busy ? 'animate-spin' : ''" />
      {{ o.busy ? t('正在找…') : t('重新识别') }}
    </button>
  </div>

  <div
    v-if="o.candidates.length"
    class="mt-3.5 flex flex-col gap-1.5 rounded-card border p-3 transition-colors"
    :class="
      mode === 'auto'
        ? 'border-accent/45 bg-accent/5'
        : 'border-line bg-transparent'
    "
  >
    <div class="flex items-center gap-2">
      <span class="text-micro tracking-wider text-faint uppercase">{{ t('自动找到的') }}</span>
      <span v-if="mode === 'auto'" class="pill pill-ok">{{ t('✓ 用的是这个') }}</span>
    </div>
    <button
      v-for="c in o.candidates"
      :key="c.root"
      class="flex items-center gap-2.5 px-3 h-11 rounded-card border text-left transition-colors cursor-pointer"
      :class="
        same(o.manual, c.root)
          ? 'border-accent/50 bg-accent/8'
          : 'border-line bg-surface hover:border-rule'
      "
      @click="useCandidate(c)"
    >
      <Check v-if="same(o.manual, c.root)" :size="14" class="shrink-0 text-accent" />
      <span class="font-mono text-label text-ink break-all text-left">{{ c.root }}</span>
      <span v-if="c.hasSteamcmd" class="pill pill-ok ml-auto shrink-0">{{ t('有 steamcmd') }}</span>
      <span v-else class="pill pill-warn ml-auto shrink-0">{{ t('缺 steamcmd') }}</span>
    </button>
  </div>

  <!-- 自动找到可用的 SDK 时不需要手动指定；没找到、或找到的都缺 steamcmd 才露出来 -->
  <div
    v-if="!o.candidates.length || !o.candidates.some((c) => c.hasSteamcmd)"
    class="mt-4 flex flex-col gap-2 rounded-card border p-3 transition-colors"
    :class="
      mode === 'manual'
        ? 'border-accent/45 bg-accent/5'
        : 'border-line bg-transparent'
    "
  >
    <div class="flex items-center gap-2">
      <span class="text-micro tracking-wider text-faint uppercase">{{ t('手动指定') }}</span>
      <span v-if="mode === 'manual'" class="pill pill-ok">{{ t('✓ 用的是这个') }}</span>
    </div>
    <div class="flex gap-2">
      <input
        :value="o.manual"
        placeholder="D:\SteamSDK"
        class="flex-1 h-9 px-3 rounded-input bg-surface border text-body font-mono outline-none focus:border-accent/50 placeholder:text-faint"
        :class="mode === 'manual' ? 'border-accent/50' : 'border-line'"
        @input="onManualInput"
      />
      <button class="btn" @click="pickAndApply">{{ t('选择…') }}</button>
    </div>
  </div>

  <!-- 还没有 SDK 的人大概率就卡在这一步，给个直达入口 -->
  <div class="mt-3">
    <button
      class="btn px-3 "
      v-tip="t('打开 Steamworks 官方下载页。要登录有该 App 权限的 Steamworks 账号，没有匿名直链')"
      @click="openSdkDownload"
    >
      <Download :size="13" class="mr-1.5" /> {{ t('下载 Steamworks SDK') }}
    </button>
  </div>
</template>
