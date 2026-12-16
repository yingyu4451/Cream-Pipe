import { state } from './state.js'
import { api, joinPath } from './api.js'
import { t } from '../i18n/index.js'
import { toast } from './toast.js'
import { cacheBackendBranches } from './buildPanel.js'
import { reloadDetail, rescan } from './appData.js'
import { nextSteamRequestToken, replaySteamExtra } from './steamEvents.js'

/* ------------------------------------------------------------------ *
 *  同步 Depot（有 Web API 密钥走密钥，没有就走 steamcmd + 已保存账号）
 *  只负责把后台已有的 Depot 列出来，加不加由用户自己勾。
 * ------------------------------------------------------------------ */

export async function verifyAgainstSteam(dirName, via) {
  // 记住这次是给哪个 App 查的。查后台要十几秒（走 steamcmd 时更久），
  // 期间用户很可能已经切走了 —— 那种情况下结果不能再往界面上写，
  // 否则 B 的窗口里会冒出 A 的 Depot 列表。
  const forDir = dirName || state.selectedDir
  const stale = () => state.selectedDir !== forDir

  state.verifyOpen = true
  state.verify = { busy: true, error: null, data: null, via: via || '', picksTouched: false }
  const token = nextSteamRequestToken()
  try {
    const res = await api.steam.verifyApp(forDir, via, token)
    if (stale()) return { ok: false, stale: true }
    if (!res.ok) {
      state.verify = {
        busy: false,
        error: res.error,
        needsKey: !!res.needsKey,
        needsPassword: !!res.needsPassword,
        via: res.via || via || '',
        data: null
      }
      state.syncPicks = {}
      return res
    }
    // picksTouched：用户有没有手动动过同步勾选。平台晚到时只在没动过时自动勾上新认出来的
    state.verify = { busy: false, error: null, via: res.via || '', data: res, picksTouched: false }
    if (Array.isArray(res.betas)) cacheBackendBranches(state.detail?.appId, res.betas)
    // 默认勾上「后台有、本地还没配」并且能认出平台的那些 —— 这些才是要同步的。
    // 其余一律不勾，加不加由用户自己决定。
    const local = new Set(
      (state.detail?.depots || []).map((d) => String(d.id))
    )
    const picks = {}
    for (const d of res.steamDepots || []) {
      const id = String(d.depotId || '')
      if (id && !local.has(id) && d.platform) picks[id] = true
    }
    state.syncPicks = picks
    // 后台平台/App 信息事件可能比返回值先到，状态建好后补放一次
    replaySteamExtra(token)
    return res
  } catch (e) {
    if (stale()) return { ok: false, stale: true }
    state.verify = { busy: false, error: e.message, data: null, via: via || '', picksTouched: false }
    return { ok: false, error: e.message }
  }
}

export function toggleSyncPick(depotId) {
  if (state.verify) state.verify.picksTouched = true
  const id = String(depotId)
  const next = { ...state.syncPicks }
  if (next[id]) delete next[id]
  else next[id] = true
  state.syncPicks = next
}

export function syncPickAll(on) {
  if (state.verify) state.verify.picksTouched = true
  if (!on) {
    state.syncPicks = {}
    return
  }
  const local = new Set((state.detail?.depots || []).map((d) => String(d.id)))
  const picks = {}
  for (const d of state.verify.data?.steamDepots || []) {
    const id = String(d.depotId || '')
    // 平台未知的后台 Depot 不能自动建：没有平台就推不出 <项目文件夹>\<平台>，
    // 会写出项目根目录 + 默认 win64 的错配置，只能走「手动加」
    if (id && d.platform && !local.has(id)) picks[id] = true
  }
  state.syncPicks = picks
}

/** 把勾上的后台 Depot 加成本地 depot 脚本 */
export async function syncAddSelected() {
  const picked = Object.keys(state.syncPicks)
  if (!picked.length) return { ok: false, error: t('一个都没勾') }
  const all = state.verify.data?.steamDepots || []
  const projectDir = state.detail?.contentRoot || ''
  // 勾选、项目文件夹、要写进哪个 App，全部在开跑之前定死 ——
  // 中途切 App 不能让脚本落进另一个 App 的目录里
  const forDir = state.selectedDir
  state.syncAdding = true
  const added = []
  const failed = []
  try {
    for (const id of picked) {
      const d = all.find((x) => String(x.depotId) === id)
      if (!d) continue
      if (!d.platform) {
        failed.push(`${id}: ${t('平台未知')}`) // i18n-ignore 模板里的 t() 检查器认不出
        continue
      }
      // 内容目录默认落在项目文件夹下的平台子目录
      const root = projectDir ? joinPath(projectDir, d.platform) : ''
      const res = await api.app.addDepot(forDir, {
        depotId: id,
        platform: d.platform,
        os: d.os || '',
        arch: d.osarch || '',
        contentRoot: root,
        allowDuplicatePlatform: true
      })
      if (res.ok) added.push(id)
      else failed.push(`${id}: ${res.error}`)
    }
  } finally {
    state.syncAdding = false
  }
  // 结果是写给 forDir 的；如果人已经切走了，就别把它的详情刷到当前 App 上
  if (state.selectedDir === forDir) await reloadDetail()
  await rescan()
  if (state.selectedDir === forDir) state.syncPicks = {}
  if (failed.length) toast(t('加了 {n} 个，失败：{list}', { n: added.length, list: failed.join(t('；')) }), 'bad')
  else toast(t('已加入 {n} 个 Depot', { n: added.length }), 'ok')
  return { ok: true, added, failed }
}

export function clearVerify() {
  state.verifyOpen = false
  state.verify = { busy: false, error: null, needsKey: false, needsPassword: false, via: '', data: null }
  state.syncPicks = {}
}
