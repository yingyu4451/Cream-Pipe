import { state, bucketFor, pushLogTo } from './state.js'
import { api } from './api.js'
import { t, listSeparator } from '../i18n/index.js'
import { toast } from './toast.js'
import { refreshScriptUpdate } from './apps.js'

/* ------------------------------------------------------------------ *
 *  上传完成提示：从日志里取 BuildID，只汇报「已上传」，不去核对后台最新构建
 * ------------------------------------------------------------------ */

export async function verifyUploadedBuild(appId, logs, appName = '', dirName = '') {
  const id = String(appId || '')
  if (!id) return
  const text = (Array.isArray(logs) ? logs : []).join('\n')
  const hits = [...text.matchAll(/\(BuildID\s+(\d+)\)/g)]
  const buildId = hits.length ? hits[hits.length - 1][1] : ''
  if (!buildId) {
    pushLogTo(dirName, 'system', t('这次日志里没有 BuildID —— 不是正式上传（Preview / 本地构建都不带 BuildID）'))
    return
  }
  pushLogTo(dirName, 'system', t('✔ 已上传：BuildID {id}', { id: buildId }))
  if (state.uploaded && state.uploaded.dirName === dirName) {
    state.uploaded = { ...state.uploaded, buildId }
  }
  toast(
    appName
      ? t('已上传 {app}（BuildID {id}）', { app: appName, id: buildId })
      : t('已上传（BuildID {id}）', { id: buildId })
  )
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
    appName: dir
  }
}

export async function runCheck() {
  if (state.running) return
  clearLogs()
  state.running = true
  state.runKind = 'check'
  state.runTarget = captureRunTarget()
  const checkScope = state.selectedDir ? `-App ${state.selectedDir}` : t('(全部)')
  pushLog('system', `> check.ps1 ${checkScope}`)
  const res = await api.run.check(state.selectedDir || undefined)
  if (!res.ok) {
    pushLog('stderr', res.error || t('启动失败'))
    state.running = false
    state.runKind = null
    state.runTarget = null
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
  // 全部 App 一起查：提示里不写具体 App 名，写成「全部 App」
  state.runTarget = { ...captureRunTarget(), appName: '' }
  pushLog('system', t('> check.ps1（所有 App）'))
  const res = await api.run.check(undefined)
  if (!res.ok) {
    pushLog('stderr', res.error || t('启动失败'))
    state.running = false
    state.runKind = null
    state.runTarget = null
  } else {
    state.runId = res.id
  }
}
