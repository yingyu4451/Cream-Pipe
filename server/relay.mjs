#!/usr/bin/env node
/**
 * Cream Pipe Web API 中转服务器。
 *
 * 只做三件事：
 *   1. 保存 Steamworks Publisher Web API 密钥（加密落盘，不下发客户端）
 *   2. 认证桌面客户端（服务器生成的访问密钥，Bearer）
 *   3. 把白名单内的 Steamworks Web API 请求转发给 Steam，并返回原始响应
 *
 * 不提供完整网页版界面，不访问 SDK / 构建目录，也不执行本机构建。
 */
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import crypto from 'node:crypto'
import { fileURLToPath, pathToFileURL } from 'node:url'

const DEFAULT_STEAM_ORIGIN = 'https://partner.steam-api.com'
const TIMEOUT_MS = 20000

/** 白名单：桌面客户端只能调用这些 Steamworks Web API 接口和参数 */
const STEAM_ROUTES = new Map([
  ['GET /ISteamApps/GetPartnerAppListForWebAPIKey/v2/', []],
  ['GET /ISteamApps/GetAppDepotVersions/v1/', ['appid']],
  ['GET /ISteamApps/GetAppBetas/v1/', ['appid']],
  ['GET /ISteamApps/GetAppBuilds/v1/', ['appid', 'count', 'depot_details']],
  ['POST /ISteamApps/SetAppBuildLive/v2/', ['appid', 'buildid', 'betakey', 'steamid']]
])

export function isLoopbackHost(host) {
  const h = String(host || '').trim().toLowerCase()
  return h === 'localhost' || h === '127.0.0.1' || h === '::1' || h === '[::1]'
}

function argValue(argv, name, envName, env) {
  const eq = argv.find((a) => a.startsWith(`--${name}=`))
  if (eq !== undefined) return eq.slice(name.length + 3)
  const i = argv.indexOf(`--${name}`)
  if (i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--')) return argv[i + 1]
  const val = env[envName]
  if (val !== undefined) return val
  return ''
}

function defaultDataDir(env = process.env) {
  if (env.CREAM_PIPE_RELAY_DATA_DIR) return path.resolve(env.CREAM_PIPE_RELAY_DATA_DIR)
  if (env.CREAM_PIPE_DATA_DIR) return path.resolve(env.CREAM_PIPE_DATA_DIR)
  const home = os.homedir()
  if (process.platform === 'win32') {
    return path.join(env.APPDATA || path.join(home, 'AppData', 'Roaming'), 'cream-pipe-relay')
  }
  if (process.platform === 'darwin') {
    return path.join(home, 'Library', 'Application Support', 'cream-pipe-relay')
  }
  return path.join(env.XDG_CONFIG_HOME || path.join(home, '.config'), 'cream-pipe-relay')
}

export function parseRelayArgs(argv = process.argv.slice(2), env = process.env) {
  const host = String(argValue(argv, 'host', 'CREAM_PIPE_RELAY_HOST', env) || '127.0.0.1').trim()
  const portRaw = String(argValue(argv, 'port', 'CREAM_PIPE_RELAY_PORT', env) || '8787').trim()
  const port = Number(portRaw)
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    return { ok: false, error: `Invalid --port: ${portRaw}` }
  }
  const adminUser = String(argValue(argv, 'admin-user', 'CREAM_PIPE_RELAY_ADMIN_USER', env) || 'admin').trim() || 'admin'
  const adminPassword = String(
    argValue(argv, 'admin-password', 'CREAM_PIPE_RELAY_ADMIN_PASSWORD', env) || ''
  )
  if (!isLoopbackHost(host) && !adminPassword) {
    return {
      ok: false,
      error: 'Refusing to listen on a non-loopback host without an admin password. Set CREAM_PIPE_RELAY_ADMIN_PASSWORD (or pass --admin-password).'
    }
  }
  const dataDirRaw = argValue(argv, 'data-dir', 'CREAM_PIPE_RELAY_DATA_DIR', env)
  const dataDir = dataDirRaw ? path.resolve(dataDirRaw) : defaultDataDir(env)
  return {
    ok: true,
    host,
    port,
    dataDir,
    adminUser,
    adminPassword
  }
}

