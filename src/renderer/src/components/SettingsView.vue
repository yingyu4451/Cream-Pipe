<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { Download, Wrench, Minus, Plus, FolderOpen, ChevronDown } from '../icons.js'
import {
  state,
  rescan,
  checkUpdateNow,
  zoomStep,
  setZoomPercent,
  refreshScriptUpdate,
  toast
} from '../store.js'
import { LOCALES, langLabel, languagePref, setLanguagePref, t } from '../i18n/index.js'
import SettingsLoginCard from './SettingsLoginCard.vue'
import SettingsApiKeyCard from './SettingsApiKeyCard.vue'
import SettingsAboutCard from './SettingsAboutCard.vue'

/** 语言下拉框：值就是 settings.language 里存的偏好；语言名称用它自己的写法 */
const languageChoice = computed({
  get: () => languagePref.value,
  set: (value) => {
    void chooseLanguage(value)
  }
})

async function chooseLanguage(value) {
  if (languagePref.value === value) return
  // 先换界面，再落盘：切换是纯前端的事，等 IPC 回来会有一下卡顿
  setLanguagePref(value)
  const res = await window.api.settings.save({ language: value }).catch(() => null)
  if (res?.ok) state.settings = { ...state.settings, language: value }
  // 错误提示是主进程按当时的语言翻好的字符串；换了语言重新拉一次，别停在旧语言
  if (state.update?.error) void checkUpdateNow(true)
}

/** 当前界面缩放百分比 */
const zoomPct = computed(() => Math.round((Number(state.zoom) || 1) * 100))

/** 输入框草稿：跟随实际缩放回填，失焦/回车才提交 */
const zoomText = ref(String(zoomPct.value))
watch(zoomPct, (p) => { zoomText.value = String(p) })

async function commitZoomText() {
  const raw = Number.parseInt(String(zoomText.value).replace(/[^\d]/g, ''), 10)
  if (!Number.isFinite(raw)) {
    zoomText.value = String(zoomPct.value)
    return
  }
  await setZoomPercent(raw)
  zoomText.value = String(zoomPct.value)
}

/** 官方 SDK 下载页。要 Steamworks 账号登录（就是上传构建那个），没有匿名直链 */
const SDK_DOWNLOAD = 'https://partner.steamgames.com/downloads/list'

const sdkDraft = ref('')
const buildsDraft = ref('')
const savingBuilds = ref(false)
const saving = ref(false)

onMounted(() => {
  sdkDraft.value = state.settings?.sdkRoot || ''
  buildsDraft.value = state.settings?.buildsRoot || ''
})

const checks = computed(() => {
  const s = state.sdk || {}
  return [
    { label: 'SDK 根目录', ok: s.sdkRootExists, path: s.sdkRoot }, // i18n-ignore label 是 key，模板里 t(c.label)
    { label: 'ContentBuilder', ok: s.contentBuilderExists, path: s.contentBuilder },
    { label: 'scripts 目录', ok: s.scriptsDirExists, path: s.scriptsDir }, // i18n-ignore label 是 key，模板里 t(c.label)
    { label: s.steamcmdName || 'steamcmd.exe', ok: s.steamcmdExists, path: s.steamcmd },
    { label: s.buildScriptName || 'build.ps1', ok: s.buildScriptExists, path: s.buildScript },
    { label: s.checkScriptName || 'check.ps1', ok: s.checkScriptExists, path: s.checkScript },
    { label: 'output 目录', ok: s.outputDirExists, path: s.outputDir } // i18n-ignore label 是 key，模板里 t(c.label)
  ]
})

/* ---- 构建脚本 ----
 * build.ps1 / check.ps1 是工具自带的（官方 SDK 里没有这两文件）。启动和换 SDK 路径时
 * 主进程会自动补；补不上、或者 SDK 里那份和自带版本不一样时，这里给一颗写回的按钮。 */
