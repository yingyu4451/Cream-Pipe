import fs from 'node:fs'
import path from 'node:path'

/**
 * 从旧品牌 SteamSDK Tool 的 userData 目录迁移非加密数据。
 *
 * 更名后 appId / productName 都变了，Electron 的 userData 目录也跟着从
 * steamsdk-tool 换成了 cream-pipe。settings.json、Depot 平台缓存可以安全复制；
 * 但 credentials.bin / webapi.key 是用当前 userData 的 Local State 密钥加密的，
 * 换了目录之后旧密文解不开。把密文原样复制过去只会让界面误以为「已保存」，
 * 真正读取时却是空。这里只迁移明文设置和缓存，旧目录里的加密文件留给旧版备份。
 */
export function sanitizeLegacySettings(input) {
  const src = input && typeof input === 'object' && !Array.isArray(input) ? input : {}
  return {
    ...src,
    // 加密文件不跟着迁移，这两个标记也不能带过来
    rememberPassword: false,
    hasApiKey: false
  }
}

/**
 * @param {{appDataDir?: string, newUserDataDir?: string, isPackaged?: boolean}} o
 * @returns {{migrated: boolean, settings: boolean, depotCache: boolean}}
 */
export function migrateLegacyUserData({ appDataDir, newUserDataDir, isPackaged = true } = {}) {
  const result = { migrated: false, settings: false, depotCache: false }
  if (!isPackaged || !appDataDir || !newUserDataDir) return result

  const oldDir = path.join(appDataDir, 'steamsdk-tool')
  if (path.resolve(newUserDataDir) === path.resolve(oldDir)) return result
  // 新目录已有设置（包括第一次迁移已经完成、或用户自己配置过）就不覆盖
  if (fs.existsSync(path.join(newUserDataDir, 'settings.json'))) return result
  if (!fs.existsSync(oldDir)) return result

  fs.mkdirSync(newUserDataDir, { recursive: true })

  const oldSettings = path.join(oldDir, 'settings.json')
  if (fs.existsSync(oldSettings)) {
    try {
      const cleaned = sanitizeLegacySettings(JSON.parse(fs.readFileSync(oldSettings, 'utf8')))
      const target = path.join(newUserDataDir, 'settings.json')
      const tmp = `${target}.tmp`
      fs.writeFileSync(tmp, JSON.stringify(cleaned, null, 2), 'utf8')
      fs.renameSync(tmp, target)
      result.settings = true
    } catch {
      /* 旧 settings 损坏就跳过，让新目录按默认值启动，不带着半份加密标记 */
    }
  }

  const oldDepotCache = path.join(oldDir, 'depot-platforms.json')
  if (fs.existsSync(oldDepotCache)) {
    try {
      const target = path.join(newUserDataDir, 'depot-platforms.json')
      if (!fs.existsSync(target)) fs.copyFileSync(oldDepotCache, target)
      result.depotCache = true
    } catch {
      /* 缓存迁不过去不影响启动，之后会重新获取 */
    }
  }

  result.migrated = result.settings || result.depotCache
  return result
}