function adminAuthOk(req, username, password) {
  if (!password) return false
  const header = String(req.headers.authorization || '')
  const m = /^Basic\s+(.+)$/i.exec(header)
  if (!m) return false
  let decoded = ''
  try {
    decoded = Buffer.from(m[1], 'base64').toString('utf8')
  } catch {
    return false
  }
  const idx = decoded.indexOf(':')
  if (idx < 0) return false
  const a = Buffer.from(decoded.slice(0, idx))
  const b = Buffer.from(username)
  const c = Buffer.from(decoded.slice(idx + 1))
  const d = Buffer.from(password)
  return (
    a.length === b.length &&
    c.length === d.length &&
    crypto.timingSafeEqual(a, b) &&
    crypto.timingSafeEqual(c, d)
  )
}

function bearerAuthOk(req, token) {
  if (!token) return false
  const header = String(req.headers.authorization || '')
  const m = /^Bearer\s+(.+)$/i.exec(header)
  if (!m) return false
  const a = Buffer.from(m[1].trim())
  const b = Buffer.from(token)
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

function sendJson(res, status, body, extraHeaders = {}) {
  if (res.headersSent) return
  const text = JSON.stringify(body)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders,
    'Content-Length': Buffer.byteLength(text)
  })
  res.end(text)
}

function sendHtml(res, html) {
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy':
      "default-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'self'"
  })
  res.end(html)
}

function readJsonBody(req, limit = 64 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > limit) {
        reject(new Error('Request body too large'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8')
        resolve(text ? JSON.parse(text) : {})
      } catch {
        reject(new Error('Invalid JSON body'))
      }
    })
    req.on('error', reject)
  })
}

function writeConfig(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  const tmp = `${file}.${process.pid}.tmp`
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n', { mode: 0o600 })
  fs.renameSync(tmp, file)
  try {
    fs.chmodSync(file, 0o600)
  } catch {
    /* Windows 上忽略 */
  }
}

function readConfig(file) {
  try {
    const text = fs.readFileSync(file, 'utf8')
    const data = JSON.parse(text)
    return data && typeof data === 'object' ? data : {}
  } catch {
    return {}
  }
}

function makeSecretBox(dataDir, envSecret) {
  let key = null
  if (envSecret) {
    key = crypto.createHash('sha256').update(String(envSecret), 'utf8').digest()
  } else {
    const keyFile = path.join(dataDir, 'relay-storage.key')
    try {
      const raw = fs.readFileSync(keyFile)
      if (raw.length === 32) key = raw
    } catch {
      /* 首次运行 */
    }
    if (!key) {
      fs.mkdirSync(dataDir, { recursive: true })
      key = crypto.randomBytes(32)
      fs.writeFileSync(keyFile, key, { mode: 0o600 })
      try {
        fs.chmodSync(keyFile, 0o600)
      } catch {
        /* Windows 上忽略 */
      }
    }
  }
  return {
    encrypt(text) {
      const iv = crypto.randomBytes(12)
      const cipher = crypto.createCipheriv('aes-256-gcm', key, iv)
      const enc = Buffer.concat([cipher.update(String(text), 'utf8'), cipher.final()])
      return Buffer.concat([iv, cipher.getAuthTag(), enc]).toString('base64')
    },
    decrypt(value) {
      try {
        const buf = Buffer.from(String(value || ''), 'base64')
        if (buf.length < 28) return ''
        const iv = buf.subarray(0, 12)
        const tag = buf.subarray(12, 28)
        const data = buf.subarray(28)
        const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv)
        decipher.setAuthTag(tag)
        return Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8')
      } catch {
        return ''
      }
    }
  }
}

function generateClientKey() {
  return `cp_${crypto.randomBytes(32).toString('base64url')}`
}

