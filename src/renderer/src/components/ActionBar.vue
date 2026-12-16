<script setup>
import { computed, ref, reactive, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import {
  state,
  runCheck,
  runBuild,
  cancelRun,
  selectedApp,
  submitPassword,
  cancelPasswordPrompt,
  clearVerify,
  runPreflight,
  clearPreflight,
  openClearAchievements,
  openBuildsDialog
} from '../store.js'
import { t } from '../i18n/index.js'
import { CheckCircle2, Eye, FileCheck, FileCog, Lock, Rocket, SquareArrowOutUpRight, TrophyOff, Upload } from '../icons.js'

const confirming = ref(false)
const pwDraft = ref('')
const pwRemember = ref(true)
let timer = null
let confirmAt = 0

function submitPw() {
  const v = pwDraft.value
  if (!v) return
  pwDraft.value = ''
  submitPassword(v, { remember: pwRemember.value })
}

const appId = computed(() => state.detail?.appId || selectedApp.value?.appId)
const disabled = computed(() => state.running || !state.detail || !!state.detail.error)

function reset() {
  confirming.value = false
  clearTimeout(timer)
}

function doCheck() {
  reset()
  runCheck()
}

function doPreview() {
  reset()
  runBuild({ preview: true })
}

/** 正式上传要点两次，避免手滑把开发版推到线上 */function doLive() {
  if (!confirming.value) {
    confirming.value = true
    confirmAt = Date.now()
    timer = setTimeout(() => (confirming.value = false), 4500)
    return
  }
  // 双击的第二次 click 不算“确认”
  if (Date.now() - confirmAt < 350) return
  reset()
  runBuild({ preview: false })
}

onBeforeUnmount(() => {
  clearTimeout(timer)
  window.removeEventListener('resize', reanchor)
})

async function openExternal(url) {
  await window.api.shell.openExternal(url)
}

const partner = (seg) => `https://partner.steamgames.com/apps/${seg}/${appId.value}`
/* ---- 检查文件 ---- */

const pf = computed(() => state.preflight.data || null)
const pfTone = computed(() => {
  if (!pf.value) return ''
  if (pf.value.errors) return 'text-danger'
  if (pf.value.warns) return 'text-amber'
  return 'text-accent'
})

/* ---- 浮层锚点 ----
 * 浮层挂在工具条这一层（绝对定位，不占布局），所以默认只能贴工具条的左右边。
 * 想让面板正对着点它的那个按钮，就得自己算一下按钮相对工具条的横向位置。
 */
const barEl = ref(null)
const anchors = reactive({ pf: {}, pwd: {} })
/** 各浮层的实际宽度：宽面板是 880，密码框是 620 —— 之前统一用 620 算，
 * 结果宽面板会从右边溢出窗口（连「收起」都看不见）。 */
const POP_W = { pwd: 620, pf: 880 }

function anchorTo(key, el) {
  const bar = barEl.value
  const btn = el || bar?.querySelector(`[data-pop="${key}"]`)
  if (!bar || !btn) return
  const b = bar.getBoundingClientRect()
  const r = btn.getBoundingClientRect()
  const w = Math.min(POP_W[key] || 620, b.width)
  // 左边对齐按钮，但必须夹在工具条内 —— 右边放不下就整体左移
  const left = Math.max(0, Math.min(Math.round(r.left - b.left), Math.round(b.width - w)))
  anchors[key] = { left: `${left}px`, right: 'auto' }
}

function reanchor() {
  if (state.askPassword) anchorTo('pwd')
  if (state.preflight.busy || state.preflight.error || state.preflight.data) anchorTo('pf')
}
onMounted(() => window.addEventListener('resize', reanchor))
watch(
  () => state.askPassword,
  (v) => {
    if (!v) return
    clearVerify()
    clearPreflight()
    nextTick(() => anchorTo('pwd'))
  }
)

/* 切 App 时把「检查文件」面板收掉 —— 内容是上一个 App 的，留在屏幕上就是张冠李戴。 */
watch(
  () => [state.preflight.data, state.preflight.busy],
  () => nextTick(reanchor)
)
</script>

<template>
  <div ref="barEl" class="card p-3 flex items-center gap-2 flex-wrap min-w-0 relative" v-reveal="{ delay: 0.02 }">
    <button
      class="btn no-drag"
      :disabled="disabled"
      v-tip="t('检查配置：跑 check.ps1，核对 vdf 里的 AppID / DepotID / 内容目录 / 排除规则，以及 depot 脚本之间对不对得上。不看实际文件。')"
      @click="doCheck"
    >
      <FileCog :size="16" :stroke-width="1.9" />
      {{ t('检查配置') }}
    </button>

    <button
      class="btn no-drag"
      :disabled="disabled || state.preflight.busy || !state.detail?.depots?.length"
      data-pop="pf"
      v-tip="t('检查文件：只检查当前选中的这个 Depot，扫一遍它真正会被上传的文件，找非法字符、超长路径、大小写冲突、符号链接、macOS 的 .app 包。每个 Depot 单独检查、单独记状态。')"
      :aria-expanded="state.preflight.busy || !!state.preflight.error || !!pf"
      aria-controls="pop-preflight"
      @click="(e) => { clearVerify(); anchorTo('pf', e.currentTarget); runPreflight(undefined, state.activeDepot) }"
    >
          <FileCheck :size="16" :stroke-width="1.8" />
      {{ state.preflight.busy ? t('检查中…') : t('检查文件') }}
    </button>

    <div class="w-[1.5px] h-6 rounded-full bg-muted/35 mx-1.5 shrink-0" aria-hidden="true" />

    <button class="btn no-drag" :disabled="disabled" @click="doPreview">
      <Eye :size="16" :stroke-width="1.8" />
      {{ t('预览上传') }}
    </button>

    <button
      class="btn no-drag"
      :class="confirming ? 'btn-danger' : 'btn-primary'"
      :disabled="disabled"
      data-pop="pwd"
      @click="doLive"
    >
      <Upload :size="16" :stroke-width="2.2" />
      {{ confirming ? t('再点一次确认上传') : t('正式上传') }}
    </button>

    <Transition enter-active-class="transition duration-150" enter-from-class="opacity-0 scale-95">
      <button v-if="state.running" class="btn btn-danger no-drag" @click="cancelRun">
        <span class="w-2.5 h-2.5 rounded-sm bg-current" />
        {{ t('中止') }}
      </button>
    </Transition>

    <div class="w-[1.5px] h-6 rounded-full bg-muted/35 mx-1.5 shrink-0" aria-hidden="true" />

    <button
      class="btn no-drag"
      :disabled="!appId"
      v-tip="t('查看生成版本并上线 / 回滚')"
      @click="openBuildsDialog()"
    >
      <Rocket :size="15" :stroke-width="1.9" />
      {{ t('生成版本上线') }}
    </button>

    <button
      class="btn no-drag"
      :disabled="!appId"
      v-tip="t('在 Steamworks 后台打开这个 App 的生成版本页面')"
      @click="openExternal(partner('builds'))"
    >
      <SquareArrowOutUpRight :size="15" :stroke-width="1.9" />
      {{ t('查看生成版本') }}
    </button>

    <div class="flex-1" />

    <button
      class="btn no-drag"
      :disabled="!appId || state.running || !state.detail || !!state.detail.error || state.clearAchievements?.busy"
      v-tip="t('清空本机 Steam 账号在这个 App 下的全部成就（Steam 控制台执行，不联网、不需要密钥）')"
      @click="openClearAchievements()"
    >
          <TrophyOff :size="15" :stroke-width="1.9" />
      {{ t('清空成就') }}
    </button>

    <Transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0 -translate-y-1"
      leave-active-class="transition duration-150"
      leave-to-class="opacity-0"
    >
      <div
        v-if="state.askPassword"
        class="bar-pop rounded-card border border-amber/30 px-3 py-2.5"
        :style="anchors.pwd"
      >
        <div class="flex items-center gap-2 text-label text-amber">
          <Lock :size="16" :stroke-width="1.9" class="shrink-0" />
          {{ state.askPasswordError }}
        </div>

        <div class="mt-2.5 flex items-center gap-2 flex-wrap">
          <input
            v-model="pwDraft"
            type="password"
            autofocus
            :placeholder="t('Steam 账号密码')"
            class="flex-1 min-w-50 h-9 px-3 rounded-input bg-surface border border-line text-body outline-none focus:border-amber/50"
            @keydown.enter="submitPw"
          />
          <label class="flex items-center gap-1.5 text-label text-muted cursor-pointer select-none">
            <input type="checkbox" v-model="pwRemember" class="accent-accent" />
            {{ t('加密保存') }}
          </label>
          <button class="btn btn-primary no-drag" :disabled="!pwDraft" @click="submitPw">
            {{ state.askPassword.preview ? t('用这个密码空跑') : t('用这个密码上传') }}
          </button>
          <button class="btn no-drag" @click="cancelPasswordPrompt">{{ t('取消') }}</button>
        </div>
      </div>
    </Transition>

    <!-- 检查文件 -->
    <Transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0 -translate-y-1"
      leave-active-class="transition duration-150"
      leave-to-class="opacity-0"
    >
      <div
        v-if="state.preflight.busy || state.preflight.error || pf"
        id="pop-preflight"
        role="region"
        :aria-label="t('检查文件结果')"
        class="bar-pop bar-pop-wide rounded-card border px-3 py-2.5"
        :style="anchors.pf"
        :class="
          state.preflight.error
            ? 'border-amber/30'
            : 'border-line'
        "
      >
        <div class="flex items-center gap-2 flex-wrap">
          <span class="font-semibold text-label">{{ t('检查文件') }}</span>
          <span v-if="state.activeDepot" class="pill pill-idle text-micro">Depot {{ state.activeDepot }}</span>
          <span v-if="pf" class="text-micro" :class="pfTone">
            {{ t('{n} 个会拦住上传', { n: pf.errors }) }} · {{ t('{n} 个警告', { n: pf.warns }) }} · {{ t('{n} 条提示', { n: pf.infos }) }}
          </span>
          <span v-else-if="state.preflight.busy" class="text-micro text-faint">{{ t('正在扫这个 Depot 的文件…') }}</span>
          <button class="ml-auto btn btn-sm px-2.5  no-drag" @click="clearPreflight">{{ t('收起') }}</button>
        </div>

        <div v-if="state.preflight.error" class="mt-2 flex flex-col gap-1">
          <div class="text-label text-amber">{{ state.preflight.error }}</div>
          <div class="text-micro text-faint leading-relaxed">
            {{ t('先跑「检查配置」确认 vdf 和内容目录没问题；脚本的完整报错在底部「构建输出」里。') }}
          </div>
        </div>
        <div v-else-if="pf && !pf.problems.length" class="mt-2 flex items-center gap-2 text-label text-accent">
          <CheckCircle2 :size="16" :stroke-width="2" class="shrink-0" />
          {{ t('没有发现问题。') }}
        </div>
        <div v-else-if="pf" class="mt-2 flex flex-col gap-2">
          <div v-for="(p, i) in pf.problems" :key="i" class="flex items-start gap-2 min-w-0">
            <span
              class="pill shrink-0 mt-px"
              :class="p.level === 'error' ? 'pill-bad' : p.level === 'warn' ? 'pill-warn' : 'pill-idle'"
            >
              {{ p.level === 'error' ? t('拦住') : p.level === 'warn' ? t('警告') : t('提示') }}
            </span>
            <div class="min-w-0">
              <div class="text-label text-ink">{{ p.title }}</div>
              <div class="text-micro text-faint font-mono break-all whitespace-pre-line">{{ p.text }}</div>
              <div v-if="p.hint" class="text-micro text-muted">{{ p.hint }}</div>
            </div>
          </div>
        </div>
      </div>
    </Transition>

  </div>
</template>
