/**
 * 压缩包格式识别、解压与安全路径处理。
 *
 * 从 dropzone.js 拆出，不依赖 Electron：
 *   - 格式判断 / 基本名 / Unity 文件夹名里的 AppID 猜测（纯函数）
 *   - 7za（zip/7z/tar 系）与 node-unrar-js（rar）解压
 *   - RAR 条目路径清洗，防止 ../ 或绝对路径写到目标目录之外
 *   - .tar.gz/.tar.bz2/.tar.xz 的两步解压
 *
 * 进度回调与错误信息文案保持和拆分前一致。
 */

import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'
import bin7z from '7zip-bin'
import unrarNs from 'node-unrar-js'
import { t } from './i18n.js'

/** 支持的压缩包格式：zip/7z/tar 系用随包的 7za，rar 用 node-unrar-js（unrar 的 WASM 版） */
export const ARCHIVE_EXT = ['.zip', '.7z', '.rar', '.tar', '.tar.gz', '.tgz', '.tar.bz2', '.tbz2', '.tar.xz', '.txz']
/** 这些是「压缩过的 tar」：7za 只能先剥外层压缩，再按 tar 解一遍 */
export const TAR_COMPRESSED_EXT = ['.tar.gz', '.tgz', '.tar.bz2', '.tbz2', '.tar.xz', '.txz']

export function extOf(p) {
  const b = path.basename(p).toLowerCase()
  for (const ext of ['.tar.gz', '.tar.bz2', '.tar.xz']) {
    if (b.endsWith(ext)) return ext
  }
  return path.extname(b)
}

export function isArchive(p) {
  return ARCHIVE_EXT.includes(extOf(p))
}

/** 从 Unity 自动生成的文件夹名里抠 AppID：MyGame Steam(Body-1234567) B0.7.9 20260429 */
export function guessAppIdFromName(name) {
  const m = String(name).match(/Steam\([A-Za-z]*-(\d{3,})\)/)
  return m ? m[1] : ''
}

/** 粗略数一下目录里有多少东西 —— 只用来报进度，够用就行 */
export function quickStats(dir, cap = 200000) {
  let files = 0
  let bytes = 0
  const walk = (d) => {
    let entries
    try {
      entries = fs.readdirSync(d, { withFileTypes: true })
    } catch {
      return
    }
    for (const e of entries) {
      if (files >= cap) return
      const full = path.join(d, e.name)
      if (e.isDirectory()) {
        walk(full)
        continue
      }
      files++
      try {
        bytes += fs.statSync(full).size
      } catch {
        /* 读不到就不算 */
      }
    }
  }
  walk(dir)
  return { files, bytes }
}

