import { state } from './state.js'
import { api } from './api.js'
import { toast } from './toast.js'

export async function rescan() {
  state.scanning = true
  try {
    const res = await api.sdk.scan()
    state.apps = res.apps || []
    state.scanErrors = res.errors || (res.error ? [{ error: res.error }] : [])
    state.duplicates = res.duplicates || []
    state.orphans = res.orphans || []
    // 选中的 App 被删掉时回退到第一个
    if (state.selectedDir && !state.apps.some((a) => a.dirName === state.selectedDir)) {
      state.selectedDir = null
      state.detail = null
    }
  } finally {
    state.scanning = false
  }
}

/**
 * 左侧 App 卡片的数据来自「扫描结果」（state.apps），切分支 / 改 vdf 之后
 * 只有 state.detail 是最新的 —— 不把这条同步回去，卡片上就会一直显示旧分支。
 */
function syncAppMeta(dirName) {
  if (!dirName) return
  const i = state.apps.findIndex((a) => a.dirName === dirName)
  if (i < 0) return
  const cur = state.apps[i]
  const live = state.detail?.setLive ?? cur.setLive ?? ''
  if ((cur.setLive || '') === live) return
  const next = state.apps.slice()
  next[i] = { ...cur, setLive: live }
  state.apps = next
}

export async function reloadDetail() {
  const dir = state.selectedDir
  if (!dir) return
  try {
    const d = await api.sdk.app(dir)
    if (state.selectedDir !== dir) return
    state.detail = d
    // Depot tab 选中的那个可能已经没了（改名 / 删除），回落到编号最小的那个。
    ensureActiveDepot()
    // 左侧列表里这张 App 卡片跟着更新（尤其是切完分支后的 SetLive）
    syncAppMeta(dir)
  } catch (e) {
    if (state.selectedDir === dir) toast(String(e?.message || e), 'bad')
  }
}

/**
 * 保证 state.activeDepot 是当前 App 里真实存在的 Depot。
 * 注意 detail.depots 是 vdf 里的顺序，和界面排序后的第一个不一定相同。
 */
export function ensureActiveDepot() {
  const list = state.detail?.depots || []
  const firstId = [...list].sort((a, b) => Number(a.id) - Number(b.id))[0]?.id
  if (!list.some((d) => String(d.id) === String(state.activeDepot))) {
    state.activeDepot = firstId == null ? null : String(firstId)
  }
}
