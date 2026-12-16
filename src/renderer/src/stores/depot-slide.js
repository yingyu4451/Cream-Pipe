import { state } from './state.js'
import { api, joinPath } from './api.js'
import { t } from '../i18n/index.js'
import { toast } from './toast.js'
import { publicName } from './appMeta.js'
import { reloadDetail, rescan } from './appData.js'
import { nextSteamRequestToken, replaySteamExtra } from './steamEvents.js'

/* ------------------------------------------------------------------ *
 *  新建 Depot 侧边栏
 * ------------------------------------------------------------------ */

/** 从项目文件夹 + 平台推一个默认内容目录 */
function defaultRootFor(platform) {
  const project = state.detail?.contentRoot || ''
  if (!project) return ''
  return joinPath(project, platform)
}

export async function openDepotSlide(platform) {
  const appId = state.detail?.appId || ''
  const taken = new Set((state.detail?.depots || []).map((d) => String(d.id)))
  let n = Number(appId) + 1
  while (taken.has(String(n))) n++
  const p = platform || 'win64'
  state.depotSlide = {
    platform: p,
    depotId: n > 1 ? String(n) : '',
    name: `${state.detail?.dirName || ''} Content`,
    os: p.startsWith('win') ? 'windows' : p === 'macos' ? 'macos' : 'linux',
    arch: p === 'win32' ? '32' : p === 'linuxarm64' ? 'arm64' : '64',
    language: 'all',
    contentRoot: defaultRootFor(p),
    allowDup: false,
    busy: false,
    error: null,
    // 这个 Depot 属于哪个 App —— 填表的时候能看见
    appId,
    appName: '',
    // 后台这个 App 下的 depot（点「读后台」才有；已有对账结果就直接用）
    backend: null,
    lookupBusy: false,
    lookupError: '',
    platformsPending: false,
    platformsError: null
  }
  slideLoadApp()
  // 平台选项从主进程拿一次
  if (!state.depotOptions.os.length) {
    const d = await api.app.defaults({ platform: p })
    state.depotOptions = {
      os: d.depotOs || [],
      arch: d.depotArch || [],
      archByOs: d.depotArchByOs || {},
      languages: d.depotLanguages || []
    }
    if (!state.settings) state.settings = { buildsRoot: d.buildsRoot }
  }
}

/** 侧边栏一打开就把这个 App 的名字查出来（本地名字优先，其次后台公开名） */
export async function slideLoadApp() {
  const s = state.depotSlide
  if (!s) return
  const id = String(s.appId || '').trim()
  if (!/^\d+$/.test(id)) return
  const local = (state.apps || []).find((a) => String(a.appId) === id)
  if (local) s.appName = local.dirName
  const name = await publicName(id)
  if (state.depotSlide === s && name) s.appName = name
  // 已经有对账结果就直接拿来用，不再打一次接口
  if (state.depotSlide === s && !s.backend && state.verify?.data?.steamDepots?.length) {
    s.backend = state.verify.data.steamDepots
    s.platformsPending = !!state.verify.data.platformsPending
    s.platformsError = state.verify.data.platformsError || null
  }
}

/** 点「读后台」时才真去拉一次这个 App 的 depot 列表（走 steamcmd，几秒到几十秒） */
export async function slideLookupBackend() {
  const s = state.depotSlide
  if (!s) return
  const id = String(s.appId || '').trim()
  if (!/^\d+$/.test(id)) {
    s.lookupError = t('这个 App 还没有 AppID，读不了后台')
    return
  }
  s.lookupBusy = true
  s.lookupError = ''
  const token = nextSteamRequestToken()
  try {
    const r = await api.steam.appDepots(id, undefined, token)
    if (state.depotSlide !== s) return
    if (r?.ok) {
      s.backend = r.depots || []
      s.platformsPending = !!r.platformsPending
      s.platformsError = null
      if (r.appName) s.appName = r.appName
      replaySteamExtra(token)
    } else {
      s.lookupError = r?.error || (r?.needsPassword ? t('需要先在设置里保存 Steam 账号密码') : t('读不到后台'))
    }
  } catch (e) {
    if (state.depotSlide === s) s.lookupError = e.message || t('读取失败')
  } finally {
    if (state.depotSlide === s) s.lookupBusy = false
  }
}

