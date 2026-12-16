import { readPassword } from '../store.js'

/* 「带 Steam Guard 验证码重试」时界面不会重复传密码：把用户在本次运行里手输过的密码
 * （没勾“加密保存”的那种）在内存里按账号留一小段时间，只用于重试，不落盘。
 * 保存/清除密码或删除登录凭证时立刻作废。 */
const PASSWORD_CACHE_MS = 5 * 60 * 1000
let passwordCache = null

export function clearPasswordCache() {
  passwordCache = null
}

export async function currentPassword(override, account, { allowCache = false } = {}) {
  const acct = String(account || '')
  if (typeof override === 'string' && override.length) {
    if (acct) passwordCache = { account: acct, password: override, at: Date.now() }
    return override
  }
  // 只在「带验证码重试」（调用方明确说允许）时复用内存里手输过的密码；
  // 普通构建不用它，否则用户输错一次密码后 5 分钟内每次点构建都拿同一个错密码去撞。
  if (
    allowCache &&
    passwordCache &&
    passwordCache.account === acct &&
    Date.now() - passwordCache.at < PASSWORD_CACHE_MS
  ) {
    return passwordCache.password
  }
  return await readPassword()
}
