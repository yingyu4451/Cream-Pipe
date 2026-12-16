/**
 * 通配符匹配（VDF 的 FileExclusion / LocalPath 用 * 和 ?）。
 *
 * 从 sdk.js 拆出的 Electron-free 纯逻辑模块：
 * Windows 路径统一用反斜杠，* 跨目录分隔符匹配，和 PowerShell -like 一致。
 */

function globToRegExp(pattern) {
  let re = ''
  for (const ch of pattern) {
    if (ch === '*') re += '.*'
    else if (ch === '?') re += '.'
    else re += ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  }
  return new RegExp(`^${re}$`, 'i')
}

const globCache = new Map()
/**
 * 排除规则和文件相对路径统一成 Windows 反斜杠再比较。
 * preflight.js 的 rel 用 `/` 拼、sdk.js 的 walk 用 `\`，规则里也常见 `logs\*`；
 * 不统一的话带目录的规则在「检查文件」里永远匹配不到。
 */
function normalizeGlobPath(s) {
  return String(s ?? '').replace(/\//g, '\\')
}
export function globMatch(rel, pattern) {
  const rule = normalizeGlobPath(pattern)
  let re = globCache.get(rule)
  if (!re) {
    re = globToRegExp(rule)
    globCache.set(rule, re)
  }
  return re.test(normalizeGlobPath(rel))
}
