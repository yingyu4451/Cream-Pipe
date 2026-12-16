import { app, BrowserWindow, ipcMain, shell, dialog, Notification } from 'electron'
import { spawn } from 'node:child_process'
import { EventEmitter } from 'node:events'
import path from 'node:path'
import fs from 'node:fs'

import {
  loadSettings,
  saveSettings,
  savePassword,
  readPassword,
  clearPassword,
  hasPassword,
  encryptionAvailable,
  rememberBranch,
  saveApiKey,
  readApiKey,
  clearApiKey,
  setDepotMeta,
  readDepotMeta,
  rememberAppId,
  setIgnoredProblem,
  setOnboarded
} from './store.js'
import {
  sdkStatus,
  scanApps,
  readApp,
  listHistory,
  readLog,
  setAppBranch,
  cleanupPreviewArtifacts,
  createApp,
  renameApp,
  updateAppFields,
  updateDepotFields,
  addDepot,
  removeDepot,
  ensureDepotContentDir,
  syncDepotRoots,
  describeDelete,
  deleteApp,
  scanOrphans,
  adoptOrphans,
  suggestDepotId,
  defaultContentRoot,
  detectSdkRoots,
  getPaths,
  readSteamLogin,
  readSteamAccounts,
  resolveDepotPath
} from './sdk.js'
import { loginTest } from './login.js'
import * as ptyconsole from './ptyconsole.js'
import { preflightApp } from './preflight.js'
import { describeLogin, forgetLogin } from './forget.js'
import {
  checkUpdate,
  downloadUpdate,
  installUpdate,
  cleanupDownloads,
  pruneOldDownloads,
  openReleases,
  currentVersion,
  repoUrl,
  isPortable,
  canIncremental,
  incrementalDownload,
  incrementalInstall,
  cancelUpdateDownload,
  consumeDownloadCancelFlag
} from './updater.js'
import { analyzeTarget, applyDrop, cleanupProbe } from './dropzone.js'
import { clearAppAchievements } from './steam-console.js'
import { localStatus, startLocal, stopLocal, probePort, steamDevCfg, writeSteamDevCfg } from './localserver.js'
import {
  PLATFORMS,
  DEPOT_OS,
  DEPOT_ARCH,
  DEPOT_ARCH_BY_OS,
  DEPOT_LANGUAGES
} from './vdf-edit.js'
import {
  testKey,
  getPartnerApps,
  getAppDepotVersions,
  getAppBetas,
  getAppBuilds,
  setAppBuildLive,
  enrichDepotsWithBuilds,
  diffDepots,
  diffBranches,
  summarizeAppDepots,
  PLATFORM_LABEL
} from './steamapi.js'
import { fetchAppDepotsViaSteamcmd } from './steamcmdinfo.js'
import { createDepotPlatformService } from './depot-platforms.js'
import { runScript, killRun, sendInput, listRuns, killAllRuns } from './runner.js'
import {
  resolveBundledScriptsDir,
  setBundledScriptsDir,
  ensureScripts,
  installScripts,
  inspectScripts
} from './scripts.js'
import { setLanguage, currentLanguage, systemLocale, t } from './i18n.js'
import { isWindows, isMac } from './platform.js'
import {
  startWebServer,
  parseWebArgs,
  isLoopbackHost,
  cleanupOldUploads
} from './web-server.js'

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

/** 窗口标题（任务栏 / Alt+Tab 显示的那个）。中英两种界面都叫这个名字，所以不走 t() */
function windowTitle() {
  return 'Cream Pipe'
}

/**
 * `GetPartnerAppListForWebAPIKey` 是一次 20–40 KB 的网络请求，命中 10 分钟缓存。
 * 向导 / 同步 Depot / 密钥校验都要它 —— 每次点都现拉会让「新建 App」感觉卡住。
 */
let partnerAppsCache = { key: '', at: 0, apps: [] }
let partnerAppsInflight = null
const PARTNER_APPS_TTL_MS = 10 * 60 * 1000

function invalidatePartnerAppsCache() {
  partnerAppsCache = { key: '', at: 0, apps: [] }
  partnerAppsInflight = null
}

/** 命中且没过期就同步返回；否则返回 null（调用方可以决定要不要等） */
function peekPartnerApps(key) {
  if (!key) return null
  if (partnerAppsCache.key === key && Date.now() - partnerAppsCache.at < PARTNER_APPS_TTL_MS) {
    return partnerAppsCache.apps
  }
  return null
}

async function cachedPartnerApps(key) {
  if (!key) return []
  const hit = peekPartnerApps(key)
  if (hit) return hit
  if (partnerAppsInflight?.key === key) return partnerAppsInflight.promise
  const promise = getPartnerApps(key).then((apps) => {
    partnerAppsCache = { key, at: Date.now(), apps }
    return apps
  })
  partnerAppsInflight = { key, promise }
  const clear = () => {
    if (partnerAppsInflight?.promise === promise) partnerAppsInflight = null
  }
  promise.then(clear, clear)
  return promise
}

function partnerMetaFrom(apps, appId) {
  const known = (apps || []).find((a) => String(a.appid) === String(appId))
  return {
    appId: String(appId),
    appIdKnown: !!known,
    appName: known?.name || '',
    partnerAppCount: (apps || []).length
  }
}

/**
 * App 名字 / 是否在密钥权限内只用于界面提示，不能让它挡住 Depot 结果：
 * 缓存命中就同步给；没命中就后台拉，拉完发事件更新界面。
 */
function appMetaOrBackground(key, appId, sender, token) {
  const apps = peekPartnerApps(key)
  if (apps) return partnerMetaFrom(apps, appId)
  cachedPartnerApps(key)
    .then((list) => {
      if (sender && !sender.isDestroyed()) {
        sender.send('steam:appMeta', { ...partnerMetaFrom(list, appId), ...(token ? { token } : {}) })
      }
    })
    .catch(() => {
      /* 拉不到就保持无名字，不影响 Depot 列表 */
    })
  return { appId: String(appId), appIdKnown: null, appName: '', partnerAppCount: null }
}

/**
 * 用 steamcmd 的 app_info_print 读某个 App 的 depot 列表。
 * 这是「不是管理员、拿不到 partner 密钥」时唯一能读到后台真实 DepotID 的路子 ——
 * 复用他们上传构建用的那个账号（密码走应用已经存好的 DPAPI 凭据）。
 */
