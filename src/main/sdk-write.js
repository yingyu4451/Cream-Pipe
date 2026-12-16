/**
 * App / Depot 的新建、修改、删除与改名（从 sdk.js 拆出）。
 *
 * 写回一律走 vdf-edit.js 的行级替换，注释和排版都保留。
 */

import fs from 'node:fs'
import path from 'node:path'
import { t } from './i18n.js'
import {
  setField,
  setList,
  insertIntoBlock,
  removeLine,
  renderAppVdf,
  renderDepotVdf,
  refreshAppNotes,
  platformById,
  guessPlatform,
  osArchFromPlatform,
  platformFromOsArch,
  setUserConfig
} from './vdf-edit.js'
import { setDepotMeta } from './store.js'
import { readApp } from './sdk-apps.js'
import {
  getPaths,
  safeInScripts,
  resolveDepotPath,
  defaultContentRoot,
  defaultProjectDir,
  ensureContentDir
} from './sdk-paths.js'
import { validateAppName } from './sdk-validate.js'
import { readText, lit, depotMapLineRe } from './sdk-text.js'
import { resolveExclusionExamples } from '../shared/exclusion-examples.js'

/* ------------------------------------------------------------------ *
 *  修改 / 新建 vdf
 * ------------------------------------------------------------------ */

/** 改 app vdf 的字段：appId / desc / contentRoot / buildOutput / setLive / verbose / local */
export function updateAppFields(appDirName, patch, settings) {
  const app = readApp(appDirName, settings)
  if (app.error) return { ok: false, error: app.error }

  let text = readText(app.appPath)
  if (text == null) return { ok: false, error: t('读取失败 {path}', { path: app.appPath }) }

  const changed = []
  for (const [field, key] of [
    ['appId', 'AppID'],
    ['desc', 'Desc'],
    ['contentRoot', 'ContentRoot'],
    ['buildOutput', 'BuildOutput'],
    ['setLive', 'SetLive']
  ]) {
    if (!(field in patch)) continue
    const r = setField(text, key, patch[field] == null ? '' : String(patch[field]))
    text = r.text
    if (r.changed) changed.push(key)
  }
  if ('verbose' in patch) {
    const r = setField(text, 'verbose', patch.verbose ? '1' : '0')
    text = r.text
    if (r.changed) changed.push('verbose')
  }
  if ('local' in patch) {
    // 传空 = 把这一行注释回去。绝不能留下 "Local" "" —— 那会让 run_app_build
    // 以为要往空路径的本地服务器上传。
    const r = setField(text, 'Local', patch.local ? String(patch.local) : '')
    text = r.text
    if (r.changed) changed.push('Local')
  }

  // 注释是自愈的：就算字段没变，只要注释和当前 depot 列表对不上就顺手修掉
  const noted = refreshAppNotes(text, depotNotes(app))
  if (!changed.length && noted === text) return { ok: true, changed: false, changedKeys: [] }
  text = noted
  fs.writeFileSync(safeInScripts(app.appPath, settings), text, 'utf8')
  return { ok: true, changed: true, changedKeys: changed }
}

/** 给 refreshAppNotes 用的「当前 depot 列表」摘要 */
function depotNotes(app, extra = [], drop = []) {
  const dropSet = new Set(drop)
  const files = [
    ...app.depots.map((d) => d.file),
    ...extra.map((e) => e.file)
  ].filter((f) => f && !dropSet.has(f))
  return {
    depotCount: files.length,
    platforms: files.map((f) => guessPlatform(f)).filter(Boolean)
  }
}

/**
 * 改 depot vdf 的字段：depotId / contentRoot / platform / exclusions
 * depotId 或平台变了会连带重命名文件，并同步 app vdf 里的 Depots 映射。
 */
