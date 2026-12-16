import { state } from './state.js'
import { api } from './api.js'
import { t } from '../i18n/index.js'
import { toast } from './toast.js'
import { rescan } from './appData.js'
import { selectApp } from './apps.js'

/* ------------------------------------------------------------------ *
 *  首次运行引导
 * ------------------------------------------------------------------ */

export function onboardGo(step) {
  state.onboard.step = Math.max(0, Math.min(2, step))
  state.onboard.error = null
  // 进第二步时如果还没找到过，现找一次 —— 这样「没找到」的提示只会出现在它该出现的这一步
  if (state.onboard.step === 1 && !state.onboard.candidates.length && !state.onboard.busy) {
    onboardDetect()
  }
  // 进第三步时先问一次登录状态；之后由界面上的轮询接着问
  if (state.onboard.step === 2) checkLogin()
}

export async function onboardDetect() {
  const o = state.onboard
  o.busy = true
  o.error = null
  try {
    o.candidates = (await api.sdk.detect()) || []
    // 「没找到」是第二步的问题，别在欢迎页就吓人
    if (!o.candidates.length && o.step === 1) {
      o.error = t('常见位置没找到 SteamSDK —— 手动选一下它所在的文件夹')
    }
  } catch (e) {
    o.error = e.message
  } finally {
    o.busy = false
  }
}

/** 当前选中的是「自动找到的」还是「手动指定的」—— 用来在界面上标出来 */
export function onboardMode() {
  const o = state.onboard
  const m = String(o.manual || '').trim().toLowerCase()
  if (!m) return 'none'
  return (o.candidates || []).some((c) => String(c.root).toLowerCase() === m) ? 'auto' : 'manual'
}

export async function onboardPickFolder() {
  const o = state.onboard
  const r = await api.settings.pickFolder(o.manual || '')
  if (r?.ok && r.path) {
    o.manual = r.path
    o.error = null
  }
  return r
}

/** 把选中的 SDK 路径存下来，顺便验一下里面有没有 ContentBuilder */
export async function onboardApplySdk(root) {
  const o = state.onboard
  const dir = String(root || o.manual || '').trim()
  if (!dir) {
    o.error = t('先选一个 SteamSDK 目录')
    return false
  }
  o.busy = true
  o.error = null
  const prev = state.settings?.sdkRoot || ''
  try {
    await api.settings.save({ sdkRoot: dir })
    const st = await api.sdk.status()
    if (!st.contentBuilderExists) {
      // 验证失败：把设置恢复成原来的 SDK 路径，不能把有效路径覆盖成错的
      if (prev !== dir) {
        try {
          await api.settings.save({ sdkRoot: prev })
        } catch {
          /* ignore */
        }
      }
      const restored = await api.sdk.status().catch(() => st)
      state.sdk = restored
      state.settings = { ...(state.settings || {}), sdkRoot: prev }
      o.error = t('这个目录里没有 tools\\ContentBuilder —— {dir}', { dir })
      return false
    }
    state.sdk = st
    state.settings = { ...(state.settings || {}), sdkRoot: dir }
    o.manual = dir
    return true
  } catch (e) {
    o.error = e.message
    return false
  } finally {
    o.busy = false
  }
}

/** 拿刚填的账号密码真去 steamcmd 登一次 —— 回答「我填的对不对」 */
export async function testTypedLogin(account, password, guardCode) {
  state.loginWait = null
  // 手机确认期间主进程会推一条进度过来，界面据此切成「去手机上点确认」
  const off = api.login.onProgress((m) => {
    if (m?.kind === 'mobile') state.loginWait = { kind: 'mobile', at: Date.now() }
  })
  try {
    const r = await api.login.test(
      String(account || '').trim(),
      String(password || ''),
      String(guardCode || '').trim()
    )
    return r || { ok: false, reason: 'unknown' }
  } catch (e) {
    return { ok: false, reason: 'error', error: String(e?.message || e) }
  } finally {
    off?.()
    state.loginWait = null
  }
}

export async function onboardSaveAccount({ savePassword = true } = {}) {
  const o = state.onboard
  o.busy = true
  o.error = null
  try {
    const acc = String(o.account || '').trim()
    if (acc) await api.settings.save({ account: acc })
    if (o.password) {
      // 缓存令牌登录时 steamcmd 根本没读密码，false 表示这次密码没有被验证 —— 不能存
      if (savePassword) {
        const r = await api.settings.setPassword(o.password)
        if (!r?.ok) {
          o.error = r?.error || t('密码没存上')
          return false
        }
        state.hasPassword = true
      }
      o.password = ''
    }
    state.settings = { ...(state.settings || {}), account: acc || state.settings?.account }
    return true
  } catch (e) {
    o.error = e.message
    return false
  } finally {
    o.busy = false
  }
}

/** 从别处（使用手册）再打开一次引导。已经 onboarded 也照样打开，看完关掉不影响那个标记 */
export async function startOnboard() {
  state.view = 'workbench'
  state.onboard.step = 0
  state.onboard.error = ''
  state.onboard.done = false
  state.onboard.saved = false
  state.onboard.manual = state.settings?.sdkRoot || ''
  state.onboard.open = true
  await onboardDetect()
}

/* ------------------------------------------------------------------ *
 *  「登录好了没」——引导第三步要反复问这个
 * ------------------------------------------------------------------ */

/**
 * 问主进程要一次登录状态。
 * 两个来源都算数：steamcmd 自己缓存的登录令牌（在设置里登过一次才会有），或者我们存着的密码。
 * 这个查询很便宜（读一个几百字节的 vdf），所以引导第三步可以隔几秒问一次 ——
 * 用户在控制台里登录成功后，界面自己就绿了。
 */
export async function checkLogin() {
  try {
    const r = await api.login.state()
    if (r?.ok) state.login = { ...r, error: null }
    return state.login
  } catch (e) {
    state.login = { ...state.login, ok: false, error: String(e?.message || e) }
    return state.login
  }
}

/* ------------------------------------------------------------------ *
 *  「删除登录凭证」—— 清掉工具链上所有登录痕迹
 * ------------------------------------------------------------------ */

export async function openForget() {
  state.forget = { ...state.forget, open: true, busy: true, error: null, data: null, result: null }
  try {
    const r = await api.login.describe()
    state.forget = { ...state.forget, busy: false, data: r }
  } catch (e) {
    state.forget = { ...state.forget, busy: false, error: String(e?.message || e) }
  }
}

export function closeForget() {
  state.forget = { open: false, busy: false, data: null, result: null, error: null }
}

/** 真清。清完刷新登录状态，标题栏那颗「凭据已存」要立刻消失 */
export async function doForgetLogin() {
  const f = state.forget
  if (f.busy) return
  state.forget = { ...f, busy: true, error: null }
  try {
    const r = await api.login.forget()
    state.forget = { ...state.forget, busy: false, result: r }
    state.hasPassword = false
    state.settings = { ...(state.settings || {}), account: '' }
    await checkLogin()
    toast(t('登录凭证已删除'))
  } catch (e) {
    state.forget = { ...state.forget, busy: false, error: String(e?.message || e) }
  }
}

/** 引导的最后一步：无论走完还是「跳过教程」，都记下来不再弹 */
export async function finishOnboard() {
  state.onboard.open = false
  state.settings = { ...(state.settings || {}), onboarded: true }
  try {
    await api.settings.setOnboarded(true)
  } catch {
    /* 记不上就下次再弹，不影响使用 */
  }
  await rescan()
  if (!state.selectedDir && state.apps.length) await selectApp(state.apps[0].dirName)
}