const installingScripts = ref(false)
const scriptMsg = ref(null)
const scriptPair = computed(() => {
  const s = state.sdk || {}
  return `${s.buildScriptName || 'build.ps1'} / ${s.checkScriptName || 'check.ps1'}`
})

const scriptState = computed(() => {
  const s = state.sdk || {}
  const missing = s.missingScripts || []
  const stale = s.staleScripts || []
  const cbOk = !!s.contentBuilderExists
  // 安装包里没有自带脚本（或者两份不全）时别给一颗点不动的按钮，直接说清楚要重装。
  const bundled = s.scriptsBundled !== false
  const canInstall = cbOk && bundled
  return {
    missing,
    stale,
    canInstall,
    // ContentBuilder 都没有的时候是「SDK 路径不对」，不是脚本的问题，不显示这一行
    show: cbOk && (missing.length > 0 || stale.length > 0),
    hint: !bundled
      ? t('这个安装包不完整（缺自带的 {files}）—— 重新装一次工具', { files: scriptPair.value })
      : missing.length
        ? t('{files} 没写进去', { files: missing.join(' / ') })
        : t('脚本和工具自带的版本不一致'),
    hintClass: !bundled || missing.length ? 'text-danger' : 'text-amber'
  }
})

async function repairScripts() {
  installingScripts.value = true
  scriptMsg.value = null
  try {
    const res = await window.api.sdk.installScripts()
    if (res?.status) state.sdk = res.status
    if (!res?.ok) {
      scriptMsg.value = { text: res?.error || t('写入失败'), tone: 'bad' }
      return
    }
    const n = (res.written || []).length
    scriptMsg.value = { text: n ? t('已写入 {n} 个脚本', { n }) : t('脚本已是最新'), tone: 'ok' }
    // 顶栏那条「构建脚本需更新」跟着收起来
    await refreshScriptUpdate()
    // 状态刷新后这一行会收起来，成功提示自己留 4 秒，别让按钮点完就「无影无踪」
    setTimeout(() => (scriptMsg.value = null), 4000)
  } catch (e) {
    scriptMsg.value = { text: e.message, tone: 'bad' }
  } finally {
    installingScripts.value = false
  }
}

function flash(text, tone = 'ok') {
  // 之前写进局部 message，但模板从来没有渲染它，提示等于丢了；统一走全局 toast
  toast(text, tone === 'bad' ? 'bad' : 'ok')
}

async function reloadSettings() {
  const s = await window.api.settings.get()
  state.settings = s.settings
  buildsDraft.value = s.settings?.buildsRoot || ''
  state.hasPassword = s.hasPassword
  state.encryptionAvailable = s.encryptionAvailable
  state.sdk = await window.api.sdk.status()
  await refreshScriptUpdate()
}

async function pick() {
  const res = await window.api.settings.pickFolder(sdkDraft.value)
  if (res.ok) sdkDraft.value = res.path
}

async function savePaths() {
  saving.value = true
  try {
    await window.api.settings.save({ sdkRoot: sdkDraft.value.trim() })
    await reloadSettings()
    await rescan()
    flash(t('路径已保存，检查已刷新'))
  } finally {
    saving.value = false
  }
}

async function pickBuilds() {
  const res = await window.api.settings.pickFolder(buildsDraft.value || '')
  if (res.ok) buildsDraft.value = res.path
}

async function saveBuilds() {
  const dir = buildsDraft.value.trim()
  if (!dir) return flash(t('默认项目文件夹不能为空'), 'bad')
  savingBuilds.value = true
  try {
    await window.api.settings.save({ buildsRoot: dir })
    await reloadSettings()
    flash(t('默认项目文件夹已保存'))
  } finally {
    savingBuilds.value = false
  }
}

/* ---- 工具自身的更新 ---- */

const isWeb = window.api.isWeb === true

function openExternal(url) {
  window.api.shell.openExternal(url)
}

