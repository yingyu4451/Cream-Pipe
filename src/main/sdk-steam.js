/**
 * 读取 steamcmd 自己缓存的登录态（从它的 config.vdf 里解析）。
 *
 * 从 sdk.js 拆出；只依赖 node 内置模块与 platform/sdk-paths，不碰 Electron。
 */

import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { isWindows, isMac } from './platform.js'
import { getPaths } from './sdk-paths.js'

/**
 * steamcmd 的 config.vdf 在 Windows 和 Linux/macOS 下位置不同：
 * Windows 跟着 builder\config；Linux 通常落在 ~/.steam/config（或 ~/Steam/config）。
 */
function steamConfigCandidates(settings) {
  const p = getPaths(settings || {})
  const out = []
  if (p.builderDir) out.push(path.join(p.builderDir, 'config', 'config.vdf'))
  if (!isWindows) {
    const home = process.env.HOME || os.homedir()
    if (home) {
      out.push(path.join(home, '.steam', 'config', 'config.vdf'))
      out.push(path.join(home, '.steam', 'steam', 'config', 'config.vdf'))
      out.push(path.join(home, 'Steam', 'config', 'config.vdf'))
      if (isMac) {
        out.push(path.join(home, 'Library', 'Application Support', 'Steam', 'config', 'config.vdf'))
      }
    }
  }
  return [...new Set(out)]
}

function firstExistingFile(list) {
  return list.find((f) => {
    try {
      return fs.existsSync(f)
    } catch {
      return false
    }
  }) || list[0] || ''
}

/**
 * steamcmd 自己缓存的登录态 —— 用户在控制台窗口里登录一次留下的东西。
 * 只读 `builder\config\config.vdf`：ConnectCache 里有非空令牌 = 它下次能免密登录；
 * Accounts 块里记着的是上次登录的账号。
 * 注意：这个文件 steamcmd 会在运行时整个重写，所以每次都得重新读，不能缓存。
 */
export function readSteamLogin(settings) {
  const configPath = firstExistingFile(steamConfigCandidates(settings))
  const out = { cached: false, account: '', steamId: '', configPath, exists: false }
  if (!configPath) return out
  let text = ''
  try {
    text = fs.readFileSync(configPath, 'utf8')
  } catch {
    return out
  }
  out.exists = true

  // ConnectCache 的每一项是「短 key -> 一长串 hex 令牌」，空块就是没登录
  const cc = /"ConnectCache"\s*\{([^}]*)\}/i.exec(text)
  if (cc && /"[0-9a-f]{4,}"\s+"[0-9a-f]{32,}"/i.test(cc[1])) out.cached = true

  // Accounts 里是「账号名 { SteamID "..." }」。
  // 不能先按 [^}]* 切块 —— 那会在内层 } 处截断，SteamID 就取不到了。
  const at = /"Accounts"\s*\{/i.exec(text)
  if (at) {
    const rest = text.slice(at.index + at[0].length)
    const m = /"([^"\r\n{}]+)"\s*\{\s*"SteamID"\s+"(\d+)"/i.exec(rest)
    if (m) {
      out.account = m[1].trim()
      out.steamId = m[2]
    }
  }
  return out
}

/**
 * 列出 steamcmd 的 config.vdf 里记着的所有账号（账号名 + SteamID）。
 * readSteamLogin 只取第一个；SetAppBuildLive 要选设置里那个上传账号，
 * 多账号共用一台机器的 steamcmd 时不能随便拿第一个。
 */
export function readSteamAccounts(settings) {
  const configPath = firstExistingFile(steamConfigCandidates(settings))
  if (!configPath) return []
  let text = ''
  try {
    text = fs.readFileSync(configPath, 'utf8')
  } catch {
    return []
  }
  const at = /"Accounts"\s*\{/i.exec(text)
  if (!at) return []
  const rest = text.slice(at.index + at[0].length)
  const out = []
  const re = /"([^"\r\n{}]+)"\s*\{\s*"SteamID"\s+"(\d+)"/gi
  let m
  while ((m = re.exec(rest))) out.push({ account: m[1].trim(), steamId: m[2] })
  return out
}
