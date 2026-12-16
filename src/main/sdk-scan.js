/**
 * App / 游离 vdf 的扫描与收拢（从 sdk.js 拆出）。
 */

import fs from 'node:fs'
import path from 'node:path'
import { t } from './i18n.js'
import { guessPlatform } from './vdf-edit.js'
import { readApp } from './sdk-apps.js'
import { getPaths } from './sdk-paths.js'
import { validateAppName } from './sdk-validate.js'
import { readText, extractScalar, referencedDepotIds } from './sdk-text.js'

/** 扫描 scripts 目录下所有 App */
export function scanApps(settings) {
  const p = getPaths(settings)
  if (!p.scriptsDir) {
    return { apps: [], errors: [], duplicates: [], orphans: [] }
  }
  if (!fs.existsSync(p.scriptsDir)) {
    return { apps: [], error: t('scripts 目录不存在：{path}', { path: p.scriptsDir }) }
  }

  const dirNames = fs
    .readdirSync(p.scriptsDir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith('_'))
    .map((e) => e.name)
    .sort()

  // 顺手清掉上次被中止的 preview 遗留（build.ps1 的 finally 在硬杀时不会执行）
  for (const name of dirNames) cleanupPreviewArtifacts(name, settings)

  const apps = dirNames.map((name) => readApp(name, settings))
  const ok = apps.filter((a) => !a.error)

  // 同一个 AppID 出现在两个本地 App 上是危险的：给其中一个跑构建，
  // 内容会传到另一个对应的 Steam App 上。这里跨 App 查一遍。
  const byAppId = new Map()
  for (const a of ok) {
    if (!a.appId) continue
    if (!byAppId.has(a.appId)) byAppId.set(a.appId, [])
    byAppId.get(a.appId).push(a.dirName)
  }
  const duplicates = [...byAppId.entries()]
    .filter(([, list]) => list.length > 1)
    .map(([appId, list]) => ({ appId, apps: list }))

  return { apps: ok, errors: apps.filter((a) => a.error), duplicates, orphans: scanOrphans(settings) }
}

/**
 * scripts 根目录下「游离」的 vdf 文件。
 *
 * 它们不属于任何 App 文件夹，所以既不会被构建，也不会出现在左侧列表里 ——
 * 但里面往往是真的配置（手写的、或者从别处拖出来的）。
 * 静默忽略它们是最容易让人踩坑的行为，这里显式报出来。
 */
