import { Notification, shell } from 'electron'
import fs from 'node:fs'
import { saveSettings } from '../store.js'
import { t } from '../i18n.js'

/** 窗口标题（任务栏 / Alt+Tab 显示的那个）。中英两种界面都叫这个名字，所以不走 t() */
export function windowTitle() {
  return 'Cream Pipe'
}

/* 界面缩放：允许 80%–150%。再小字看不清，再大在最小窗口（1120×720）下布局会挤 */
const ZOOM_MIN = 0.8
const ZOOM_MAX = 1.5
export function clampZoom(value) {
  const n = Number(value)
  if (!Number.isFinite(n)) return 1
  return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(n * 100) / 100))
}

export function register(ctx) {
  const { handleIpc } = ctx
  const getMainWindow = ctx.getMainWindow

  /* ---- 窗口按钮（自己画的，不是系统那三个） ---- */
  handleIpc('win:minimize', () => {
    getMainWindow()?.minimize()
    return { ok: true }
  })
  handleIpc('win:maximize', () => {
    const mainWindow = getMainWindow()
    if (!mainWindow) return { ok: false }
    if (mainWindow.isMaximized()) mainWindow.unmaximize()
    else mainWindow.maximize()
    return { ok: true, maximized: mainWindow.isMaximized() }
  })
  handleIpc('win:close', () => {
    getMainWindow()?.close()
    return { ok: true }
  })
  handleIpc('win:state', () => ({ ok: true, maximized: !!getMainWindow()?.isMaximized() }))

  /* ---- 界面缩放（设置页 + Ctrl +/-/0） ---- */
  handleIpc('ui:zoom', (_e, factor) => {
    const zoom = clampZoom(factor)
    const mainWindow = getMainWindow()
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.setZoomFactor(zoom)
    saveSettings({ zoomFactor: zoom })
    return { ok: true, zoomFactor: zoom }
  })

  /* ---- 系统通知 ---- */
  handleIpc('notify', (_e, { title, body } = {}) => {
    try {
      if (!Notification.isSupported()) return { ok: false, error: t('系统不支持通知') }
      const n = new Notification({ title: String(title || 'SteamSDK'), body: String(body || '') })
      n.on('click', () => {
        const mainWindow = getMainWindow()
        if (mainWindow && !mainWindow.isDestroyed()) {
          if (mainWindow.isMinimized()) mainWindow.restore()
          mainWindow.show()
          mainWindow.focus()
        }
      })
      n.show()
      return { ok: true }
    } catch (e) {
      return { ok: false, error: e.message }
    }
  })

  /* ---- 系统 ---- */
  handleIpc('shell:openPath', async (_e, target) => {
    if (!target) return { ok: false, error: t('路径为空') }
    if (!fs.existsSync(target)) return { ok: false, error: t('路径不存在：{path}', { path: target }) }
    const err = await shell.openPath(target)
    return err ? { ok: false, error: err } : { ok: true }
  })

  handleIpc('shell:openExternal', async (_e, url) => {
    if (!/^https?:\/\//i.test(String(url))) return { ok: false, error: t('只允许打开 http/https') }
    await shell.openExternal(url)
    return { ok: true }
  })
}
