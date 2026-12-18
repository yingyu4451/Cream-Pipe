import { state, bucketFor, pushLogTo } from './state.js'
import { api } from './api.js'
import { t, listSeparator } from '../i18n/index.js'
import { toast } from './toast.js'
import { refreshScriptUpdate } from './apps.js'
import { autoLiveBranch, extractBuildId, branchLiveStatus } from '../../../shared/upload-result.js'

/* ------------------------------------------------------------------ *
 *  正式上传完成：按 SetLive 与后台分支指向，区分上线结果
 * ------------------------------------------------------------------ */

let uploadToken = 0

function notifyResult(title, body) {
  return api.notify(title, body).catch(() => {})
}

/**
 * 后台核对分支是否真的指向本次构建。刚退出时偶尔会读到旧指向，所以隔一会儿再查一次；
 * 无 Web API 密钥 / 查询失败不改口，仍按 SetLive 的本地结果展示。
 */
async function confirmAutoLive({ token, appId, appName, branch, buildId }) {
  if (!/^\d+$/.test(appId) || !branch) return
  const who = appName || t('全部 App')
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt) await new Promise((resolve) => setTimeout(resolve, 1500))
    if (state.uploaded?.token !== token) return
    let res
    try {
      res = await api.steam.betas(appId)
    } catch {
      return
    }
    if (!res?.ok) return
    if (state.uploaded?.token !== token) return
    const live = branchLiveStatus(res.betas, branch, buildId)
    if (live === 'live') {
      state.uploaded = { ...state.uploaded, liveVerified: true }
      return
    }
    // 私有分支可能不在 GetAppBetas 的返回里；读不到不等于没上线，别误报
    if (live === 'missing') return
    if (attempt === 0) continue
    state.uploaded = { ...state.uploaded, status: 'live-failed' }
    const message = t('上传成功，但「{branch}」分支尚未指向这次构建（BuildID {id}）。', {
      branch,
      id: buildId
    })
    toast(message, 'bad')
    notifyResult(t('上传完成'), `${who} · ${message}`)
    return
  }
}

export async function recordFormalUpload({
  appId = '',
  dirName = '',
  appName = '',
  setLive = '',
  logs = []
} = {}) {
  const id = String(appId || '')
  const buildId = extractBuildId(logs)
  const who = appName || t('全部 App')
  if (!buildId) {
    pushLogTo(
      dirName,
      'system',
      t('这次日志里没有 BuildID —— 无法确认正式上传结果，请到 Steamworks 后台确认')
    )
    state.uploaded = null
    const message = t('上传结束，但没读到 BuildID，请到 Steamworks 后台确认。')
    toast(message, 'bad')
    notifyResult(t('上传结果未确认'), `${who} · ${message}`)
    return
  }
  pushLogTo(dirName, 'system', t('✔ 已上传：BuildID {id}', { id: buildId }))

  const branch = autoLiveBranch(setLive)
  const token = ++uploadToken
  const base = { appId: id, dirName, buildId, branch, at: Date.now(), token }

  // 没有设置有效的 SetLive 分支：只上传、不上线。是否以及用哪种方式上线由用户决定，
  // 不能默认让所有人都去点工具内的「上线」（那需要 Web API 密钥）。
  if (!branch) {
    state.uploaded = { ...base, status: 'not-live' }
    const message = t('上传成功，未设置上线分支（BuildID {id}）。', { id: buildId })
    toast(message)
    notifyResult(t('上传完成'), `${who} · ${message}`)
    return
  }

  // 设置了分支：steamcmd 会按 SetLive 自动上线；后台是否真的指向本次构建再异步核对
  state.uploaded = { ...base, status: 'live', liveVerified: false }
  const message = t('上传成功，已自动上线到「{branch}」分支（BuildID {id}）。', {
    branch,
    id: buildId
  })
  toast(message)
  notifyResult(t('上传完成'), `${who} · ${message}`)
  await confirmAutoLive({ token, appId: id, appName, branch, buildId })
}

/* ------------------------------------------------------------------ *
 *  执行
 * ------------------------------------------------------------------ */

export function clearLogs() {
  state.logs = []
  state.lastExit = null
  state.prompt = null
  state.uploaded = null
}

/** 记下这次运行是哪个 App —— 跑完时界面可能已经切走了 */
function captureRunTarget() {
  const dir = state.selectedDir || ''
  const live = state.detail && state.detail.dirName === dir ? state.detail : null
  const scanned = state.apps.find((a) => a.dirName === dir) || null
  return {
    dirName: dir,
    appId: String(live?.appId ?? scanned?.appId ?? ''),
    appName: dir,
    setLive: String(live?.setLive ?? scanned?.setLive ?? '')
  }
}

export async function runCheck() {
  if (state.running) return
  clearLogs()
  state.running = true
  state.runKind = 'check'
  state.runStartedAt = Date.now()
  state.runTarget = captureRunTarget()
  const checkScope = state.selectedDir ? `-App ${state.selectedDir}` : t('(全部)')
  pushLog('system', `> check.ps1 ${checkScope}`)
  const res = await api.run.check(state.selectedDir || undefined)
  if (!res.ok) {
    pushLog('stderr', res.error || t('启动失败'))
    state.running = false
    state.runKind = null
    state.runTarget = null
    state.runStartedAt = null
  } else {
    state.runId = res.id
  }
}

