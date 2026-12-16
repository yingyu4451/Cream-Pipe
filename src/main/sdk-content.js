/**
 * 内容目录体检：目录遍历 + 按 FileExclusion 判断哪些文件会被上传。
 *
 * 从 sdk.js 拆出；只依赖 node 内置模块与 sdk-glob.js，可在纯 Node 下测试。
 */

import fs from 'node:fs'
import path from 'node:path'
import { globMatch } from './sdk-glob.js'

/* ------------------------------------------------------------------ *
 *  目录遍历
 * ------------------------------------------------------------------ */

export function walk(dir, base = dir, out = []) {
  let entries
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true })
  } catch {
    return out
  }
  for (const e of entries) {
    const full = path.join(dir, e.name)
    if (e.isSymbolicLink()) continue // 避免 junction 造成的死循环
    if (e.isDirectory()) walk(full, base, out)
    else if (e.isFile()) {
      let size = 0
      let mtime = 0
      try {
        const st = fs.statSync(full)
        size = st.size
        mtime = st.mtimeMs
      } catch {
        /* 文件被占用，忽略 */
      }
      out.push({ full, rel: path.relative(base, full), size, mtime })
    }
  }
  return out
}

/* ------------------------------------------------------------------ *
 *  内容体检
 * ------------------------------------------------------------------ */

const SUSPICIOUS_EXT = new Set([
  '.log', '.pdb', '.ps1', '.bat', '.cmd', '.ilk', '.exp', '.iobj', '.ipdb', '.tmp'
])
const SUSPICIOUS_PARTS = ['doNotShip', 'PlayerLogs', 'mem-diag', 'CrashDump', 'Crash_']

/**
 * 按排除规则算出「到底哪些文件会被上传」，并把看起来是调试垃圾却仍然会被
 * 上传的文件单独标出来 —— 和 ContentBuilder\check.ps1 的判断保持同一套逻辑。
 */
export function analyzeContent(contentRoot, exclusions = []) {
  const exists = !!contentRoot && fs.existsSync(contentRoot)
  if (!exists) {
    return {
      contentRoot,
      exists: false,
      fileCount: 0,
      totalBytes: 0,
      newestUploadMtime: 0,
      excludedCount: 0,
      excludedBytes: 0,
      uploadCount: 0,
      uploadBytes: 0,
      excluded: [],
      suspicious: []
    }
  }

  const files = walk(contentRoot)
  const excluded = []
  const included = []

  for (const f of files) {
    const hit = exclusions.find((p) => globMatch(f.rel, p))
    if (hit) excluded.push({ ...f, rule: hit })
    else included.push(f)
  }

  const suspicious = included.filter((f) => {
    const ext = path.extname(f.rel).toLowerCase()
    if (SUSPICIOUS_EXT.has(ext)) return true
    return SUSPICIOUS_PARTS.some((p) => f.rel.toLowerCase().includes(p.toLowerCase()))
  })

  const sum = (arr) => arr.reduce((a, b) => a + b.size, 0)

  return {
    contentRoot,
    exists: true,
    fileCount: files.length,
    totalBytes: sum(files),
    // 会被上传的文件里最新的修改时间 —— 用作「导入时间」的后备来源
    newestUploadMtime: included.reduce((a, f) => Math.max(a, f.mtime || 0), 0),
    excludedCount: excluded.length,
    excludedBytes: sum(excluded),
    uploadCount: included.length,
    uploadBytes: sum(included),
    // 只回传前 200 条明细，避免 IPC 载荷过大；计数仍然是全量的
    excluded: excluded.slice(0, 200).map((f) => ({ rel: f.rel, size: f.size, rule: f.rule })),
    suspicious: suspicious.slice(0, 200).map((f) => ({ rel: f.rel, size: f.size }))
  }
}
