import { readSteamLogin } from './sdk-steam.js'

/**
 * 决定这次构建怎么登录 steamcmd。
 *
 * - 有密码（用户刚输入或本机保存的）就用密码；
 * - 没有密码但 steamcmd 的 config.vdf 里有缓存令牌，就只用缓存登录；
 * - 两者都没有才让用户补密码。
 *
 * 带 Steam Guard 重试时必须拿到密码，不能因为碰巧还有旧缓存令牌就跳过验证码。
 */
export function resolveBuildAuth({ password = '', guardCode = '', steamcmdCached = false } = {}) {
  const pw = String(password || '')
  if (pw) return { password: pw, useCachedLogin: false, missing: false }
  if (steamcmdCached && !String(guardCode || '').trim()) {
    return { password: '', useCachedLogin: true, missing: false }
  }
  return { password: '', useCachedLogin: false, missing: true }
}

/** steamcmd 的 config.vdf 里有没有非空的 ConnectCache 令牌 */
export function hasSteamcmdCachedLogin(settings) {
  try {
    return !!readSteamLogin(settings || {}).cached
  } catch {
    return false
  }
}
