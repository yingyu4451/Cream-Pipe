/**
 * 读取 App / Depot 的 vdf 配置（从 sdk.js 拆出）。
 *
 * 依赖 store.js 读取 Depot 元数据/已忽略问题，因此在 Electron 主进程里使用；
 * 纯逻辑部分已分别拆到 sdk-paths / sdk-content / sdk-problems / sdk-text。
 */

import fs from 'node:fs'
import path from 'node:path'
import { parseVdf, getString, getBlock, getAllStrings, pairs } from './vdf.js'
import {
  readUserConfig,
  guessPlatform,
  osArchFromPlatform,
  platformFromOsArch,
  platformById
} from './vdf-edit.js'
import { readDepotMeta, readIgnoredProblems } from './store.js'
import { t } from './i18n.js'
import { locateAppFile, resolveDepotPath, safeInScripts } from './sdk-paths.js'
import { analyzeContent } from './sdk-content.js'
import { collectProblems } from './sdk-problems.js'
import { readText } from './sdk-text.js'

function depotPlatformFromName(name) {
  const n = name.toLowerCase()
  if (n.includes('win64') || n.includes('windows')) return 'Windows 64'
  if (n.includes('win32')) return 'Windows 32'
  if (n.includes('macos') || n.includes('osx')) return 'macOS'
  if (n.includes('linuxarm64')) return 'Linux ARM64'
  if (n.includes('linux')) return 'Linux'
  return t('未知')
}

/**
 * 只读 App 的项目文件夹（app vdf 里的 ContentRoot）。
 * 导入前要靠它做「只能清空项目文件夹下平台子目录」的边界检查 —— 不能走
 * readApp，那个会把每个 Depot 的内容目录全扫一遍，大包会先卡十几秒。
 */
export function readAppProjectDir(appDirName, settings) {
  const loc = locateAppFile(appDirName, settings)
  if (loc.error) return { error: loc.error }
  const appText = readText(loc.appPath)
  if (appText == null) return { error: t('读取失败 {path}', { path: loc.appPath }) }
  return { ...loc, projectDir: getString(parseVdf(appText), 'ContentRoot') }
}

/**
 * 只读 app vdf 里 Depots 块的映射（id / 文件名 / 平台），不扫内容目录。
 * 导入前的校验不能去走 readApp —— 那会把每个 Depot 的内容目录统计一遍，
 * 几十 GB 的项目在清空前要干等好几秒。
 */
export function readAppDepotRefs(appDirName, settings) {
  const loc = locateAppFile(appDirName, settings)
  if (loc.error) return { error: loc.error }
  const appText = readText(loc.appPath)
  if (appText == null) return { error: t('读取失败 {path}', { path: loc.appPath }) }
  const root = parseVdf(appText)
  const refs = pairs(getBlock(root, 'Depots')).map((ref) => ({
    id: ref.key,
    file: ref.value,
    platformId: guessPlatform(ref.value) || 'win64'
  }))
  return { ...loc, appText, refs }
}

/**
 * 导入前对 Depot 侧的检查：重复 DepotID / 平台占用 / 目标脚本是否存在可写。
 * 这些错误以前要等清空并复制完内容目录之后才暴露，旧构建已经被删掉了。
 */
