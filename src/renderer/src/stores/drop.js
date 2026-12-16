import { state } from './state.js'
import { api, joinPath } from './api.js'
import { t } from '../i18n/index.js'
import { toast } from './toast.js'
import { reloadDetail, rescan } from './appData.js'
import { nextSteamRequestToken, replaySteamExtra } from './steamEvents.js'

/* ------------------------------------------------------------------ *
 *  拖进来一个文件夹 / 压缩包
 * ------------------------------------------------------------------ */

/** 悬停高亮：只在窗口这一层管，子元素不用各自监听 */
export function setDropOver(on) {
  state.drop.over = !!on
}

export function closeDrop(force = false) {
  // 分析/导入进行中不能关闭：后台任务没法取消，关了之后结果回来又会弹出来，
  // 提前清 .drop-probe 还会把正在用的解压目录删掉。等这一步做完再关。
  if (state.drop.busy && !force) return
  state.drop.data = null
  state.drop.error = null
  state.drop.over = false
  state.drop.backend = {
    busy: false,
    done: false,
    error: '',
    needsCreds: false,
    appName: '',
    appId: '',
    via: '',
    depots: [],
    allDepots: [],
    platformsPending: false,
    platformsError: null
  }
  // 解压缓存不长期占盘：导入窗口一关就把 .drop-probe 清掉
  // （applyDrop 成功时已清过一次，这里兜住取消/关闭/分析失败的情况）
  try {
    api.drop.cleanup()
  } catch {
    /* 清理失败不影响关闭窗口 */
  }
}

/**
 * 拖放窗口里读后台，列出「后台有、本地还没配」的 Depot。
 * 为什么值得自动跑：后台如果已经有一个同平台的 Depot，而本地只有别的平台，
 * 那么窗口默认给出的「新建一个 Depot（AppID+1）」就会撞上一个已经存在的 ID。
 */
export async function dropLookupBackend(force = false) {
  const dir = state.selectedDir
  const appId = String(state.detail?.appId || '').trim()
  const box = state.drop.backend
  if (!dir || !/^\d+$/.test(appId)) {
    box.error = t('这个 App 还没有 AppID，读不了后台')
    box.done = true
    return
  }
  // 已经读过同一个 App 就不重复跑（steamcmd 路线一次要十几秒）
  if (!force && box.busy) return
  if (!force && box.done && String(box.appId || '') === appId) return
  box.appId = appId
  box.busy = true
  box.error = ''
  box.done = false
  box.depots = []
  box.allDepots = []
  box.platformsPending = false
  box.platformsError = null
  const token = nextSteamRequestToken()
  try {
    const res = await api.steam.appDepots(appId, undefined, token)
    // 切走了就别把 A 的后台结果写进 B 的窗口
    if (state.selectedDir !== dir) return
    if (!res || res.ok === false) {
      box.error = res?.error || t('读不出来')
      if (res?.needsKey || res?.needsPassword) box.needsCreds = true
      return
    }
    const localIds = new Set((state.detail?.depots || []).map((x) => String(x.id)))
    box.appName = res.appName || ''
    box.via = res.via || ''
    box.allDepots = res.depots || []
    box.platformsPending = !!res.platformsPending
    box.platformsError = null
    box.depots = box.allDepots.filter((x) => x.platform && !localIds.has(String(x.depotId)))
    box.done = true
    replaySteamExtra(token)
  } catch (e) {
    if (state.selectedDir === dir) box.error = e.message
  } finally {
    if (state.selectedDir === dir) box.busy = false
  }
}

