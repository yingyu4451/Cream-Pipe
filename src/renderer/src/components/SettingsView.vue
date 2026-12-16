<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { Download, ShieldOff, Wrench, Minus, Plus, LoaderCircle, Check, TriangleAlert, FolderOpen, ExternalLink, BookOpen, SquareArrowOutUpRight } from '@lucide/vue'
import {
  state,
  rescan,
  openLogin,
  openForget,
  testTypedLogin,
  checkUpdateNow,
  downloadUpdateNow,
  installUpdateNow,
  cancelUpdateDownload,
  openReleases,
  zoomStep,
  setZoomPercent,
  refreshScriptUpdate,
  refreshApiKeyState,
  toast
} from '../store.js'
import { lang, languagePref, setLanguagePref, t } from '../i18n/index.js'

/** 语言选择的三个按钮：中文/English 各写各的语言，「跟随系统」跟着界面走 */
const langOptions = computed(() => [
  { value: 'auto', label: t('跟随系统') },
  { value: 'zh', label: '中文' }, // i18n-ignore 语言自称，按自己的语言显示
  { value: 'en', label: 'English' }
])
/** 「跟随系统 → {name}」里的中文名：语言自称，不随界面语言翻成 Chinese */
const LANG_NAME_ZH = '中文' // i18n-ignore 语言自称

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
const accountDraft = ref('')
const passwordDraft = ref('')
const saving = ref(false)
const message = ref(null)
/* ---- 登录凭据：跟教程第三步一样，真的登一次，成功了才存 ----
 * 只把账号密码写进磁盘、不验证是没意义的 —— 密码打错了照样「已保存」，
 * 等到构建时才在 steamcmd 那边炸。 */
const loginPhase = ref('idle') // idle | checking | ok | fail
const loginResult = ref(null)
const guardCode = ref('')
const needGuard = computed(
  () => loginPhase.value === 'fail' && loginResult.value?.reason === 'steam-guard'
)
const mobileWaiting = computed(() => loginPhase.value === 'checking' && state.loginWait?.kind === 'mobile')
const loginMsg = computed(() => {
  if (loginPhase.value === 'checking') {
    return mobileWaiting.value
      ? t('等你在手机上点确认 —— 打开 Steam App，点「确认登录」')
      : t('正在用 steamcmd 登录，第一次要十几秒…')
  }
  const r = loginResult.value
  if (r && loginPhase.value !== 'idle') {
    if (r.ok && loginPhase.value === 'ok') {
      return r.passwordChecked ? t('登录验证通过，账号和密码已保存') : t('steamcmd 登录成功，账号已保存（本次没有校验密码，未保存密码）')
    }
    switch (r.reason) {
      case 'bad-password':
        return t('Steam 说密码不对（Invalid Password）——账号名不是邮箱，检查一下大小写')
      case 'steam-guard':
        return t('Steam 要一个 Steam Guard 验证码，填到上面后再点一次「登录 Steam」')
      case 'mobile-timeout':
        return t('等手机确认超时了 —— 在 Steam App 右下角盾牌里点「确认登录」后再试')
      case 'rate-limit':
        return t('Steam 暂时限制了登录尝试（Rate Limit），等几分钟再试')
      case 'no-steamcmd':
        return t('找不到 steamcmd.exe —— 先在上面把 SDK 路径配对')
      case 'no-account':
        return t('先填 Steam 账号名')
      default:
        return r.error || t('登录没成功，也没认出具体原因')
    }
  }
  return ''
})