export function precheckDropDepot(appDirName, spec, settings) {
  const refs = readAppDepotRefs(appDirName, settings)
  if (refs.error) return { ok: false, error: refs.error }

  const depotFileInput = String(spec?.depotFile || '').trim()
  if (!depotFileInput) {
    const newId = String(spec?.depotId || '').trim()
    if (!/^\d+$/.test(newId)) return { ok: false, error: t('DepotID 必须是数字') }
    if (refs.refs.some((r) => String(r.id) === newId)) {
      return { ok: false, error: t('Depot {id} 已经在这个 App 里了', { id: newId }) }
    }
    const platform = String(spec?.platform || '').trim() || 'win64'
    if (!spec?.allowDuplicatePlatform && refs.refs.some((r) => r.platformId === platform)) {
      return {
        ok: false,
        duplicatePlatform: true,
        platform,
        error: t('这个 App 已经有 {platform} 的 Depot 了', { platform: platformById(platform).label })
      }
    }
    const file = `depot_${newId}_${platformById(platform).suffix}.vdf`
    if (fs.existsSync(path.join(refs.dir, file))) {
      return { ok: false, error: t('文件已存在：{file}', { file }) }
    }
    if (!/"Depots"[ \t\r\n]*\{/i.test(refs.appText || '')) {
      return { ok: false, error: t('app 脚本里找不到 Depots 块，已回滚') }
    }
    return { ok: true }
  }

  const ref = refs.refs.find((r) => r.file === depotFileInput)
  if (!ref) return { ok: false, error: t('找不到 depot 脚本 {file}', { file: depotFileInput }) }
  let depotPath
  try {
    depotPath = safeInScripts(resolveDepotPath(refs.dir, depotFileInput), settings)
  } catch (e) {
    return { ok: false, error: e.message }
  }
  if (!fs.existsSync(depotPath)) {
    return { ok: false, error: t('{file} 不存在', { file: depotFileInput }) }
  }
  try {
    fs.accessSync(depotPath, fs.constants.R_OK | fs.constants.W_OK)
  } catch {
    return { ok: false, error: t('读取失败 {path}', { path: depotPath }) }
  }
  return { ok: true }
}

/** 读取单个 App 的全部信息（app vdf + 它引用的每个 depot vdf） */
export function readApp(appDirName, settings) {
  const loc = locateAppFile(appDirName, settings)
  if (loc.error) return { error: loc.error }
  const { dir, appFile, appPath } = loc

  const appText = readText(appPath)
  if (appText == null) return { error: t('读取失败 {path}', { path: appPath }) }

  const root = parseVdf(appText)
  const appId = getString(root, 'AppID')
  const desc = getString(root, 'Desc', '')
  const contentRoot = getString(root, 'ContentRoot')
  const buildOutput = getString(root, 'BuildOutput')
  const preview = getString(root, 'preview', '0')
  const setLive = getString(root, 'SetLive', '')
  const verbose = getString(root, 'verbose', '0') === '1'
  // "Local" 一旦有值，run_app_build 会把内容丢进本地内容服务器而不是上传 Steam。
  const local = getString(root, 'Local', '')

  const depotsBlock = getBlock(root, 'Depots')
  const depotRefs = pairs(depotsBlock)
  const metaMap = readDepotMeta()

  const depots = depotRefs.map((ref) => {
    // app vdf 里 depot 的路径两种写法都有：相对本目录的文件名（我们生成的），
    // 或者绝对路径（Valve 模板和手写的都是这种）。
    // 注意不能用 path.join —— 它不像 path.resolve 那样会被绝对路径重置，
    // path.join('D:\\a', 'D:\\b\\x.vdf') 会拼出 'D:\\a\\D:\\b\\x.vdf'。
    const depotFile = path.isAbsolute(ref.value) ? ref.value : path.join(dir, ref.value)
    const platformId0 = guessPlatform(ref.value) || 'win64'
    // 后台那几项（名称/语言/系统/架构）本地 vdf 没有，从 settings 里带出来
    const meta = metaMap[ref.key] || null
    const fallback = osArchFromPlatform(meta?.os ? platformFromOsArch(meta.os, meta.arch) || platformId0 : platformId0)
    const depotText = readText(depotFile)
    if (depotText == null) {
      return {
        id: ref.key,
        file: ref.value,
        missing: true,
        platform: depotPlatformFromName(ref.value),
        platformId: platformId0,
        meta: meta || { name: '', language: 'all', ...fallback }
      }
    }
    const droot = parseVdf(depotText)
    const depotId = getString(droot, 'DepotID')
    const depotContentRoot = getString(droot, 'contentroot') || contentRoot
    const exclusions = getAllStrings(droot, 'FileExclusion')
    return {
      id: ref.key,
      file: ref.value,
      depotId,
      idMatches: depotId === ref.key,
      contentRoot: depotContentRoot,
      exclusions,
      userConfig: readUserConfig(depotText),
      hasFileMapping: !!getBlock(droot, 'FileMapping'),
      platform: depotPlatformFromName(ref.value),
      platformId: platformId0,
      meta: meta || { name: '', language: 'all', ...fallback },
      metaSaved: !!meta,
      analysis: analyzeContent(depotContentRoot, exclusions)
    }
  })

  const primary = depots[0]

  return {
    dirName: appDirName,
    dir,
    appFile,
    appPath,
    appId,
    desc,
    contentRoot,
    // App 层 ContentRoot 就是项目文件夹：各平台构建的父目录。
    // 界面上要显示「项目文件夹」时读这个，别让人以为它是上传目录。
    projectDir: contentRoot,
    buildOutput,
    preview,
    setLive,
    verbose,
    local,
    depots,
    // 概览用第一个 depot 的数据；多平台时界面上按 depot 分开看
    analysis: primary?.analysis ?? analyzeContent(null, []),
    ...splitProblems(collectProblems({ appId, contentRoot, depots, appText }), appDirName)
  }
}

/**
 * 待处理清单**全部**返回给界面，已忽略的用 problemsIgnored 标出来。
 *
 * 以前是在这里把忽略过的过滤掉，界面上就看不见了 —— 那样用户没法确认
 * 自己忽略过什么，也没法撤销。现在改成：清单常驻，忽略只是换个显示状态。
 *
 * 每条问题都是 `{ key, params }`：key 是中文模板，params 是里面的路径/数字。
 * 界面按当前语言渲染（英文查字典），而「忽略」记的是**中文渲染结果** ——
 * 和以前按原文记完全一致，老用户的 settings.json 不用迁移。
 */
function splitProblems(all, dirName) {
  return { problems: all, problemsIgnored: readIgnoredProblems(dirName) }
}