function asArray(value) {
  if (Array.isArray(value)) return value
  if (!value || typeof value !== 'object') return []
  for (const k of ['app', 'apps', 'beta', 'betas', 'build', 'builds', 'depot', 'depots']) {
    if (Array.isArray(value[k])) return value[k]
  }
  const entries = Object.entries(value).filter(([, v]) => v && typeof v === 'object' && !Array.isArray(v))
  if (!entries.length || entries.length !== Object.keys(value).length) return []
  return entries.map(([k, v]) => ({ ...v, __key: k }))
}

function countPartnerApps(json) {
  const r = json?.response ?? json
  return asArray(r?.applist?.apps ?? r?.apps ?? r?.applist).length
}

function buildSteamRequest(route, params, key, steamOrigin) {
  const u = new URL(route.path, steamOrigin)
  if (route.method === 'GET') {
    for (const name of route.params) {
      const v = params[name]
      if (v === null || v === undefined || v === '') continue
      u.searchParams.set(name, String(v))
    }
    u.searchParams.set('key', key)
    return { url: u, init: { signal: AbortSignal.timeout(TIMEOUT_MS) } }
  }
  const body = new URLSearchParams()
  for (const name of route.params) {
    const v = params[name]
    if (v === null || v === undefined || v === '') continue
    body.set(name, String(v))
  }
  body.set('key', key)
  return {
    url: u,
    init: {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
      signal: AbortSignal.timeout(TIMEOUT_MS)
    }
  }
}