async function verifyAndSave() {
  const acct = accountDraft.value.trim()
  if (!acct) return flash(t('先填 Steam 账号名'), 'bad')
  if (!passwordDraft.value.trim()) return flash(t('先填 Steam 密码'), 'bad')
  if (loginPhase.value === 'checking') return
  saving.value = true
  loginPhase.value = 'checking'
  loginResult.value = null
  try {
    const r = await testTypedLogin(acct, passwordDraft.value, guardCode.value)
    loginResult.value = r
    if (!r.ok) {
      guardCode.value = ''
      loginPhase.value = 'fail'
      return
    }
    await window.api.settings.save({ account: acct })
    let savedPassword = false
    // 只有这次真的走过 password: 提示（steamcmd 缺缓存凭据、实际校验了密码）才保存密码。
    // 用缓存令牌登录成功时密码根本没被读过，填错也“成功”—— 绝不能把它存下来或声称已验证。
    if (r.passwordChecked && passwordDraft.value) {
      const saved = await window.api.settings.setPassword(passwordDraft.value)
      if (!saved?.ok) {
        loginResult.value = { ...loginResult.value, ok: false, reason: 'save-password', error: saved?.error || t('密码没存上') }
        loginPhase.value = 'fail'
        return flash(saved?.error || t('密码没存上'), 'bad')
      }
      savedPassword = true
      passwordDraft.value = ''
      state.hasPassword = true
    } else if (!r.passwordChecked) {
      // 缓存令牌登录，密码没被校验 —— 草稿也清掉，免得看起来像已经保存
      passwordDraft.value = ''
    }
    loginPhase.value = 'ok'
    await reloadSettings()
    flash(
      savedPassword
        ? t('登录验证通过，账号和密码已保存')
        : t('steamcmd 登录成功，账号已保存（本次没有校验密码，未保存密码）')
    )
  } catch (e) {
    loginResult.value = { ok: false, reason: 'error', error: String(e?.message || e) }
    loginPhase.value = 'fail'
  } finally {
    saving.value = false
  }
}

/* ---- Web API 密钥 ---- */
const apiKeyDraft = ref('')
const keyState = ref({ has: false, tail: '' })
const keyMsg = ref(null)
const testingKey = ref(false)

onMounted(async () => {
  sdkDraft.value = state.settings?.sdkRoot || ''
  buildsDraft.value = state.settings?.buildsRoot || ''
  accountDraft.value = state.settings?.account || ''
  keyState.value = await window.api.steam.keyState()
})

// 「删除登录凭证」会清掉 settings.account；输入框里的旧账号/密码草稿也要跟着清掉
watch(
  () => state.settings?.account,
  (acc) => {
    if (!acc) {
      accountDraft.value = ''
      passwordDraft.value = ''
    } else if (!accountDraft.value) {
      accountDraft.value = acc
    }
  }
)

function flashKey(text, tone = 'ok') {
  keyMsg.value = { text, tone }
  setTimeout(() => (keyMsg.value = null), 6000)
}

async function saveKey() {
  const res = await window.api.steam.setKey(apiKeyDraft.value.trim())
  if (!res.ok) return flashKey(res.error, 'bad')
  apiKeyDraft.value = ''
  keyState.value = await window.api.steam.keyState()
  await refreshApiKeyState()
  flashKey(t('密钥已用 DPAPI 加密保存'))
}

async function clearKey() {
  await window.api.steam.clearKey()
  keyState.value = { has: false, tail: '' }
  await refreshApiKeyState()
  flashKey(t('已清除密钥'))
}

async function testKey() {
  testingKey.value = true
  try {
    const res = await window.api.steam.testKey()
    await refreshApiKeyState()
    if (!res.ok) {
      flashKey(
        res.status === 401 || res.status === 403
          ? t('密钥无效或权限不够（需要 Publisher 级别）')
          : res.error,
        'bad'
      )
      return
    }
    flashKey(t('密钥可用，能看到 {n} 个 App', { n: res.count }))
  } finally {
    testingKey.value = false
  }
}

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

const u = computed(() => state.update)
const isWeb = window.api.isWeb === true

const pct = computed(() => {
  const { got, total } = u.value
  if (!total) return 0
  return Math.min(100, Math.round((got / total) * 100))
})

function fmtSize(n) {
  const b = Number(n) || 0
  if (!b) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  let i = 0
  let v = b
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024
    i++
  }
  return `${v.toFixed(i === 0 ? 0 : 1)} ${units[i]}`
}

