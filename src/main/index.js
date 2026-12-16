import { app, BrowserWindow, ipcMain, shell, dialog } from 'electron'
import { EventEmitter } from 'node:events'
import path from 'node:path'
import fs from 'node:fs'

import { loadSettings, saveSettings } from './store.js'
import { cleanupProbe } from './dropzone.js'
import { pruneOldDownloads } from './updater.js'
import { listRuns, killAllRuns } from './runner.js'
import { resolveBundledScriptsDir, setBundledScriptsDir } from './scripts.js'
import { setLanguage, t } from './i18n.js'
import { isWindows } from './platform.js'
import {
  startWebServer,
  parseWebArgs,
  isLoopbackHost,
  cleanupOldUploads
} from './web-server.js'
import * as settingsHandlers from './handlers/settings.js'
import * as steamHandlers from './handlers/steam.js'
import * as loginHandlers from './handlers/login.js'
import * as sdkHandlers from './handlers/sdk.js'
import * as appsHandlers from './handlers/apps.js'
import * as dropHandlers from './handlers/drop.js'
import * as localHandlers from './handlers/local.js'
import * as updateHandlers from './handlers/update.js'
import * as windowHandlers from './handlers/window.js'
import * as achievementsHandlers from './handlers/achievements.js'
import * as runHandlers from './handlers/run.js'
import { autoInstallScripts } from './handlers/sdk.js'
import { windowTitle, clampZoom } from './handlers/window.js'

let mainWindow = null
let webServer = null
let webBroadcast = null
let webUploadDir = ''
const ipcHandlers = new Map()
/**
 * 网页后端标记：只由纯 Node 启动器 scripts/web-node.cjs 设置。
 * 桌面程序不再提供 --web，网页版统一由 scripts/web-node.cjs / 网页部署包启动。
 */
const IS_WEB = process.env.CREAM_PIPE_WEB === '1'
/** 只存在于桌面壳里、网页版由浏览器端处理或直接拒绝的通道 */
const WEB_BLOCKED_CHANNELS = new Set([
  'sdk:pickFolder',
  'shell:openPath',
  'shell:openExternal',
  'win:minimize',
  'win:maximize',
  'win:close',
  'win:state',
  'ui:zoom',
  'notify',
  'run:login',
  'local:open',
  'app:openVdf',
  'update:info',
  'update:check',
  'update:download',
  'update:cancelDownload',
  'update:install',
  'update:openReleases',
  'update:cleanup'
])

/* ------------------------------------------------------------------ *
 *  窗口
 * ------------------------------------------------------------------ */

/* 任务栏 / 窗口图标。开发模式读仓库里的 build/，打包后读 resources/
 * （由 electron-builder 的 extraResources 拷进去）。
 * Windows 用 .ico（多尺寸，任务栏小图才清晰），其它平台用 .png。 */
function appIconPath() {
  const name = process.platform === 'win32' ? 'icon.ico' : 'icon.png'
  const roots = app.isPackaged
    ? [process.resourcesPath]
    : [path.join(__dirname, '../../build')]
  for (const root of roots) {
    for (const file of [name, 'icon.png']) {
      const p = path.join(root, file)
      try {
        if (fs.existsSync(p)) return p
      } catch {
        /* 读不到就试下一个 */
      }
    }
  }
  return undefined
}

function createWindow() {
  const settings = loadSettings()
  const b = settings.windowBounds || {}

  mainWindow = new BrowserWindow({
    width: b.width || 1440,
    height: b.height || 920,
    x: b.x,
    y: b.y,
    minWidth: 1120,
    minHeight: 720,
    show: false,
    backgroundColor: '#171a21',
    title: windowTitle(),
    // 任务栏 / Alt+Tab 图标。打包后 exe 里也嵌了同一份，但显式给一份
    // 能让开发模式（跑的是 electron.exe）也显示自己的图标，而不是 Electron 的默认原子。
    icon: appIconPath(),
    autoHideMenuBar: true,
    // 不用 titleBarOverlay：那是系统画的按钮，样式跟着 Windows 走，
    // 跟我们的顶栏对不齐，hover 也改不了。自己画三个按钮（见 TitleBar.vue）。
    titleBarStyle: 'hidden',
    frame: false,
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      sandbox: false,
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  mainWindow.on('ready-to-show', () => mainWindow.show())

  // 还有构建/检查在跑时关窗先确认：退出会中止任务，不能悄悄杀掉上传
  let forceClose = false
  mainWindow.on('close', (e) => {
    if (forceClose) return
    if (!listRuns().length) return
    e.preventDefault()
    const choice = dialog.showMessageBoxSync(mainWindow, {
      type: 'question',
      buttons: [t('取消'), t('停止任务并退出')],
      defaultId: 0,
      cancelId: 0,
      title: t('还有任务在运行'),
      message: t('还有构建或检查任务在运行'),
      detail: t('现在退出会中止正在运行的任务。')
    })
    if (choice === 1) {
      forceClose = true
      killAllRuns()
      mainWindow.close()
    }
  })

  // 记住的界面缩放：页面加载完再套（导航会重置缩放，所以绑 did-finish-load）
  mainWindow.webContents.on('did-finish-load', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return
    mainWindow.webContents.setZoomFactor(clampZoom(loadSettings().zoomFactor))
  })

  // 最大化状态变了要告诉界面，按钮图标得跟着换
  const tellMaximized = () => {
    if (!mainWindow || mainWindow.isDestroyed()) return
    mainWindow.webContents.send('win:maximized', mainWindow.isMaximized())
  }
  mainWindow.on('maximize', tellMaximized)
  mainWindow.on('unmaximize', tellMaximized)

  const persistBounds = () => {
    if (!mainWindow || mainWindow.isDestroyed()) return
    const bounds = mainWindow.getBounds()
    saveSettings({ windowBounds: bounds })
  }
  mainWindow.on('resize', persistBounds)
  mainWindow.on('move', persistBounds)

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url)
    return { action: 'deny' }
  })

  if (process.env.ELECTRON_RENDERER_URL) {
    mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL)
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'))
  }
}