const ADMIN_HTML = String.raw`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cream Pipe Web API 中转服务器</title>
<style>
:root { color-scheme: dark; --bg: #0b1118; --panel: #17212c; --panel2: #1b2838; --line: #2d4057; --ink: #e6edf3; --muted: #9aa8b6; --faint: #71808f; --accent: #66c0f4; --green: #5c8a2e; --green2: #4b7624; --red: #b75d5d; }
* { box-sizing: border-box; }
body { margin: 0; min-height: 100vh; background: radial-gradient(circle at 50% 0%, #1b2d3d 0, var(--bg) 55%); color: var(--ink); font-family: "Segoe UI", "Microsoft YaHei", system-ui, sans-serif; padding: 32px 18px; }
.wrap { width: min(760px, 100%); margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }
.brand { display: flex; align-items: center; gap: 10px; padding: 2px 2px 8px; color: var(--muted); font-size: 12px; letter-spacing: .08em; text-transform: uppercase; }
.brand b { color: var(--ink); font-size: 17px; letter-spacing: .02em; text-transform: none; }
.card { background: linear-gradient(180deg, rgba(35, 53, 70, .9), rgba(23, 33, 44, .96)); border: 1px solid var(--line); border-radius: 10px; padding: 18px 20px; box-shadow: 0 14px 36px rgba(0, 0, 0, .28); }
.head { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 6px; }
h2 { margin: 0; font-size: 16px; font-weight: 650; }
.pill { font-size: 11px; color: var(--muted); border: 1px solid var(--line); background: rgba(102, 192, 244, .06); border-radius: 4px; padding: 3px 8px; }
.pill.ok { color: #a7d27a; border-color: rgba(128, 181, 76, .35); background: rgba(92, 138, 46, .12); }
.hint { color: var(--faint); font-size: 12px; line-height: 1.65; margin: 0 0 12px; }
.row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-top: 10px; }
input { flex: 1; min-width: 200px; height: 36px; padding: 0 11px; border-radius: 5px; border: 1px solid var(--line); background: #0e1620; color: var(--ink); outline: none; font-family: ui-monospace, Consolas, monospace; font-size: 12px; }
input:focus { border-color: rgba(102, 192, 244, .65); }
button, a.btn { height: 32px; padding: 0 13px; border-radius: 4px; border: 1px solid var(--line); background: #233346; color: var(--ink); font-size: 12px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; text-decoration: none; white-space: nowrap; font-family: inherit; }
button:hover, a.btn:hover { background: #2b3f55; border-color: #405977; }
button.primary { background: var(--green); border-color: #6c9a3d; color: #fff; }
button.primary:hover { background: var(--green2); }
button.danger { background: rgba(183, 93, 93, .16); color: #f0b4b4; border-color: rgba(183, 93, 93, .45); }
button:disabled { opacity: .45; cursor: not-allowed; }
.msg { font-size: 12px; color: var(--muted); min-height: 18px; margin-top: 8px; word-break: break-word; }
.msg.ok { color: #9fd26e; }
.msg.bad { color: #f0a3a3; }
.field { display: flex; align-items: center; gap: 8px; margin-top: 10px; }
.field label { width: 76px; flex: none; font-size: 12px; color: var(--muted); }
.field input { min-width: 0; }
footer { color: var(--faint); font-size: 12px; text-align: center; padding: 4px 0 0; }
@media (max-width: 560px) { .field { flex-wrap: wrap; } .field label { width: 100%; } input { flex-basis: 100%; } }
</style>
</head>
<body>
<div class="wrap">
  <div class="brand">CREAM PIPE <b>Web API 中转服务器</b></div>

  <section class="card">
    <div class="head"><h2>Steamworks Web API 密钥</h2><span id="steam-state" class="pill">加载中…</span></div>
    <p class="hint">只保存在这台服务器上，桌面客户端不会拿到。填 32 位十六进制 Publisher 密钥。</p>
    <div class="row">
      <input id="steam-key" type="password" autocomplete="off" placeholder="32 位十六进制 Publisher 密钥">
      <button id="save-steam" class="primary">保存</button>
      <button id="clear-steam" class="danger">清除</button>
    </div>
    <div class="row">
      <button id="test-steam">测试密钥</button>
      <a class="btn" href="https://partner.steamgames.com/apps/webapikeys" target="_blank" rel="noreferrer">获取密钥</a>
      <span id="steam-msg" class="msg"></span>
    </div>
  </section>

  <section class="card">
    <div class="head"><h2>桌面客户端连接</h2></div>
    <p class="hint">在桌面工具「设置 → Web API → 服务器中转」中填入下面的服务器地址和访问密钥。</p>
    <div class="field">
      <label>服务器地址</label>
      <input id="server-url" readonly>
      <button id="copy-url">复制</button>
    </div>
    <div class="field">
      <label>访问密钥</label>
      <input id="client-key" readonly>
      <button id="copy-key">复制</button>
    </div>
    <div class="row">
      <button id="regen-key" class="danger">重新生成访问密钥</button>
      <span id="client-msg" class="msg"></span>
    </div>
  </section>

  <footer>重新生成访问密钥后，所有已配置的桌面客户端都需要更新密钥。</footer>
</div>
<script>
(() => {
  const $ = (id) => document.getElementById(id)
  const state = { steam: null }
  function setMsg(el, text, tone) {
    el.textContent = text || ''
    el.className = 'msg' + (tone ? ' ' + tone : '')
  }
  async function api(path, options) {
    const res = await fetch(path, Object.assign({ credentials: 'same-origin', headers: { 'Content-Type': 'application/json' } }, options || {}))
    let data = null
    try { data = await res.json() } catch (e) {}
    if (!res.ok || !data || data.ok === false) {
      throw new Error((data && data.error) || ('HTTP ' + res.status))
    }
    return data
  }
  async function loadState() {
    try {
      const data = await api('/admin/api/state')
      state.steam = data.steamKey || { has: false, tail: '' }
      $('client-key').value = data.clientKey || ''
      $('server-url').value = location.origin
      $('steam-state').textContent = state.steam.has ? '已保存 ····' + state.steam.tail : '未保存'
      $('steam-state').className = 'pill' + (state.steam.has ? ' ok' : '')
      $('clear-steam').disabled = !state.steam.has
      $('test-steam').disabled = !state.steam.has
    } catch (e) {
      $('steam-state').textContent = '加载失败'
      setMsg($('steam-msg'), e.message || String(e), 'bad')
    }
  }
  async function copyValue(id, msgEl) {
    const input = $(id)
    try {
      await navigator.clipboard.writeText(input.value)
      setMsg(msgEl, '已复制', 'ok')
    } catch (e) {
      input.focus()
      input.select()
      let ok = false
      try { ok = document.execCommand('copy') } catch (err) {}
      setMsg(msgEl, ok ? '已复制' : '复制失败，请手动选中复制', ok ? 'ok' : 'bad')
    }
  }
  $('save-steam').addEventListener('click', async () => {
    setMsg($('steam-msg'), '正在保存…')
    try {
      const r = await api('/admin/api/steam-key', { method: 'POST', body: JSON.stringify({ key: $('steam-key').value }) })
      $('steam-key').value = ''
      await loadState()
      setMsg($('steam-msg'), '已保存 ····' + r.tail, 'ok')
    } catch (e) { setMsg($('steam-msg'), e.message || String(e), 'bad') }
  })
  $('clear-steam').addEventListener('click', async () => {
    if (!confirm('确定清除服务器上的 Steamworks Web API 密钥？')) return
    try {
      await api('/admin/api/steam-key', { method: 'DELETE' })
      await loadState()
      setMsg($('steam-msg'), '已清除', 'ok')
    } catch (e) { setMsg($('steam-msg'), e.message || String(e), 'bad') }
  })
  $('test-steam').addEventListener('click', async () => {
    setMsg($('steam-msg'), '正在测试…')
    try {
      const r = await api('/admin/api/steam-key/test', { method: 'POST', body: '{}' })
      setMsg($('steam-msg'), '密钥可用，能看到 ' + r.count + ' 个 App', 'ok')
    } catch (e) { setMsg($('steam-msg'), e.message || String(e), 'bad') }
  })
  $('copy-url').addEventListener('click', () => copyValue('server-url', $('client-msg')))
  $('copy-key').addEventListener('click', () => copyValue('client-key', $('client-msg')))
  $('regen-key').addEventListener('click', async () => {
    if (!confirm('确定重新生成访问密钥？已配置的桌面客户端会立即失效。')) return
    setMsg($('client-msg'), '正在生成…')
    try {
      const r = await api('/admin/api/client-key/regenerate', { method: 'POST', body: '{}' })
      $('client-key').value = r.clientKey
      setMsg($('client-msg'), '已生成新的访问密钥，请更新桌面客户端', 'ok')
    } catch (e) { setMsg($('client-msg'), e.message || String(e), 'bad') }
  })
  loadState()
})()
</script>
</body>
</html>`

