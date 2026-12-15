import { spawn, spawnSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import fs from 'node:fs'
import { StringDecoder } from 'node:string_decoder'
import { t } from './i18n.js'
import { isWindows, killTree } from './platform.js'

/* ------------------------------------------------------------------ *
 *  PowerShell 可执行文件解析：优先 pwsh(7+)，退回 Windows PowerShell
 * ------------------------------------------------------------------ */

let psExe = null
function resolvePowerShell() {
  if (psExe) return psExe
  for (const candidate of ['pwsh.exe', 'pwsh']) {
    const r = spawnSync(candidate, ['-NoProfile', '-Command', 'exit 0'], { windowsHide: true })
    if (r.status === 0) {
      psExe = candidate
      return psExe
    }
  }
  psExe = 'powershell.exe'
  return psExe
}

/* ------------------------------------------------------------------ *
 *  运行中的任务
 * ------------------------------------------------------------------ */

const runs = new Map()

export function listRuns() {
  return [...runs.values()].map((r) => ({
    id: r.id,
    label: r.label,
    script: r.script,
    startedAt: r.startedAt,
    lines: r.lines.length
  }))
}

export function isRunning(id) {
  return runs.has(id)
}

export function sendInput(id, text) {
  const r = runs.get(id)
  if (!r || !r.child.stdin.writable) return { ok: false, error: t('该任务没有可写入的 stdin') }
  r.child.stdin.write(String(text).replace(/\r?\n$/, '') + '\n')
  r.askedGuard = true
  return { ok: true }
}

export function killRun(id) {
  const r = runs.get(id)
  if (!r) return { ok: false, error: t('任务不存在或已结束') }
  // PowerShell 或 Node 脚本都会再拉起 steamcmd，必须整棵进程树一起杀
  killTree(r.child, { detached: r.detached })
  return { ok: true }
}

/** 退出/关闭窗口前结束所有还在跑的任务 */
export function killAllRuns() {
  for (const id of [...runs.keys()]) {
    try {
      killRun(id)
    } catch {
      /* 尽力而为 */
    }
  }
}

/* ------------------------------------------------------------------ *
 *  启动一个 PowerShell 脚本，实时流式回报输出
 * ------------------------------------------------------------------ */

/**
 * @param {object} o
 * @param {string} o.script      要执行的 .ps1 绝对路径
 * @param {string[]} [o.args]    传给脚本的参数
 * @param {string} [o.cwd]       工作目录
 * @param {string} [o.label]     界面上显示的名字
 * @param {string} [o.password]  仅用于日志脱敏；真正的密码由 build.ps1 从环境变量读取
 * @param {object} [o.env]       额外注入的环境变量
 * @param {(e:{stream:string,line:string,raw:string})=>void} [o.onData]
 * @param {(e:{kind:string,hint:string})=>void} [o.onPrompt]
 * @param {(e:{code:number|null,runId:string})=>void} [o.onExit]
 */
export function runScript({
  script,
  args = [],
  cwd,
  label = '',
  password = '',
  env = {},
  onData,
  onPrompt,
  onExit
}) {
  if (!fs.existsSync(script)) {
    onExit?.({ code: -1, runId: null, error: t('脚本不存在：{path}', { path: script }) })
    return null
  }

  const id = randomUUID()
  const nodeScript = /\.m?js$/i.test(script)
  const exe = nodeScript ? process.execPath : resolvePowerShell()

  // 用 -File 而不是 -Command 拼接字符串：
  //   * 参数作为真正的 argv 传进去，不会出现 '-App' 被当成位置参数的引号陷阱
  //   * pwsh 7 管道输出默认就是 UTF-8，不需要再塞 OutputEncoding 前置语句，
  //     否则参数绑定阶段的报错还是会以 OEM 代码页输出、中文变乱码
  const exeArgs = nodeScript
    ? [script, ...args]
    : ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', script, ...args]

  // Linux/macOS 没有 PowerShell，构建/检查走随包的 Node 脚本；用 Electron 自己
  // 作为 Node 运行（ELECTRON_RUN_AS_NODE），不需要系统另外装 node。
  // Unix 上放进独立进程组，取消任务时能连同它启动的 steamcmd 一起结束。
  const detached = nodeScript && !isWindows
  const child = spawn(exe, exeArgs, {
    cwd: cwd || undefined,
    windowsHide: true,
    detached,
    env: {
      ...process.env,
      PYTHONIOENCODING: 'utf-8',
      ...(nodeScript ? { ELECTRON_RUN_AS_NODE: '1' } : {}),
      ...env
    }
  })

  const record = {
    id,
    label,
    script,
    startedAt: Date.now(),
    lines: [],
    child,
    detached
  }
  runs.set(id, record)

  let bufOut = ''
  let bufErr = ''
  const decOut = new StringDecoder('utf8')
  const decErr = new StringDecoder('utf8')

  // 万一密码以任何形式回显到输出里，这里兜底抹掉，绝不进界面
  const scrub = (s) => (password ? String(s).split(password).join('********') : String(s))

  const emit = (stream, rawText) => {
    if (!rawText) return
    // 缓冲里保留未脱敏的原文，按整行再脱敏 —— 密码被 chunk 截断时也能匹配到
    const key = stream === 'stderr' ? 'bufErr' : 'bufOut'
    let buf = (key === 'bufErr' ? bufErr : bufOut) + rawText
    const parts = buf.split(/\r?\n/)
    buf = parts.pop() ?? ''
    if (key === 'bufErr') bufErr = buf
    else bufOut = buf

    for (const rawLine of parts) {
      if (rawLine === '' && stream === 'stderr') continue
      const line = scrub(rawLine)
      record.lines.push({ stream, line, t: Date.now() })
      onData?.({ stream, line, raw: line })
    }

    const text = rawText
    // 手机令牌：steamcmd 会停在「Please confirm the login in the Steam Mobile app」
    // 上等你 —— 不用输任何码，去手机上点一下就行。这条要抢在下面「验证码」那条前面判，
    // 因为那句话里也含 "Steam Guard"。stdout 被块缓冲时看不到，属于尽力而为。
    if (
      !record.askedMobile &&
      /Steam Guard mobile authenticator|confirm the login in the Steam Mobile app/i.test(text)
    ) {
      record.askedMobile = true
      onPrompt?.({
        kind: 'mobile-confirm',
        hint: t('Steam 要你在手机上确认 —— 打开 Steam App，点「确认登录」。这边会自己继续')
      })
    }

    // Steam Guard / 两步验证：构建时密码走 PowerShell 管道，验证码只能在启动时通过
    // STEAMSDK_GUARD_CODE 环境变量给 steamcmd；运行中往 pwsh stdin 写是到不了 steamcmd 的，
    // 所以这里只提示“本次会失败”，真正的补码入口在失败后的「带验证码重试」。
    if (!record.askedGuard && /two-?factor|guard code|verification code|验证码/i.test(text)) { // i18n-ignore
      record.askedGuard = true
      onPrompt?.({
        kind: 'guard-notice',
        hint: t('Steam 要 Steam Guard 验证码 —— 构建过程中没法中途补码，本次会失败；结束后在下面输入验证码重试')
      })
    }
  }

  child.stdout.on('data', (d) => emit('stdout', decOut.write(d)))
  child.stderr.on('data', (d) => emit('stderr', decErr.write(d)))

  child.on('error', (err) => {
    onData?.({ stream: 'stderr', line: t('无法启动 {exe}：{message}', { exe, message: err.message }), raw: '' })
  })

  child.on('close', (code) => {
    emit('stdout', decOut.end())
    emit('stderr', decErr.end())
    // 最后一行没有换行结尾时，上面的 emit 会把它留在 buf 里；这里补发出来
    for (const stream of ['stdout', 'stderr']) {
      const raw = stream === 'stderr' ? bufErr : bufOut
      if (!raw) continue
      if (stream === 'stderr') bufErr = ''
      else bufOut = ''
      if (raw === '' && stream === 'stderr') continue
      const line = scrub(raw)
      record.lines.push({ stream, line, t: Date.now() })
      onData?.({ stream, line, raw: line })
    }
    runs.delete(id)
    onExit?.({ code, runId: id, lines: record.lines })
  })

  return { id, pid: child.pid }
}
