import { app } from 'electron'
import fs from 'node:fs'
import {
  loadSettings,
  savePassword,
  clearPassword,
  readPassword
} from '../store.js'
import { getPaths, readSteamLogin } from '../sdk.js'
import { loginTest } from '../login.js'
import * as ptyconsole from '../ptyconsole.js'
import { describeLogin, forgetLogin } from '../forget.js'
import { t } from '../i18n.js'
import { clearPasswordCache } from './password-cache.js'

let consoleQuitWired = false

export function register(ctx) {
  const { handleIpc } = ctx

  /**
   * 拿用户刚填的账号密码真登一次，用来回答「我填的到底对不对」。
   * 跟 login:state 不是一回事：那个只读 config.vdf，只说明「这台机器以前登录过」。
   */
  handleIpc('login:test', async (e, { account, password, guardCode } = {}) => {
    const wc = e.sender
    const r = await loginTest(account, password, guardCode, loadSettings(), (msg) => {
      if (!wc.isDestroyed()) wc.send('login:progress', msg)
    })
    return { ok: true, ...r }
  })

  /**
   * 内置登录控制台（node-pty 伪终端）。
   * 和 login:test 的区别：那个是「用密码自动试一次」，这个是给用户一个能敲命令、
   * 能看到 steamcmd 原始输出的终端；PTY 让输出变成行缓冲，手机确认那句话能实时看到。
   */
  const sendConsole = (wc, channel, payload) => {
    if (!wc || wc.isDestroyed()) return
    wc.send(channel, payload)
  }
  handleIpc('login:consoleOpen', (e, { account } = {}) => {
    const wc = e.sender
    const settings = loadSettings()
    const p = getPaths(settings)
    if (!p.steamcmd) return { ok: false, error: t('还没设置 SDK 路径') }
    if (!fs.existsSync(p.steamcmd)) return { ok: false, error: t('找不到 {path}', { path: p.steamcmd }) }
    const r = ptyconsole.open({
      steamcmd: p.steamcmd,
      cwd: p.builderDir,
      account,
      emit: (evt) => {
        if (evt.type === 'data') sendConsole(wc, 'login:console:data', { id: evt.id, text: evt.text })
        else if (evt.type === 'mobile') sendConsole(wc, 'login:console:mobile', { id: evt.id })
        else sendConsole(wc, 'login:console:exit', { id: evt.id, code: evt.code })
      }
    })
    if (r.ok) {
      wc.once('destroyed', () => ptyconsole.close())
      if (!consoleQuitWired) {
        consoleQuitWired = true
        app.on('before-quit', () => ptyconsole.close())
      }
    }
    return r
  })
  handleIpc('login:consoleInput', (_e, { id, data } = {}) => ptyconsole.write(id, data))
  handleIpc('login:consoleResize', (_e, { id, cols, rows } = {}) => ptyconsole.resize(id, cols, rows))
  handleIpc('login:consoleClose', () => {
    ptyconsole.close()
    return { ok: true }
  })

  handleIpc('login:state', async () => {
    const s = loadSettings()
    const sc = readSteamLogin(s)
    const savedPassword = !!(await readPassword())
    return {
      ok: true,
      steamcmd: sc,
      saved: { hasPassword: savedPassword, account: s.account || '' },
      ready: sc.cached || savedPassword,
      checkedAt: Date.now()
    }
  })

  /** 「删除登录凭证」：先看有什么，再决定清不清 */
  handleIpc('login:describe', () => describeLogin(loadSettings()))
  handleIpc('login:forget', async () => {
    clearPasswordCache()
    const r = forgetLogin(loadSettings())
    // 清完把界面上的标记同步过去，标题栏那颗「凭据已存」要立刻消失
    return { ...r, hasPassword: !!(await readPassword()) }
  })

  handleIpc('cred:set', async (_e, password) => {
    clearPasswordCache()
    return savePassword(String(password ?? ''))
  })
  handleIpc('cred:clear', () => {
    clearPasswordCache()
    return clearPassword()
  })
}
