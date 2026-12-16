#!/usr/bin/env node
'use strict'

/**
 * Cream Pipe 网页版（纯 Node 后端）启动器。
 *
 * 仓库里：pnpm build 之后 `node scripts/web-node.cjs`
 * 部署包里：解压后 `node server/web.cjs --host 127.0.0.1 --port 8787`
 *
 * 它用一份轻量 Electron shim 在纯 Node 环境里运行同一份编译后的主进程代码
 * （out/main/index.js，--web 模式），所以 SteamSDK 操作、steamcmd 构建和
 * Steamworks Web API 调用都在这个 Node 进程里执行，不需要 Electron 或显示器。
 */

const path = require('node:path')
const fs = require('node:fs')
const os = require('node:os')
const crypto = require('node:crypto')
const Module = require('node:module')
const { EventEmitter } = require('node:events')

const appRoot = path.resolve(__dirname, '..')
const mainBundle = path.join(appRoot, 'out', 'main', 'index.js')
if (!fs.existsSync(mainBundle)) {
  console.error(`[web] Missing ${mainBundle}. Run "pnpm build" first.`)
  process.exit(1)
}

function readPackageJson() {
  try {
    return JSON.parse(fs.readFileSync(path.join(appRoot, 'package.json'), 'utf8'))
  } catch {
    return {}
  }
}
const pkg = readPackageJson()

function defaultDataDir() {
  if (process.env.CREAM_PIPE_DATA_DIR) return path.resolve(process.env.CREAM_PIPE_DATA_DIR)
  const home = os.homedir()
  if (process.platform === 'win32') {
    return path.join(process.env.APPDATA || path.join(home, 'AppData', 'Roaming'), 'cream-pipe-web')
  }
  if (process.platform === 'darwin') {
    return path.join(home, 'Library', 'Application Support', 'cream-pipe-web')
  }
  return path.join(process.env.XDG_CONFIG_HOME || path.join(home, '.config'), 'cream-pipe-web')
}

function defaultCacheDir() {
  const home = os.homedir()
  if (process.platform === 'win32') return path.join(defaultDataDir(), 'Cache')
  if (process.platform === 'darwin') return path.join(home, 'Library', 'Caches', 'cream-pipe-web')
  return path.join(process.env.XDG_CACHE_HOME || path.join(home, '.cache'), 'cream-pipe-web')
}

const dataDir = defaultDataDir()
const cacheDir = defaultCacheDir()

/* ------------------------------------------------------------------ *
 *  Electron shim
 * ------------------------------------------------------------------ */

class ShimApp extends EventEmitter {
  constructor() {
    super()
    // false = 不做旧桌面版 userData 迁移（网页版默认 profile 独立）
    this.isPackaged = false
    this._ready = Promise.resolve()
  }
  getVersion() {
    return String(pkg.version || '0.0.0')
  }
  getName() {
    return 'Cream Pipe'
  }
  getAppPath() {
    return appRoot
  }
  getPath(name) {
    switch (name) {
      case 'userData':
        return dataDir
      case 'appData':
        return path.dirname(dataDir)
      case 'cache':
        return cacheDir
      case 'temp':
        return os.tmpdir()
      case 'home':
        return os.homedir()
      case 'downloads':
        return path.join(os.tmpdir(), 'cream-pipe-web-downloads')
      case 'logs':
        return path.join(dataDir, 'logs')
      default:
        return path.join(dataDir, String(name || 'data'))
    }
  }
  getLocale() {
    try {
      return Intl.DateTimeFormat().resolvedOptions().locale || process.env.LANG || 'zh-CN'
    } catch {
      return process.env.LANG || 'zh-CN'
    }
  }
  whenReady() {
    return this._ready
  }
  requestSingleInstanceLock() {
    return true
  }
  setAppUserModelId() {}
  setPath() {}
  quit(code = 0) {
    this.emit('before-quit')
    process.exit(code)
  }
  exit(code = 0) {
    process.exit(code)
  }
}

const app = new ShimApp()

/* ---- safeStorage：AES-256-GCM，密钥来自 CREAM_PIPE_WEB_SECRET 或数据目录 ---- */
let storageKeyCache = null

function keyFile() {
  return path.join(dataDir, 'web-storage.key')
}

