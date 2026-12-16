import { state } from './state.js'
import { api } from './api.js'

/** 文件夹拖动排序：按 id 重排 folders；未知 id 忽略，没列到的补在末尾 */
export function setFolderOrder(ids) {
  const byId = new Map(state.folders.map((f) => [f.id, f]))
  const next = []
  for (const id of ids || []) {
    const f = byId.get(String(id))
    if (f && !next.includes(f)) next.push(f)
  }
  for (const f of state.folders) if (!next.includes(f)) next.push(f)
  if (next.length === state.folders.length && next.every((f, i) => f.id === state.folders[i].id)) return
  state.folders = next
  persistFolders()
}

// ---- Apps 文件夹：只是本地分类，不动磁盘上的任何文件 ----

/** 文件夹可选颜色（按顺序给新文件夹分配，也可手动改） */
export const FOLDER_COLORS = [
  '#66c0f4',
  '#1a9fff',
  '#4ec9b0',
  '#a4d007',
  '#8bc34a',
  '#f0a92e',
  '#e8b34b',
  '#e06c75',
  '#d05f6b',
  '#f0a1c0',
  '#b18cf3',
  '#8f7ae8',
  '#9aa8bb',
  '#6f8296',
  '#c0c8d2',
  '#4b5b6b'
]

function persistFolders() {
  // 注意：不能把 Vue 的 reactive 代理直接丢给 IPC（structured clone 会抛
  // "An object could not be cloned" 然后被静默 catch 掉），这里先转成普通对象。
  api.settings
    .save({
      folders: state.folders.map((f) => ({ ...f })),
      folderMap: { ...state.folderMap }
    })
    .catch(() => {})
}

/** 这个 App 属于哪个文件夹（folderId，没有则空串） */
export function folderOfApp(dirName) {
  const id = state.folderMap?.[dirName]
  if (!id) return ''
  return state.folders.some((f) => f.id === id) ? id : ''
}

export function createFolder(name) {
  const clean = String(name || '').trim() || '新建文件夹' // i18n-ignore 默认名会存进 settings.json
  const folder = {
    id: 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    name: clean,
    collapsed: false,
    color: FOLDER_COLORS[state.folders.length % FOLDER_COLORS.length]
  }
  state.folders = [...state.folders, folder]
  persistFolders()
  return folder
}

/** 设置文件夹颜色（空串 = 恢复默认主题色） */
export function setFolderColor(id, color) {
  const f = state.folders.find((x) => x.id === id)
  if (!f) return
  f.color = String(color || '')
  persistFolders()
}

/** 文件夹边框亮度 = 颜色透明度（0.1–1），默认 0.4；存在 folders[].colorAlpha */
export function setFolderAlpha(id, alpha) {
  const f = state.folders.find((x) => x.id === id)
  if (!f) return
  const a = Math.min(1, Math.max(0.1, Math.round(Number(alpha) * 20) / 20))
  f.colorAlpha = a
  persistFolders()
}

export function folderAlphaOf(f) {
  return Math.min(1, Math.max(0.1, Number(f?.colorAlpha) || 0.4))
}

export function renameFolder(id, name) {
  const clean = String(name || '').trim()
  if (!clean) return
  const f = state.folders.find((x) => x.id === id)
  if (!f) return
  f.name = clean
  persistFolders()
}

export function toggleFolder(id) {
  const f = state.folders.find((x) => x.id === id)
  if (!f) return
  f.collapsed = !f.collapsed
  persistFolders()
}

/** 删除文件夹：里面的 App 回到「未分类」，App 本身不受影响 */
export function deleteFolder(id) {
  state.folders = state.folders.filter((f) => f.id !== id)
  for (const [dir, fid] of Object.entries(state.folderMap || {})) {
    if (fid === id) delete state.folderMap[dir]
  }
  persistFolders()
}

/** 把 App 放进文件夹（folderId 为空 = 移出到未分类） */
export function assignAppFolder(dirName, folderId) {
  const dir = String(dirName || '')
  if (!dir) return
  if (!folderId) {
    if (state.folderMap && Object.prototype.hasOwnProperty.call(state.folderMap, dir)) {
      delete state.folderMap[dir]
    }
  } else {
    if (!state.folders.some((f) => f.id === folderId)) return
    state.folderMap[dir] = folderId
  }
  persistFolders()
}
