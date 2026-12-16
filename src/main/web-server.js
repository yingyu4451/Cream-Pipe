/**
 * 网页版服务器：把 out/renderer 静态页面 + 现有 IPC 能力通过 HTTP/SSE 暴露出来。
 *
 * 由网页版启动器（scripts/web-node.cjs，或部署包里的 server/web.cjs）加载，
 * 所以代码执行、SteamSDK 操作和 Steamworks Web API 调用都发生在部署这台程序的主机上；
 * 浏览器端拿不到 Web API 密钥。
 */
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import os from 'node:os'
import { pipeline } from 'node:stream/promises'

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.map': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.wasm': 'application/wasm'
}

export function isLoopbackHost(host) {
  const h = String(host || '').trim().toLowerCase()
  return h === 'localhost' || h === '127.0.0.1' || h === '::1' || h === '[::1]'
}

function argValue(argv, name, envName, env) {
  const eq = argv.find((a) => a.startsWith(`--${name}=`))
  if (eq !== undefined) return eq.slice(name.length + 3)
  const i = argv.indexOf(`--${name}`)
  if (i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--')) return argv[i + 1]
  return env[envName] ?? ''
}

/** 解析 --host / --port / --user / --password 与 CREAM_PIPE_WEB_* 环境变量 */
export function parseWebArgs(argv = process.argv.slice(2), env = process.env) {
  const host = String(argValue(argv, 'host', 'CREAM_PIPE_WEB_HOST', env) || '127.0.0.1').trim()
  const portRaw = String(argValue(argv, 'port', 'CREAM_PIPE_WEB_PORT', env) || '8787').trim()
  const port = Number(portRaw)
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    return { ok: false, error: `Invalid --port: ${portRaw}` }
  }
  const username = String(argValue(argv, 'user', 'CREAM_PIPE_WEB_USER', env) || 'admin').trim() || 'admin'
  const password = String(argValue(argv, 'password', 'CREAM_PIPE_WEB_PASSWORD', env) || '')
  return { ok: true, host, port, username, password }
}

function unauthorized(res) {
  res.writeHead(401, {
    'WWW-Authenticate': 'Basic realm="Cream Pipe", charset="UTF-8"',
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store'
  })
  res.end('Unauthorized')
}

function basicAuthOk(req, username, password) {
  if (!password) return true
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

function sendJson(res, status, body) {
  if (res.headersSent) return
  const text = JSON.stringify(body)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(text)
  })
  res.end(text)
}

function readBody(req, limit) {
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
    req.on('end', () => resolve(Buffer.concat(chunks)))
    req.on('error', reject)
  })
}

function safeUploadName(raw) {
  let name = String(raw || '').replace(/\\/g, '/')
  name = name.slice(name.lastIndexOf('/') + 1)
  name = name.replace(/[\x00-\x1f<>:"|?*]/g, '_').trim()
  if (!name || name === '.' || name === '..') name = 'upload.bin'
  if (name.length > 160) {
    const ext = path.extname(name).slice(0, 20)
    name = name.slice(0, Math.max(1, 160 - ext.length)) + ext
  }
  return name
}

function safeFolderName(raw) {
  let name = String(raw || '').replace(/\\/g, '/')
  name = name.slice(name.lastIndexOf('/') + 1)
  name = name.replace(/[\x00-\x1f<>:"|?*]/g, '_').replace(/[. ]+$/g, '').trim()
  if (!name || name === '.' || name === '..') name = 'folder'
  if (name.length > 120) name = name.slice(0, 120).replace(/[. ]+$/g, '')
  return name
}

function isDirPath(p) {
  try {
    return fs.statSync(p).isDirectory()
  } catch {
    return false
  }
}

/** 网页版目录浏览器的根：Windows 列出存在的盘符，其他系统只有 / */
function serverFsRoots() {
  if (process.platform === 'win32') {
    const roots = []
    for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
      const p = `${letter}:\\`
      if (isDirPath(p)) roots.push({ label: `${letter}:\\`, path: p })
    }
    if (roots.length) return roots
  }
  return [{ label: '/', path: '/' }]
}

/** 初始路径无效时回退到主目录 / 当前目录，别让目录浏览器一打开就报错 */
function resolveServerFolder(input) {
  const raw = String(input || '').trim()
  const candidates = [raw, os.homedir(), process.cwd(), path.parse(process.cwd()).root]
  for (const c of candidates) {
    if (!c) continue
    let st
    try {
      st = fs.statSync(c)
    } catch {
      continue
    }
    if (st.isDirectory()) return path.resolve(c)
    if (st.isFile()) return path.dirname(path.resolve(c))
  }
  return serverFsRoots()[0]?.path || process.cwd()
}

/** 只列文件夹，目录浏览器选的就是文件夹 */
function listServerFolders(input) {
  const dir = resolveServerFolder(input)
  let dirents
  try {
    dirents = fs.readdirSync(dir, { withFileTypes: true })
  } catch (e) {
    return { ok: false, error: e?.message || String(e) }
  }
  const entries = []
  for (const ent of dirents) {
    let isDir = ent.isDirectory()
    if (!isDir && ent.isSymbolicLink()) {
      try {
        isDir = fs.statSync(path.join(dir, ent.name)).isDirectory()
      } catch {
        isDir = false
      }
    }
    if (isDir) entries.push({ name: ent.name, path: path.join(dir, ent.name) })
  }
  entries.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }))
  const root = path.parse(dir).root
  const parent = dir === root || path.dirname(dir) === dir ? '' : path.dirname(dir)
  return {
    ok: true,
    path: dir,
    parent,
    roots: serverFsRoots(),
    entries: entries.slice(0, 2000)
  }
}

