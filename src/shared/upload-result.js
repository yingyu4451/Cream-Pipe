/**
 * 正式上传结果的纯逻辑（不依赖 Vue / Electron，便于单测）。
 *
 * 构建日志里的 BuildID 只说明 steamcmd 产出了一次构建；本次是否会自动上线，
 * 取决于构建开始时 app vdf 里的 SetLive。Steam 对 default / public 不当作
 * 可自动上线的分支，所以它们按「未设置分支」处理。
 */

/** app vdf 的 SetLive 中真正会自动上线的分支名；空值 / default / public 返回 '' */
export function autoLiveBranch(setLive) {
  const raw = String(setLive ?? '').trim()
  if (!raw) return ''
  const key = raw === 'default' ? 'public' : raw
  return key === 'public' ? '' : raw
}

/** 从构建输出里取最后一个 BuildID */
export function extractBuildId(logs) {
  const text = Array.isArray(logs) ? logs.join('\n') : String(logs ?? '')
  const hits = [...text.matchAll(/\(BuildID\s+(\d+)\)/g)]
  return hits.length ? hits[hits.length - 1][1] : ''
}

/** 对照 GetAppBetas 的返回：分支指向这次构建 = live，指向别的构建 = stale，分支不存在 = missing */
export function branchLiveStatus(betas, branch, buildId) {
  const want = String(branch ?? '').trim()
  if (!want) return 'missing'
  const hit = (Array.isArray(betas) ? betas : []).find(
    (b) => String(b?.betakey ?? '').trim() === want
  )
  if (!hit) return 'missing'
  const actual = String(hit.buildid ?? '').trim()
  return actual && actual === String(buildId ?? '').trim() ? 'live' : 'stale'
}