export function updateDepotFields(appDirName, depotFile, patch, settings) {
  const app = readApp(appDirName, settings)
  if (app.error) return { ok: false, error: app.error }

  const depot = app.depots.find((d) => d.file === depotFile)
  if (!depot) return { ok: false, error: t('找不到 depot 脚本 {file}', { file: depotFile }) }
  if (depot.missing) return { ok: false, error: t('{file} 不存在', { file: depotFile }) }

  const srcPath = safeInScripts(resolveDepotPath(app.dir, depotFile), settings)
  let text = readText(srcPath)
  if (text == null) return { ok: false, error: t('读取失败 {path}', { path: srcPath }) }
  const originalText = text

  const newId = patch.depotId != null ? String(patch.depotId).trim() : depot.id
  if (patch.depotId != null) {
    if (!/^\d+$/.test(newId)) return { ok: false, error: t('DepotID 必须是数字') }
    text = setField(text, 'DepotID', newId).text
  }
  if (patch.contentRoot != null) {
    text = setField(text, 'contentroot', String(patch.contentRoot)).text
  }
  if (Array.isArray(patch.exclusions)) {
    text = setList(text, 'FileExclusion', patch.exclusions).text
  }
  if (Array.isArray(patch.userConfig)) {
    text = setUserConfig(text, patch.userConfig).text
  }

  const platform = patch.platform || guessPlatform(depotFile) || 'win64'
  const newFile = `depot_${newId}_${platformById(platform).suffix}.vdf`
  const renamed = newFile !== depotFile
  const dstPath = renamed ? safeInScripts(path.join(app.dir, newFile), settings) : srcPath
  if (renamed && fs.existsSync(dstPath)) {
    return { ok: false, error: t('文件已存在：{file}', { file: newFile }) }
  }

  // 先把 app vdf 的新文本算好（不落盘）；映射行找不到就什么都还没改
  let nextAppText = null
  if (renamed || newId !== depot.id) {
    const appText = readText(app.appPath)
    if (appText == null) return { ok: false, error: t('读取失败 {path}', { path: app.appPath }) }
    const re = depotMapLineRe(depot.id, depotFile)
    if (!re.test(appText)) {
      return { ok: false, error: t('app 脚本里找不到 depot 映射行，文件已改名但引用没更新') }
    }
    nextAppText = appText.replace(re, (...m) => `${m[1]}"${newId}"${m[2]}"${newFile}"${m[3]}`)
  }

  try {
    fs.writeFileSync(dstPath, text, 'utf8')
  } catch (e) {
    return { ok: false, error: t('写入失败：{message}', { message: e.message }) }
  }
  if (nextAppText != null) {
    try {
      fs.writeFileSync(safeInScripts(app.appPath, settings), nextAppText, 'utf8')
    } catch (e) {
      // app vdf 没写成功：回退 depot 文件，旧引用/旧文件保持原样
      try {
        if (renamed) fs.unlinkSync(dstPath)
        else fs.writeFileSync(srcPath, originalText, 'utf8')
      } catch {
        /* 回退尽力而为 */
      }
      return { ok: false, error: t('写入失败：{message}', { message: e.message }) }
    }
  }
  if (renamed) {
    try {
      fs.unlinkSync(srcPath)
    } catch {
      /* ignore */
    }
  }

  return { ok: true, changed: true, file: newFile, renamed }
}

/** 给已有 App 加一个 depot（多平台就是这么加的） */
export function addDepot(appDirName, spec, settings) {
  const app = readApp(appDirName, settings)
  if (app.error) return { ok: false, error: app.error }

  const depotId = String(spec.depotId ?? '').trim()
  if (!/^\d+$/.test(depotId)) return { ok: false, error: t('DepotID 必须是数字') }
  if (app.depots.some((d) => d.id === depotId)) {
    return { ok: false, error: t('Depot {id} 已经在这个 App 里了', { id: depotId }) }
  }

  // 后台新建 Depot 时选的是「操作系统 + 架构」，本地平台 id 由这两项推出来
  const fromOs = spec.os ? platformFromOsArch(spec.os, spec.arch) : null
  const platform = fromOs || spec.platform || 'win64'
  if (!spec.allowDuplicatePlatform && app.depots.some((d) => d.platformId === platform)) {
    const label = platformById(platform).label
    return { ok: false, error: t('这个 App 已经有 {platform} 的 Depot 了', { platform: label }), duplicatePlatform: true, platform }
  }
  const file = `depot_${depotId}_${platformById(platform).suffix}.vdf`
  const full = safeInScripts(path.join(app.dir, file), settings)
  if (fs.existsSync(full)) return { ok: false, error: t('文件已存在：{file}', { file }) }

  const contentRoot = String(spec.contentRoot || '').trim() || defaultContentRoot(appDirName, platform, settings)
  if (!contentRoot) return { ok: false, error: t('内容目录不能为空') }
  const exclusions = resolveExclusionExamples({
    explicit: spec.exclusions,
    enabled: !!settings?.exclusionExamples?.[appDirName],
    platform
  })
  fs.writeFileSync(
    full,
    renderDepotVdf({
      depotId,
      platform,
      contentRoot,
      playerName: spec.playerName || '',
      exclusions
    }),
    'utf8'
  )

  const appText = readText(app.appPath)
  const r = insertIntoBlock(appText, 'Depots', `\t\t"${depotId}"\t"${file}"`)
  if (!r.changed) {
    try {
      fs.unlinkSync(full)
    } catch {
      /* ignore */
    }
    return { ok: false, error: t('app 脚本里找不到 Depots 块，已回滚') }
  }
  fs.writeFileSync(
    safeInScripts(app.appPath, settings),
    refreshAppNotes(r.text, depotNotes(app, [{ file }])),
    'utf8'
  )

  // 后台那几项存进 settings（vdf 里没有对应字段），界面靠它显示名称/语言
  const oa = osArchFromPlatform(platform)
  setDepotMeta(depotId, {
    name: spec.name || '',
    language: spec.language || 'all',
    os: spec.os || oa.os,
    arch: spec.arch || oa.arch
  })

  // 内容目录也一并建出来，不要留一个「配好了但目录不存在」的状态
  const made = ensureContentDir(contentRoot)

  return { ok: true, file, contentRoot, platform, contentDirCreated: made.created, contentDirError: made.error }
}

