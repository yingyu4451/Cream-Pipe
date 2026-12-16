/**
 * 构建历史列表与日志读取（从 sdk.js 拆出）。
 */

import fs from 'node:fs'
import path from 'node:path'
import { t } from './i18n.js'
import { getPaths } from './sdk-paths.js'

/* ------------------------------------------------------------------ *
 *  构建历史
 * ------------------------------------------------------------------ */

export function listHistory(settings) {
  const p = getPaths(settings)
  const items = []
  if (!fs.existsSync(p.outputDir)) return items

  const dirs = [p.outputDir]
  for (const e of fs.readdirSync(p.outputDir, { withFileTypes: true })) {
    if (e.isDirectory()) dirs.push(path.join(p.outputDir, e.name))
  }

  for (const dir of dirs) {
    let files = []
    try {
      files = fs.readdirSync(dir, { withFileTypes: true })
    } catch {
      continue
    }
    for (const f of files) {
      if (!f.isFile() || !f.name.toLowerCase().endsWith('.log')) continue
      const full = path.join(dir, f.name)
      let st
      try {
        st = fs.statSync(full)
      } catch {
        continue
      }
      items.push({
        file: full,
        name: f.name,
        // 「最近」是 HistoryView.vue 排序和筛选用到的身份比较串，不能翻译
        group: path.basename(dir) === 'output' ? '最近' : path.basename(dir), // i18n-ignore
        size: st.size,
        mtime: st.mtimeMs
      })
    }
  }

  return items.sort((a, b) => b.mtime - a.mtime)
}

export function readLog(file, maxBytes = 512 * 1024) {
  try {
    const st = fs.statSync(file)
    if (st.size <= maxBytes) return fs.readFileSync(file, 'utf8')
    // 只读尾部，避免几 MB 的日志把渲染进程卡住
    const fd = fs.openSync(file, 'r')
    const buf = Buffer.alloc(maxBytes)
    try {
      fs.readSync(fd, buf, 0, maxBytes, st.size - maxBytes)
    } finally {
      fs.closeSync(fd)
    }
    return t('…（仅显示最后 {kb} KB）…', { kb: Math.round(maxBytes / 1024) }) + '\n' + buf.toString('utf8')
  } catch (e) {
    return t('读取日志失败：{message}', { message: e.message })
  }
}