/** 正在填的 DepotID 在后台是什么情况 */
export function slideDepotHint() {
  const s = state.depotSlide
  if (!s) return null
  const id = String(s.depotId || '').trim()
  if (!/^\d+$/.test(id)) return null
  const local = (state.detail?.depots || []).find((d) => String(d.id) === id)
  if (local) return { tone: 'bad', text: t('本地已经有 Depot {id}（{platform}）了', { id, platform: local.platformLabel || local.platform }) }
  const list = s.backend
  if (!list) {
    return { tone: 'idle', text: t('本地还没有这个 DepotID。点右上角「读后台」能核对后台有没有。') }
  }
  const hit = list.find((d) => String(d.depotId) === id)
  if (hit) {
    const platform = hit.platformLabel || t('平台未知')
    return {
      tone: 'ok',
      text: hit.hasBuild
        ? t('后台有：{platform} · 最近构建 {id}', { platform, id: hit.buildId || hit.manifestId })
        : t('后台有：{platform} · 还没有构建', { platform })
    }
  }
  return { tone: 'warn', text: t('后台这个 App 下没有这个 DepotID —— 要么打错了，要么后台还没建') }
}

export function closeDepotSlide() {
  if (state.depotSlide?.busy) return
  state.depotSlide = null
}

/** 某个操作系统下能选的架构。主进程给表，这里只做过滤。 */
export function archOptionsFor(os) {
  const all = state.depotOptions?.arch || []
  const ids = state.depotOptions?.archByOs?.[os]
  if (!ids || !ids.length) return all.length ? all : [{ id: '64', label: t('64 位') }]
  const list = all.filter((a) => ids.includes(a.id))
  return list.length ? list : [{ id: '64', label: t('64 位') }]
}

/** 改平台（下拉框里换系统/架构）时，如果内容目录还是自动推的，就跟着变 */
export function setDepotPlatform({ os, arch }) {
  const s = state.depotSlide
  if (!s) return
  const oldAuto = defaultRootFor(s.platform)
  if (os != null) {
    s.os = os
    // 换系统之后，原来选的架构可能在新系统下根本不存在（比如 macOS 没有 32 位），
    // 不换掉的话会留下一个选不中任何选项的下拉框。
    const ok = archOptionsFor(s.os).map((a) => a.id)
    if (!ok.includes(s.arch)) s.arch = ok[0]
  }
  if (arch != null) s.arch = arch
  const guess =
    s.os === 'windows' ? (s.arch === '32' ? 'win32' : 'win64')
      : s.os === 'macos' ? 'macos'
        : s.os === 'linux' ? (s.arch === 'arm64' ? 'linuxarm64' : 'linux')
          : s.platform
  if (s.contentRoot === oldAuto || !s.contentRoot) s.contentRoot = defaultRootFor(guess)
  s.platform = guess
}

export async function submitDepotSlide() {
  const s = state.depotSlide
  if (!s) return { ok: false }
  if (s.busy) return { ok: false }
  if (!/^\d+$/.test(String(s.depotId || '').trim())) {
    s.error = t('DepotID 必须是数字')
    return { ok: false }
  }
  if (!String(s.contentRoot || '').trim()) {
    s.error = t('内容目录不能为空')
    return { ok: false }
  }
  s.busy = true
  s.error = null
  try {
    const res = await api.app.addDepot(state.selectedDir, {
      depotId: String(s.depotId).trim(),
      platform: s.platform,
      os: s.os,
      arch: s.arch,
      name: s.name,
      language: s.language,
      contentRoot: String(s.contentRoot).trim(),
      allowDuplicatePlatform: s.allowDup
    })
    if (!res.ok) {
      s.error = res.error
      if (res.duplicatePlatform) s.allowDup = false
      return res
    }
    state.activeDepot = String(s.depotId).trim()
    state.depotSlide = null
    await reloadDetail()
    await rescan()
    toast(t('已新建 Depot {file}', { file: res.file }))
    return res
  } finally {
    if (state.depotSlide) state.depotSlide.busy = false
  }
}

export async function pickDepotRoot() {
  const s = state.depotSlide
  if (!s) return
  const r = await api.settings.pickFolder(s.contentRoot)
  if (r?.ok && r.path) s.contentRoot = r.path
}