/** 从 App 里移除一个 depot */
export function removeDepot(appDirName, depotFile, settings) {
  const app = readApp(appDirName, settings)
  if (app.error) return { ok: false, error: app.error }

  const depot = app.depots.find((d) => d.file === depotFile)
  if (!depot) return { ok: false, error: t('找不到 depot {file}', { file: depotFile }) }

  let appText = readText(app.appPath)
  const line = `"${depot.id}"\t"${depotFile}"`
  const r = removeLine(appText, line)
  if (!r.changed) {
    // 缩进可能不同，退一步按正则删
    const re = new RegExp(`^[ \\t]*${lit(depot.id)}[ \\t]+${lit(depotFile)}[ \\t]*\\r?\\n?`, 'm')
    const out = appText.replace(re, '')
    if (out === appText) return { ok: false, error: t('app 脚本里找不到这行 depot 映射') }
    appText = out
  } else {
    appText = r.text
  }
  fs.writeFileSync(
    safeInScripts(app.appPath, settings),
    refreshAppNotes(appText, depotNotes(app, [], [depotFile])),
    'utf8'
  )

  try {
    fs.unlinkSync(safeInScripts(resolveDepotPath(app.dir, depotFile), settings))
  } catch {
    /* ignore */
  }
  return { ok: true }
}

/** 给 App 改名：scripts 下的文件夹跟着一起改。 */
export function renameApp(appDirName, newName, settings) {
  const p = getPaths(settings)
  if (!p.scriptsDir) return { ok: false, error: t('还没设置 SDK 路径') }
  const oldDir = path.join(p.scriptsDir, appDirName)
  if (!fs.existsSync(oldDir)) return { ok: false, error: t('找不到 {name}', { name: appDirName }) }

  const check = validateAppName(newName)
  if (!check.ok) return { ok: false, error: check.error }
  const name = check.name

  if (name === appDirName) return { ok: true, changed: false, dirName: name }

  const newDir = path.join(p.scriptsDir, name)
  if (fs.existsSync(newDir)) return { ok: false, error: t('已经存在同名的 App：{name}', { name }) }

  const app = readApp(appDirName, settings)
  if (app.error) return { ok: false, error: app.error }

  try {
    fs.renameSync(oldDir, newDir)
  } catch (e) {
    return { ok: false, error: t('重命名失败：{message}', { message: e.message }) }
  }

  // 内容目录不受影响：vdf 里写的是绝对路径，跟文件夹名无关。
  // Steam 那边更不关心本地文件夹叫什么 —— 只有 AppID 有意义。
  return { ok: true, changed: true, dirName: name, oldDirName: appDirName, appId: app.appId }
}

