/**
 * SDK 状态体检与自动探测（从 sdk.js 拆出）。
 */

import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { inspectScripts } from './scripts.js'
import {
  isWindows,
  isMac,
  steamcmdBuilderDirName,
  steamcmdFileName,
  scriptFileNames
} from './platform.js'
import { getPaths } from './sdk-paths.js'

export function sdkStatus(settings) {
  const p = getPaths(settings)
  const names = scriptFileNames()
  // 构建脚本是工具自带的（不是 SDK 的一部分）：这里顺带比一下 SDK 里那份和
  // 自带版本差在哪，界面据此决定要不要显示「安装/修复脚本」。
  const scripts = inspectScripts(p.contentBuilder)
  return {
    ...p,
    sdkRootExists: fs.existsSync(p.sdkRoot),
    contentBuilderExists: fs.existsSync(p.contentBuilder),
    scriptsDirExists: fs.existsSync(p.scriptsDir),
    steamcmdExists: fs.existsSync(p.steamcmd),
    checkScriptExists: fs.existsSync(p.checkScript),
    buildScriptExists: fs.existsSync(p.buildScript),
    outputDirExists: fs.existsSync(p.outputDir),
    steamcmdName: steamcmdFileName(),
    buildScriptName: names.build,
    checkScriptName: names.check,
    scriptsBundled: scripts.bundledReady,
    missingScripts: scripts.missing,
    staleScripts: scripts.stale
  }
}

/**
 * 猜 SDK 在哪里 —— 首次运行引导里给用户点一下就行，不用手打路径。
 * 扫所有盘符下几个常见的目录名；只认真的有 tools\ContentBuilder 的。
 */
const SDK_DIR_NAMES = ['SteamSDK', 'Steamworks', 'steamworks_sdk', 'SteamworksSDK', 'sdk']

export function detectSdkRoots() {
  const found = []
  const seen = new Set()

  const consider = (dir) => {
    const key = dir.toLowerCase()
    if (seen.has(key)) return
    const cb = path.join(dir, 'tools', 'ContentBuilder')
    if (!fs.existsSync(cb)) return
    seen.add(key)
    found.push({
      root: dir,
      contentBuilder: cb,
      hasSteamcmd: fs.existsSync(path.join(cb, steamcmdBuilderDirName(), steamcmdFileName())),
      hasScripts: fs.existsSync(path.join(cb, 'scripts'))
    })
  }

  if (isWindows) {
    for (const L of 'CDEFGHIJKLMNOPQRSTUVWXYZ') {
      for (const name of SDK_DIR_NAMES) consider(`${L}:\\${name}`)
    }
    const home = process.env.USERPROFILE || os.homedir()
    if (home) {
      for (const name of SDK_DIR_NAMES) consider(path.join(home, name))
      for (const name of SDK_DIR_NAMES) consider(path.join(home, 'Desktop', name))
    }
  } else {
    const home = process.env.HOME || os.homedir()
    const roots = [home, path.join(home, 'Desktop'), path.join(home, 'Downloads')]
    if (isMac) roots.push('/Applications')
    else roots.push('/opt', '/usr/local')
    for (const base of roots) {
      for (const name of SDK_DIR_NAMES) consider(path.join(base, name))
    }
  }

  // steamcmd 和脚本目录都在的排前面
  const score = (x) => Number(x.hasSteamcmd) * 2 + Number(x.hasScripts)
  found.sort((a, b) => score(b) - score(a))
  return found
}