async function viaSteamcmd(appId, settings) {
  const p = getPaths(settings)
  if (!p.steamcmd) return { ok: false, error: t('还没设置 SDK 路径') }
  const username = String(settings.account || '').trim()
  if (!username) {
    return {
      ok: false,
      error: t('还没有配置 Steam 账号名（设置 → 账号）'),
      needsPassword: true
    }
  }
  const password = await readPassword()
  if (!password) {
    return {
      ok: false,
      needsPassword: true,
      error: t('需要 Steam 账号 {account} 的密码才能用 steamcmd 查后台 Depot（设置里没存密码）', {
        account: username
      })
    }
  }

  try {
    const r = await fetchAppDepotsViaSteamcmd({
      appId,
      steamcmd: p.steamcmd,
      username,
      password,
      cwd: p.builderDir
    })
    if (!r.ok) return r
    // steamcmd 那边解析出来的字段名跟 Web API 一样（depotid / oslist / maxsize…），
    // 必须过同一个 summarizeAppDepots —— 不然向导拿到的是 depotid，
    // 界面读的是 depotId， DepotID 那一列会静默变成空白。
    return {
      ok: true,
      via: 'steamcmd',
      appId: r.appId,
      appIdKnown: true,
      appName: r.appName || '',
      anonymous: !!r.anonymous,
      depots: summarizeAppDepots(r.depots),
      // 原始结构留着，给「与后台对账」用 —— diffDepots 读的是 manifests 数组，
      // 而 summarizeAppDepots 只挑了一个代表 manifest 出来。
      rawDepots: r.depots,
      // app_info_print 的 manifests 以**分支名**为键（public / prerelease…），
      // 所以分支列表能直接推出来，不需要 Web API 的 GetAppBetas。
      betas: steamBranchesFrom(r.depots)
    }
  } catch (e) {
    return { ok: false, error: t('steamcmd 查询失败：{message}', { message: e.message }) }
  }
}

/**
 * Web API 的 GetAppDepotVersions 只回 DepotID，不带平台（publisher 密钥看不到 oslist）。
 * 平台只能靠 steamcmd 的 app_info_print 补：
 *   - 平台表持久化到 userData（7 天内直接复用；重启后也在）；
 *   - resolveDepotPlatforms 先同步返回当前已知结果，缺平台的由 depotPlatforms 在后台补齐并发事件；
 *   - 补不到的 depot 10 分钟内不重复跑 steamcmd。
 */
const depotPlatforms = createDepotPlatformService({
  cacheFile: () => path.join(app.getPath('userData'), 'depot-platforms.json'),
  fetchPlatforms: (appId, settings) => viaSteamcmd(appId, settings),
  onResult: (sender, payload) => {
    if (sender && !sender.isDestroyed()) sender.send('steam:depotPlatforms', payload)
  },
  t
})

/** 立即用缓存补平台；缺的交给后台 steamcmd，不在这里等 */
function resolveDepotPlatforms(appId, settings, steamDepots, sender, token) {
  const { list, pendingCount } = depotPlatforms.resolve(appId, settings, steamDepots, sender, token ? { token } : null)
  return {
    depots: list,
    platformsPending: pendingCount > 0,
    platformsPendingCount: pendingCount
  }
}

/** 从 app_info_print 的 depot manifests 里推出这个 App 有哪些分支（public / beta…）。 */
function steamBranchesFrom(depots = []) {
  const keys = new Set()
  for (const d of depots || []) {
    for (const m of d.manifests || []) if (m.branch) keys.add(String(m.branch))
  }
  return [...keys].map((betakey) => ({ betakey, description: '', buildid: '' }))
}

/**
 * 用 steamcmd 读到的数据组装「与后台对账」的结果。
 *
 * 比 Web API 少两样，界面上要**明说读不到**，不能装作是空的：
 *   ① 「这个密钥名下的 App 列表」—— 那是 Web API 才有的，所以判断不了 AppID 是否在权限内；
 *   ② 构建历史 —— app_info_print 只给每个 depot 当前的 manifest，没有历史列表。
 * 分支列表反而有：app_info_print 的 manifests 以分支名为键，能直接推出来。
 */
function buildSteamVerify(app, steamy, settings, webError = '') {
  const raw = steamy.rawDepots || []
  return {
    ok: true,
    via: 'steamcmd',
    webError,
    anonymous: !!steamy.anonymous,
    appId: String(app.appId),
    appName: steamy.appName || '',
    appIdKnown: true,
    partnerAppCount: 0,
    // 界面读的是归一化之后的字段（depotId / platform / manifestId …），
    // 原始解析结构里叫 depotid / oslist / manifests[].manifestid。
    // 这里必须过一道 summarizeAppDepots —— 少这一道，DepotID 那一列会静默变空白。
    steamDepots: summarizeAppDepots(raw),
    betas: steamy.betas || [],
    builds: [],
    buildsUnavailable: true,
    // diffDepots 要的是原始结构（它自己会去翻 manifests），别喂归一化后的
    depotDiff: diffDepots(app, { depots: raw }),
    branchDiff: diffBranches(
      (settings.branches || {})[String(app.appId)] || [],
      { betas: steamy.betas || [] }
    )
  }
}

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

/* 界面缩放：允许 80%–150%。再小字看不清，再大在最小窗口（1120×720）下布局会挤 */
const ZOOM_MIN = 0.8
const ZOOM_MAX = 1.5
function clampZoom(value) {
  const n = Number(value)
  if (!Number.isFinite(n)) return 1
  return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(n * 100) / 100))
}

/** 只允许读 ContentBuilder 目录下的文件，防止渲染层拿到任意路径读取能力 */
function assertInsideContentBuilder(file) {
  const contentBuilder = getPaths(loadSettings()).contentBuilder
  if (!contentBuilder) throw new Error(t('还没设置 SDK 路径'))
  const cb = path.resolve(contentBuilder)
  const target = path.resolve(file)
  if (!target.startsWith(cb + path.sep)) {
    throw new Error(t('拒绝访问 ContentBuilder 之外的路径：{path}', { path: target }))
  }
  return target
}

/* 「带 Steam Guard 验证码重试」时界面不会重复传密码：把用户在本次运行里手输过的密码
 * （没勾“加密保存”的那种）在内存里按账号留一小段时间，只用于重试，不落盘。
 * 保存/清除密码或删除登录凭证时立刻作废。 */
const PASSWORD_CACHE_MS = 5 * 60 * 1000
let passwordCache = null

