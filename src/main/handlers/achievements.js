import { loadSettings } from '../store.js'
import { readApp } from '../sdk.js'
import { clearAppAchievements } from '../steam-console.js'
import { t } from '../i18n.js'
import { isWindows } from '../platform.js'

export function register(ctx) {
  const { handleIpc } = ctx
  const getMainWindow = ctx.getMainWindow

  /* ---- 清空成就：走本机 Steam 客户端控制台，不联网、不需要 Web API 密钥 ---- */
  handleIpc('achievements:clear', async (_e, { dirName } = {}) => {
    if (!isWindows) return { ok: false, error: t('清空成就目前只支持 Windows。') }
    const s = loadSettings()
    const app = dirName ? readApp(dirName, s) : null
    if (!app || app.error) return { ok: false, error: app?.error || t('没选中 App。') }
    if (!app.appId) return { ok: false, error: t('这个 App 的构建脚本里没有 AppID，清不了成就。') }

    // 先把工具窗口放到前台：Windows 只允许前台进程把别的窗口切到前面，
    // 这里主动确认一次，成功率比单靠用户点击时高。
    let mainWindow = getMainWindow()
    if (mainWindow && !mainWindow.isDestroyed()) {
      try {
        if (mainWindow.isMinimized()) mainWindow.restore()
        mainWindow.show()
        mainWindow.focus()
      } catch {
        /* 窗口状态拿不到就算了 */
      }
    }

    const res = await clearAppAchievements(app.appId)

    // 清完成就把工具窗口还回来（Steam 刚被切到前台）
    try {
      app.focus({ steal: true })
    } catch {
      /* 老系统上 steal 不支持就算了 */
    }
    mainWindow = getMainWindow()
    if (mainWindow && !mainWindow.isDestroyed()) {
      try {
        if (mainWindow.isMinimized()) mainWindow.restore()
        mainWindow.show()
        mainWindow.focus()
      } catch {
        /* 窗口已经没了就算了 */
      }
    }
    return { ...res, appId: app.appId }
  })
}
