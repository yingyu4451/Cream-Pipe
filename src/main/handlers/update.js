import {
  checkUpdate,
  downloadUpdate,
  installUpdate,
  cleanupDownloads,
  openReleases,
  currentVersion,
  repoUrl,
  isPortable,
  canIncremental,
  incrementalDownload,
  incrementalInstall,
  cancelUpdateDownload,
  consumeDownloadCancelFlag
} from '../updater.js'
import { listRuns } from '../runner.js'
import { t } from '../i18n.js'

export function register(ctx) {
  const { handleIpc } = ctx

  handleIpc('update:info', () =>
    ({ ok: true, current: currentVersion(), repo: repoUrl(), portable: isPortable(), incremental: canIncremental() })
  )

  handleIpc('update:check', () => checkUpdate())

  handleIpc('update:download', async (e, { url, name } = {}) => {
    const send = (m) => {
      if (!e.sender.isDestroyed()) e.sender.send('update:progress', m)
    }
    let last = 0
    const throttle = (got, total) => {
      // 进度事件别刷太密，一秒钟几十次对界面没意义
      const now = Date.now()
      if (now - last < 150 && got !== total) return
      last = now
      send({ got, total })
    }

    // 装在系统里的那份先试增量：只下改动的块，通常几 MB 而不是 106 MB。
    // 失败（没 latest.yml / 没 blockmap / 证书 / 网络）就静静退回整包 ——
    // 绝不能因为「增量这条路没打通」让更新整个不可用。
    if (canIncremental()) {
      try {
        const r = await incrementalDownload(
          (p) => send({ got: p.got, total: p.total, percent: p.percent, incremental: true }),
          // 差分日志里先算出「这次要下多少」——下载前就把预计大小发给界面
          (est) => send({ estimate: est.estimateBytes, full: est.fullBytes, incremental: true })
        )
        if (r?.upToDate) {
          // electron-updater 读到的 latest.yml 版本比网页检查旧（比如 tag 刚发、latest.yml 还是旧的）：
          // 网页检查给了新版安装包地址就直接走整包，不要误报“已经是最新的”
          if (!url) return { ok: true, upToDate: true, version: r.version, incremental: true }
          send({ note: 'incremental-up-to-date-mismatch: full' })
        } else {
          // 差分没成（比如校验不符自动回落），让界面别一直挂着「增量下载」
          if (!r?.differential) send({ note: 'incremental-fallback: full', differential: false })
          return {
            ok: true,
            incremental: true,
            differential: !!r.differential,
            estimateBytes: r.estimateBytes || 0,
            fullBytes: r.fullBytes || 0,
            version: r.version
          }
        }
      } catch (err) {
        if (consumeDownloadCancelFlag()) return { ok: false, cancelled: true, error: t('已取消下载') }
        send({ note: `incremental-fallback: ${err.message}` })
      }
    }

    return downloadUpdate({ url, name, onProgress: throttle })
  })

  handleIpc('update:cancelDownload', () => cancelUpdateDownload())

  handleIpc('update:install', async (_e, { path: filePath } = {}) => {
    // 还有构建/检查在跑时不能直接退出安装：先让任务结束或用户中止
    if (listRuns().length) {
      return { ok: false, error: t('还有任务在运行，等它结束或中止后再安装更新') }
    }
    // 走增量下的那份由 electron-updater 自己记账，不用我们给路径
    if (!filePath && canIncremental()) {
      try {
        return await incrementalInstall()
      } catch (err) {
        return { ok: false, error: err.message }
      }
    }
    return await installUpdate(filePath)
  })

  handleIpc('update:openReleases', () => openReleases())

  handleIpc('update:cleanup', () => cleanupDownloads())
}
