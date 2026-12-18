<script setup>
import { ref, watch, nextTick, computed, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import {
  state,
  cancelRun,
  answerPrompt,
  saveApp,
  submitGuardCode,
  cancelGuardPrompt,
  openBuildsDialog
} from '../store.js'
import { fmtClock } from '../format.js'
import { Check, TriangleAlert, ShieldAlert, LoaderCircle, Terminal } from '../icons.js'
import EmptyState from './EmptyState.vue'
import { t } from '../i18n/index.js'

const verbose = computed(() => !!state.detail?.verbose)
const verboseBusy = ref(false)

/** verbose 是写进 app vdf 的一个开关：打开后 steamcmd 会打印每个文件，日志会长很多 */
async function toggleVerbose() {
  verboseBusy.value = true
  try {
    await saveApp({ verbose: !verbose.value })
  } finally {
    verboseBusy.value = false
  }
}

const bodyEl = ref(null)
const autoScroll = ref(true)
const promptValue = ref('')
const promptEl = ref(null)
let animated = 0
let now = ref(Date.now())
let ticker = null

/** 只有正在运行的那个 App 的构建输出才显示运行态；切到别的 App 只看它自己的日志 */
const runningHere = computed(
  () => !!state.running && state.runTarget?.dirName === state.selectedDir
)
const promptHere = computed(() => !!state.prompt && runningHere.value)
const guardHere = computed(
  () =>
    !!state.askGuard &&
    state.askGuard.dirName === state.selectedDir &&
    !state.running
)

/* ---- 新行入场：只给「这次新增的」做动画，不重跑整屏 ---- */
watch(
  () => state.logs.length,
  async () => {
    await nextTick()
    const el = bodyEl.value
    if (!el) return
    const kids = Array.from(el.children)
    if (kids.length < animated) animated = 0 // 被清空过
    const fresh = kids.slice(animated)
    animated = kids.length
    if (!fresh.length) return
    gsap.fromTo(
      fresh.slice(-30),
      { opacity: 0, x: -8 },
      { opacity: 1, x: 0, duration: 0.22, ease: 'power2.out', stagger: 0.012, clearProps: 'transform' }
    )
    if (autoScroll.value) el.scrollTop = el.scrollHeight
  }
)

watch(
  runningHere,
  (r) => {
    if (r) {
      clearInterval(ticker)
      now.value = Date.now()
      ticker = setInterval(() => (now.value = Date.now()), 500)
    } else {
      clearInterval(ticker)
      ticker = null
    }
  },
  { immediate: true }
)

onMounted(() => {
  const el = bodyEl.value
  if (el) el.scrollTop = el.scrollHeight
})

onUnmounted(() => {
  clearInterval(ticker)
  ticker = null
})

function onScroll() {
  const el = bodyEl.value
  if (!el) return
  autoScroll.value = el.scrollHeight - el.scrollTop - el.clientHeight < 40
}

async function copyAll() {
  const text = state.logs.map((l) => `[${fmtClock(l.t)}] ${l.line}`).join('\n')
  await navigator.clipboard.writeText(text)
}

async function submitPrompt() {
  const v = promptValue.value
  if (!v) return
  promptValue.value = ''
  await answerPrompt(v)
}

/* ---- 构建失败在「要 Steam Guard 验证码」上时补一个码 ---- */
const guardValue = ref('')
const guardEl = ref(null)

async function submitGuard() {
  const v = guardValue.value.trim()
  if (!v) return
  guardValue.value = ''
  await submitGuardCode(v)
}

watch(
  guardHere,
  async (g) => {
    if (g) {
      await nextTick()
      guardEl.value?.focus()
    }
  },
  { immediate: true }
)

/** 上传结果横幅只属于跑这次上传的 App，切到别的 App 不显示 */
const uploaded = computed(() => {
  const u = state.uploaded
  if (!u) return null
  if (u.dirName && u.dirName !== state.selectedDir) return null
  return u
})

const uploadSummary = computed(() => {
  const u = uploaded.value
  if (!u) return null
  if (u.status === 'not-live') {
    return {
      tone: 'ok',
      text: t('上传成功，未设置上线分支（BuildID {id}）。', { id: u.buildId || '' }),
      canGoLive: false
    }
  }
  if (u.status === 'live-failed') {
    return {
      tone: 'warn',
      text: t('上传成功，但「{branch}」分支尚未指向这次构建（BuildID {id}）。', {
        branch: u.branch || '',
        id: u.buildId || ''
      }),
      canGoLive: true
    }
  }
  return {
    tone: 'ok',
    text: t('上传成功，已自动上线到「{branch}」分支（BuildID {id}）。', {
      branch: u.branch || '',
      id: u.buildId || ''
    }),
    canGoLive: false
  }
})

watch(
  promptHere,
  async (p) => {
    if (p && state.prompt?.kind !== 'mobile-confirm') {
      await nextTick()
      promptEl.value?.focus()
    }
  },
  { immediate: true }
)

const elapsed = computed(() => {
  const start = Number(state.runStartedAt) || 0
  if (!start || !runningHere.value) return ''
  const s = Math.max(0, Math.floor((now.value - start) / 1000))
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
})

const exitTone = computed(() => {
  if (!state.lastExit) return null
  return state.lastExit.code === 0 ? 'ok' : 'bad'
})
</script>

<template>
  <!-- 高度跟着左列（Depot + 分支）走，底边齐平。
       日志多了在框里滚（min-h-0 让 flex 子项能被压缩），不会把整页撑高 -->
  <section class="card overflow-hidden flex flex-col min-h-0 min-w-0" v-reveal="{ delay: 0.08 }">
    <div v-if="runningHere" class="scanline" />

    <header class="px-5 py-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-b border-line shrink-0">
      <h2 class="font-semibold tracking-tight m-0 shrink-0 whitespace-nowrap">{{ t('构建输出') }}</h2>

      <span v-if="runningHere" class="pill pill-warn">
        <span class="w-1.5 h-1.5 rounded-full bg-amber animate-pulse" />
        {{ state.runKind === 'check' ? t('检查配置中') : state.runPreview ? t('预览中') : t('上传中') }} · {{ elapsed }}
      </span>
      <span v-else-if="state.lastExit" class="pill" :class="exitTone === 'ok' ? 'pill-ok' : 'pill-bad'">
        {{ t('退出码 {code}', { code: state.lastExit.code }) }}
      </span>

      <!-- 右侧控件整体靠右；放不下时整组折到下一行并在组内继续折行，不会只剩一个按钮掉到下一行左边 -->
      <div class="ml-auto min-w-0 flex flex-wrap items-center justify-end gap-x-2.5 gap-y-1.5">
        <label
          class="flex items-center gap-1.5 text-label text-faint cursor-pointer select-none shrink-0 whitespace-nowrap"
          v-tip="t('打开后 steamcmd 会逐个文件打印，日志会长很多 —— 排查「到底传了哪些文件」时才需要')"
        >
          <input
            type="checkbox"
            :checked="verbose"
            :disabled="verboseBusy || !state.detail"
            class="accent-accent"
            @change="toggleVerbose"
          />
          {{ t('详细日志') }}
        </label>

        <label class="flex items-center gap-1.5 text-label text-faint cursor-pointer select-none shrink-0 whitespace-nowrap">
          <input type="checkbox" v-model="autoScroll" class="accent-accent" />
          {{ t('自动滚动') }}
        </label>

        <div class="flex items-center gap-2 shrink-0">
          <button class="btn btn-sm px-2.5  no-drag" :disabled="!state.logs.length" @click="copyAll">
            {{ t('复制') }}
          </button>
          <button v-if="runningHere" class="btn btn-danger btn-sm px-2.5  no-drag" @click="cancelRun">
            {{ t('中止') }}
          </button>
        </div>
      </div>
    </header>

    <!-- 需要用户输入（密码 / Steam Guard） -->
    <Transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-150"
      leave-to-class="opacity-0"
    >
      <div
        v-if="promptHere"
        class="px-5 py-2.5 border-b border-amber/24 bg-amber/6 flex items-center gap-3 shrink-0"
      >
        <TriangleAlert :size="16" :stroke-width="1.9" class="text-amber shrink-0" />
        <span class="text-body text-amber">{{ state.prompt.hint }}</span>
        <!-- 手机确认那条不用输任何东西，去手机上点就行 —— 别摆一个让人以为要打字的框 -->
        <template v-if="state.prompt.kind === 'mobile-confirm'">
          <LoaderCircle :size="15" class="text-amber shrink-0 drop-spin" />
          <span class="text-label text-faint">{{ t('等你在手机上点确认…（盾牌图标 → 确认登录）') }}</span>
        </template>
        <template v-else-if="state.prompt.kind === 'guard-notice'">
          <!-- 只是通知：构建过程中补不了码，真正的补码入口在失败后的「带验证码重试」 -->
        </template>
        <template v-else>
          <input
            ref="promptEl"
            v-model="promptValue"
            :type="state.prompt.kind === 'password' ? 'password' : 'text'"
            class="flex-1 max-w-80 h-9 px-3 rounded-input bg-surface border border-line text-body outline-none focus:border-amber/50"
            :placeholder="t('输入后回车')"
            @keydown.enter="submitPrompt"
          />
          <button class="btn no-drag" @click="submitPrompt">{{ t('提交') }}</button>
        </template>
      </div>
    </Transition>

    <!-- 构建因为缺 Steam Guard 验证码失败：补一个码就能接着跑，不用重敲密码 -->
    <Transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-150"
      leave-to-class="opacity-0"
    >
      <div
        v-if="guardHere"
        class="px-5 py-2.5 border-b border-amber/24 bg-amber/6 flex items-center gap-3 shrink-0 flex-wrap"
      >
        <ShieldAlert :size="16" :stroke-width="1.9" class="text-amber shrink-0" />
        <span class="text-body text-amber">
          {{ t('Steam 要 Steam Guard 验证码 —— 手机 Steam App 的「Steam 令牌」页或邮件里的那串码') }}
        </span>
        <input
          ref="guardEl"
          v-model="guardValue"
          class="w-[150px] h-9 px-3 rounded-input bg-surface border border-line text-body tracking-[0.18em] num outline-none focus:border-amber/50"
          :placeholder="t('验证码')"
          autocomplete="one-time-code"
          @keydown.enter="submitGuard"
        />
        <button class="btn no-drag" @click="submitGuard">{{ t('带验证码重试') }}</button>
        <button class="btn no-drag" @click="cancelGuardPrompt">{{ t('取消') }}</button>
      </div>
    </Transition>

    <!-- 上传结果：自动上线成功 / 未设置分支 / 自动上线未生效 -->
    <Transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-150"
      leave-to-class="opacity-0"
    >
      <div
        v-if="uploadSummary"
        class="px-5 py-2.5 border-b flex flex-wrap items-center gap-x-3 gap-y-2 shrink-0"
        :class="
          uploadSummary.tone === 'ok'
            ? 'border-success/25 bg-success/[0.06]'
            : 'border-amber/25 bg-amber/6'
        "
      >
        <Check
          v-if="uploadSummary.tone === 'ok'"
          :size="16"
          :stroke-width="2.4"
          class="text-success shrink-0"
        />
        <TriangleAlert v-else :size="16" :stroke-width="1.9" class="text-amber shrink-0" />
        <span
          class="text-body min-w-0 flex-1 basis-[220px]"
          :class="uploadSummary.tone === 'ok' ? 'text-success' : 'text-amber'"
        >
          {{ uploadSummary.text }}
        </span>
        <div class="ml-auto flex items-center gap-2 shrink-0">
          <button
            v-if="uploadSummary.canGoLive"
            class="btn no-drag shrink-0"
            @click="openBuildsDialog(uploaded?.buildId || '')"
          >
            {{ t('上线') }}
          </button>
          <button class="btn no-drag shrink-0" @click="state.uploaded = null">{{ t('知道了') }}</button>
        </div>
      </div>
    </Transition>

    <div
      ref="bodyEl"
      class="flex-1 min-h-0 overflow-y-auto scroll-thin px-5 py-3 bg-console select-text"
      role="log"
      :aria-label="t('构建输出')"
      @scroll="onScroll"
    >
      <div v-for="(l, i) in state.logs" :key="i" class="log-line">
        <span class="log-ts">{{ fmtClock(l.t) }}</span>
        <span :class="`log-${l.stream}`">{{ l.line }}</span>
      </div>

      <div v-if="!state.logs.length" class="h-full grid place-items-center">
        <EmptyState :icon="Terminal" :icon-size="32" />
      </div>
    </div>
  </section>
</template>
