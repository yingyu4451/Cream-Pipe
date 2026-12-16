/**
 * SDK 路径 / 定位 / 边界检查相关的纯文件系统工具。
 *
 * 从 sdk.js 拆出：只依赖 node:fs、node:path、i18n 与 platform/vdf-edit，
 * 不碰 Electron，方便在纯 Node 下直接测试。
 */

import fs from 'node:fs'
import path from 'node:path'
import { t } from './i18n.js'
import { platformById } from './vdf-edit.js'
import { steamcmdBuilderDirName, steamcmdFileName, scriptFileNames } from './platform.js'

/* ------------------------------------------------------------------ *
 *  路径
 * ------------------------------------------------------------------ */

export function getPaths(settings) {
  const sdkRoot = String(settings?.sdkRoot || '').trim()
  if (!sdkRoot) {
    return {
      sdkRoot: '',
      contentBuilder: '',
      scriptsDir: '',
      builderDir: '',
      outputDir: '',
      steamcmd: '',
      checkScript: '',
      buildScript: ''
    }
  }
  const cb = path.join(sdkRoot, 'tools', 'ContentBuilder')
  const builderDir = path.join(cb, steamcmdBuilderDirName())
  const names = scriptFileNames()
  return {
    sdkRoot,
    contentBuilder: cb,
    scriptsDir: path.join(cb, 'scripts'),
    builderDir,
    outputDir: path.join(cb, 'output'),
    steamcmd: path.join(builderDir, steamcmdFileName()),
    checkScript: path.join(cb, names.check),
    buildScript: path.join(cb, names.build)
  }
}

/** 定位 App 目录里的 app_*.vdf（不含 preview），只找文件，不解析内容 */
export function locateAppFile(appDirName, settings) {
  const p = getPaths(settings)
  if (!p.scriptsDir) return { error: t('还没设置 SDK 路径') }
  const dir = path.join(p.scriptsDir, appDirName)

  let appFile = null
  try {
    appFile = fs
      .readdirSync(dir)
      .filter((f) => /^app_.*\.vdf$/i.test(f) && !f.startsWith('_preview_'))
      .sort()[0]
  } catch {
    return { error: t('找不到目录 {dir}', { dir }) }
  }
  if (!appFile) return { error: t('目录 {dir} 里没有 app_*.vdf', { dir }) }
  return { dir, appFile, appPath: path.join(dir, appFile) }
}

/** Depot 脚本路径：app vdf 里既可能是相对文件名，也可能是绝对路径 */
export function resolveDepotPath(appDir, depotFile) {
  const rel = String(depotFile || '')
  return path.isAbsolute(rel) ? rel : path.join(appDir, rel)
}

/** scripts 目录下的路径安全检查 */
export function safeInScripts(file, settings) {
  const scriptsDir = getPaths(settings).scriptsDir
  if (!scriptsDir) throw new Error(t('还没设置 SDK 路径'))
  const root = path.resolve(scriptsDir)
  const target = path.resolve(file)
  if (!target.startsWith(root + path.sep)) throw new Error(t('拒绝访问 scripts 之外的路径：{path}', { path: target }))
  return target
}

/**
 * 这个目录是不是在 buildsRoot 里面。
 * 删内容目录之前必须过这一关 —— 万一 vdf 里的 contentroot 被填成 C:\ 之类，
 * 没有这道检查就会把整个盘删掉。
 */
export function isInsideBuildsRoot(dir, settings) {
  const base = settings?.buildsRoot
  if (!base || !dir) return false
  const b = path.resolve(base)
  const t = path.resolve(dir)
  return t !== b && t.startsWith(b + path.sep)
}

/**
 * 真正把内容目录建出来。
 * 建了之后 check.ps1 就不会再报 ContentRoot 不存在，而且 Unity 打包面板
 * 可以直接把 -outputDirectory 指向这里（模式选 DirectFolder）。
 * 故意不往里放任何占位文件 —— 放了就会被当成内容上传到 Steam。
 */
export function ensureContentDir(dir) {
  if (!dir) return { path: dir, created: false }
  if (fs.existsSync(dir)) return { path: dir, created: false }
  try {
    fs.mkdirSync(dir, { recursive: true })
    return { path: dir, created: true }
  } catch (e) {
    return { path: dir, created: false, error: e.message }
  }
}

export function defaultContentRoot(name, platform, settings) {
  const base = String(settings?.buildsRoot || '').trim()
  if (!base) return ''
  return path.join(base, name, platformById(platform).suffix)
}

/**
 * App 的项目文件夹：一个 App 一个，各平台的构建都在它下面。
 *   D:\SteamBuilds\MyGame          ← 项目文件夹（app vdf 的 ContentRoot）
 *   D:\SteamBuilds\MyGame\win64    ← depot 1234561 的 contentroot
 *   D:\SteamBuilds\MyGame\macos    ← depot 1234563 的 contentroot
 * 这就是 Steam 的原生玩法：一个 App 挂多个平台 Depot，一次 run_app_build 全传。
 */
export function defaultProjectDir(name, settings) {
  const base = String(settings?.buildsRoot || '').trim()
  if (!base) return ''
  return path.join(base, name)
}
