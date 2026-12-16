import { state } from './state.js'
import { api } from './api.js'
import { t } from '../i18n/index.js'
import { toast } from './toast.js'
import { reloadDetail, rescan } from './appData.js'
import { selectApp } from './apps.js'

/* ------------------------------------------------------------------ *
 *  游离 vdf：不在任何 App 文件夹里，列表里看不见
 * ------------------------------------------------------------------ */

export function openOrphanDialog() {
  const list = state.orphans || []
  if (!list.length) return
  // 用 app vdf 里的 AppID 猜个名字
  const app = list.find((o) => o.kind === 'app')
  const guess = app?.appId ? `App_${app.appId}` : ''
  state.orphanDialog = { name: guess, busy: false, error: null }
}

export function closeOrphanDialog() {
  if (state.orphanDialog?.busy) return
  state.orphanDialog = null
}

export async function submitOrphanDialog() {
  const d = state.orphanDialog
  if (!d) return
  if (d.busy) return
  d.busy = true
  d.error = null
  try {
    const res = await window.api.app.adoptOrphans(d.name.trim())
    if (!res.ok) {
      d.error = res.error
      return
    }
    state.orphanDialog = null
    await rescan()
    await selectApp(res.dirName)
    const n = res.moved?.length || 0
    toast(t('已把 {n} 个 vdf 收进 scripts\\{dir}', { n, dir: res.dirName }))
  } finally {
    if (state.orphanDialog) state.orphanDialog.busy = false
  }
}

/* ------------------------------------------------------------------ *
 *  编辑抽屉
 * ------------------------------------------------------------------ */

export function openDrawer(kind, depotFile = null) {
  state.drawer = { kind, depotFile, busy: false, error: null }
}

export function closeDrawer() {
  state.drawer = null
}

export async function saveApp(patch, { silent = false } = {}) {
  if (!state.selectedDir) return { ok: false }
  const dir = state.selectedDir
  const res = await api.app.update(dir, patch)
  if (!res.ok) {
    toast(res.error || t('保存失败'), 'bad')
    return res
  }
  // App 层的 ContentRoot 是「项目文件夹」，各 Depot 的内容目录是 <项目文件夹>\<平台>。
  // 改项目文件夹不再顺手把唯一的 Depot 内容目录也改成项目根目录（那会把整棵项目树都传上去）；
  // 需要跟着改的话由用户点「各 Depot 按项目文件夹重排」。
  // 项目文件夹/描述等变了以后，旧的文件检查结果不再代表当前状态
  if (state.preflightByDepot?.[dir]) delete state.preflightByDepot[dir]
  await reloadDetail()
  if (!silent) toast(t('已保存'))
  return res
}

export async function saveDepot(depotFile, patch) {
  if (!state.selectedDir) return { ok: false }
  const dir = state.selectedDir
  const res = await api.app.updateDepot(dir, depotFile, patch)
  if (!res.ok) {
    toast(res.error || t('保存失败'), 'bad')
    return res
  }
  // 内容目录/排除规则变了，之前「检查文件」的缓存作废
  if (state.preflightByDepot?.[dir]) delete state.preflightByDepot[dir]
  await reloadDetail()
  state.drawer = state.drawer ? { ...state.drawer, depotFile: res.file || depotFile } : null
  toast(res.renamed ? t('已保存（文件重命名为 {file}）', { file: res.file }) : t('已保存'))
  return res
}

export async function addDepotToApp(spec) {
  if (!state.selectedDir) return { ok: false }
  const res = await api.app.addDepot(state.selectedDir, spec)
  if (!res.ok) {
    toast(res.error || t('添加失败'), 'bad')
    return res
  }
  await reloadDetail()
  toast(
    res.contentDirCreated
      ? t('已添加 Depot {id}，并建好目录 {path}', { id: spec.depotId, path: res.contentRoot })
      : t('已添加 Depot {id}', { id: spec.depotId })
  )
  return res
}

export async function deleteDepot(depotFile) {
  if (!state.selectedDir) return { ok: false }
  const res = await api.app.removeDepot(state.selectedDir, depotFile)
  if (!res.ok) {
    toast(res.error || t('删除失败'), 'bad')
    return res
  }
  await reloadDetail()
  state.drawer = null
  toast(t('已删除该 Depot'))
  return res
}

export async function openVdf(depotFile) {
  const res = await api.app.openVdf(state.selectedDir, depotFile)
  if (!res.ok) toast(res.error, 'bad')
}

/* ------------------------------------------------------------------ *
 *  删除 App
 * ------------------------------------------------------------------ */

export async function openDeleteDialog() {
  if (!state.selectedDir) return
  const dirName = state.selectedDir
  state.deleteDialog = {
    loading: true,
    info: null,
    dirName,
    deleteContent: false,
    busy: false,
    error: null
  }
  const info = await api.app.previewDelete(dirName)
  // 用户可能在等待期间关了弹窗
  if (!state.deleteDialog || state.deleteDialog.dirName !== dirName) return
  state.deleteDialog.loading = false
  state.deleteDialog.info = info
  if (!info.ok) state.deleteDialog.error = info.error
}

export function closeDeleteDialog() {
  // 正在删（可能正在删大目录）时不允许关闭：删完/失败会写回这个对象，关了界面就看不到失败原因
  if (state.deleteDialog?.busy) return
  state.deleteDialog = null
}

export async function confirmDelete() {
  const d = state.deleteDialog
  if (!d || d.busy) return
  // 二次点击的「第一次」由弹窗自己管（armed 状态）；这里只管真删。

  d.busy = true
  d.error = null
  let res
  try {
    res = await api.app.delete(d.dirName, d.deleteContent)
  } catch (e) {
    res = { ok: false, error: String(e?.message || e) }
  }
  if (!res || !res.ok) {
    d.busy = false
    d.error = res?.error || t('删除失败')
    if (state.deleteDialog !== d) toast(d.error, 'bad')
    return
  }

  const goneName = d.dirName
  if (state.deleteDialog === d) state.deleteDialog = null
  state.drawer = null
  // 清理内存里按目录名存的设置（主进程也已清理 settings.json 里的对应键）
  if (state.uploadOff && Object.prototype.hasOwnProperty.call(state.uploadOff, goneName)) {
    const next = { ...state.uploadOff }
    delete next[goneName]
    state.uploadOff = next
  }
  if (state.folderMap && Object.prototype.hasOwnProperty.call(state.folderMap, goneName)) {
    delete state.folderMap[goneName]
  }
  if (Array.isArray(state.appOrder)) state.appOrder = state.appOrder.filter((x) => x !== goneName)
  if (state.sessionIgnored && Object.prototype.hasOwnProperty.call(state.sessionIgnored, goneName)) {
    delete state.sessionIgnored[goneName]
  }
  if (state.preflightByDepot) delete state.preflightByDepot[goneName]
  if (state.selectedDir === goneName) {
    state.selectedDir = null
    state.detail = null
  }
  await rescan()
  if (!state.selectedDir && state.apps.length) await selectApp(state.apps[0].dirName)

  const n = res.removed?.content?.length || 0
  const skipped = res.removed?.skipped?.length || 0
  toast(
    t('已删除 {name}{dirs}{skip}', {
      name: d.dirName,
      dirs: n ? t('，连同 {n} 个内容目录', { n }) : '',
      skip: skipped ? t('（{n} 个目录不在 buildsRoot 内，已跳过）', { n: skipped }) : ''
    })
  )
}