/**
 * 启动中转服务器。
 * @param {{ host?: string, port?: number, dataDir?: string, adminUser?: string, adminPassword?: string, secret?: string, steamOrigin?: string }} options
 */
export async function startRelayServer(options = {}) {
  const host = options.host || '127.0.0.1'
  const port = options.port === undefined ? 8787 : Number(options.port)
  const dataDir = path.resolve(options.dataDir || defaultDataDir())
  const adminUser = options.adminUser || 'admin'
  const steamOrigin = options.steamOrigin || DEFAULT_STEAM_ORIGIN
  const envSecret = options.secret !== undefined ? options.secret : process.env.CREAM_PIPE_RELAY_SECRET || ''
  fs.mkdirSync(dataDir, { recursive: true })
  const box = makeSecretBox(dataDir, envSecret)
  const configFile = path.join(dataDir, 'relay.json')
  const config = readConfig(configFile)
  const persist = () => writeConfig(configFile, config)

  let generatedAdminPassword = false
  let adminPassword = options.adminPassword || ''
  if (!adminPassword) {
    adminPassword = crypto.randomBytes(18).toString('base64url')
    generatedAdminPassword = true
  }

  let clientKey = config.clientKeyEnc ? box.decrypt(config.clientKeyEnc) : ''
  if (!clientKey) {
    clientKey = generateClientKey()
    config.clientKeyEnc = box.encrypt(clientKey)
    persist()
  }

  function getSteamKey() {
    return config.steamKeyEnc ? box.decrypt(config.steamKeyEnc) : ''
  }

  async function callSteam(route, params, steamKey) {
    const { url, init } = buildSteamRequest(route, params, steamKey, steamOrigin)
    const res = await fetch(url, init)
    const text = await res.text()
    return { status: res.status, text }
  }

  async function testSteamKey(key) {
    const route = { path: '/ISteamApps/GetPartnerAppListForWebAPIKey/v2/', method: 'GET', params: [] }
    const r = await callSteam(route, {}, key)
    if (r.status === 401 || r.status === 403) {
      throw new Error(`密钥被 Steam 拒绝（${r.status}），请确认是 Publisher 级别的有效密钥`)
    }
    if (r.status < 200 || r.status >= 300) {
      throw new Error(`Steam 返回 HTTP ${r.status}：${r.text.slice(0, 200)}`)
    }
    let json = null
    try {
      json = JSON.parse(r.text)
    } catch {
      throw new Error('Steam 返回的不是 JSON')
    }
    return { ok: true, count: countPartnerApps(json) }
  }

  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url || '/', 'http://localhost')
      const pathname = url.pathname

      if (pathname === '/api/steam' && req.method === 'POST') {
        if (!bearerAuthOk(req, clientKey)) {
          sendJson(res, 401, { ok: false, code: 'unauthorized', error: 'Unauthorized' })
          return
        }
        let body
        try {
          body = await readJsonBody(req, 32 * 1024)
        } catch (e) {
          sendJson(res, 400, { ok: false, code: 'invalid_request', error: e?.message || String(e) })
          return
        }
        const endpoint = String(body?.endpoint || '')
        const method = String(body?.method || 'GET').toUpperCase()
        const params = body?.params && typeof body.params === 'object' && !Array.isArray(body.params) ? body.params : null
        const routeKey = `${method} ${endpoint}`
        const allowed = STEAM_ROUTES.get(routeKey)
        if (!allowed || !params) {
          sendJson(res, 400, { ok: false, code: 'invalid_request', error: 'Unsupported Steam Web API endpoint or parameters' })
          return
        }
        if (Object.keys(params).some((k) => !allowed.includes(k))) {
          sendJson(res, 400, { ok: false, code: 'invalid_request', error: 'Unsupported parameter' })
          return
        }
        const steamKey = getSteamKey()
        if (!steamKey) {
          sendJson(res, 400, { ok: false, code: 'steam_key_missing', error: 'Steam Web API key is not configured on the relay server' })
          return
        }
        let upstream
        try {
          upstream = await callSteam({ path: endpoint, method, params: allowed }, params, steamKey)
        } catch (e) {
          sendJson(res, 502, {
            ok: false,
            code: 'upstream_unreachable',
            error: e?.name === 'TimeoutError' ? 'Steam Web API request timed out' : e?.message || String(e)
          })
          return
        }
        sendJson(res, 200, { ok: true, status: upstream.status, text: upstream.text })
        return
      }

      // 管理页面和接口都走 Basic 认证
      if (pathname === '/' || pathname.startsWith('/admin/')) {
        if (!adminAuthOk(req, adminUser, adminPassword)) {
          res.writeHead(401, {
            'WWW-Authenticate': 'Basic realm="Cream Pipe Relay Admin", charset="UTF-8"',
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'no-store'
          })
          res.end('Unauthorized')
          return
        }
        if (pathname === '/' && req.method === 'GET') {
          sendHtml(res, ADMIN_HTML)
          return
        }
        if (pathname === '/admin/api/state' && req.method === 'GET') {
          const steamKey = getSteamKey()
          sendJson(res, 200, {
            ok: true,
            steamKey: { has: !!steamKey, tail: steamKey ? steamKey.slice(-4) : '' },
            clientKey
          })
          return
        }
        if (pathname === '/admin/api/steam-key' && req.method === 'POST') {
          let body
          try {
            body = await readJsonBody(req, 16 * 1024)
          } catch (e) {
            sendJson(res, 400, { ok: false, error: e?.message || String(e) })
            return
          }
          const key = String(body?.key || '').trim()
          if (!/^[0-9A-Fa-f]{32}$/.test(key)) {
            sendJson(res, 400, { ok: false, error: 'Web API 密钥应该是 32 位十六进制字符' })
            return
          }
          config.steamKeyEnc = box.encrypt(key)
          persist()
          sendJson(res, 200, { ok: true, tail: key.slice(-4) })
          return
        }
        if (pathname === '/admin/api/steam-key' && req.method === 'DELETE') {
          delete config.steamKeyEnc
          persist()
          sendJson(res, 200, { ok: true })
          return
        }
        if (pathname === '/admin/api/steam-key/test' && req.method === 'POST') {
          const steamKey = getSteamKey()
          if (!steamKey) {
            sendJson(res, 400, { ok: false, error: '还没有保存 Steamworks Web API 密钥' })
            return
          }
          try {
            const r = await testSteamKey(steamKey)
            sendJson(res, 200, r)
          } catch (e) {
            sendJson(res, 400, { ok: false, error: e?.message || String(e) })
          }
          return
        }
        if (pathname === '/admin/api/client-key/regenerate' && req.method === 'POST') {
          clientKey = generateClientKey()
          config.clientKeyEnc = box.encrypt(clientKey)
          persist()
          sendJson(res, 200, { ok: true, clientKey })
          return
        }
        sendJson(res, 404, { ok: false, error: 'Not found' })
        return
      }

      sendJson(res, 404, { ok: false, error: 'Not found' })
    } catch (e) {
      if (!res.headersSent) sendJson(res, 500, { ok: false, error: e?.message || String(e) })
      else {
        try {
          res.end()
        } catch {
          /* ignore */
        }
      }
    }
  })

  await new Promise((resolve, reject) => {
    const onError = (e) => {
      server.removeListener('listening', onListening)
      reject(e)
    }
    const onListening = () => {
      server.removeListener('error', onError)
      resolve()
    }
    server.once('error', onError)
    server.once('listening', onListening)
    server.listen(port, host)
  })
  const addr = server.address()
  const actualPort = addr && typeof addr === 'object' ? addr.port : port
  return {
    server,
    dataDir,
    host,
    port: actualPort,
    url: `http://${isLoopbackHost(host) ? (host.includes(':') ? `[${host}]` : host) : host}:${actualPort}`,
    adminUser,
    adminPassword,
    adminPasswordGenerated: generatedAdminPassword,
    clientKey,
    close: () =>
      new Promise((resolve) => {
        server.close(() => resolve())
        server.closeAllConnections?.()
      })
  }
}