/** 清掉上一天遗留在上传暂存目录里的压缩包 */
export function cleanupOldUploads(uploadDir, maxAgeMs = 24 * 60 * 60 * 1000) {
  try {
    const now = Date.now()
    for (const ent of fs.readdirSync(uploadDir, { withFileTypes: true })) {
      const full = path.join(uploadDir, ent.name)
      try {
        if (now - fs.statSync(full).mtimeMs > maxAgeMs) fs.rmSync(full, { recursive: true, force: true })
      } catch {
        /* 单个文件清不掉不影响其它 */
      }
    }
  } catch {
    /* 目录不存在或读不了就算了 */
  }
}

/**
 * @param {object} o
 * @param {string} o.host
 * @param {number} o.port
 * @param {string} o.username
 * @param {string} o.password
 * @param {string} o.rendererDir
 * @param {string} o.uploadDir
 * @param {string} o.version
 * @param {(channel: string, args: any[]) => Promise<any>} o.invoke
 */
export async function startWebServer({
  host,
  port,
  username = 'admin',
  password = '',
  rendererDir,
  uploadDir,
  version = '',
  invoke
}) {
  const root = path.resolve(rendererDir)
  const clients = new Set()
  let actualPort = port

  const broadcast = (channel, payload) => {
    if (!clients.size) return
    let data
    try {
      data = `data: ${JSON.stringify({ channel, payload })}\n\n`
    } catch {
      return
    }
    for (const res of clients) {
      try {
        res.write(data)
      } catch {
        /* 断开的连接由 close 事件清理 */
      }
    }
  }

  const server = http.createServer(async (req, res) => {
    try {
      if (!basicAuthOk(req, username, password)) {
        unauthorized(res)
        return
      }
      const url = new URL(req.url || '/', 'http://localhost')
      const pathname = url.pathname

      if (pathname === '/api/info' && req.method === 'GET') {
        sendJson(res, 200, { ok: true, platform: process.platform, version, web: true })
        return
      }

      // 网页内目录浏览器：列出服务器上的子文件夹
      if (pathname === '/api/fs/list' && req.method === 'GET') {
        sendJson(res, 200, listServerFolders(url.searchParams.get('path') || ''))
        return
      }

      if (pathname === '/api/events' && req.method === 'GET') {
        res.writeHead(200, {
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
          Connection: 'keep-alive',
          'X-Accel-Buffering': 'no'
        })
        res.write('retry: 2000\n\n')
        clients.add(res)
        const ping = setInterval(() => {
          try {
            res.write(': ping\n\n')
          } catch {
            /* ignore */
          }
        }, 20000)
        const cleanup = () => {
          clearInterval(ping)
          clients.delete(res)
        }
        req.on('close', cleanup)
        res.on('error', cleanup)
        return
      }

      if (pathname === '/api/invoke' && req.method === 'POST') {
        let body
        try {
          body = JSON.parse((await readBody(req, 8 * 1024 * 1024)).toString('utf8'))
        } catch {
          sendJson(res, 400, { ok: false, error: 'Invalid JSON body' })
          return
        }
        const channel = String(body?.channel || '')
        const args = Array.isArray(body?.args) ? body.args : []
        if (!channel) {
          sendJson(res, 400, { ok: false, error: 'Missing channel' })
          return
        }
        try {
          const result = await invoke(channel, args)
          sendJson(res, 200, { ok: true, result })
        } catch (e) {
          sendJson(res, 500, { ok: false, error: e?.message || String(e) })
        }
        return
      }

      if (pathname === '/api/drop-upload' && req.method === 'POST') {
        const name = safeUploadName(url.searchParams.get('name') || 'upload.bin')
        // 每次上传独立目录，文件名保持原样（分析弹窗里显示的就是用户拖入的名字）
        const dir = path.join(uploadDir, `${Date.now()}-${crypto.randomBytes(4).toString('hex')}`)
        fs.mkdirSync(dir, { recursive: true })
        const target = path.join(dir, name)
        try {
          await pipeline(req, fs.createWriteStream(target))
        } catch (e) {
          try {
            fs.rmSync(target, { force: true })
          } catch {
            /* ignore */
          }
          throw e
        }
        sendJson(res, 200, { ok: true, path: target })
        return
      }

      // 浏览器拖入文件夹：先建一个临时上传目录，随后逐个文件写入保留相对路径
      if (pathname === '/api/drop-folder/start' && req.method === 'POST') {
        if (!uploadDir) {
          sendJson(res, 500, { ok: false, error: 'Upload directory is not configured' })
          return
        }
        let body
        try {
          body = JSON.parse((await readBody(req, 64 * 1024)).toString('utf8') || '{}')
        } catch {
          sendJson(res, 400, { ok: false, error: 'Invalid JSON body' })
          return
        }
        cleanupOldUploads(uploadDir)
        const rootName = safeFolderName(body?.name)
        const uploadId = `f-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`
        const rootDir = path.join(uploadDir, uploadId, rootName)
        try {
          fs.mkdirSync(rootDir, { recursive: true })
        } catch (e) {
          sendJson(res, 500, { ok: false, error: e?.message || String(e) })
          return
        }
        sendJson(res, 200, { ok: true, id: uploadId, path: rootDir, name: rootName })
        return
      }

      if (pathname === '/api/drop-folder/file' && req.method === 'POST') {
        if (!uploadDir) {
          sendJson(res, 500, { ok: false, error: 'Upload directory is not configured' })
          return
        }
        const uploadId = String(url.searchParams.get('id') || '')
        if (!/^f-\d+-[a-f0-9]{8}$/.test(uploadId)) {
          sendJson(res, 400, { ok: false, error: 'Invalid upload id' })
          return
        }
        const rawRel = String(url.searchParams.get('path') || '').replace(/\\/g, '/').replace(/^\/+/, '')
        const parts = rawRel.split('/')
        if (
          !rawRel ||
          parts.some((p) => !p || p === '.' || p === '..' || p.includes('\0') || /^[A-Za-z]:$/.test(p))
        ) {
          sendJson(res, 400, { ok: false, error: 'Invalid file path' })
          return
        }
        const baseDir = path.join(uploadDir, uploadId)
        if (!isDirPath(baseDir)) {
          sendJson(res, 404, { ok: false, error: 'Upload session not found' })
          return
        }
        const target = path.resolve(baseDir, ...parts)
        if (target !== baseDir && !target.startsWith(baseDir + path.sep)) {
          sendJson(res, 400, { ok: false, error: 'Invalid file path' })
          return
        }
        try {
          fs.mkdirSync(path.dirname(target), { recursive: true })
          await pipeline(req, fs.createWriteStream(target))
        } catch (e) {
          try {
            fs.rmSync(target, { force: true })
          } catch {
            /* ignore */
          }
          sendJson(res, 500, { ok: false, error: e?.message || String(e) })
          return
        }
        sendJson(res, 200, { ok: true })
        return
      }

      if (req.method === 'GET' || req.method === 'HEAD') {
        let rel
        try {
          rel = decodeURIComponent(pathname)
        } catch {
          res.writeHead(400).end('Bad Request')
          return
        }
        if (rel === '/' || rel === '') rel = '/index.html'
        const file = path.resolve(root, '.' + rel)
        if (file !== root && !file.startsWith(root + path.sep)) {
          res.writeHead(403).end('Forbidden')
          return
        }
        let st
        try {
          st = fs.statSync(file)
        } catch {
          res.writeHead(404).end('Not Found')
          return
        }
        if (!st.isFile()) {
          res.writeHead(404).end('Not Found')
          return
        }
        res.writeHead(200, {
          'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
          'Content-Length': st.size,
          'Cache-Control': 'no-cache',
          'X-Content-Type-Options': 'nosniff'
        })
        if (req.method === 'HEAD') {
          res.end()
          return
        }
        fs.createReadStream(file).pipe(res)
        return
      }

      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Method Not Allowed')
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
  if (addr && typeof addr === 'object') actualPort = addr.port

  return {
    broadcast,
    port: actualPort,
    host,
    url: `http://${isLoopbackHost(host) ? (host.includes(':') ? `[${host}]` : host) : host}:${actualPort}`,
    close: () =>
      new Promise((resolve) => {
        for (const res of clients) {
          try {
            res.end()
          } catch {
            /* ignore */
          }
        }
        clients.clear()
        server.close(() => resolve())
        server.closeAllConnections?.()
      })
  }
}
