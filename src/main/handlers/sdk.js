import { dialog } from 'electron'
import fs from 'node:fs'
import path from 'node:path'
import { loadSettings } from '../store.js'
import {
  sdkStatus,
  scanApps,
  readApp,
  listHistory,
  readLog,
  detectSdkRoots,
  getPaths
} from '../sdk.js'
import { ensureScripts, installScripts, inspectScripts } from '../scripts.js'
import { t } from '../i18n.js'

/**
 * 自动把工具自带的 build.ps1 / check.ps1 补进 SDK 的 tools\ContentBuilder。
 * 只在 ContentBuilder 存在时动手；已经存在的文件不覆盖（用户可能改过）。
 * 失败不抛：调用方会再检查一次文件在不在，不耽误后面的流程。
 */
export function autoInstallScripts(settings = loadSettings()) {
  const sdkRoot = String(settings?.sdkRoot || '').trim()
  if (!sdkRoot) return { ok: false, error: t('还没设置 SDK 路径') }
  const paths = getPaths(settings)
  if (!fs.existsSync(paths.contentBuilder)) {
    return { ok: false, error: t('SDK 路径里没有 tools\\ContentBuilder') }
  }
  try {
    return ensureScripts(paths.contentBuilder)
  } catch (e) {
    console.error('[scripts] auto install failed:', e)
    return { ok: false, error: e.message }
  }
}

/**
 * 跑 check / build 之前确认脚本在那儿：缺了就补一次，补不上再把原因说人话。
 * 返回 null = 可以跑；返回字符串 = 直接回给界面的错误。
 */
export function ensureRunScript(settings, paths, which) {
  if (!paths.sdkRoot) return t('还没设置 SDK 路径')
  const file = which === 'check' ? paths.checkScript : paths.buildScript
  const label = which === 'check' ? 'check.ps1' : 'build.ps1'
  if (fs.existsSync(file)) return null
  autoInstallScripts(settings)
  if (fs.existsSync(file)) return null
  if (!fs.existsSync(paths.contentBuilder)) {
    return t('找不到 {label} —— SDK 路径没指向带 tools\\ContentBuilder 的目录：{path}', {
      label,
      path: settings.sdkRoot
    })
  }
  return t('缺少 {label}，工具自带的也没能写进去（{dir}）。到设置里点「安装/修复脚本」重试。', {
    label,
    dir: paths.contentBuilder
  })
}

/** 只允许读 ContentBuilder 目录下的文件，防止渲染层拿到任意路径读取能力 */
function assertInsideContentBuilder(file) {
  const contentBuilder = getPaths(loadSettings()).contentBuilder
  if (!contentBuilder) throw new Error(t('还没设置 SDK 路径'))
  const cb = path.resolve(contentBuilder)
  const target = path.resolve(file)
  if (!target.startsWith(cb + path.sep)) {
    throw new Error(t('拒绝访问 ContentBuilder 之外的路径：{path}', { path: target }))
  }
  return target
}

export function register(ctx) {
  const { handleIpc } = ctx
  const getMainWindow = ctx.getMainWindow

  handleIpc('sdk:pickFolder', async (_e, current) => {
    const res = await dialog.showOpenDialog(getMainWindow(), {
      title: t('选择 SteamSDK 根目录'),
      defaultPath: current || loadSettings().sdkRoot,
      properties: ['openDirectory']
    })
    if (res.canceled || !res.filePaths.length) return { ok: false }
    return { ok: true, path: res.filePaths[0] }
  })

  /* ---- SDK ---- */
  handleIpc('sdk:detect', () => detectSdkRoots())

  handleIpc('sdk:status', () => sdkStatus(loadSettings()))

  // 「安装/修复脚本」：把工具自带的 build.ps1 / check.ps1 覆盖回 SDK。
  // 自动流程只在缺失时写，这一颗按钮才允许覆盖内容不一样的版本。
  handleIpc('sdk:installScripts', () => {
    const s = loadSettings()
    const paths = getPaths(s)
    const result = installScripts(paths.contentBuilder, { force: true })
    return { ...result, status: sdkStatus(s) }
  })

  // 顶栏的「构建脚本需更新」提示用：SDK 里那份和工具自带的比，
  // 缺了 / 版本旧了 / 被改过都算需要更新（点提示会强制同步成自带版本）。
  handleIpc('sdk:scriptsState', () => {
    const s = loadSettings()
    const paths = getPaths(s)
    if (!paths.contentBuilder) {
      return { ok: true, bundledReady: true, needsUpdate: false, missing: [], stale: [], files: [], dir: '' }
    }
    try {
      const report = inspectScripts(paths.contentBuilder)
      const names = [...report.missing, ...report.stale]
      return {
        ok: true,
        bundledReady: report.bundledReady,
        needsUpdate: report.bundledReady && names.length > 0,
        missing: report.missing,
        stale: report.stale,
        files: names,
        dir: paths.contentBuilder
      }
    } catch (e) {
      return { ok: false, error: e.message }
    }
  })
  handleIpc('sdk:scan', () => scanApps(loadSettings()))
  handleIpc('sdk:app', (_e, dirName) => readApp(dirName, loadSettings()))
  handleIpc('sdk:history', () => listHistory(loadSettings()))

  handleIpc('sdk:log', (_e, file) => {
    try {
      return { ok: true, text: readLog(assertInsideContentBuilder(file)) }
    } catch (e) {
      return { ok: false, error: e.message }
    }
  })
}