function fmtDate(iso) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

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
    <div class="grid grid-cols-1 xl:grid-cols-2 gap-4 items-start">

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

          <div class="mt-4 grid grid-cols-1 gap-1.5">
            <div v-for="c in checks" :key="c.label" class="flex items-start gap-2.5 text-label">
              <span class="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" :class="c.ok ? 'bg-success' : 'bg-danger'" />
              <span class="w-28 shrink-0 pt-0.5" :class="c.ok ? 'text-muted' : 'text-danger'">{{ t(c.label) }}</span>
              <span class="font-mono text-faint break-all min-w-0 flex-1">{{ c.path }}</span>
            </div>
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
        <section class="card p-5" v-reveal="{ delay: 0.04 }">
          <div class="flex items-center gap-2.5">
            <h2 class="font-semibold m-0">{{ t('登录凭据') }}</h2>
            <span class="pill" :class="state.hasPassword ? 'pill-ok' : 'pill-idle'">
              {{ state.hasPassword ? t('已保存') : t('未保存') }}
            </span>
            <span v-if="!state.encryptionAvailable" class="pill pill-bad">{{ t('系统不支持加密存储') }}</span>
          </div>

          <div class="mt-3.5 flex flex-col gap-2.5">
            <div class="flex flex-wrap gap-2 items-center">
              <input
                v-model="accountDraft"
                class="flex-1 basis-[200px] min-w-[150px] h-9 px-3 rounded-input bg-surface border border-line text-body font-mono outline-none focus:border-accent/45"
                :placeholder="t('Steam 账号名（不是邮箱）')"
                @keydown.enter="verifyAndSave"
              />
              <input
                v-model="passwordDraft"
                type="password"
                class="flex-1 basis-[200px] min-w-[150px] h-9 px-3 rounded-input bg-surface border border-line text-body outline-none focus:border-accent/45"
                :placeholder="t('Steam 密码')"
                @keydown.enter="verifyAndSave"
              />
            </div>

            <label v-if="needGuard" class="flex flex-col gap-1.5">
              <span class="text-label text-muted">{{ t('Steam Guard 验证码') }}</span>
              <input
                v-model="guardCode"
                :placeholder="t('例如 K4F2B')"
                autocomplete="one-time-code"
                class="h-9 px-3 rounded-input bg-surface border border-line text-body tracking-[0.18em] num outline-none focus:border-accent/45 placeholder:tracking-normal"
                @keydown.enter="verifyAndSave"
              />
            </label>

            <div
              v-if="loginPhase !== 'idle' && loginMsg"
              class="rounded-card border px-3 py-2.5 flex items-start gap-2"
              :class="{
                'border-accent/34 bg-accent/7': loginPhase === 'checking',
                'border-success/30 bg-success/[0.07]': loginPhase === 'ok',
                'border-amber/28 bg-amber/6': loginPhase === 'fail'
              }"
            >
              <LoaderCircle v-if="loginPhase === 'checking'" :size="14" class="shrink-0 mt-0.5 text-accent drop-spin" />
              <Check v-else-if="loginPhase === 'ok'" :size="14" class="shrink-0 mt-0.5 text-success" />
              <TriangleAlert v-else :size="14" class="shrink-0 mt-0.5 text-warn" />
              <span
                class="text-label leading-relaxed"
                :class="loginPhase === 'checking' ? 'text-accent' : loginPhase === 'ok' ? 'text-success' : 'text-warn'"
              >
                {{ loginMsg }}
              </span>
            </div>
          </div>

          <!-- 三个按钮始终同一行：左边打开 steamcmd/删除登录凭证，右边登录 Steam -->
          <div class="mt-3 pt-3 border-t border-line-soft flex items-center gap-2 flex-nowrap">
            <button
              v-if="!isWeb"
              class="btn no-drag shrink-0"
              v-tip="t('打开系统命令行窗口，自己用 steamcmd 登录（内置窗口打不开时用这个）')"
              @click="openLogin"
            >
              {{ t('打开 steamcmd') }}
            </button>
            <button class="btn btn-danger no-drag shrink-0" @click="openForget">
              <ShieldOff :size="14" />
              {{ t('删除登录凭证') }}
            </button>
            <button
              class="btn btn-primary no-drag shrink-0 ml-auto px-3"
              :disabled="saving || !accountDraft.trim() || !passwordDraft.trim()"
              @click="verifyAndSave"
            >
              <LoaderCircle v-if="saving" :size="13" class="mr-1.5 drop-spin" />
              <Check v-else-if="loginPhase === 'ok'" :size="13" class="mr-1.5" />
              {{ saving ? t('正在登录…') : t('登录 Steam') }}
            </button>
          </div>
        </section>

      </div>

      <!-- 右栏：Web API 密钥 + 关于 -->
      <div class="flex flex-col gap-4 min-w-0">
        <!-- Steamworks Web API -->
        <section class="card p-5" v-reveal="{ delay: 0.06 }">
          <div class="flex items-center gap-2">
            <h2 class="font-semibold m-0">{{ t('Steamworks Web API 密钥') }}</h2>
            <span class="pill" :class="keyState.has ? 'pill-idle' : ''">
              {{ keyState.has ? t('已保存 ····{tail}', { tail: keyState.tail }) : t('未保存') }}
            </span>
          </div>

          <div class="mt-3 flex gap-2">
            <input
              v-model="apiKeyDraft"
              type="password"
              :placeholder="t('32 位十六进制 Publisher 密钥')"
              class="flex-1 h-9 px-3 rounded-input bg-surface border border-line text-body font-mono outline-none focus:border-accent/45 placeholder:text-faint"
            />
            <button class="btn no-drag" :disabled="!apiKeyDraft.trim()" @click="saveKey">{{ t('加密保存') }}</button>
            <button class="btn no-drag" :disabled="!keyState.has" @click="clearKey">{{ t('清除') }}</button>
          </div>

          <div class="mt-2.5 flex items-center gap-2 flex-wrap">
            <button class="btn no-drag" :disabled="!keyState.has || testingKey" @click="testKey">
              {{ testingKey ? t('测试中…') : t('测试密钥') }}
            </button>
            <button
              class="btn no-drag"
              @click="openExternal('https://partner.steamgames.com/apps/webapikeys')"
            >
              <ExternalLink :size="13" :stroke-width="1.9" />
              {{ t('获取密钥') }}
            </button>
            <span v-if="keyMsg" class="text-label" :class="keyMsg.tone === 'bad' ? 'text-danger' : 'text-accent'">
              {{ keyMsg.text }}
            </span>
          </div>
        </section>

        <!-- 界面语言 -->
        <section class="card p-5" v-reveal="{ delay: 0.065 }">
          <div class="flex items-center gap-2 flex-wrap">
            <h2 class="font-semibold m-0">{{ t('界面语言') }}</h2>
            <span v-if="languagePref === 'auto'" class="text-micro text-faint">
              {{ t('跟随系统 → {name}', { name: lang === 'en' ? 'English' : LANG_NAME_ZH }) }}
            </span>
          </div>
          <div class="mt-3 flex items-center gap-1.5">
            <button
              v-for="opt in langOptions"
              :key="opt.value"
              class="btn btn-sm px-2.5 no-drag"
              :class="languagePref === opt.value ? 'btn-primary' : ''"
              @click="chooseLanguage(opt.value)"
            >
              {{ opt.label }}
            </button>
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
        <section class="card p-5" v-reveal="{ delay: 0.08 }">
          <div class="flex items-center gap-2.5 flex-wrap">
            <h2 class="font-semibold m-0">{{ t('关于') }}</h2>
            <span class="pill">{{ u.current ? `v${u.current}` : t('读取版本中…') }}</span>
            <span v-if="u.data?.hasUpdate" class="pill pill-warn">{{ t('有新版本 v{version}', { version: u.data.latest }) }}</span>
            <span v-else-if="u.checked && u.data" class="pill pill-ok">{{ t('已是最新') }}</span>
            <button
              v-if="!isWeb"
              class="ml-auto btn btn-sm px-2.5  no-drag"
              :disabled="u.busy || u.downloading || u.installing"
              @click="checkUpdateNow()"
            >
              {{ u.busy ? t('检查中…') : t('检查更新') }}
            </button>
          </div>

          <div v-if="u.error" class="mt-2.5 text-label text-amber">{{ u.error }}</div>

          <div
            v-if="u.data?.hasUpdate"
            class="mt-3 rounded-card border border-amber/30 bg-amber/6 p-3"
          >
            <div class="text-label text-muted">
              {{ t('新版本') }} <b>v{{ u.data.latest }}</b>{{ t('（当前 v{current}）', { current: u.current }) }}<template v-if="u.data.publishedAt">
                · {{ fmtDate(u.data.publishedAt) }}</template
              >
            </div>

            <pre
              v-if="u.data.notes"
              class="mt-2 mb-0 text-micro text-muted whitespace-pre-wrap max-h-[150px] overflow-y-auto scroll-thin font-sans"
              >{{ u.data.notes }}</pre
            >

            <div v-if="u.downloading" class="mt-2.5">
              <div class="h-1.5 rounded-full bg-surface-2 overflow-hidden">
                <div class="h-full bg-accent transition-[width] duration-150" :style="{ width: pct + '%' }" />
              </div>
              <div class="mt-1.5 text-micro text-faint num">
                <template v-if="u.viaIncremental && u.estimate && (!u.total || u.total <= u.estimate * 1.2)">
                  {{ t('增量下载') }} · {{ fmtSize(u.got) }} / {{ fmtSize(u.total || u.estimate)
                  }}<template v-if="u.fullSize">{{ t('（全量 {size}）', { size: fmtSize(u.fullSize) }) }}</template> · {{ pct }}%
                </template>
                <template v-else>
                  {{ fmtSize(u.got) }} / {{ u.total ? fmtSize(u.total) : t('未知大小') }} · {{ pct }}%
                </template>
              </div>
            </div>

            <div class="mt-2.5 flex items-center gap-2 flex-wrap">
              <button
                v-if="!u.ready"
                class="btn btn-primary px-3  no-drag"
                :disabled="u.downloading || u.installing || !(u.data.asset || u.incremental)"
                v-tip="
                  u.data.asset || u.incremental
                    ? t('下载新版安装包；装在系统里的版本会走增量下载')
                    : t('GitHub 这次没返回 release 的资产列表（刚发版时偶尔会这样）。过一会儿再点一次「检查更新」就有了，或者点「在 GitHub 上看」手动下载。')
                "
                @click="downloadUpdateNow()"
              >
                {{ u.downloading ? t('下载中…') : u.data.asset || u.incremental ? t('下载更新') : t('没读到安装包') }}
              </button>
              <button
                v-if="u.downloading"
                class="btn px-3  no-drag"
                @click="cancelUpdateDownload()"
              >
                {{ t('取消下载') }}
              </button>
              <button
                v-if="u.ready"
                class="btn btn-primary px-3  no-drag"
                :disabled="u.installing || state.running"
                @click="installUpdateNow()"
              >
                {{ u.installing ? t('正在安装…') : u.portable ? t('打开下载位置') : t('重启并安装') }}
              </button>
              <button class="btn px-3  no-drag" @click="openReleases()">
                <ExternalLink :size="13" :stroke-width="1.9" />
                {{ t('在 GitHub 上看') }}
              </button>
            </div>

            <div v-if="!u.ready && !u.data.asset && !u.incremental" class="mt-2 text-micro text-faint">
              {{ t('这次没读到 release 的安装包列表（刚发版时偶尔会这样）。过一会儿再点「检查更新」，或者点「在 GitHub 上看」手动下载。') }}
            </div>
            <div v-if="u.ready && u.portable" class="mt-2 text-micro text-faint">
              {{ t('便携版没有安装目录，也覆盖不了正在运行的自己。') }}
              {{ t('点「打开下载位置」，关掉工具，用新版替换掉你那个 exe 就行。') }}
            </div>
            <div v-else-if="u.ready" class="mt-2 text-micro text-faint">
              {{ u.viaIncremental && u.differential ? t('增量包已经下好了（只下了改动的部分）。') : t('安装包已经下好了。') }}
              {{ t('点「重启并安装」会关掉工具、起安装程序。') }}
            </div>
          </div>

          <div class="mt-3.5 flex gap-2 flex-wrap">
            <button class="btn no-drag" @click="openExternal('https://partner.steamgames.com/doc/sdk/uploading')">
              <BookOpen :size="13" :stroke-width="1.9" />
              {{ t('SteamPipe 文档') }}
            </button>
            <button class="btn no-drag" @click="openExternal('https://partner.steamgames.com/apps/builds')">
              <SquareArrowOutUpRight :size="13" :stroke-width="1.9" />
              {{ t('Steamworks 构建页') }}
            </button>
            <button class="btn no-drag" @click="openReleases()">
              <ExternalLink :size="13" :stroke-width="1.9" />
              {{ t('GitHub 仓库') }}
            </button>
          </div>
        </section>
      </div>
    </div>
  </div>

</template>