async function main() {
  const opt = parseRelayArgs()
  if (!opt.ok) {
    console.error('[relay] ' + opt.error)
    process.exit(1)
  }
  const secret = process.env.CREAM_PIPE_RELAY_SECRET || ''
  const srv = await startRelayServer({
    host: opt.host,
    port: opt.port,
    dataDir: opt.dataDir,
    adminUser: opt.adminUser,
    adminPassword: opt.adminPassword,
    secret
  })
  console.log(`[relay] Admin page: ${srv.url}/`)
  console.log(`[relay] Admin user: ${srv.adminUser}`)
  if (srv.adminPasswordGenerated) {
    console.log(`[relay] One-time admin password for this run: ${srv.adminPassword}`)
  } else {
    console.log('[relay] Admin password: configured')
  }
  console.log('[relay] Client API: POST /api/steam (Bearer access key from admin page)')
  console.log(`[relay] Data directory: ${srv.dataDir}`)
  const stop = () => {
    srv.close().finally(() => process.exit(0))
  }
  process.on('SIGINT', stop)
  process.on('SIGTERM', stop)
}

const isMain =
  process.argv[1] &&
  pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url

if (isMain) {
  main().catch((e) => {
    console.error('[relay] Failed to start:', e?.stack || e)
    process.exit(1)
  })
}
