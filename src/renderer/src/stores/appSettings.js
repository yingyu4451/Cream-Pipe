import { state } from './state.js'
import { api } from './api.js'
import { t } from '../i18n/index.js'
import { toast } from './toast.js'
import { reloadDetail, rescan } from './appData.js'

/* ------------------------------------------------------------------ *
 *  App 级开关：verbose / 本地内容服务器
 * ------------------------------------------------------------------ */

export async function setAppVerbose(on) {
  if (!state.selectedDir) return
  await api.app.update(state.selectedDir, { verbose: !!on })
  await reloadDetail()
}

export async function setAppLocal(on) {
  if (!state.selectedDir) return
  const r = await api.app.update(state.selectedDir, { local: !!on })
  if (r && r.ok === false) {
    toast(r.error || t('改不了'), 'bad')
    return
  }
  await reloadDetail()
  toast(on ? t('这个 App 的构建会传进本地内容服务器') : t('已改回正常上传 Steam'))
}

/* ------------------------------------------------------------------ *
 *  Depot 的「玩家存档文件」（FileProperties / userconfig）
 * ------------------------------------------------------------------ */

export async function setDepotUserConfig(depotFile, list) {
  if (!state.selectedDir) return null
  const r = await api.app.updateDepot(state.selectedDir, depotFile, { userConfig: list })
  if (r && r.ok === false) {
    toast(r.error || t('保存失败'), 'bad')
    return r
  }
  await reloadDetail()
  await rescan()
  toast(t('已更新玩家存档标记'))
  return r
}
