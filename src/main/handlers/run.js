import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { loadSettings } from '../store.js'
import { getPaths, cleanupPreviewArtifacts } from '../sdk.js'
import { runScript, killRun, sendInput, listRuns } from '../runner.js'
import { t } from '../i18n.js'
import { isWindows, isMac } from '../platform.js'
import { ensureRunScript } from './sdk.js'
import { currentPassword } from './password-cache.js'
import { resolveBuildAuth, hasSteamcmdCachedLogin } from '../build-auth.js'

export function register(ctx) {
  const { handleIpc } = ctx
  const send = ctx.send

  /* ---- 执行 ---- */
  handleIpc('run:check', (_e, { dirName } = {}) => {
    const s = loadSettings()
    const p = getPaths(s)
    const missing = ensureRunScript(s, p, 'check')
    if (missing) return { ok: false, error: missing }
    const args = dirName ? ['-App', dirName] : []
    const handle = runScript({
      script: p.checkScript,
      args,
      cwd: p.contentBuilder,
      label: dirName ? t('检查 {app}', { app: dirName }) : t('检查全部'),
      onData: (d) => send('run:data', { kind: 'check', ...d }),
      onExit: (d) => send('run:exit', { kind: 'check', ...d })
    })
    return handle ? { ok: true, ...handle } : { ok: false, error: missing || t('check.ps1 启动失败') }
  })

  handleIpc('run:build', async (_e, { dirName, preview = true, password, local = false, guardCode } = {}) => {
    const s = loadSettings()
    const p = getPaths(s)

    const missing = ensureRunScript(s, p, 'build')
    if (missing) return { ok: false, error: missing }

    // -User 是必填（脚本不再自带默认账号）：账号空着时先说清楚，别让 steamcmd 卡在登录提示上
    if (!String(s.account || '').trim()) {
      return { ok: false, error: t('还没填 Steam 账号名（设置 → 登录凭据）—— 上传要用它登录 steamcmd。') }
    }

    const pw = await currentPassword(password, s.account, { allowCache: !!String(guardCode || '').trim() })

    // 没有保存/输入的密码时，只要 steamcmd 自己还有缓存登录令牌就照样能构建；
    // 两者都没有才让用户补密码。
    const auth = resolveBuildAuth({
      password: pw,
      guardCode,
      steamcmdCached: hasSteamcmdCachedLogin(s)
    })
    if (auth.missing) {
      return {
        ok: false,
        needsPassword: true,
        error: t('需要 Steam 账号密码：steamcmd 没有缓存凭据。请在下方输入，或先点「登录一次」。')
      }
    }

    const args = ['-App', dirName, '-User', s.account]
    if (preview) args.push('-Preview')
    if (local) args.push('-Local')

    // 用户关掉的 Depot 不参与这次构建：传给 build.ps1 在临时 vdf 里注释掉
    const offList = (s.uploadOff || {})[dirName]
    const skipDepots = (Array.isArray(offList) ? offList : [])
      .map((x) => String(x).trim())
      .filter((x) => /^\d+$/.test(x))

    const handle = runScript({
      script: p.buildScript,
      args,
      cwd: p.contentBuilder,
      label: (local ? t('本地服务器') : preview ? 'Preview' : t('正式上传')) + ' ' + dirName,
      password: auth.password,
      env: {
        STEAMSDK_BUILD_PASSWORD: auth.password,
        STEAMSDK_USE_CACHED_LOGIN: auth.useCachedLogin ? '1' : '',
        STEAMSDK_GUARD_CODE: String(guardCode || '').trim(),
        ...(skipDepots.length ? { STEAMSDK_SKIP_DEPOTS: skipDepots.join(',') } : {})
      },
      onData: (d) => send('run:data', { kind: 'build', ...d }),
      onPrompt: (d) => send('run:prompt', { kind: 'build', ...d }),
      onExit: (d) => {
        // 硬杀时 build.ps1 的 finally 不会跑，这里兜底清掉临时 preview 脚本
        cleanupPreviewArtifacts(dirName, loadSettings())
        send('run:exit', { kind: 'build', ...d })
      }
    })
    return handle
      ? { ok: true, preview, local, ...handle }
      : { ok: false, error: t('build.ps1 未找到，请在设置里检查 SDK 路径') }
  })

  /**
   * 打开一个真正的控制台窗口跑 steamcmd，让用户交互登录一次。
   * 登录成功后 steamcmd 会自己保存凭据，之后构建就不需要密码了。
   */
  handleIpc('run:login', () => {
    const p = getPaths(loadSettings())
    if (!p.steamcmd) return { ok: false, error: t('还没设置 SDK 路径') }
    if (!fs.existsSync(p.steamcmd)) return { ok: false, error: t('找不到 {path}', { path: p.steamcmd }) }
    try {
      if (isWindows) {
        spawn(`start "SteamSDK 登录" "${p.steamcmd}"`, { // i18n-ignore 控制台窗口标题是 start 命令参数
          shell: true,
          detached: true,
          windowsHide: false,
          cwd: p.builderDir
        }).unref()
      } else if (isMac) {
        spawn('open', ['-a', 'Terminal', p.steamcmd], {
          detached: true,
          stdio: 'ignore'
        }).unref()
      } else {
        const candidates = ['x-terminal-emulator', 'gnome-terminal', 'konsole', 'xfce4-terminal', 'xterm']
        let term = ''
        const pathDirs = String(process.env.PATH || '').split(path.delimiter).filter(Boolean)
        outer: for (const name of candidates) {
          for (const dir of pathDirs) {
            const full = path.join(dir, name)
            try {
              fs.accessSync(full, fs.constants.X_OK)
              term = full
              break outer
            } catch {
              /* 继续找 */
            }
          }
        }
        if (!term) return { ok: false, error: t('找不到可用的终端程序，请使用内置登录控制台。') }
        const termArgs = path.basename(term) === 'gnome-terminal'
          ? ['--', p.steamcmd]
          : ['-e', p.steamcmd]
        spawn(term, termArgs, { detached: true, stdio: 'ignore', cwd: p.builderDir }).unref()
      }
      return { ok: true }
    } catch (e) {
      return { ok: false, error: e.message }
    }
  })

  handleIpc('run:cancel', (_e, runId) => killRun(runId))
  handleIpc('run:input', (_e, { runId, text }) => sendInput(runId, text))
  handleIpc('run:list', () => listRuns())
}