async function currentPassword(override, account, { allowCache = false } = {}) {
  const acct = String(account || '')
  if (typeof override === 'string' && override.length) {
    if (acct) passwordCache = { account: acct, password: override, at: Date.now() }
    return override
  }
  // 只在「带验证码重试」（调用方明确说允许）时复用内存里手输过的密码；
  // 普通构建不用它，否则用户输错一次密码后 5 分钟内每次点构建都拿同一个错密码去撞。
  if (
    allowCache &&
    passwordCache &&
    passwordCache.account === acct &&
    Date.now() - passwordCache.at < PASSWORD_CACHE_MS
  ) {
    return passwordCache.password
  }
  return await readPassword()
}

/* ------------------------------------------------------------------ *
 *  构建脚本（工具自带，不是 SDK 的一部分）
 * ------------------------------------------------------------------ */

/**
 * 自动把工具自带的 build.ps1 / check.ps1 补进 SDK 的 tools\ContentBuilder。
 * 只在 ContentBuilder 存在时动手；已经存在的文件不覆盖（用户可能改过）。
 * 失败不抛：调用方会再检查一次文件在不在，不耽误后面的流程。
 */
function autoInstallScripts(settings = loadSettings()) {
  const sdkRoot = String(settings?.sdkRoot || '').trim()
  if (!sdkRoot) return { ok: false, error: t('还没设置 SDK 路径') }
  const paths = getPaths(settings)
  if (!fs.existsSync(paths.contentBuilder)) {
    return { ok: false, error: t('SDK 路径里没有 tools\\ContentBuilder') }
  }
  try {
    return ensureScripts(paths.contentBuilder)
  } catch (e) {
    console.error('[scripts] auto install failed:', e)
    return { ok: false, error: e.message }
  }
}

/**
 * 跑 check / build 之前确认脚本在那儿：缺了就补一次，补不上再把原因说人话。
 * 返回 null = 可以跑；返回字符串 = 直接回给界面的错误。
 */
function ensureRunScript(settings, paths, which) {
  if (!paths.sdkRoot) return t('还没设置 SDK 路径')
  const file = which === 'check' ? paths.checkScript : paths.buildScript
  const label = which === 'check' ? 'check.ps1' : 'build.ps1'
  if (fs.existsSync(file)) return null
  autoInstallScripts(settings)
  if (fs.existsSync(file)) return null
  if (!fs.existsSync(paths.contentBuilder)) {
    return t('找不到 {label} —— SDK 路径没指向带 tools\\ContentBuilder 的目录：{path}', {
      label,
      path: settings.sdkRoot
    })
  }
  return t('缺少 {label}，工具自带的也没能写进去（{dir}）。到设置里点「安装/修复脚本」重试。', {
    label,
    dir: paths.contentBuilder
  })
}

/* ------------------------------------------------------------------ *
 *  IPC
 * ------------------------------------------------------------------ */

