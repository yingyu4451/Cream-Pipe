/**
 * 命名校验相关的纯逻辑（从 sdk.js 拆出）。
 */

import { t } from './i18n.js'

export function suggestDepotId(appId) {
  const n = Number(appId)
  return Number.isFinite(n) && n > 0 ? String(n + 1) : ''
}

/** App 名字 = scripts 下的文件夹名。校验规则两处共用（新建 / 改名）。 */
export function validateAppName(name) {
  const n = String(name || '').trim()
  if (!n) return { ok: false, error: t('名字不能为空') }
  if (n.startsWith('_')) return { ok: false, error: t('名字不能以下划线开头（_ 开头的目录会被扫描跳过）') }
  // 正则里双引号写成 \x22（与 " 完全等价）：裸写时会和下面文案里的引号配对，
  // 让 i18n 检查器把这条 t() 当成「还没走 t() 的中文」。
  if (/[\\/:*?\x22<>|]/.test(n)) return { ok: false, error: t('名字里不能有 \\ / : * ? " < > | 这几个字符') }
  // 空格是允许的 —— Valve 自己的例子（MyGame Steam(Body-1234567) B0.7.9）就带空格。
  // 只是不许有控制字符，也不许只有空格（上面 trim 之后为空的已经拦掉了）。
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(n)) return { ok: false, error: t('名字里不能有控制字符') }
  if (!/^[\w\u4e00-\u9fa5.\- ()（）[\]【】]+$/.test(n)) {
    return { ok: false, error: t('名字里只能用字母、数字、下划线、点、横线、空格、括号或中文') }
  }
  if (n === '.' || n === '..') return { ok: false, error: t('名字不合法') }
  if (n.length > 64) return { ok: false, error: t('名字太长了（最多 64 字）') }
  return { ok: true, name: n }
}