/* ------------------------------------------------------------------ *
 *  工具
 * ------------------------------------------------------------------ */

const send = (channel, payload) => {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send(channel, payload)
  }
  if (webBroadcast) {
    try {
      webBroadcast(channel, payload)
    } catch {
      /* 网页客户端断开不影响主流程 */
    }
  }
}

/* ------------------------------------------------------------------ *
 *  IPC
 * ------------------------------------------------------------------ */

function registerIpc() {
  const handleIpc = (channel, fn) => {
    ipcHandlers.set(channel, fn)
    ipcMain.handle(channel, fn)
  }
  const ctx = {
    handleIpc,
    getMainWindow: () => mainWindow,
    send
  }
  settingsHandlers.register(ctx)
  steamHandlers.register(ctx)
  loginHandlers.register(ctx)
  sdkHandlers.register(ctx)
  appsHandlers.register(ctx)
  dropHandlers.register(ctx)
  localHandlers.register(ctx)
  updateHandlers.register(ctx)
  windowHandlers.register(ctx)
  achievementsHandlers.register(ctx)
  runHandlers.register(ctx)
}

/* ------------------------------------------------------------------ *
 *  网页版：复用上面注册的同一套处理器，经 HTTP/SSE 暴露给浏览器
 * ------------------------------------------------------------------ */

async function invokeForWeb(channel, args) {
  if (WEB_BLOCKED_CHANNELS.has(channel)) {
    throw new Error('Not available in web mode: ' + channel)
  }
  const fn = ipcHandlers.get(channel)
  if (!fn) throw new Error('Unknown channel: ' + channel)

  // 模拟 IPC 的 event.sender：登录控制台等处理器会 send 事件或注册 once('destroyed')
  const sender = new EventEmitter()
  sender.send = (ch, payload) => {
    try {
      webBroadcast?.(ch, payload)
    } catch {
      /* 客户端断开不影响主流程 */
    }
  }
  sender.isDestroyed = () => false

  const result = await fn({ sender }, ...args)

  // 网页拖入的压缩包 / 文件夹先上传到服务器暂存目录；导入完成后删掉原始上传内容
  if (channel === 'drop:apply' && result?.ok && webUploadDir) {
    const spec = args?.[0] || {}
    const target = spec.kind === 'archive' ? spec.archive : spec.kind === 'folder' ? spec.dir : ''
    const recursive = spec.kind === 'folder'
    try {
      if (!target) return result
      const uploaded = path.resolve(String(target))
      const root = path.resolve(webUploadDir)
      if (uploaded.startsWith(root + path.sep)) {
        fs.rmSync(uploaded, { recursive, force: true })
        let parent = path.dirname(uploaded)
        while (parent.startsWith(root + path.sep)) {
          try {
            if (fs.readdirSync(parent).length === 0) fs.rmSync(parent, { recursive: true, force: true })
            else break
          } catch {
            break
          }
          parent = path.dirname(parent)
        }
      }
    } catch {
      /* 删不掉就留给下次启动清理 */
    }
  }
  return result
}