function registerIpc() {
  const handleIpc = (channel, fn) => {
    ipcHandlers.set(channel, fn)
    ipcMain.handle(channel, fn)
  }

  /* ---- 设置 ---- */
  handleIpc('settings:get', async () => ({
    settings: loadSettings(),
    encryptionAvailable: await encryptionAvailable(),
    hasPassword: hasPassword(),
    // 渲染层要自己判断 auto 解析成什么语言，主进程只提供系统语言
    systemLocale: systemLocale()
  }))

  handleIpc('settings:save', (_e, patch) => {
    const saved = saveSettings(patch || {})
    // 换了 SDK 路径就顺手补一次构建脚本：干净机器上 SDK 里本来就没有这两个
    // 工具自带文件，不补的话换完路径设置页立刻两行红字。
    if (saved?.ok && patch && Object.prototype.hasOwnProperty.call(patch, 'sdkRoot')) {
      autoInstallScripts(saved.settings || loadSettings())
    }
    // 语言是即时生效的：主进程的 t() 立刻换语言，窗口标题跟着改；
    // 渲染层自己也知道新语言，不用等主进程回话。
    if (saved?.ok && patch && Object.prototype.hasOwnProperty.call(patch, 'language')) {
      setLanguage(saved.settings?.language)
      if (mainWindow && !mainWindow.isDestroyed()) mainWindow.setTitle(windowTitle())
    }
    return saved
  })
  handleIpc('settings:onboarded', (_e, on) => setOnboarded(on))

  /* ---- Steamworks Web API ---- */
  handleIpc('api:setKey', async (_e, key) => {
    const res = await saveApiKey(key)
    invalidatePartnerAppsCache()
    return res
  })
  handleIpc('api:clearKey', () => {
    invalidatePartnerAppsCache()
    return clearApiKey()
  })
  handleIpc('api:keyState', async () => {
    const s = loadSettings()
    const k = await readApiKey()
    return { has: !!k, tail: k ? k.slice(-4) : '' }
  })
  handleIpc('api:testKey', async () => {
    const k = await readApiKey()
    if (!k) return { ok: false, error: t('还没有配置 Web API 密钥') }
    try {
      const r = await testKey(k)
      // 顺手暖上缓存：向导打开时就不用再等一次网络
      partnerAppsCache = { key: k, at: Date.now(), apps: r.apps }
      return { ok: true, count: r.count, sample: r.apps.slice(0, 40) }
    } catch (e) {
      return { ok: false, error: e.message, status: e.status || 0 }
    }
  })

  /**
   * 新建 App 向导用：只填了 AppID 的情况下，把后台这个 App 下已经配好的
   * Depot 全列出来（含平台、体积），好让向导直接填而不是靠猜 AppID+1。
   *
   * 两条路，按可用性自动选：
   *   1. Web API 密钥（partner 级）—— 快，不用登录，但**只有管理员能拿到密钥**
   *   2. steamcmd 的 app_info_print —— 用上传构建的那个账号，合作方普通成员也能用
   * 两条路的结果都过 `summarizeAppDepots()`，所以向导那边看到的形状是一样的。
   */
  handleIpc('api:appDepots', async (_e, { appId, via, token } = {}) => {
    const id = String(appId ?? '').trim()
    if (!/^\d+$/.test(id)) return { ok: false, error: t('AppID 必须是数字') }

    const s = loadSettings()
    const key = await readApiKey()
    // via='steamcmd' 强制走第二条；否则有密钥就用密钥
    const useWeb = via === 'steamcmd' ? false : !!key

    if (useWeb) {
      try {
        // 注意：getPartnerApps（权限内全部 App 的列表）只用于显示名字/权限提示，
        // 不放在这里阻塞 Depot 结果 —— 它首次要 1～2 秒。
        const [depotRes, buildsRes, betasRes] = await Promise.all([
          getAppDepotVersions(key, id),
          getAppBuilds(key, id, 5),
          getAppBetas(key, id)
        ])
        // GetAppDepotVersions 对 publisher 密钥常只回 DepotID，Manifest 得从构建记录补
        const depots = enrichDepotsWithBuilds(depotRes, buildsRes, betasRes)
        const meta = appMetaOrBackground(key, id, _e.sender, token)
        // 平台：先套持久化缓存；没平台的交给后台 steamcmd，结果经事件再补
        const platformed = resolveDepotPlatforms(id, s, summarizeAppDepots(depots.depots), _e.sender, token)
        return {
          ok: true,
          via: 'webapi',
          appId: id,
          appIdKnown: meta.appIdKnown,
          appName: meta.appName,
          depots: platformed.depots,
          platformsPending: platformed.platformsPending,
          platformsPendingCount: platformed.platformsPendingCount,
          appMetaPending: meta.appIdKnown === null,
          builds: buildsRes.builds,
          betas: betasRes.betas
        }
      } catch (e) {
        // 密钥被拒（403）不该直接失败 —— 退回 steamcmd 再试一次
        const steamy = await viaSteamcmd(id, s)
        if (steamy.ok) return { ...steamy, webError: e.message }
        return { ok: false, error: e.message, status: e.status || 0, via: 'webapi' }
      }
    }

    const r = await viaSteamcmd(id, s)
    if (r.ok) return r
    // 没密钥也没密码时，把「该去哪配」讲清楚，别只说失败
    if (r.needsPassword && !key) {
      return {
        ...r,
        error:
          `${r.error}\n\n` +
          t(
            '想在向导里直接读后台 Depot，二选一：\n  • 在「设置」里保存 Steam 账号密码（用上传构建的那个账号），或者\n  • 找管理员要一个 Steamworks Web API 密钥，填在「设置」里。'
          )
      }
    }
    return r
  })

  /**
   * 拿后台的真实数据校验本地 vdf。
   * 这是「本地读不到的东西」唯一的真相来源：本地脚本只能说明你想传什么，
   * 后台才说明这个 App 下到底有哪些 Depot、哪些分支。
   *
   * 跟向导里的「读取后台 Depot」一样是两条路：有 Web API 密钥就用密钥，
   * 没有（或密钥被拒）就走 steamcmd + 已保存的 Steam 账号 —— 所以**不需要管理员**。
   */
  handleIpc('api:verifyApp', async (_e, { dirName, via, token } = {}) => {
    const s = loadSettings()
    const app = readApp(dirName, s)
    if (app.error) return { ok: false, error: app.error }
    if (!app.appId) return { ok: false, error: t('这个 App 没有 AppID，没法查后台') }

    const key = await readApiKey()
    const useWeb = via === 'steamcmd' ? false : !!key

    if (useWeb) {
      try {
        const [depotRes, betasRes, buildsRes] = await Promise.all([
          getAppDepotVersions(key, app.appId),
          getAppBetas(key, app.appId),
          getAppBuilds(key, app.appId, 5)
        ])
        // 同上：publisher 密钥拿到的 depot 只有 ID，Manifest 从构建记录回填
        const depots = enrichDepotsWithBuilds(depotRes, buildsRes, betasRes)
        const meta = appMetaOrBackground(key, app.appId, _e.sender, token)
        // 平台：GetAppDepotVersions 不告诉平台，用本地 vdf 里已配的 depot 平台补上
        const localPlatform = {}
        for (const d of app.depots || []) localPlatform[String(d.id)] = d.platform || ''
        const platformed = resolveDepotPlatforms(
          app.appId,
          s,
          summarizeAppDepots(depots.depots).map((d) => {
            if (d.platform) return d
            const plat = localPlatform[String(d.depotId)] || ''
            return { ...d, platform: plat, platformLabel: plat ? PLATFORM_LABEL[plat] || plat : '' }
          }),
          _e.sender,
          token
        )

        return {
          ok: true,
          via: 'webapi',
          appId: String(app.appId),
          appName: meta.appName,
          appIdKnown: meta.appIdKnown,
          partnerAppCount: meta.partnerAppCount,
          appMetaPending: meta.appIdKnown === null,
          steamDepots: platformed.depots,
          platformsPending: platformed.platformsPending,
          platformsPendingCount: platformed.platformsPendingCount,
          betas: betasRes.betas,
          builds: buildsRes.builds,
          depotDiff: diffDepots(app, depots),
          branchDiff: diffBranches((s.branches || {})[String(app.appId)] || [], betasRes)
        }
      } catch (e) {
        // 密钥被拒（403）不该直接失败 —— 退回 steamcmd 再试一次
        const steamy = await viaSteamcmd(app.appId, s)
        if (steamy.ok) return buildSteamVerify(app, steamy, s, e.message)
        return { ok: false, error: e.message, status: e.status || 0, via: 'webapi' }
      }
    }

    const steamy = await viaSteamcmd(app.appId, s)
    if (!steamy.ok) return steamy
    return buildSteamVerify(app, steamy, s)
  })

  /**
   * 「后台构建 / 分支」面板：最近的构建记录 + 每个分支现在指向的 BuildID。
   * 有 Web API 密钥走密钥；没有（或密钥被拒）退回 steamcmd —— 只能读到分支，没有构建历史。
   */
  handleIpc('api:builds', async (_e, { appId: rawId, via } = {}) => {
    const id = String(rawId ?? '').trim()
    if (!/^\d+$/.test(id)) return { ok: false, error: t('AppID 必须是数字') }

    const s = loadSettings()
    const key = await readApiKey()
    const useWeb = via === 'steamcmd' ? false : !!key

    if (useWeb) {
      try {
        const [buildsRes, betasRes, depotRes] = await Promise.all([
          getAppBuilds(key, id, 20),
          getAppBetas(key, id),
          getAppDepotVersions(key, id)
        ])
        const depots = enrichDepotsWithBuilds(depotRes, buildsRes, betasRes)
        return {
          ok: true,
          via: 'webapi',
          appId: id,
          builds: buildsRes.builds,
          betas: betasRes.betas,
          steamDepots: summarizeAppDepots(depots.depots)
        }
      } catch (e) {
        const steamy = await viaSteamcmd(id, s)
        if (steamy.ok) {
          return {
            ok: true,
            via: 'steamcmd',
            appId: id,
            builds: [],
            buildsUnavailable: true,
            betas: steamy.betas || [],
            steamDepots: summarizeAppDepots(steamy.depots || []),
            webError: e.message
          }
        }
        return { ok: false, error: e.message, status: e.status || 0, via: 'webapi' }
      }
    }

    const steamy = await viaSteamcmd(id, s)
    if (!steamy.ok) return steamy
    return {
      ok: true,
      via: 'steamcmd',
      appId: id,
      builds: [],
      buildsUnavailable: true,
      betas: steamy.betas || [],
      steamDepots: summarizeAppDepots(steamy.depots || [])
    }
  })

  /** 轻量分支查询：设 live 后轮询手机确认结果用，不重复拉构建历史 / Depot。 */
  handleIpc('api:betas', async (_e, { appId: rawId } = {}) => {
    const id = String(rawId ?? '').trim()
    if (!/^\d+$/.test(id)) return { ok: false, error: t('AppID 必须是数字') }
    const key = await readApiKey()
    if (!key) return { ok: false, needsKey: true, error: t('还没有配置 Web API 密钥') }
    try {
      const r = await getAppBetas(key, id)
      return { ok: true, betas: r.betas || [] }
    } catch (e) {
      return { ok: false, error: e?.message || String(e), status: e?.status || 0 }
    }
  })

  /**
   * 把某个构建设为某个分支的 live（SetAppBuildLive v2）。
   *
   * 默认分支传 'public'。已发布 App 的 public 分支需要确认账号的 SteamID
   * （从 steamcmd 的 config.vdf 里读上次登录的账号），该账号会在 Steam 手机 App
   * 收到确认，此时 Steam 返回 201；测试版分支通常直接生效（200）。
   */
  handleIpc('api:setBuildLive', async (_e, { appId: rawId, buildId: rawBuild, branch: rawBranch } = {}) => {
    const id = String(rawId ?? '').trim()
    const buildId = String(rawBuild ?? '').trim()
    const branch = String(rawBranch ?? '').trim()
    if (!/^\d+$/.test(id)) return { ok: false, error: t('AppID 必须是数字') }
    if (!/^\d+$/.test(buildId)) return { ok: false, error: t('BuildID 必须是数字') }
    if (!branch) return { ok: false, error: t('分支名不能为空') }

    const key = await readApiKey()
    if (!key) {
      return {
        ok: false,
        needsKey: true,
        error: t('上线需要 Steamworks Web API 密钥（发布商密钥）。请先到「设置」里填写。')
      }
    }

    const s = loadSettings()
    const accounts = readSteamAccounts(s)
    const preferred = String(s.account || '').toLowerCase()
    const sc =
      accounts.find((a) => a.account.toLowerCase() === preferred) ||
      accounts[0] ||
      { account: '', steamId: '' }
    try {
      const r = await setAppBuildLive(key, {
        appid: id,
        buildid: buildId,
        betakey: branch,
        // 默认分支可能需要在手机上确认；beta 分支直接生效，不带确认账号
        steamid: branch === 'public' ? sc.steamId || '' : ''
      })
      return { ok: true, pending: !!r.pending, status: r.status, account: sc.account || '' }
    } catch (e) {
      let error = e?.message || String(e)
      if (!sc.steamId && /steamid/i.test(error)) {
        error = t('Steam 要确认账号的 SteamID，但这台机器上没有读到登录过的 Steam 账号。请先在「设置」里登录一次 Steam。')
      }
      return { ok: false, error, status: e?.status || 0 }
    }
  })

  handleIpc('cred:set', async (_e, password) => {
    passwordCache = null
    return savePassword(String(password ?? ''))
  })
  handleIpc('cred:clear', () => {
    passwordCache = null
    return clearPassword()
  })

  handleIpc('sdk:pickFolder', async (_e, current) => {
    const res = await dialog.showOpenDialog(mainWindow, {
      title: t('选择 SteamSDK 根目录'),
      defaultPath: current || loadSettings().sdkRoot,
      properties: ['openDirectory']
    })
    if (res.canceled || !res.filePaths.length) return { ok: false }
    return { ok: true, path: res.filePaths[0] }
  })

  /* ---- SDK ---- */
  handleIpc('sdk:detect', () => detectSdkRoots())

  /**
   * 「登录好了没」——两处都算数：
   *   steamcmd 自己缓存的令牌（在控制台里登录过一次），或者我们存着的密码。
   * 只要有一条能免密构建就算 ready。
   */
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
  let consoleQuitWired = false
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

  handleIpc('login:state', () => {
    const s = loadSettings()
    const sc = readSteamLogin(s)
    const savedPassword = hasPassword()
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
  handleIpc('login:forget', () => {
    passwordCache = null
    const r = forgetLogin(loadSettings())
    // 清完把界面上的标记同步过去，标题栏那颗「凭据已存」要立刻消失
    return { ...r, hasPassword: hasPassword() }
  })
  handleIpc('sdk:status', () => sdkStatus(loadSettings()))

  // 「安装/修复脚本」：把工具自带的 build.ps1 / check.ps1 覆盖回 SDK。
  // 自动流程只在缺失时写，这一颗按钮才允许覆盖内容不一样的版本。
  handleIpc('sdk:installScripts', () => {
    const s = loadSettings()
    const paths = getPaths(s)
    const result = installScripts(paths.contentBuilder, { force: true })
    return { ...result, status: sdkStatus(s) }
  })

  // 顶栏的「构建脚本需更新」提示用：SDK 里那份和工具自带的比，
  // 缺了 / 版本旧了 / 被改过都算需要更新（点提示会强制同步成自带版本）。
  handleIpc('sdk:scriptsState', () => {
    const s = loadSettings()
    const paths = getPaths(s)
    if (!paths.contentBuilder) {
      return { ok: true, bundledReady: true, needsUpdate: false, missing: [], stale: [], files: [], dir: '' }
    }
    try {
      const report = inspectScripts(paths.contentBuilder)
      const names = [...report.missing, ...report.stale]
      return {
        ok: true,
        bundledReady: report.bundledReady,
        needsUpdate: report.bundledReady && names.length > 0,
        missing: report.missing,
        stale: report.stale,
        files: names,
        dir: paths.contentBuilder
      }
    } catch (e) {
      return { ok: false, error: e.message }
    }
  })
  handleIpc('sdk:scan', () => scanApps(loadSettings()))
  handleIpc('sdk:app', (_e, dirName) => readApp(dirName, loadSettings()))
  handleIpc('sdk:history', () => listHistory(loadSettings()))

  handleIpc('sdk:log', (_e, file) => {
    try {
      return { ok: true, text: readLog(assertInsideContentBuilder(file)) }
    } catch (e) {
      return { ok: false, error: e.message }
    }
  })

  /* ---- 改 vdf ---- */
  handleIpc('vdf:setBranch', (_e, { dirName, branch }) => {
    const res = setAppBranch(dirName, branch, loadSettings())
    if (res.ok && branch) rememberBranch(readApp(dirName, loadSettings()).appId, branch)
    return res
  })

  /* ---- 新建 / 编辑 App 与 Depot ---- */
  handleIpc('app:defaults', (_e, { appId, name, platform = 'win64' } = {}) => {
    const s = loadSettings()
    return {
      platforms: PLATFORMS,
      depotOs: DEPOT_OS,
      depotArch: DEPOT_ARCH,
      // 每个 OS 下能选的架构，渲染层用它过滤掉不存在的选项
      depotArchByOs: DEPOT_ARCH_BY_OS,
      depotLanguages: DEPOT_LANGUAGES,
      suggestedDepotId: suggestDepotId(appId),
      suggestedContentRoot: defaultContentRoot(name || t('<App名>'), platform, s),
      buildsRoot: s.buildsRoot
    }
  })

  /** 存/读后台那几项 Depot 元数据（名称/语言/系统/架构），vdf 里没有这些字段 */
  handleIpc('meta:setDepot', (_e, { depotId, meta } = {}) =>
    setDepotMeta(depotId, meta || {})
  )
  handleIpc('meta:allDepots', () => readDepotMeta())

  /** 记住用过的 AppID，给新建 App 的下拉框用 */
  handleIpc('meta:rememberAppId', (_e, { appId, name } = {}) =>
    rememberAppId(appId, name)
  )

  /**
   * 公开的 App 名称查询 —— store.steampowered.com 的 appdetails 不需要密钥，
   * 未发布的 App（只要建过商店页）也能查到名字。查不到不算错误。
   */
  handleIpc('app:publicName', async (_e, { appId } = {}) => {
    const id = String(appId || '').trim()
    if (!/^\d+$/.test(id)) return { ok: false, error: t('AppID 必须是数字') }
    try {
      const url = `https://store.steampowered.com/api/appdetails?appids=${id}&filters=basic&l=schinese`
      const res = await fetch(url, { signal: AbortSignal.timeout(12000) })
      if (!res.ok) return { ok: false, error: `HTTP ${res.status}` }
      const json = await res.json()
      const entry = json?.[id]
      if (!entry?.success) return { ok: true, found: false }
      return { ok: true, found: true, name: entry.data?.name || '' }
    } catch (e) {
      return { ok: false, error: e.name === 'TimeoutError' ? t('查询超时') : e.message }
    }
  })

  /**
   * 「已知的 App」下拉框的数据源。
   *
   * 只用 appIdHistory：那是用户真填过、而且从 Steam 查回了真实产品名的 AppID。
   * 以前把 scripts\ 下本地建出来的 App 也算进来，可那些名字是「我们给他起的文件夹名」，
   * 不是 Steam 上的产品名 —— 列在「已知的 App」里只会让人以为后台真有这么一个 App。
   * 本地有对应脚本的，只挂一个 local 标记当装饰。
   */
  handleIpc('app:knownApps', async () => {
    const s = loadSettings()
    const localIds = new Set((scanApps(s).apps || []).map((a) => String(a.appId)))

    // 用过的（读到过真实产品名的）—— 没密钥时这是唯一能拿到的列表
    const map = new Map()
    for (const h of s.appIdHistory || []) {
      const appId = String((h && h.appId) || '').trim()
      const name = String((h && h.name) || '').trim()
      if (/^\d+$/.test(appId) && name) map.set(appId, { appId, name, from: 'used' })
    }

    // 有发布商密钥时补上密钥权限范围内的**全部** App ——
    // 这是唯一能完整枚举的办法，普通账号拿不到这种密钥。
    let partnerCount = 0
    const key = await readApiKey()
    if (key) {
      try {
        const list = await cachedPartnerApps(key)
        partnerCount = list.length
        for (const a of list) {
          const appId = String(a.appid || '').trim()
          if (!/^\d+$/.test(appId)) continue
          const prev = map.get(appId)
          map.set(appId, {
            appId,
            name: String(a.name || '').trim() || prev?.name || `App ${appId}`,
            from: prev ? 'both' : 'partner'
          })
        }
      } catch {
        /* 密钥失效/限流时静默降级，只用「用过的」那份 */
      }
    }

    return {
      apps: [...map.values()]
        .sort((a, b) => Number(b.appId) - Number(a.appId))
        .map((a) => ({ ...a, local: localIds.has(a.appId) })),
      partnerCount
    }
  })

  handleIpc('app:create', (_e, spec) => createApp(spec || {}, loadSettings()))
  handleIpc('app:update', (_e, { dirName, patch } = {}) => {
    const p = { ...(patch || {}) }
    // local: true = 用 SDK 自带的本地内容服务器；渲染层不该知道它在哪
    if (p.local === true) {
      p.local = path.join(loadSettings().sdkRoot, 'tools', 'ContentServer', 'htdocs')
    } else if (p.local === false) {
      p.local = ''
    }
    return updateAppFields(dirName, p, loadSettings())
  })
  handleIpc('app:updateDepot', (_e, { dirName, depotFile, patch }) =>
    updateDepotFields(dirName, depotFile, patch || {}, loadSettings())
  )
  handleIpc('app:addDepot', (_e, { dirName, spec }) =>
    addDepot(dirName, spec || {}, loadSettings())
  )
  handleIpc('app:removeDepot', (_e, { dirName, depotFile }) =>
    removeDepot(dirName, depotFile, loadSettings())
  )

  /** 改 App 名字 = 连 scripts 下的文件夹一起改 */
  handleIpc('app:rename', (_e, { dirName, newName }) => {
    const s = loadSettings()
    const res = renameApp(dirName, newName, s)
    if (res.ok && res.changed) {
      // 按目录名存的设置（是否上传 / 忽略的问题 / 文件夹归属 / 排序）都要跟着改名走，
      // 否则新名字读不到旧记录：关掉上传的 Depot 会被重新上传、App 还会掉出文件夹。
      const oldName = dirName
      const newDir = res.dirName
      const patch = {}
      if (s.lastApp === oldName) patch.lastApp = newDir
      const moveArrayMap = (map) => {
        if (!map || !Object.prototype.hasOwnProperty.call(map, oldName)) return null
        const next = { ...map }
        const oldList = Array.isArray(next[oldName]) ? next[oldName] : []
        const newList = Array.isArray(next[newDir]) ? next[newDir] : []
        next[newDir] = [...new Set([...oldList.map(String), ...newList.map(String)])]
        delete next[oldName]
        return next
      }
      const uploadOff = moveArrayMap(s.uploadOff)
      if (uploadOff) patch.uploadOff = uploadOff
      const ignoredProblemsMap = (() => {
        if (!s.ignoredProblems || !Object.prototype.hasOwnProperty.call(s.ignoredProblems, oldName)) return null
        const next = { ...s.ignoredProblems }
        const oldList = Array.isArray(next[oldName]) ? next[oldName] : []
        const newList = Array.isArray(next[newDir]) ? next[newDir] : []
        next[newDir] = [...new Set([...oldList, ...newList])]
        delete next[oldName]
        return next
      })()
      if (ignoredProblemsMap) patch.ignoredProblems = ignoredProblemsMap
      if (s.folderMap && Object.prototype.hasOwnProperty.call(s.folderMap, oldName)) {
        const next = { ...s.folderMap }
        next[newDir] = next[oldName]
        delete next[oldName]
        patch.folderMap = next
      }
      if (Array.isArray(s.appOrder) && s.appOrder.includes(oldName)) {
        patch.appOrder = s.appOrder.map((x) => (x === oldName ? newDir : x))
      }
      if (Object.keys(patch).length) saveSettings(patch)
      // 分支历史是按 AppID 存的，改名不影响
    }
    return res
  })

  /* ---- scripts 根目录下的游离 vdf ---- */
  handleIpc('app:orphans', () => scanOrphans(loadSettings()))

  handleIpc('app:adoptOrphans', (_e, { name } = {}) =>
    adoptOrphans({ name }, loadSettings())
  )

  /** 给早先建的 App 补建内容目录 */
  handleIpc('app:ensureContentDir', (_e, { dirName, depotFile }) =>
    ensureDepotContentDir(dirName, depotFile, loadSettings())
  )

  /** 各 Depot 的内容目录按项目文件夹重排（项目文件夹\win64、\macos …） */
  handleIpc('app:syncDepotRoots', (_e, { dirName, projectDir } = {}) =>
    syncDepotRoots(dirName, projectDir, loadSettings())
  )

  /* ---- 待处理清单里「本次忽略」 ---- */
  handleIpc('app:ignoreProblem', (_e, { dirName, text, on } = {}) => {
    const res = setIgnoredProblem(dirName, text, on !== false)
    if (!res.ok) return res
    return { ...res, app: readApp(dirName, loadSettings()) }
  })

  /* ---- 单个 Depot 是否参与上传 ---- */
  // 不改 vdf（不动用户脚本），工具侧记一份「不上传清单」，构建时通过
  // STEAMSDK_SKIP_DEPOTS 传给 build.ps1，由它在临时 app vdf 里注释掉这些 depot。
  handleIpc('app:setDepotUpload', (_e, { dirName, depotId, enabled } = {}) => {
    const dir = String(dirName || '').trim()
    const id = String(depotId || '').trim()
    if (!dir || !/^\d+$/.test(id)) return { ok: false, error: t('参数不对') }
    const s = loadSettings()
    const map = { ...(s.uploadOff || {}) }
    const list = new Set((Array.isArray(map[dir]) ? map[dir] : []).map(String))
    if (enabled) list.delete(id)
    else list.add(id)
    if (list.size) map[dir] = [...list]
    else delete map[dir]
    const saved = saveSettings({ uploadOff: map })
    if (saved?.ok === false) return saved
    return { ok: true, uploadOff: map[dir] || [] }
  })

  /* ---- 删除 App ---- */
  handleIpc('app:previewDelete', (_e, { dirName }) => describeDelete(dirName, loadSettings()))
  handleIpc('app:delete', (_e, { dirName, deleteContent } = {}) => {
    const s = loadSettings()
    // depotMeta 是按 depotId 存的，删完脚本就读不到了 —— 先把 id 记下来
    const depotIds = (readApp(dirName, s)?.depots || []).map((d) => String(d.id))
    const res = deleteApp(dirName, { deleteContent: !!deleteContent }, s)
    if (res.ok) {
      // 顺手把这个 App 的分支历史和 depot 属性清掉，免得设置文件里越积越多
      const branches = { ...(s.branches || {}) }
      if (res.appId && branches[res.appId]) {
        delete branches[res.appId]
      }
      const depotMeta = { ...(s.depotMeta || {}) }
      for (const id of depotIds) delete depotMeta[id]
      // 按目录名存的设置也一起清掉，免得以后新建同名 App 继承旧设置
      const uploadOff = { ...(s.uploadOff || {}) }
      delete uploadOff[dirName]
      const ignoredProblems = { ...(s.ignoredProblems || {}) }
      delete ignoredProblems[dirName]
      const folderMap = { ...(s.folderMap || {}) }
      delete folderMap[dirName]
      saveSettings({
        branches,
        depotMeta,
        ...(s.lastApp === dirName ? { lastApp: null } : {}),
        uploadOff,
        ignoredProblems,
        folderMap,
        ...(Array.isArray(s.appOrder)
          ? { appOrder: s.appOrder.filter((x) => x !== dirName) }
          : {})
      })
    }
    return res
  })

  /** 用系统默认编辑器打开 vdf（想手改的时候一步到位） */
  handleIpc('app:openVdf', async (_e, { dirName, depotFile } = {}) => {
    try {
      const app = readApp(dirName, loadSettings())
      if (app.error) return { ok: false, error: app.error }
      const target = depotFile ? resolveDepotPath(app.dir, depotFile) : app.appPath
      const err = await shell.openPath(target)
      return err ? { ok: false, error: err } : { ok: true, path: target }
    } catch (e) {
      return { ok: false, error: e.message }
    }
  })

  /* ---- 上传前预检（按 Depot 单独检查） ---- */
  handleIpc('app:preflight', (_e, { dirName, depotId } = {}) => {
    try {
      return preflightApp(dirName, loadSettings(), { depotId })
    } catch (e) {
      return { ok: false, error: e.message }
    }
  })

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
  handleIpc('update:info', () =>
    ({ ok: true, current: currentVersion(), repo: repoUrl(), portable: isPortable(), incremental: canIncremental() })
  )

  handleIpc('update:check', () => checkUpdate())

  handleIpc('update:download', async (e, { url, name } = {}) => {
    const send = (m) => {
      if (!e.sender.isDestroyed()) e.sender.send('update:progress', m)
    }
    let last = 0
    const throttle = (got, total) => {
      // 进度事件别刷太密，一秒钟几十次对界面没意义
      const now = Date.now()
      if (now - last < 150 && got !== total) return
      last = now
      send({ got, total })
    }

    // 装在系统里的那份先试增量：只下改动的块，通常几 MB 而不是 106 MB。
    // 失败（没 latest.yml / 没 blockmap / 证书 / 网络）就静静退回整包 ——
    // 绝不能因为「增量这条路没打通」让更新整个不可用。
    if (canIncremental()) {
      try {
        const r = await incrementalDownload(
          (p) => send({ got: p.got, total: p.total, percent: p.percent, incremental: true }),
          // 差分日志里先算出「这次要下多少」——下载前就把预计大小发给界面
          (est) => send({ estimate: est.estimateBytes, full: est.fullBytes, incremental: true })
        )
        if (r?.upToDate) {
          // electron-updater 读到的 latest.yml 版本比网页检查旧（比如 tag 刚发、latest.yml 还是旧的）：
          // 网页检查给了新版安装包地址就直接走整包，不要误报“已经是最新的”
          if (!url) return { ok: true, upToDate: true, version: r.version, incremental: true }
          send({ note: 'incremental-up-to-date-mismatch: full' })
        } else {
          // 差分没成（比如校验不符自动回落），让界面别一直挂着「增量下载」
          if (!r?.differential) send({ note: 'incremental-fallback: full', differential: false })
          return {
            ok: true,
            incremental: true,
            differential: !!r.differential,
            estimateBytes: r.estimateBytes || 0,
            fullBytes: r.fullBytes || 0,
            version: r.version
          }
        }
      } catch (err) {
        if (consumeDownloadCancelFlag()) return { ok: false, cancelled: true, error: t('已取消下载') }
        send({ note: `incremental-fallback: ${err.message}` })
      }
    }

    return downloadUpdate({ url, name, onProgress: throttle })
  })

  handleIpc('update:cancelDownload', () => cancelUpdateDownload())

  handleIpc('update:install', async (_e, { path: filePath } = {}) => {
    // 还有构建/检查在跑时不能直接退出安装：先让任务结束或用户中止
    if (listRuns().length) {
      return { ok: false, error: t('还有任务在运行，等它结束或中止后再安装更新') }
    }
    // 走增量下的那份由 electron-updater 自己记账，不用我们给路径
    if (!filePath && canIncremental()) {
      try {
        return await incrementalInstall()
      } catch (err) {
        return { ok: false, error: err.message }
      }
    }
    return await installUpdate(filePath)
  })

  handleIpc('update:openReleases', () => openReleases())

  handleIpc('update:cleanup', () => cleanupDownloads())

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

  /* ---- 系统通知 ---- */
  handleIpc('notify', (_e, { title, body } = {}) => {
    try {
      if (!Notification.isSupported()) return { ok: false, error: t('系统不支持通知') }
      const n = new Notification({ title: String(title || 'SteamSDK'), body: String(body || '') })
      n.on('click', () => {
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

  /* ---- 清空成就：走本机 Steam 客户端控制台，不联网、不需要 Web API 密钥 ---- */
  handleIpc('achievements:clear', async (_e, { dirName } = {}) => {
    if (!isWindows) return { ok: false, error: t('清空成就目前只支持 Windows。') }
    const s = loadSettings()
    const app = dirName ? readApp(dirName, s) : null
    if (!app || app.error) return { ok: false, error: app?.error || t('没选中 App。') }
    if (!app.appId) return { ok: false, error: t('这个 App 的构建脚本里没有 AppID，清不了成就。') }

    // 先把工具窗口放到前台：Windows 只允许前台进程把别的窗口切到前面，
    // 这里主动确认一次，成功率比单靠用户点击时高。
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

    // 这台机器上 steamcmd 没有缓存凭据（日志里明确写 Cached credentials not found），
    // 所以没有密码就没法构建 —— 直接说清楚，不要让用户对着卡住的进程发呆。
    if (!pw) {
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
      password: pw,
      env: {
        STEAMSDK_BUILD_PASSWORD: pw,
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

  /* ---- 窗口按钮（自己画的，不是系统那三个） ---- */
  handleIpc('win:minimize', () => {
    mainWindow?.minimize()
    return { ok: true }
  })
  handleIpc('win:maximize', () => {
    if (!mainWindow) return { ok: false }
    if (mainWindow.isMaximized()) mainWindow.unmaximize()
    else mainWindow.maximize()
    return { ok: true, maximized: mainWindow.isMaximized() }
  })
  handleIpc('win:close', () => {
    mainWindow?.close()
    return { ok: true }
  })
  handleIpc('win:state', () => ({ ok: true, maximized: !!mainWindow?.isMaximized() }))

  /* ---- 界面缩放（设置页 + Ctrl +/-/0） ---- */
  handleIpc('ui:zoom', (_e, factor) => {
    const zoom = clampZoom(factor)
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.setZoomFactor(zoom)
    saveSettings({ zoomFactor: zoom })
    return { ok: true, zoomFactor: zoom }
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

  // 网页拖入的压缩包先上传到服务器暂存目录；导入完成后删掉原始上传文件
  if (channel === 'drop:apply' && result?.ok && args?.[0]?.kind === 'archive' && webUploadDir) {
    try {
      const archive = path.resolve(String(args[0].archive || ''))
      const root = path.resolve(webUploadDir)
      if (archive.startsWith(root + path.sep)) {
        fs.rmSync(archive, { force: true })
        const parent = path.dirname(archive)
        if (parent.startsWith(root + path.sep)) {
          try {
            if (fs.readdirSync(parent).length === 0) fs.rmSync(parent, { recursive: true, force: true })
          } catch {
            /* ignore */
          }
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