function storageKey() {
  if (storageKeyCache) return storageKeyCache
  const secret = process.env.CREAM_PIPE_WEB_SECRET || ''
  if (secret) {
    storageKeyCache = crypto.createHash('sha256').update(secret, 'utf8').digest()
    return storageKeyCache
  }
  const file = keyFile()
  try {
    const raw = fs.readFileSync(file)
    if (raw.length === 32) {
      storageKeyCache = raw
      return storageKeyCache
    }
  } catch {
    /* 首次运行，下面生成 */
  }
  fs.mkdirSync(path.dirname(file), { recursive: true })
  const key = crypto.randomBytes(32)
  fs.writeFileSync(file, key, { mode: 0o600 })
  try {
    fs.chmodSync(file, 0o600)
  } catch {
    /* Windows 上忽略 */
  }
  storageKeyCache = key
  return storageKeyCache
}

function encryptText(text) {
  const iv = crypto.randomBytes(12)
  const cipher = crypto.createCipheriv('aes-256-gcm', storageKey(), iv)
  const enc = Buffer.concat([cipher.update(String(text), 'utf8'), cipher.final()])
  return Buffer.concat([Buffer.from([1]), iv, cipher.getAuthTag(), enc])
}

function decryptBuf(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 29 || buf[0] !== 1) {
    throw new Error('Invalid encrypted value')
  }
  const iv = buf.subarray(1, 13)
  const tag = buf.subarray(13, 29)
  const data = buf.subarray(29)
  const decipher = crypto.createDecipheriv('aes-256-gcm', storageKey(), iv)
  decipher.setAuthTag(tag)
  return Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8')
}

const safeStorage = {
  async isAsyncEncryptionAvailable() {
    return true
  },
  isEncryptionAvailable() {
    return true
  },
  async encryptStringAsync(text) {
    return encryptText(text)
  },
  async decryptStringAsync(buf) {
    return { shouldReEncrypt: false, result: decryptBuf(buf) }
  },
  encryptString(text) {
    return encryptText(text)
  },
  decryptString(buf) {
    return decryptBuf(buf)
  }
}

class BrowserWindow extends EventEmitter {
  static getAllWindows() {
    return []
  }
  constructor() {
    super()
    throw new Error('BrowserWindow is not available in headless web mode')
  }
}

class Notification extends EventEmitter {
  static isSupported() {
    return false
  }
  show() {}
}

const ipcMain = Object.assign(new EventEmitter(), {
  handle() {},
  handleOnce() {},
  removeHandler() {}
})

const electronShim = {
  app,
  ipcMain,
  safeStorage,
  BrowserWindow,
  Notification,
  shell: {
    async openPath() {
      return 'not available in web mode'
    },
    async openExternal() {},
    showItemInFolder() {}
  },
  dialog: {
    async showOpenDialog() {
      return { canceled: true, filePaths: [] }
    }
  },
  net: {
    request() {
      throw new Error('Electron net is not available in the Node web server')
    }
  }
}

const autoUpdaterStub = Object.assign(new EventEmitter(), {
  autoDownload: false,
  autoInstallOnAppQuit: false,
  allowPrerelease: false,
  disableWebInstaller: true,
  logger: { info() {}, warn() {}, error() {}, debug() {} },
  async checkForUpdates() {
    throw new Error('Updates are disabled in web mode')
  },
  async downloadUpdate() {
    throw new Error('Updates are disabled in web mode')
  },
  quitAndInstall() {}
})

/* ---- 在加载主进程 bundle 前拦截 electron / electron-updater ---- */
const originalLoad = Module._load
Module._load = function patchedLoad(request, parent, isMain) {
  if (request === 'electron') return electronShim
  if (request === 'electron-updater') return { autoUpdater: autoUpdaterStub }
  return originalLoad.call(this, request, parent, isMain)
}

process.env.CREAM_PIPE_WEB = '1'
if (!process.resourcesPath) process.resourcesPath = path.join(appRoot, 'resources')
process.title = 'cream-pipe-web'

try {
  require(mainBundle)
} catch (e) {
  console.error('[web] Failed to start Cream Pipe web server:', e?.stack || e)
  process.exit(1)
}
