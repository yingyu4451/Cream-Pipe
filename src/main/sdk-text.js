/**
 * VDF 文本的容错读取与字面量匹配辅助（从 sdk.js 拆出，Electron-free）。
 */

import fs from 'node:fs'

export function readText(file) {
  try {
    return fs.readFileSync(file, 'utf8')
  } catch {
    return null
  }
}

/**
 * 从 vdf 文本里抠一个标量值，键名大小写不敏感。
 * 用在「还不确定这个文件是不是合法 vdf」的场合 —— 走完整解析器会因为
 * 手写的脚本少个括号就直接抛错，而这里只想知道它自称是哪个 ID。
 */
export function extractScalar(text, key) {
  const re = new RegExp(`"${key}"\\s+"([^"]*)"`, 'i')
  const m = String(text).match(re)
  return m ? m[1] : null
}

/** app vdf 的 depots 块里引用了哪些 DepotID（值形如 "...\depot_1234561_win64.vdf"） */
export function referencedDepotIds(appText) {
  const ids = new Set()
  const re = /"(?:\d+)"\s+"([^"]*depot[^"]*\.vdf)"/gi
  let m
  while ((m = re.exec(String(appText)))) {
    const hit = String(m[1]).match(/depot[_\-]?(\d+)/i)
    if (hit) ids.add(hit[1])
  }
  return [...ids]
}

/** 把值包成 VDF 字面量并转义成正则，用来在文本里精确找一行 */
export function lit(s) {
  return `"${String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`
}

/** 匹配 app vdf 里的一行 depot 映射（容忍 CRLF 和行尾注释） */
export function depotMapLineRe(id, file) {
  return new RegExp(`^([ \\t]*)${lit(id)}([ \\t]+)${lit(file)}([ \\t]*(?://[^\\r\\n]*)?)$`, 'm')
}