async function startWebMode() {
  const opt = parseWebArgs(process.argv)
  if (!opt.ok) {
    console.error('[web] ' + opt.error)
    app.exit(1)
    return
  }
  // 非本机回环地址必须设置密码：网页版能改服务器上的 SDK 文件并执行构建
  if (!isLoopbackHost(opt.host) && !opt.password) {
    console.error(
      '[web] Refusing to listen on ' +
        opt.host +
        ' without a password. Set CREAM_PIPE_WEB_PASSWORD (or pass --password).'
    )
    app.exit(1)
    return
  }
  webUploadDir = path.join(app.getPath('userData'), 'web-uploads')
  cleanupOldUploads(webUploadDir)
  try {
    webServer = await startWebServer({
      host: opt.host,
      port: opt.port,
      username: opt.username,
      password: opt.password,
      rendererDir: path.join(__dirname, '../renderer'),
      uploadDir: webUploadDir,
      version: app.getVersion(),
      invoke: invokeForWeb
    })
    webBroadcast = webServer.broadcast
    console.log(`[web] Cream Pipe web server listening on ${webServer.url}`)
    if (opt.password) console.log(`[web] Basic auth user: ${opt.username}`)
    else console.log('[web] No password configured; loopback access only.')
  } catch (e) {
    console.error('[web] Failed to start: ' + (e?.message || e))
    app.exit(1)
  }
}

/* ------------------------------------------------------------------ *
 *  生命周期
 * ------------------------------------------------------------------ */

/** 从旧品牌 SteamSDK Tool 的 userData 目录迁移设置、凭据与密钥（仅打包版，首次运行新名字时） */
function migrateLegacyUserData() {
  if (!app.isPackaged) return
  try {
    const newDir = app.getPath('userData')
    const oldDir = path.join(app.getPath('appData'), 'steamsdk-tool')
    if (path.resolve(newDir) === path.resolve(oldDir)) return
    if (fs.existsSync(path.join(newDir, 'settings.json'))) return
    if (!fs.existsSync(oldDir)) return
    fs.mkdirSync(newDir, { recursive: true })
    for (const name of ['settings.json', 'credentials.bin', 'webapi.key', 'Local State', 'depot-platforms.json']) {
      const from = path.join(oldDir, name)
      const to = path.join(newDir, name)
      if (fs.existsSync(from) && !fs.existsSync(to)) fs.copyFileSync(from, to)
    }
  } catch {
    /* 迁移失败不挡启动，用户仍可在设置里重新填 */
  }
}

if (!IS_WEB && !app.requestSingleInstanceLock()) {
  app.quit()
} else {
  if (!IS_WEB) {
    app.on('second-instance', () => {
      if (mainWindow) {
        if (mainWindow.isMinimized()) mainWindow.restore()
        mainWindow.focus()
      }
    })
  }

  app.whenReady().then(async () => {
    migrateLegacyUserData()
    // 任务栏 / 开始菜单靠这个 ID 认「这是哪个应用」。
    //
    // **开发版必须用另一个 ID**：开发时跑的是 node_modules\electron\dist\electron.exe，
    // 如果和打包版共用一个 ID，Windows 会把「com.yingyu.creampipe」这个身份跟
    // electron.exe 的图标（那个原子球）绑在一起缓存下来 —— 用户装好的应用再打开，
    // 任务栏和快捷方式就会显示成 Electron 的图标。以前好几轮「图标又变回 electron」
    // 都是这个原因，不是打包没带图标。
    if (isWindows) {
      app.setAppUserModelId(
        app.isPackaged ? 'com.yingyu.creampipe' : 'com.yingyu.creampipe.dev'
      )
    }
    // 工具自带的构建脚本在安装包的 resources\scripts 下（开发时在仓库的 resources\scripts）。
    // 先定下位置，再给当前 SDK 补一次 —— 干净机器上 SDK 里本来就没有 build.ps1 / check.ps1。
    try {
      setBundledScriptsDir(
        resolveBundledScriptsDir({
          isPackaged: app.isPackaged,
          resourcesPath: process.resourcesPath,
          appPath: app.getAppPath()
        })
      )
    } catch (e) {
      console.error('[scripts] resolve bundled dir failed:', e)
    }
    pruneOldDownloads()
    // 上次运行（崩溃/强退）可能留下没清掉的解压探测目录，这里补一刀
    try {
      cleanupProbe(loadSettings())
    } catch (e) {
      console.error('[drop] cleanup probe failed:', e)
    }
    autoInstallScripts()
    // 先把界面语言定下来（auto 时看系统语言），否则建窗口时的标题还是默认中文
    setLanguage(loadSettings().language)
    registerIpc()
    if (IS_WEB) {
      await startWebMode()
    } else {
      createWindow()
      app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow()
      })
    }
  })

  app.on('window-all-closed', () => {
    if (!IS_WEB && process.platform !== 'darwin') app.quit()
  })

  app.on('before-quit', () => {
    try {
      killAllRuns()
    } catch {
      /* 尽力而为 */
    }
    try {
      if (webServer) void webServer.close()
    } catch {
      /* ignore */
    }
  })
}
