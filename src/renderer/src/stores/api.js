export const api = window.api
export const isWin = api.platform === 'win32'
/** 跨平台拼路径：Windows 用反斜杠，Linux/macOS 用正斜杠 */
export function joinPath(a, b) {
  const sep = isWin ? '\\' : '/'
  return `${String(a || '').replace(/[\\/]+$/, '')}${sep}${String(b || '').replace(/^[\\/]+/, '')}`
}