/** 新建一个 App（向导背后就是它） */
export function createApp(spec, settings) {
  const p = getPaths(settings)
  if (!p.scriptsDir) return { ok: false, error: t('还没设置 SDK 路径') }

  const nameCheck = validateAppName(spec.name)
  if (!nameCheck.ok) return { ok: false, error: nameCheck.error }
  const name = nameCheck.name

  const appId = String(spec.appId ?? '').trim()
  if (!/^\d+$/.test(appId)) return { ok: false, error: t('AppID 必须是数字') }

  const dir = path.join(p.scriptsDir, name)
  if (fs.existsSync(dir)) return { ok: false, error: t('已经存在同名的 App：{name}', { name }) }

  // 新建 App 只创建 App 本身；Depot 一律在 App 详情里单独新建。
  // 所以这里允许 depots 为空，不再偷偷塞一个默认 win64 Depot。
  const specs = Array.isArray(spec.depots) ? spec.depots : []
  // 项目文件夹：各平台构建的父目录。用户没设置默认项目根目录时留空，
  // 此时每个 Depot 必须带明确的内容目录，项目文件夹取第一个内容目录的父目录。
  let projectDir =
    String(spec.projectDir ?? spec.contentRoot ?? '').trim() || defaultProjectDir(name, settings)
  const depots = []
  for (const d of specs) {
    const depotId = String(d.depotId ?? '').trim()
    if (!/^\d+$/.test(depotId)) return { ok: false, error: t('DepotID 必须是数字') }
    if (depots.some((x) => x.id === depotId)) return { ok: false, error: t('DepotID 重复：{id}', { id: depotId }) }
    const platform = d.platform || 'win64'
    if (depots.some((x) => x.platform === platform)) {
      return { ok: false, error: t('同一个 App 里 {platform} 只能有一个 Depot', { platform: platformById(platform).label }) }
    }
    const contentRoot =
      String(d.contentRoot ?? '').trim() ||
      (projectDir ? path.join(projectDir, platformById(platform).suffix) : '')
    if (!contentRoot) {
      return {
        ok: false,
        error: t('{platform} 的内容目录不能为空', { platform: platformById(platform).label })
      }
    }
    depots.push({
      id: depotId,
      platform,
      file: `depot_${depotId}_${platformById(platform).suffix}.vdf`,
      contentRoot,
      exclusions: resolveExclusionExamples({
        explicit: d.exclusions,
        enabled: !!spec.addExclusionSamples,
        platform
      })
    })
  }
  if (!projectDir && depots.length) projectDir = path.dirname(depots[0].contentRoot)

  try {
    fs.mkdirSync(dir, { recursive: true })
    for (const d of depots) {
      fs.writeFileSync(
        path.join(dir, d.file),
        renderDepotVdf({
          depotId: d.id,
          platform: d.platform,
          contentRoot: d.contentRoot,
          playerName: spec.playerName || '',
          exclusions: d.exclusions,
          userConfig: Array.isArray(d.userConfig) ? d.userConfig : []
        }),
        'utf8'
      )
    }
    fs.writeFileSync(
      path.join(dir, `app_${appId}.vdf`),
      renderAppVdf({
        appId,
        name,
        desc: spec.desc || '',
        contentRoot: projectDir,
        // 构建缓存按 App 分开：共用一个目录时，两个 App 的缓存会互相干扰，
        // 增量上传也会算错。Valve 模板的注释也提到缓存分开能更快。
        buildOutput: String(spec.buildOutput ?? '').trim() || path.join(p.outputDir, name),
        setLive: spec.setLive || '',
        verbose: !!spec.verbose,
        depots
      }),
      'utf8'
    )
  } catch (e) {
    try {
      fs.rmSync(dir, { recursive: true, force: true })
    } catch {
      /* ignore */
    }
    return { ok: false, error: t('创建失败：{message}', { message: e.message }) }
  }

  // 项目文件夹和各平台子目录都建出来。用户要的就是「新建 App 的时候把对应文件夹
  // 也建好」，不然建完立刻显示目录不存在。
  const projectMade = ensureContentDir(projectDir)
  const contentDirs = depots.map((d) => {
    const made = ensureContentDir(d.contentRoot)
    return { depotId: d.id, platform: d.platform, ...made }
  })

  return {
    ok: true,
    dirName: name,
    appId,
    scriptsDir: dir,
    projectDir,
    projectDirCreated: projectMade.created,
    depots,
    contentDirs
  }
}

/**
 * 给已经存在的 App 补建内容目录。
 * 新建流程本来就会建，这个是给「早先建的、目录还不存在」的配置用的，
 * 免得用户非得手改 vdf 或者去资源管理器里手动 mkdir。
 */
export function ensureDepotContentDir(appDirName, depotFile, settings) {
  const app = readApp(appDirName, settings)
  if (app.error) return { ok: false, error: app.error }

  const depot = app.depots.find((d) => d.file === depotFile)
  if (!depot) return { ok: false, error: t('找不到 depot {file}', { file: depotFile }) }
  if (!depot.contentRoot) return { ok: false, error: t('这个 depot 没有设置内容目录') }

  const made = ensureContentDir(depot.contentRoot)
  if (made.error) return { ok: false, error: made.error }
  return { ok: true, contentRoot: made.path, created: made.created }
}

/* --- BranchPanel 用的两个薄封装 --- */

export function setAppBranch(appDirName, branch, settings) {
  return updateAppFields(appDirName, { setLive: branch || '' }, settings)
}