/** 打开 SDK 里的构建目录（tools\ContentBuilder） */
async function openContentBuilder() {
  const p = state.sdk?.contentBuilder
  if (!p) return
  const r = await window.api.shell.openPath(p)
  if (!r?.ok) state.toast = { text: r?.error || t('打不开构建目录'), tone: 'bad' }
}
</script>

<template>
  <div class="p-5 max-w-300">
    <!-- 双栏至少要 1400px：再窄时每栏装不下长语言的一行按钮（登录/密钥），改单栏更稳 -->
    <div class="grid grid-cols-1 min-[1400px]:grid-cols-2 gap-4 items-start">

      <!-- 左栏：路径 + 凭据 -->
      <div class="flex flex-col gap-4 min-w-0">
        <!-- 路径 -->
        <section class="card p-5" v-reveal>
          <h2 class="font-semibold m-0">{{ t('SDK 路径') }}</h2>

          <div class="mt-3.5 flex gap-2">
            <input
              v-model="sdkDraft"
              class="flex-1 h-9 px-3 rounded-input bg-surface border border-line text-body font-mono outline-none focus:border-accent/45"
              placeholder="D:\SteamSDK"
            />
            <button class="btn no-drag" @click="pick">{{ t('选择…') }}</button>
            <button class="btn btn-primary no-drag" :disabled="saving" @click="savePaths">{{ t('保存') }}</button>
          </div>

          <div class="mt-2 flex items-center gap-2 flex-wrap">
            <button
              class="btn btn-sm px-2.5  no-drag"
              v-tip="t('打开 Steamworks 官方下载页。要登录有该 App 权限的 Steamworks 账号，没有匿名直链')"
              @click="openExternal(SDK_DOWNLOAD)"
            >
              <Download :size="13" class="mr-1.5" /> {{ t('下载 Steamworks SDK') }}
            </button>
            <button
              class="btn btn-sm px-2.5  no-drag"
              :disabled="!state.sdk?.contentBuilderExists"
              v-tip="
                state.sdk?.contentBuilderExists
                  ? t('在资源管理器里打开构建目录：{path}', { path: state.sdk.contentBuilder })
                  : t('还没检测到构建目录，先把上面的 SDK 路径指到解压后的 SteamSDK')
              "
              @click="openContentBuilder"
            >
              <FolderOpen :size="13" class="mr-1.5" /> {{ t('构建目录') }}
            </button>
            <span v-if="!state.sdk?.sdkRootExists" class="text-micro text-amber">
              {{ t('还没装 SDK —— 下完解压到任意目录，再把上面的路径指过去') }}
            </span>
          </div>

          <div class="mt-4 grid grid-cols-[auto_auto_minmax(0,1fr)] items-start gap-x-2.5 gap-y-1.5 text-label">
            <template v-for="c in checks" :key="c.label">
              <span class="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" :class="c.ok ? 'bg-success' : 'bg-danger'" />
              <span class="whitespace-nowrap pt-0.5" :class="c.ok ? 'text-muted' : 'text-danger'">{{ t(c.label) }}</span>
              <span class="font-mono text-faint break-all min-w-0">{{ c.path }}</span>
            </template>
          </div>

          <!-- build.ps1 / check.ps1 是工具自带的（官方 SDK 里没有这两个文件）：缺了会自动补，
               补不上、或者 SDK 里那份跟自带版本不一样时，在这里一键写回。 -->
          <div v-if="scriptState.show || scriptMsg" class="mt-2.5 flex items-center gap-2 flex-wrap">
            <button
              v-if="scriptState.show && scriptState.canInstall"
              class="btn btn-sm px-2.5  no-drag"
              :disabled="installingScripts"
              v-tip="t('把工具自带的 build.ps1 / check.ps1 写进 SDK 的 tools\\ContentBuilder（内容一样的不重写）')"
              @click="repairScripts"
            >
              <Wrench :size="13" class="mr-1.5" />
              {{ installingScripts ? t('写入中…') : t('安装/修复脚本') }}
            </button>
            <span
              v-if="scriptMsg"
              class="text-micro"
              :class="scriptMsg.tone === 'bad' ? 'text-danger' : 'text-success'"
            >
              {{ scriptMsg.text }}
            </span>
            <span v-else class="text-micro" :class="scriptState.hintClass">{{ scriptState.hint }}</span>
          </div>
        </section>

        <!-- 项目文件夹默认创建位置（新建 App 时的默认父目录） -->
        <section class="card p-5" v-reveal="{ delay: 0.02 }">
          <h2 class="font-semibold m-0">{{ t('项目文件夹默认创建位置') }}</h2>
          <div class="mt-3.5 flex gap-2">
            <input
              v-model="buildsDraft"
              class="flex-1 h-9 px-3 rounded-input bg-surface border border-line text-body font-mono outline-none focus:border-accent/45"
              placeholder="D:\SteamBuilds"
            />
            <button class="btn no-drag" @click="pickBuilds">{{ t('选择…') }}</button>
            <button
              class="btn btn-primary no-drag"
              :disabled="savingBuilds || !buildsDraft.trim()"
              @click="saveBuilds"
            >
              {{ t('保存') }}
            </button>
          </div>
        </section>

        <!-- 凭据 -->
        <SettingsLoginCard :is-web="isWeb" :reload="reloadSettings" v-model:saving="saving" />

      </div>

      <!-- 右栏：Web API 密钥 + 关于 -->
      <div class="flex flex-col gap-4 min-w-0">
        <!-- Steamworks Web API -->
        <SettingsApiKeyCard />

        <!-- 界面语言 -->
        <section class="card p-5" v-reveal="{ delay: 0.065 }">
          <div class="flex items-center gap-2 flex-wrap">
            <h2 class="font-semibold m-0">{{ t('界面语言') }}</h2>
            <span v-if="languagePref === 'auto'" class="text-micro text-faint">
              {{ t('跟随系统 → {name}', { name: langLabel }) }}
            </span>
          </div>
          <div class="relative mt-3">
            <select
              v-model="languageChoice"
              class="lang-select no-drag"
              :aria-label="t('界面语言')"
            >
              <option value="auto">{{ t('跟随系统') }}</option>
              <option v-for="item in LOCALES" :key="item.code" :value="item.code">
                {{ item.label }}
              </option>
            </select>
            <ChevronDown :size="16" :stroke-width="2" class="lang-select-chevron" aria-hidden="true" />
          </div>
        </section>

        <!-- 界面缩放 -->
        <section class="card p-5" v-reveal="{ delay: 0.07 }">
          <h2 class="font-semibold m-0">{{ t('界面缩放') }}</h2>
          <div class="mt-3 flex items-center gap-2">
            <button
              class="btn btn-square no-drag w-9"
              :aria-label="t('缩小 5%')"
              v-tip="t('缩小 5%')"
              :disabled="zoomPct <= 80"
              @click="zoomStep(-1)"
            >
              <Minus :size="18" :stroke-width="2.2" />
            </button>
            <label class="relative inline-flex items-center">
              <input
                v-model="zoomText"
                class="zoom-input text-center text-body num text-ink"
                inputmode="numeric"
                :aria-label="t('界面缩放百分比')"
                @keydown.enter.prevent="commitZoomText"
                @blur="commitZoomText"
              />
              <span class="absolute right-2 text-label text-faint pointer-events-none">%</span>
            </label>
            <button
              class="btn btn-square no-drag w-9"
              :aria-label="t('放大 5%')"
              v-tip="t('放大 5%')"
              :disabled="zoomPct >= 150"
              @click="zoomStep(1)"
            >
              <Plus :size="18" :stroke-width="2.2" />
            </button>
          </div>
        </section>

        <!-- 关于 & 更新 -->
        <SettingsAboutCard :is-web="isWeb" />
      </div>
    </div>
  </div>

</template>
