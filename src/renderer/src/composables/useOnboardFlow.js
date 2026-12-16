import { computed, ref, watch } from 'vue'
import {
  state,
  onboardGo,
  onboardApplySdk,
  onboardSaveAccount,
  testTypedLogin,
  finishOnboard,
  checkLogin
} from '../store.js'
import { t } from '../i18n/index.js'

/**
 * 新手引导的步骤状态与登录验证流程。
 *
 * 从 OnboardGuide.vue 抽出来：欢迎/路径/登录三步的共享数据、第三步的机器登录探测、
 * 点「完成」后真实登录 / 读机器状态的验证状态机（checkPhase / rowTone / rowText）以及延时关闭。
 * GSAP 入场、Esc / 遮罩关闭、步骤条与页脚仍由 OnboardGuide.vue 负责。
 */
export function useOnboardFlow() {
  const o = computed(() => state.onboard)

  const STEPS = computed(() => [t('欢迎'), t('SDK 路径'), t('登录 Steam 账号')])

  const sdkOk = computed(() => !!state.sdk?.contentBuilderExists)

  /* ---- 登录检测：只在点「完成」的时候查一次 ----
   * 第三步刚开始不查、也不轮询。一进来就问，状态栏会先写成「还没检测到登录凭据」——
   * 用户什么都还没做就先吃一个否定结论，而且那个结论还可能马上就过期。 */

  const lg = computed(() => state.login)

  /** 一句话说清现在是什么状态，别让人猜为什么还没绿 */
  const loginText = computed(() => {
    const l = lg.value
    if (l?.error) return t('检查失败：{error}', { error: l.error })
    if (l?.steamcmd?.cached) {
      const who = l.steamcmd.account ? ` · ${l.steamcmd.account}` : ''
      return t('已登录{who} —— steamcmd 记住了，以后构建不用再输密码', { who })
    }
    if (l?.saved?.hasPassword) return t('已保存密码，构建时会自动填')
    return t('还没检测到登录凭据')
  })

  /** 点过一次「完成」之后才显示状态行 —— 没查过就别替用户下结论 */
  const loginChecked = ref(false)

  /** 点「完成」之后的验证过程：idle → checking → ok / fail */
  const checkPhase = ref('idle')

  /** 填了账号密码时那次真登录的结果（没填就是 null，只查机器状态） */
  const testResult = ref(null)
  /** 这一次走的到底是「真登录」还是「只看机器状态」 */
  const rowUsesRealLogin = ref(false)

  /**
   * Steam Guard 验证码。
   * 账号绑了手机令牌/邮箱令牌、而本机又没被授权过时，steamcmd 光有密码登不进去 ——
   * 它会再要一个码。我们不去解析它那句提示（接管道时是块缓冲的，经常刷不出来），
   * 而是把码作为 stdin 的第二行直接喂进去。
   */
  const guardCode = ref('')
  /** 只有「确实是因为缺验证码失败」时才把输码框摆出来 */
  const needGuard = computed(
    () => checkPhase.value === 'fail' && testResult.value?.reason === 'steam-guard'
  )

  /**
   * 手机令牌那条路：steamcmd 会说「Please confirm the login in the Steam Mobile app」，
   * 然后停在那儿等你在手机上点确认 —— 不用输任何码。这不是失败，是「等你」。
   */
  const mobileWaiting = computed(() => checkPhase.value === 'checking' && state.loginWait?.kind === 'mobile')

  /* ---- 一进第三步就先看一眼：这台机器是不是已经登录过了 ----
   * 已经登录过的人不该再被要求填一遍账号密码 —— 查到了就直接把结论摆出来。
   * 查不到则什么都不说，只显示输入框：一进门先吃一个否定结论很讨厌。 */
  const machineLogin = ref(null)
  const machineChecking = ref(false)

  async function probeMachineLogin() {
    if (machineChecking.value) return
    machineChecking.value = true
    machineLogin.value = null
    try {
      machineLogin.value = await checkLogin()
    } finally {
      machineChecking.value = false
    }
  }

  /* 这个组件在 App.vue 里是一直挂着的，只有里面那层 div 跟着 open 开关 ——
   * 所以 checkPhase 会活到下一次打开。上一次「验证通过」留下的 ok 会把
   * 主按钮永久禁用，从手册重新进来就卡在第一步动不了。每次打开都清一次。 */
  watch(
    () => o.value.open,
    (open) => {
      if (open) {
        checkPhase.value = 'idle'
        loginChecked.value = false
        testResult.value = null
        rowUsesRealLogin.value = false
        guardCode.value = ''
        machineLogin.value = null
        if (o.value.step === 2) probeMachineLogin()
      }
    }
  )

  watch(
    () => o.value.step,
    (s) => {
      if (s === 2) probeMachineLogin()
    }
  )

  /** 已经登录过 → 这一步没什么可填的 */
  const alreadyIn = computed(() => !!machineLogin.value?.ready)

  /** 状态行只在「正在验证」或「验证过」的时候出现 —— 没查过就不替用户下结论 */
  const rowShow = computed(() => checkPhase.value === 'checking' || loginChecked.value)
  const rowTone = computed(() => {
    if (checkPhase.value === 'checking') return 'busy'
    const res = testResult.value
    if (res) return res.ok ? 'ok' : 'bad'
    return lg.value?.ready ? 'ok' : 'bad'
  })
  const rowText = computed(() => {
    if (checkPhase.value === 'checking') {
      if (mobileWaiting.value) return t('等你在手机上点确认 —— 打开 Steam App，点「确认登录」')
      return testResult.value === null && rowUsesRealLogin.value
        ? t('正在用你填的账号登录 steamcmd，第一次要十几秒…')
        : t('正在验证登录状态…')
    }
    const res = testResult.value
    if (res) {
      if (res.timedOut && res.reason !== 'mobile-timeout') {
        return t('等太久了 —— 网络慢，或者手机那边一直没确认。可以点「跳过」，构建时再试')
      }
      switch (res.reason) {
        case 'ok':
          return res.passwordChecked
            ? t('账号密码没问题 —— steamcmd 已经登录并记住了（{account}）', { account: res.usedAccount })
            : t('steamcmd 用它以前缓存的令牌登录成功了（{account}）。你这次填的密码没被校验 —— 想真的验一次，先去设置里「删除登录凭证」', {
                account: res.usedAccount
              })
        case 'bad-password':
          return t('Steam 说密码不对（Invalid Password）。检查一下大小写，账号名不是邮箱')
        case 'mobile-timeout':
          return t('一直在等你手机上确认，没等到。手机上打开 Steam App → 右下角盾牌图标里那条「确认登录」，点了它这就能过')
        case 'steam-guard':
          return t('Steam 要一个 Steam Guard 验证码（不是手机确认那种）—— 填到下面再点一次「完成」')
        case 'rate-limit':
          return t('Steam 暂时限制了登录尝试（Rate Limit）。等几分钟再点一次')
        case 'no-steamcmd':
          return t('找不到 steamcmd.exe —— 回上一步把 SDK 路径配对')
        case 'no-account':
          return t('账号名是空的')
        default:
          return t('登录没成功，也没认出具体原因。点「跳过」先继续，构建时能看到 steamcmd 的原始输出')
      }
    }
    return loginText.value
  })
  const btnText = computed(() => {
    if (o.value.step !== 2) return t('下一步')
    if (checkPhase.value === 'checking') return t('正在验证…')
    if (checkPhase.value === 'ok') return t('验证通过')
    return t('完成')
  })

  async function next() {
    const step = o.value.step
    if (step === 1) {
      // 已保存的 SDK 有效、但用户手填/选了另一个路径时，也要把手填的那个保存下来再往下走
      const typed = String(o.value.manual || '').trim()
      const saved = String(state.settings?.sdkRoot || '').trim()
      const same = (a, b) => a.toLowerCase() === b.toLowerCase()
      if (!sdkOk.value || !same(typed, saved)) {
        const ok = await onboardApplySdk(typed)
        if (!ok) return
      }
    }
    if (step === 2) {
      if (checkPhase.value === 'checking') return
      /* 一进来就查到已经登录过、用户也没点「换个账号」—— 这一步没有任何要验的东西 */
      if (alreadyIn.value) {
        checkPhase.value = 'ok'
        await new Promise((r) => setTimeout(r, 1700))
        await finishOnboard()
        return
      }
      checkPhase.value = 'checking'
      loginChecked.value = false
      testResult.value = null

      const acct = String(o.value.account || '').trim()
      const pw = String(o.value.password || '')
      rowUsesRealLogin.value = !!(acct && pw)

      try {
        if (rowUsesRealLogin.value) {
          /* 填了账号密码 —— 就真的登一次。
           * 以前这里只读 config.vdf（「这台机器以前登录过没有」），跟你刚敲进去的
           * 那两行字毫无关系，所以乱填也能过。 */
          const res = await testTypedLogin(acct, pw, guardCode.value)
          testResult.value = res
          loginChecked.value = true
          if (!res.ok) {
            // 验证码是一次性的，失败后清掉 —— 留着会让人以为「明明填了还是不过」
            guardCode.value = ''
            checkPhase.value = 'fail'
            return
          }
          // 确认能登进去才存，免得把一个错的密码写进 DPAPI
          const savedOk = await onboardSaveAccount({ savePassword: !!res.passwordChecked })
          if (!savedOk) {
            checkPhase.value = 'fail'
            return
          }
          checkPhase.value = 'ok'
          await new Promise((r) => setTimeout(r, 1700))
          await finishOnboard()
        } else {
          // 没填 —— 那就只能报告这台机器上有没有现成的登录
          // 这条分支没有真的去 steamcmd 登录验证，密码草稿不能当作已验证密码保存
          const savedOk = await onboardSaveAccount({ savePassword: false })
          if (!savedOk) {
            checkPhase.value = 'fail'
            return
          }
          const t0 = Date.now()
          const l = await checkLogin()
          // 读一个几百字节的 vdf，实际只要 ~0.1 秒。快到看不见就等于没发生 ——
          // 留一个 480ms 的下限，让「正在验证」和「结果」这两拍都真的出现在屏幕上。
          const wait = 480 - (Date.now() - t0)
          if (wait > 0) await new Promise((r) => setTimeout(r, wait))
          loginChecked.value = true
          if (!l?.ready) {
            checkPhase.value = 'fail'
            return
          }
          checkPhase.value = 'ok'
          await new Promise((r) => setTimeout(r, 1700))
          await finishOnboard()
        }
      } finally {
        if (checkPhase.value === 'checking') checkPhase.value = 'idle'
      }
      return
    }
    onboardGo(step + 1)
  }

  function skip() {
    finishOnboard()
  }

  return {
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
  }
}
