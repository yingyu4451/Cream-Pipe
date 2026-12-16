import { state, bucketFor, pushLogTo } from './state.js'
import { api } from './api.js'
import { t } from '../i18n/index.js'
import { toast } from './toast.js'
import { handleDepotPlatforms, handleAppMeta } from './steamEvents.js'
import { reloadDetail } from './appData.js'
import { loadHistory } from './apps.js'
import { pushLog, verifyUploadedBuild } from './run.js'
import { loadLocalStatus, setStep } from './local-server.js'

export function wireEvents() {
  // Web API 先返回、steamcmd 后补的平台/App 名称，不再阻塞主请求
  api.steam.onDepotPlatforms((ev) => handleDepotPlatforms(ev))
  api.steam.onAppMeta((ev) => handleAppMeta(ev))

  api.update.onProgress(({ got, total, incremental, estimate, full, differential, note }) => {
    // 增量下载时 total 是「这次要下的字节数」，可能只有几 MB —— 界面按它算百分比
    if (typeof got === 'number') state.update.got = got
    if (total) state.update.total = total
    // 差分算完、真正开始下之前先报一次「这次要下多少 / 整包多大」
    if (typeof estimate === 'number') state.update.estimate = estimate
    if (typeof full === 'number') state.update.fullSize = full
    if (incremental) state.update.viaIncremental = true
    if (typeof differential === 'boolean') state.update.differential = differential
    if (note && /incremental-fallback/.test(String(note))) {
      state.update.viaIncremental = false
      state.update.differential = false
    }
  })

  api.drop.onProgress((msg) => {
    if (state.drop.busy) state.drop.progress = msg
  })

  api.run.onData((d) => {
    const stream = d.stream === 'system' ? 'system' : d.stream
    // 这次输出属于哪个 App 就写回哪个 App —— 中途切走了也别把 A 的日志塞进 B 的窗口
    const to = state.runTarget?.dirName
    if (to !== undefined && to !== null && to !== state.selectedDir) pushLogTo(to, stream, d.line)
    else pushLog(stream, d.line)
  })

  api.run.onPrompt((d) => {
    state.prompt = d
  })

  api.run.onExit((d) => {
    state.running = false
    state.runId = null
    state.prompt = null
    const code = d.code
    const kind = state.runKind
    const wasPreview = state.runPreview
    const wasLocal = state.runLocal
    // 这次运行的目标 App —— 跑的过程中用户可能已经切走，完成提示按它来
    const runTarget = state.runTarget || {
      dirName: state.selectedDir || '',
      appId: String(state.detail?.appId || ''),
      appName: state.selectedDir || ''
    }
    state.runTarget = null
    const appName = runTarget.appName || ''
    const targetDir = runTarget.dirName || ''
    const targetLogs = bucketFor(targetDir).logs
    // 退出状态写到这次运行的目标 App 自己的输出桶里；中途切走也不会写到别的 App 上
    bucketFor(targetDir).lastExit = { code, at: Date.now(), kind }
    pushLogTo(targetDir, code === 0 ? 'system' : 'stderr', t('— 进程结束，退出码 {code} —', { code }))
    state.runKind = null
    state.runLocal = false

    /* 构建卡在「要 Steam Guard 验证码」上时给个补码入口。
     * steamcmd 那句提示走 stdout，接管道时是块缓冲的、未必刷得出来，
     * 所以 runner 的 onPrompt 不一定抓得到 —— 退出后扫一遍日志兜底。 */
    if (code !== 0) {
      const text = (targetLogs || []).map((l) => l.line).join('\n')
      if (
        /Account Logon Denied|Invalid Login Auth Code|Steam Guard code|Two-factor code|has not been authenticated for your account/i.test(
          text
        )
      ) {
        state.askGuard = { preview: wasPreview, local: wasLocal, dirName: targetDir }
      }
    }

    // 「一次配好」里那次构建结束了 —— 收尾并检查内容真进去了没
    if (wasLocal && state.local.flow?.building) {
      const f = state.local.flow
      f.building = false
      f.running = false
      if (code === 0) {
        loadLocalStatus()
          .then(() => {
            const n = state.local.status?.contentFiles || 0
            setStep('build', n > 0 ? 'done' : 'fail', n > 0 ? `${n} 个文件已在服务器里` : '构建成功但服务器里还是空的') // i18n-ignore
            f.done = n > 0
            toast(n > 0 ? t('内容已经进本地服务器了 —— 重启 Steam 就能下到') : t('构建成功，但 htdocs 里还是空的'))
          })
          .catch(() => {
            setStep('build', 'done', '构建成功') // i18n-ignore
            f.done = true
          })
      } else {
        setStep('build', 'fail', `退出码 ${code}`) // i18n-ignore
        f.error = t('构建失败，退出码 {code}', { code })
      }
    }

    // 正式上传成功 -> 记下来，界面上给一个直接跳 Steamworks 的入口
    // 本地服务器构建不算上传 —— 一个字节都没到 Steam
    if (code === 0 && kind === 'build' && !wasPreview && !wasLocal) {
      state.uploaded = { appId: runTarget.appId || '', dirName: targetDir, at: Date.now() }
      // 从这次运行的日志里取 BuildID，只汇报「已上传」，不核对后台最新构建
      void verifyUploadedBuild(
        String(runTarget.appId || ''),
        (targetLogs || []).map((l) => l.line),
        appName,
        targetDir
      )
    }

    // 系统通知：不用盯着窗口看
    const title =
      code !== 0
        ? t('出错了')
        : kind === 'check'
          ? t('检查配置通过')
          : wasLocal
            ? t('内容已送进本地服务器')
            : wasPreview
              ? t('预览完成')
              : t('上传完成')
    const who = appName || t('全部 App')
    const body =
      code !== 0
        ? t('{who} · 退出码 {code}', { who, code })
        : kind === 'check'
          ? t('{who} · 结构与排除规则都没问题', { who })
          : wasLocal
            ? t('{who} · 重启 Steam 后就能从本机下到', { who })
            : wasPreview
              ? t('{who} · 空跑成功，没有上传任何东西', { who })
              : t('{who} · 去 Steamworks 把这次构建上线', { who })
    api.notify(title, body).catch(() => {})

    reloadDetail()
    if (kind === 'build') loadHistory()
  })
}