/** 去掉压缩包扩展名后的目录名（`.tar.gz` 这种双扩展名要整体去掉） */
export function archiveBaseName(archive) {
  const name = path.basename(archive)
  const lower = name.toLowerCase()
  let base = name
  for (const ext of ARCHIVE_EXT) {
    if (lower.endsWith(ext)) {
      base = name.slice(0, name.length - ext.length)
      break
    }
  }
  return base.replace(/[\\/:*?"<>|]/g, '_').trim() || 'archive'
}

/** 7zip-bin 里的 7za 路径；打包进 asar 后必须换成 app.asar.unpacked 才能执行 */
function sevenZipPath() {
  let raw = bin7z?.path7za || '7za'
  if (raw.includes('app.asar')) {
    const unpacked = raw.replace(/([\\/])app\.asar([\\/])/, '$1app.asar.unpacked$2')
    if (fs.existsSync(unpacked)) raw = unpacked
  }
  // npm 包里的 Linux/macOS 7za 默认没有执行位（0644），直接 spawn 会 EACCES。
  // 安装后在可写位置补一次；只读打包目录（AppImage）由 scripts/after-pack.cjs 提前设置。
  if (process.platform !== 'win32' && raw !== '7za') {
    try {
      const st = fs.statSync(raw)
      if (st.isFile() && (st.mode & 0o111) === 0) fs.chmodSync(raw, 0o755)
    } catch {
      /* 无法修改权限时仍交给 spawn 报错，错误信息会在 run7za 中返回 */
    }
  }
  return raw
}

function run7za(archive, dest, extraArgs = []) {
  return new Promise((resolve) => {
    let child
    try {
      // 用异步 spawn 而不是 spawnSync：同步版本会把主进程整段堵死，进度也送不出去
      child = spawn(sevenZipPath(), ['x', '-y', '-bd', '-sccUTF-8', ...extraArgs, `-o${dest}`, archive], {
        windowsHide: true,
        stdio: ['ignore', 'pipe', 'pipe']
      })
    } catch (e) {
      resolve({ ok: false, error: t('解压失败：{message}', { message: e?.message || String(e) }) })
      return
    }
    let spawnError = null
    const outChunks = []
    let outBytes = 0
    const pushOut = (b) => {
      outChunks.push(b)
      outBytes += b.length
      while (outBytes > 32768 && outChunks.length > 1) outBytes -= outChunks.shift().length
    }
    child.on('error', (e) => {
      spawnError = e
    })
    child.stdout.on('data', pushOut)
    child.stderr.on('data', pushOut)

    let timedOut = false
    const killTimer = setTimeout(() => {
      timedOut = true
      try {
        child.kill()
      } catch {
        /* 已经退了 */
      }
    }, 20 * 60 * 1000)

    child.on('close', (code) => {
      clearTimeout(killTimer)
      // 按完整字节流统一解码，避免多字节 UTF-8 中文被 chunk 边界截断
      const text = Buffer.concat(outChunks).toString('utf8')
      if (spawnError) {
        resolve({ ok: false, error: t('解压失败：{message}', { message: spawnError.message }) })
        return
      }
      if (timedOut) {
        resolve({ ok: false, error: t('解压超时') })
        return
      }
      if (code !== 0) {
        const tail = text.trim().split(/\r?\n/).filter(Boolean).slice(-4).join('\n')
        resolve({ ok: false, error: tail || t('解压失败') })
        return
      }
      resolve({ ok: true })
    })
  })
}

/** RAR 条目路径只保留安全的相对段，防止 ../ 或绝对路径写到目标目录之外 */
export function safeRarPath(name) {
  const parts = String(name ?? '')
    .replace(/\\/g, '/')
    .split('/')
    .filter((seg) => seg && seg !== '.' && seg !== '..' && !/^[a-zA-Z]:$/.test(seg))
    .map((seg) => seg.replace(/[<>:"|?*\x00-\x1f]/g, '_'))
  return parts.join(path.sep) || '_'
}

async function extractRar(archive, dest) {
  const createExtractorFromFile =
    unrarNs?.createExtractorFromFile || unrarNs?.default?.createExtractorFromFile
  if (typeof createExtractorFromFile !== 'function') {
    return { ok: false, error: t('RAR 解压组件不可用') }
  }
  try {
    const extractor = await createExtractorFromFile({
      filepath: archive,
      targetPath: dest,
      filenameTransform: safeRarPath
    })
    let count = 0
    for (const _h of extractor.getFileList().fileHeaders) {
      count += 1
      if (count > 200000) return { ok: false, error: t('压缩包里的文件太多，无法导入') }
    }
    // unrar 的 WASM 解压是同步的：每处理一些条目让出一次事件循环，
    // 定时器才能把 quickStats 的进度送出去，界面不会全程卡住。
    let n = 0
    for (const _f of extractor.extract().files) {
      n += 1
      if (n % 25 === 0) await new Promise((r) => setImmediate(r))
    }
    return { ok: true }
  } catch (e) {
    return {
      ok: false,
      error: t('解压失败：{message}', { message: e?.message || String(e) })
    }
  }
}

/** 压缩包：先解出来再看。zip/7z/tar 系走随包的 7za，rar 走 unrar（WASM）。 */
export async function extractArchive(archive, destRoot, onProgress) {
  const ext = extOf(archive)
  if (!ARCHIVE_EXT.includes(ext)) {
    return { ok: false, error: t('不支持的压缩格式：{ext}', { ext: ext || path.basename(archive) }) }
  }
  const dest = path.join(destRoot, archiveBaseName(archive))
  if (fs.existsSync(dest)) {
    // 上一次拖同一个包留下的探测目录。那是我们自己的暂存区，直接清掉重来
    try {
      fs.rmSync(dest, { recursive: true, force: true })
    } catch {
      /* 删不掉时解压会报错，不递归强行删除未知内容 */
    }
  }
  fs.mkdirSync(dest, { recursive: true })

  const poll = setInterval(() => {
    try {
      onProgress?.({ phase: 'extract', text: t('正在解压…'), ...quickStats(dest) })
    } catch {
      /* 报进度失败不影响解压 */
    }
  }, 700)

  try {
    if (ext === '.rar') {
      const r = await extractRar(archive, dest)
      if (!r.ok) return { ok: false, error: r.error }
      return { ok: true, dir: dest, extracted: true }
    }
    let r = await run7za(archive, dest)
    if (!r.ok) return { ok: false, error: r.error }
    if (TAR_COMPRESSED_EXT.includes(ext)) {
      // 7za 对 .tar.gz/.tar.xz/.tar.bz2 只剥外层，落下一个中间 .tar；再按 tar 解一次
      const entries = fs.readdirSync(dest, { withFileTypes: true })
      if (entries.length === 1 && entries[0].isFile()) {
        const innerTar = path.join(dest, entries[0].name)
        r = await run7za(innerTar, dest, ['-ttar'])
        if (!r.ok) return { ok: false, error: r.error }
        try {
          fs.rmSync(innerTar, { force: true })
        } catch {
          /* 中间 tar 删不掉不影响已解出来的内容 */
        }
      }
    }
    return { ok: true, dir: dest, extracted: true }
  } finally {
    clearInterval(poll)
  }
}