/** 把后台某个 Depot 补进本地脚本，返回它的 depotFile 以便直接选中 */
export async function dropSyncDepot(depotId, platform) {
  const dir = state.selectedDir
  if (!dir || !depotId) return { ok: false, error: t('没什么可同步的') }
  state.drop.busy = true
  try {
    const base = String(state.detail?.contentRoot || '').replace(/[\\/]+$/, '')
    const res = await api.app.addDepot(dir, {
      depotId: String(depotId),
      platform,
      contentRoot: base ? joinPath(base, platform) : '',
      allowDuplicatePlatform: true
    })
    if (!res || res.ok === false) {
      state.drop.error = res?.error || t('补不进来')
      return { ok: false, error: state.drop.error }
    }
    await rescan()
    if (state.selectedDir === dir) await reloadDetail()
    // 后台清单里已经有的那条现在落到本地了，从待选里摘掉
    state.drop.backend.depots = state.drop.backend.depots.filter((x) => String(x.depotId) !== String(depotId))
    state.drop.backend.allDepots = (state.drop.backend.allDepots || []).filter(
      (x) => String(x.depotId) !== String(depotId)
    )
    const made = (state.detail?.depots || []).find((x) => String(x.id) === String(depotId))
    toast(t('已把 Depot {id} 补进本地', { id: depotId }))
    return { ok: true, file: made?.file || '' }
  } catch (e) {
    state.drop.error = e.message
    return { ok: false, error: e.message }
  } finally {
    state.drop.busy = false
  }
}

/** 第一步：看它是什么。压缩包会先解到 .drop-probe 里探一下 */
export async function dropAnalyze(target) {
  const p = String(target || '').trim()
  if (!p) return
  if (state.drop.busy) return
  state.drop.over = false
  state.drop.busy = true
  state.drop.error = null
  state.drop.startedAt = Date.now()
  state.drop.progress = null
  // 先把窗口支起来。4 GB 的压缩包解压要好几分钟，那段时间里
  // 主进程是忙的 —— 不留点动的东西，用户只会以为程序挂了。
  state.drop.data = { pending: true, target: p, name: p.split(/[\\/]/).pop() }

  // 鼠标一松（确认导入）就提前去后台读 Depot 列表：等分析完再读要多等十几秒，
  // 等用户点「同步并导入」才读就更晚了。已经读过同一个 App 会直接跳过。
  const appIdNow = String(state.detail?.appId || '').trim()
  if (String(state.drop.backend.appId || '') !== appIdNow) {
    state.drop.backend = {
      busy: false,
      done: false,
      error: '',
      needsCreds: false,
      appName: '',
      appId: appIdNow,
      via: '',
      depots: []
    }
  }
  void dropLookupBackend()

  try {
    const res = await api.drop.analyze(p)
    if (!res || res.ok === false) {
      state.drop.error = res?.error || t('读不了这个路径')
      state.drop.data = { ok: false, target: p, name: p.split(/[\\/]/).pop() }
    } else {
      state.drop.data = res
    }
  } catch (e) {
    state.drop.error = e.message
    state.drop.data = { ok: false, target: p, name: p.split(/[\\/]/).pop() }
  } finally {
    state.drop.busy = false
    state.drop.progress = null
  }
}

/** 第二步：导入选好的 Depot（没有就给新建一个） */
export async function dropApply(spec) {
  if (!state.selectedDir) return toast(t('先选一个 App'), 'bad')
  if (state.drop.busy) return { ok: false, error: t('还在处理上一个导入，稍等一下') }
  const applyDir = state.selectedDir
  state.drop.busy = true
  try {
    const res = await api.drop.apply({
      ...spec,
      appDirName: state.selectedDir,
      kind: state.drop.data?.kind,
      archive: state.drop.data?.archive,
      dir: state.drop.data?.dir,
      target: state.drop.data?.target
    })
    if (!res || res.ok === false) {
      state.drop.error = res?.error || t('放不进去')
      return res
    }
    closeDrop(true)
    // 内容被替换了，之前「检查文件」的缓存作废
    if (state.preflightByDepot?.[applyDir]) delete state.preflightByDepot[applyDir]
    await rescan()
    await reloadDetail()
    toast(t('已复制进 {path}', { path: res.contentRoot }), 'ok')
    return res
  } catch (e) {
    state.drop.error = e.message
    return { ok: false, error: e.message }
  } finally {
    state.drop.busy = false
  }
}
