import { shell } from 'electron'
import { loadSettings } from '../store.js'
import { localStatus, startLocal, stopLocal, probePort, steamDevCfg, writeSteamDevCfg } from '../localserver.js'
import { t } from '../i18n.js'

export function register(ctx) {
  const { handleIpc } = ctx

  /* ---- 本地内容服务器 ---- */
  handleIpc('local:status', async () => {
    const st = localStatus(loadSettings())
    // 「在跑」和「真的能访问」是两件事，状态里必须分开报
    st.serving = st.running ? await probePort(st.port) : false
    return st
  })
  handleIpc('local:start', (_e, { port } = {}) => startLocal(loadSettings(), port || 80))
  handleIpc('local:stop', () => stopLocal())
  handleIpc('local:devcfg', (_e, { port } = {}) => steamDevCfg(loadSettings(), port || 80))
  handleIpc('local:enableDevcfg', (_e, { port } = {}) =>
    writeSteamDevCfg(loadSettings(), port || 80)
  )

  handleIpc('local:open', async () => {
    const st = localStatus(loadSettings())
    if (!st.running) return { ok: false, error: t('服务器没在跑，先点「启动」。') }
    if (!(await probePort(st.port))) {
      return {
        ok: false,
        error: t(
          'http://127.0.0.1:{port}/ 没有应答 —— 端口上可能挂着别的东西。先「停止」再「启动」一次。',
          { port: st.port }
        )
      }
    }
    const err = await shell.openExternal(st.url)
    return err ? { ok: false, error: String(err) } : { ok: true, url: st.url }
  })
}
