/**
 * 新建 App 时可选添加的 FileExclusion 阻挡示例（日志、符号文件、调试目录等）。
 * 创建 App 时只记录用户的选择；该 App 之后每新建一个 Depot，就按平台写入 depot vdf。
 *
 * 这些只是示例规则，用户随时可以在 Depot 编辑里增删。
 */
export const BASE_EXCLUSION_EXAMPLES = [
  '*.pdb',
  '*.log',
  '*.ps1',
  '*.bat',
  '*.cmd',
  'logs\\*',
  'tools\\*',
  'steam_appid.txt',
  '*BurstDebugInformation_DoNotShip\\*'
]

/** 按平台补上常见的符号/调试文件规则；返回值总是新数组，调用方可以放心修改 */
export function exclusionExamplesFor(platform = '') {
  const p = String(platform || '').toLowerCase()
  const list = [...BASE_EXCLUSION_EXAMPLES]
  if (p.includes('macos') || p.includes('osx')) list.push('*.dSYM\\*', '*.sym')
  if (p.includes('linux')) list.push('*.debug', '*.sym')
  return list
}

/**
 * 新建 Depot 时到底写哪些 FileExclusion：
 * - 调用方显式给了 exclusions（哪怕是空数组）就按调用方的来；
 * - 否则只有创建 App 时勾了「添加阻挡示例」才写平台对应的示例规则；
 * - 没勾就写空列表，保持原本「默认不添加 FileExclusion」的行为。
 */
export function resolveExclusionExamples({ explicit, enabled = false, platform = '' } = {}) {
  if (Array.isArray(explicit)) return explicit
  return enabled ? exclusionExamplesFor(platform) : []
}
