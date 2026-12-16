<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { KeyOff, LoaderCircle, Check, TriangleAlert } from '../icons.js'
import { state, openLogin, openForget, testTypedLogin, checkLogin, toast } from '../store.js'
import { t } from '../i18n/index.js'

/**
 * 登录凭据卡片：真实登录验证通过才保存账号密码。
 * 从 SettingsView.vue 抽出来，保留校验状态机与 Steam Guard / 手机确认提示。
 */
const props = defineProps({
  /** 保存成功后的整体刷新（读取 settings / sdk 状态、刷新脚本更新提示） */
  reload: { type: Function, required: true },
  /** 与 SDK 路径卡共用的保存中状态（原来就是同一个 saving，保持按钮禁用联动不变） */
  saving: { type: Boolean, default: false }
})
const emit = defineEmits(['update:saving'])

const saving = computed({
  get: () => props.saving,
  set: (v) => emit('update:saving', v)
})

const accountDraft = ref('')
const passwordDraft = ref('')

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
const loginWho = computed(() => {
  const acc = state.login?.steamcmd?.account || ''
  return acc ? ` · ${acc}` : ''
})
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

function flash(text, tone = 'ok') {
  toast(text, tone === 'bad' ? 'bad' : 'ok')
}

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
    await checkLogin()
    await props.reload()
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

onMounted(() => {
  accountDraft.value = state.settings?.account || ''
  checkLogin()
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
</script>

<template>
  <!-- 凭据 -->
  <section class="card p-5" v-reveal="{ delay: 0.04 }">
    <div class="flex items-center gap-2.5 flex-wrap">
      <h2 class="font-semibold m-0">{{ t('登录凭据') }}</h2>
      <span class="pill" :class="state.hasPassword ? 'pill-ok' : 'pill-idle'">
        {{ state.hasPassword ? t('已保存') : t('未保存') }}
      </span>
      <span v-if="!state.encryptionAvailable" class="pill pill-bad">{{ t('系统不支持加密存储') }}</span>
    </div>
    <div
      v-if="!state.hasPassword && state.login?.steamcmd?.cached"
      class="mt-2 text-label text-muted"
    >
      {{ t('已登录{who} —— steamcmd 记住了，以后构建不用再输密码', { who: loginWho }) }}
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

    <!-- 同一行：左两个次要动作，右边登录。按钮用 btn-sm，译文取短版，避免长语言把登录按钮挤到下一行 -->
    <div class="mt-3 pt-3 border-t border-line-soft flex items-center gap-2 flex-wrap">
      <button
        class="btn btn-sm no-drag shrink-0"
        v-tip="t('打开系统命令行窗口，自己用 steamcmd 登录（内置窗口打不开时用这个）')"
        @click="openLogin"
      >
        {{ t('打开 steamcmd') }}
      </button>
      <button class="btn btn-sm btn-danger no-drag shrink-0" @click="openForget">
        <KeyOff :size="14" />
        {{ t('删除登录凭证') }}
      </button>
      <button
        class="btn btn-sm btn-primary no-drag shrink-0 ml-auto"
        :disabled="saving || !accountDraft.trim() || !passwordDraft.trim()"
        @click="verifyAndSave"
      >
        <LoaderCircle v-if="saving" :size="13" class="mr-1.5 drop-spin" />
        <Check v-else-if="loginPhase === 'ok'" :size="13" class="mr-1.5" />
        {{ saving ? t('正在登录…') : t('登录 Steam') }}
      </button>
    </div>
  </section>
</template>