export function scanOrphans(settings) {
  const p = getPaths(settings)
  if (!p.scriptsDir) return []
  let entries = []
  try {
    entries = fs.readdirSync(p.scriptsDir, { withFileTypes: true })
  } catch {
    return []
  }

  return entries
    .filter((e) => e.isFile() && e.name.toLowerCase().endsWith('.vdf'))
    .map((e) => {
      const full = path.join(p.scriptsDir, e.name)
      let stat = null
      try {
        stat = fs.statSync(full)
      } catch {
        /* 忽略 */
      }
      const text = readText(full) || ''
      // 工具生成的 app vdf 开头有注释，不能只认第一行；去掉整行注释后再找 "AppBuild" {
      const codeText = text.replace(/^[ \t]*\/\/[^\n]*$/gm, '')
      const isApp = /"appbuild"\s*\{/i.test(codeText)
      const depotId = isApp ? null : extractScalar(text, 'DepotID')
      const appId = isApp ? extractScalar(text, 'appid') : null
      return {
        file: e.name,
        path: full,
        kind: isApp ? 'app' : 'depot',
        appId: appId || null,
        depotId: depotId || null,
        bytes: stat ? stat.size : 0,
        mtime: stat ? stat.mtime.toISOString() : null
      }
    })
    .sort((a, b) => (a.kind === b.kind ? a.file.localeCompare(b.file) : a.kind === 'app' ? -1 : 1))
}

/** 把 scripts 根目录下的游离 vdf 收进一个正经的 App 文件夹 */
export function adoptOrphans(spec, settings) {
  const p = getPaths(settings)
  if (!p.scriptsDir) return { ok: false, error: t('还没设置 SDK 路径') }
  const check = validateAppName(spec?.name)
  if (!check.ok) return { ok: false, error: check.error }
  const name = check.name

  const orphans = scanOrphans(settings)
  if (!orphans.length) return { ok: false, error: t('scripts 根目录下没有游离的 vdf 文件') }

  const dir = path.join(p.scriptsDir, name)
  if (fs.existsSync(dir)) return { ok: false, error: t('已经存在同名的 App：{name}', { name }) }

  const appFiles = orphans.filter((o) => o.kind === 'app')
  if (appFiles.length > 1) {
    return {
      ok: false,
      error: t('根目录下有 {n} 个 app_*.vdf，一次只能收一个（先手动挑一个）', { n: appFiles.length })
    }
  }

  // 目标文件名：depot 统一改成 depot_<id>_<平台>.vdf，app 保持 app_<appid>.vdf
  const plan = []
  const depotOnly = orphans.filter((o) => o.kind === 'depot')

  const appFile = appFiles[0] || null
  let referenced = []
  if (appFile) {
    const appText = readText(appFile.path) || ''
    referenced = referencedDepotIds(appText)
  }

  // 有 app vdf 时只搬它实际引用的 depot（根目录其它游离 depot 不属于这个 App）；
  // 没有 app 文件时才把所有游离 depot 收进来
  const wantedDepotIds = new Set(
    appFile ? referenced : depotOnly.map((d) => String(d.depotId || '')).filter(Boolean)
  )

  const usedNames = new Set()
  for (const o of orphans) {
    if (o.kind === 'app') {
      const id = o.appId || 'unknown'
      plan.push({ from: o.path, to: `app_${id}.vdf`, kind: 'app', id })
      continue
    }
    const id = String(o.depotId || '')
    if (!id) continue
    if (!wantedDepotIds.has(id)) continue

    const text = readText(o.path) || ''
    const root = extractScalar(text, 'contentroot') || ''
    const platform = guessPlatform(root) || guessPlatform(o.file) || 'win64'
    let fileName = `depot_${id}_${platform}.vdf`
    // 极端情况：两个文件同一个 DepotID
    if (usedNames.has(fileName)) fileName = `depot_${id}_${platform}_dup.vdf`
    usedNames.add(fileName)
    plan.push({ from: o.path, to: fileName, kind: 'depot', id, platform })
  }

  if (!plan.length) return { ok: false, error: t('没有可收拢的文件') }

  try {
    fs.mkdirSync(dir, { recursive: true })
  } catch (e) {
    return { ok: false, error: t('建目录失败：{message}', { message: e.message }) }
  }

  const moved = []
  try {
    for (const item of plan) {
      fs.renameSync(item.from, path.join(dir, item.to))
      moved.push(item)
    }
  } catch (e) {
    // 搬到一半失败：把已经搬进去的搬回去，别留下半拉状态
    for (const item of moved) {
      try {
        fs.renameSync(path.join(dir, item.to), item.from)
      } catch {
        /* 尽力而为 */
      }
    }
    try {
      fs.rmdirSync(dir)
    } catch {
      /* 忽略 */
    }
    return { ok: false, error: t('搬文件失败：{message}', { message: e.message }) }
  }

  // app vdf 里引用 depot 的写法有三种：裸文件名、绝对路径、正斜杠绝对路径。
  // 三种都要改，而且统一改成「裸文件名」—— Valve 自己的模板就是这么写的，
  // depot 脚本路径按 app vdf 所在目录解析，将来整个 scripts 目录搬走也不会失效。
  let rewritten = null
  const appIn = plan.find((x) => x.kind === 'app')
  if (appIn) {
    const appPath = path.join(dir, appIn.to)
    try {
      let text = readText(appPath) || ''
      for (const item of plan) {
        if (item.kind !== 'depot') continue
        const oldName = orphans.find((o) => o.path === item.from).file
        const abs = path.join(p.scriptsDir, oldName)
        text = text.split(abs).join(item.to)
        text = text.split(abs.replace(/\\/g, '/')).join(item.to)
        text = text.split(oldName).join(item.to)
      }
      fs.writeFileSync(appPath, text, 'utf8')
      rewritten = appIn.to
    } catch (e) {
      return {
        ok: true,
        dirName: name,
        moved,
        warning: t('文件已搬好，但 app vdf 里的引用没改成功：{message}', { message: e.message })
      }
    }
  }

  return {
    ok: true,
    dirName: name,
    moved: moved.map((m) => ({ file: m.to, kind: m.kind, id: m.id })),
    rewritten,
    leftBehind: scanOrphans(settings).map((o) => o.file)
  }
}

/** 删除 scripts\<App>\_preview_*.vdf 临时文件 */
export function cleanupPreviewArtifacts(appDirName, settings) {
  const dir = path.join(getPaths(settings).scriptsDir, appDirName)
  let removed = 0
  try {
    for (const f of fs.readdirSync(dir)) {
      if (f.startsWith('_preview_') && f.toLowerCase().endsWith('.vdf')) {
        fs.unlinkSync(path.join(dir, f))
        removed++
      }
    }
  } catch {
    /* 目录不存在等，忽略 */
  }
  return removed
}
