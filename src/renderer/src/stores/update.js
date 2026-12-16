import { state } from './state.js'
import { api } from './api.js'
import { t } from '../i18n/index.js'
import { toast } from './toast.js'

/* ------------------------------------------------------------------ *
 *  工具自身的更新（GitHub Releases）
 * ------------------------------------------------------------------ */

export async function loadUpdateInfo() {
  try {
    const r = await api.update.info()
    if (r?.ok) {
      state.update.current = r.current
      state.update.repo = r.repo
      state.update.portable = !!r.portable
      // 装出来的版本走增量下载（只下改动的块）；便携版只能整包
      state.update.incremental = !!r.incremental
    }
  } catch {
    /* 拿不到就算了，不是关键路径 */
  }
}

export async function checkUpdateNow(quiet = false) {
  // 网页版运行在服务器上，不能在浏览器里触发服务端自更新/重启
  if (api.isWeb) return
  const u = state.update
  if (u.busy) return
  u.busy = true
  if (!quiet) u.error = null
  try {
    const r = await api.update.check()
    u.checked = true
    if (r?.ok) {
      // 同一版本已经下载好时保留 ready/got/total，别让“检查更新”把安装包入口清掉
      const sameReady = !!(u.ready && u.data?.latest && r.latest === u.data.latest)
      u.data = r
      u.error = null
      if (!sameReady) {
        u.got = 0
        u.total = 0
        u.ready = ''
      }
    } else {
      u.data = null
      u.error = quiet ? null : r?.error || t('检查失败')
    }
  } catch (e) {
    u.error = quiet ? null : e.message
  } finally {
    u.busy = false
  }
}

export async function downloadUpdateNow() {
  const u = state.update
  const a = u.data?.asset
  // 装在系统里的版本走增量：不需要 asset（主进程自己读 latest.yml），
  // 但界面上还得有个「要不要下」的依据，所以没有 asset 也能往下走。
  if (!a && !u.incremental) return toast(t('没读到安装包地址，过一会儿再点「检查更新」'), 'bad')
  u.downloading = true
  u.got = 0
  // 增量下载时 actual total 来自 progress 事件（可能只有 1 MB 上下），先不摆整包大小
  u.total = u.incremental ? 0 : a?.size || 0
  u.viaIncremental = false
  u.differential = null
  u.estimate = 0
  u.fullSize = 0
  u.error = null
  try {
    const r = await api.update.download(a?.url, a?.name)
    if (r?.cancelled) {
      u.error = null
      u.got = 0
      u.total = 0
      toast(t('已取消下载'))
    } else if (r?.ok && r.upToDate) {
      u.ready = null
      toast(t('刚才那份已经是最新的了'))
    } else if (r?.ok) {
      // 增量由 electron-updater 自己记账，不需要我们再传路径；
      // 整包才有 path，安装时要用它起安装程序。
      u.ready = r.path || '__updater__'
      u.viaIncremental = !!r.incremental
      u.differential = r.incremental ? !!r.differential : null
      u.estimate = r.estimateBytes || 0
      u.fullSize = r.fullBytes || 0
      const usedIncremental = !!r.incremental && r.differential !== false
      toast(
        usedIncremental
          ? t('增量包下好了（v{version}），点「重启并安装」', { version: r.version })
          : t('下载好了，点「重启并安装」')
      )
    } else {
      u.error = r?.error || t('下载失败')
      toast(u.error, 'bad')
    }
  } finally {
    u.downloading = false
  }
}

export async function cancelUpdateDownload() {
  try {
    await api.update.cancelDownload()
  } catch {
    /* 没有正在下载时忽略 */
  }
}

export async function installUpdateNow() {
  const u = state.update
  if (u.installing) return
  if (state.running) return toast(t('还有任务在运行，等它结束或中止后再安装更新'), 'bad')
  if (!u.ready) return toast(t('先点「下载更新」'), 'bad')
  // 增量下好的那份不用给路径 —— electron-updater 自己知道在哪
  const passPath = u.ready === '__updater__' ? undefined : u.ready
  u.installing = true
  try {
    const r = await api.update.install(passPath)
    if (!r?.ok) {
      u.installing = false
      return toast(r?.error || t('安装失败'), 'bad')
    }
    // 便携版：主进程只把文件夹打开，替换得用户自己来
    if (r.manual) {
      u.installing = false
      toast(t('已经把新版所在的位置打开了 —— 关掉工具，替换掉你那个 exe'))
    }
  } catch (e) {
    u.installing = false
    toast(String(e?.message || e), 'bad')
  }
}

export function openReleases() {
  api.update.openReleases()
}
