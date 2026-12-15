/**
 * 分支显示名：Steam Web API 用 public 表示默认分支，Steamworks 后台界面叫 default。
 * 调用 SetAppBuildLive / GetAppBetas 时仍使用 API 的 key（public）。
 */
export function branchLabel(key) {
  const k = String(key ?? '')
  return k === 'public' || k === 'default' ? 'default' : k
}

/** 界面上的 default 映射回 Web API 的 public；其余原样 */
export function branchKey(name) {
  const k = String(name ?? '').trim()
  return k === 'default' ? 'public' : k
}