export async function runBuild({ preview, password, local, guardCode }) {
  if (state.running || !state.selectedDir) return
  // 只允许给当前真正加载好的 App 启动构建：切 App 的加载间隙里 detail 不属于 selectedDir
  if (!state.detail || state.detail.dirName !== state.selectedDir || state.detail.error) return
  const target = captureRunTarget()
  // 同步上锁，避免 await 期间（refreshScriptUpdate / IPC）再点一次并发起两次构建
  state.running = true
  state.runKind = 'build'
  state.runStartedAt = Date.now()
  state.runPreview = !!preview
  state.runLocal = !!local
  state.runGuardCode = String(guardCode || '').trim()
  // 目标 App 在启动时就记下来：构建期间用户很可能去别的 App 看东西
  state.runTarget = target
  // 构建脚本不是最新就先拦下来：旧 build.ps1 不认「跳过某个 Depot」这类参数，
  // 放它跑下去只会得到一个「看起来成功、其实传了不该传的 Depot」的结果。
  await refreshScriptUpdate()
  if (state.selectedDir !== target.dirName) {
    // 启动前用户已经切去别的 App 了：取消这次启动，不把构建算到新 App 头上
    state.running = false
    state.runKind = null
    state.runTarget = null
    state.runStartedAt = null
    return
  }
  if (state.scriptUpdate?.needsUpdate) {
    const files = [...(state.scriptUpdate.missing || []), ...(state.scriptUpdate.stale || [])].join(listSeparator())
    toast(
      preview
        ? t('构建脚本不是最新（{files}），已中止预览上传：点右上角「构建脚本需更新」同步后再试', { files })
        : t('构建脚本不是最新（{files}），已中止上传：点右上角「构建脚本需更新」同步后再试', { files }),
      'bad'
    )
    state.running = false
    state.runKind = null
    state.runTarget = null
    state.runStartedAt = null
    return
  }
  // 到这里已确认当前选中的就是目标 App，clearLogs() 清的就是它的输出
  clearLogs()
  state.askPasswordError = null
  state.askGuard = null
  pushLogTo(
    target.dirName,
    'system',
    `> build.ps1 -App ${target.dirName}${preview ? ' -Preview' : ''}${local ? ' -Local' : ''}`
  )
  let res
  try {
    res = await api.run.build(target.dirName, !!preview, password, !!local, guardCode)
  } catch (e) {
    res = { ok: false, error: String(e?.message || e) }
  }

  if (res.ok) {
    state.runId = res.id
    state.askPassword = null
    return
  }

  state.running = false
  state.runKind = null
  state.runTarget = null
  state.runStartedAt = null

  if (res.needsPassword) {
    // 不把这条当成错误刷进日志，而是弹输入行让用户补密码
    bucketFor(target.dirName).logs = []
    // local 和目标 App 都带着 —— 否则补完密码会退化成普通上传 / 跑到别的 App
    state.askPassword = {
      preview: !!preview,
      local: !!local,
      dirName: target.dirName,
      // 这次如果是带着验证码来重试的，补完密码后要把同一个码一起带上
      guardCode: String(guardCode || '').trim()
    }
    state.askPasswordError = res.error
    return
  }

  pushLogTo(target.dirName, 'stderr', res.error || t('启动失败'))
}

/** 用户在界面里补了密码 */
export async function submitPassword(pw, { remember = false } = {}) {
  const req = state.askPassword
  if (!req || !pw) return
  if (req.dirName && state.selectedDir !== req.dirName) {
    cancelPasswordPrompt()
    return
  }
  if (remember) {
    const r = await api.settings.setPassword(pw)
    if (r.ok) state.hasPassword = true
  }
  state.askPassword = null
  state.askPasswordError = null
  await runBuild({ preview: req.preview, password: pw, local: req.local, guardCode: req.guardCode })
}

/**
 * 带上 Steam Guard 验证码再来一次。
 * 密码不用重敲 —— 主进程还留着上一次那 30 秒的缓存。
 */
export async function submitGuardCode(code) {
  const req = state.askGuard
  if (!req || !code) return
  if (req.dirName && state.selectedDir !== req.dirName) {
    state.askGuard = null
    return
  }
  state.askGuard = null
  await runBuild({ preview: req.preview, local: req.local, guardCode: code })
}

export function cancelGuardPrompt() {
  state.askGuard = null
  state.prompt = null
}

export function cancelPasswordPrompt() {
  state.askPassword = null
  state.askPasswordError = null
}

/** 打开一个控制台窗口做一次交互登录，之后就不需要密码了 */
export async function openLogin() {
  const res = await api.run.login()
  if (!res.ok) alert(res.error)
  else pushLog('system', t('已打开登录窗口：在里面的 steamcmd 提示符下执行 login {account}', { account: state.settings?.account || t('<账号>') }))
}

export async function cancelRun() {
  if (!state.runId) return
  pushLog('system', t('正在中止…'))
  await api.run.cancel(state.runId)
}

export async function answerPrompt(text) {
  if (!state.runId || !state.prompt) return
  await api.run.input(state.runId, text)
  pushLog('system', t('已提交验证码'))
  state.prompt = null
}

export function pushLog(stream, line) {
  pushLogTo(state.selectedDir, stream, line)
}

/* ------------------------------------------------------------------ *
 *  全部 App 一起检查配置
 * ------------------------------------------------------------------ */

export async function runCheckAll() {
  if (state.running) return
  clearLogs()
  state.running = true
  state.runKind = 'check'
  state.runStartedAt = Date.now()
  // 全部 App 一起查：提示里不写具体 App 名，写成「全部 App」
  state.runTarget = { ...captureRunTarget(), appName: '' }
  pushLog('system', t('> check.ps1（所有 App）'))
  const res = await api.run.check(undefined)
  if (!res.ok) {
    pushLog('stderr', res.error || t('启动失败'))
    state.running = false
    state.runKind = null
    state.runTarget = null
    state.runStartedAt = null
  } else {
    state.runId = res.id
  }
}
