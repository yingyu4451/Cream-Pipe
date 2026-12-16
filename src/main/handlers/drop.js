import { loadSettings } from '../store.js'
import { analyzeTarget, applyDrop, cleanupProbe } from '../dropzone.js'

export function register(ctx) {
  const { handleIpc } = ctx

  /* ---- 拖进来的文件夹 / 压缩包 ---- */
  handleIpc('drop:analyze', (e, { target } = {}) => {
    try {
      return analyzeTarget(target, loadSettings(), (msg) => {
        if (!e.sender.isDestroyed()) e.sender.send('drop:progress', msg)
      })
    } catch (e2) {
      return { ok: false, error: e2.message }
    }
  })
  handleIpc('drop:apply', async (_e, spec = {}) => {
    try {
      return await applyDrop(spec, loadSettings())
    } catch (e) {
      return { ok: false, error: e.message }
    }
  })
  // 导入窗口关掉时清掉 .drop-probe：解压缓存不该长期留在 buildsRoot 里
  handleIpc('drop:cleanup', () => cleanupProbe(loadSettings()))
}
