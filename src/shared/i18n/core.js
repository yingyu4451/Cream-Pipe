/**
 * 多语言内核：不依赖 electron / vue，主进程和渲染层共用。
 *
 * 约定
 * ----
 * 1. 源码里**简体中文原文就是 key**，也是源语言 `zh` 的界面文字。
 *    其他语言查各自字典；查不到依次回退到英文、简体中文（宁可漏翻，也不能空白）。
 * 2. 带变量的句子写成 `t('已上传 {n} 个文件', { n: 3 })`，中文原文里用
 *    `{名字}` 占位；译文里占位符必须原样保留。
 * 3. 复数按各语言的 CLDR 规则选形（元数据见 locales.js）：
 *    - 英/西/葡/法/德/意：字符串里竖线分开，`'{n} file|{n} files'`；
 *    - 俄/波/乌：对象，按类别写 `{ one, few, many, other }`；
 *    - 中日韩/泰/越/印尼/土耳其：名词不随数词变化，直接写普通字符串。
 *    只有带 n / count 参数的句子才做复数选择；没有计数参数时不拆竖线。
 * 4. 同一句中文在不同位置要有不同译文时，key 后面加 `@@说明`：
 *    `t('关闭@@window')`；显示时自动去掉 `@@说明`。
 * 5. 带千分位的计数（如 `num()` 的 "1,234"）也能正确判断复数；
 *    法语、西语等的百万级 "many" 类别在竖线两段式里落到复数段。
 */

import {
  FALLBACK_LANG,
  LANG_PREF,
  LOCALES,
  SOURCE_LANG,
  canonicalLang,
  localeMeta
} from './locales.js'

export { LANG_PREF, LOCALES, SOURCE_LANG, FALLBACK_LANG }

/** 把设置里存的语言偏好收敛成 auto | 受支持语言规范值 */
export function normalizePref(value) {
  const s = String(value ?? '').trim().toLowerCase().replace(/_/g, '-')
  if (!s || s === 'auto' || s === 'system') return 'auto'
  const hit = canonicalLang(s)
  return hit || 'auto'
}

/**
 * 选出生效语言。
 * auto 时按系统语言匹配：没有精确词典就退到同语种的基础地区（es-MX → es、
 * pt-PT → pt-BR），完全不支持的语言回退英文。系统语言缺失时保持历史行为用中文。
 * @returns {string} 规范语言代码
 */
export function resolveLang(pref, systemLang) {
  const p = normalizePref(pref)
  if (p !== 'auto') return p
  const sys = String(systemLang ?? '').trim()
  if (!sys) return SOURCE_LANG
  return canonicalLang(sys) || FALLBACK_LANG
}

export function stripKey(key) {
  const s = String(key ?? '')
  const i = s.indexOf('@@')
  return i > 0 ? s.slice(0, i) : s
}

/** 把 {name} 换掉；params 里没有的占位符原样留着（看得见才好修） */
export function interpolate(text, params) {
  if (!params) return text
  return String(text).replace(/\{(\w+)\}/g, (m, name) => {
    const v = params[name]
    return v === undefined || v === null ? m : String(v)
  })
}

/* ------------------------------------------------------------------ 复数 */

const rulesCache = new Map()

function pluralRules(lang) {
  const meta = localeMeta(lang)
  const tag = meta?.intl || 'en-US'
  let rules = rulesCache.get(tag)
  if (!rules) {
    try {
      rules = new Intl.PluralRules(tag)
    } catch {
      rules = new Intl.PluralRules('en-US')
    }
    rulesCache.set(tag, rules)
  }
  return rules
}

/** 从 n / count 参数里取出用于判复数的数字；带千分位或本地化格式也认 */
function countValue(params) {
  const raw = params?.n ?? params?.count
  if (raw === undefined || raw === null) return null
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : null
  // 计数在界面里都是整数；去掉千分位 / 不换行空格 / 本地数字分组后再解析
  const digits = String(raw).replace(/[^\d-]/g, '')
  if (!digits || digits === '-') return null
  const num = Number(digits)
  return Number.isFinite(num) ? num : null
}

/** 当前参数对应的 CLDR 复数类别；没有计数参数返回 null */
export function pluralCategory(lang, params) {
  const n = countValue(params)
  if (n === null) return null
  try {
    return pluralRules(lang).select(n)
  } catch {
    return n === 1 ? 'one' : 'other'
  }
}

/**
 * 按语言与参数选择译文的形态。
 * 值可以是字符串（可带两段式竖线）或 { one, few, many, other } 对象。
 */
export function selectForm(lang, value, params) {
  let category = pluralCategory(lang, params)
  // pt-BR 的 CLDR 把 0 归到 one；但巴西葡语里「0 arquivos」要用复数，
  // 所以竖线两段式在 0 时按复数段取。
  if (lang === 'pt-BR' && category === 'one' && countValue(params) === 0) category = 'other'

  if (value && typeof value === 'object') {
    if (category && typeof value[category] === 'string') return value[category]
    if (typeof value.other === 'string') return value.other
    if (typeof value.one === 'string') return value.one
    const first = Object.values(value).find((v) => typeof v === 'string')
    return first ?? ''
  }

  const text = String(value ?? '')
  if (!text.includes('|')) return text
  // 没有 n/count 参数时不要拆竖线：普通文案里也可能有字面量 |，
  // 拆了会只剩一段（甚至空串），而不是原样显示。
  if (category === null) return text
  const parts = text.split('|')
  if (parts.length === 1) return text
  return category === 'one' ? parts[0] : (parts[1] ?? parts[parts.length - 1])
}

/** 取字典里的原始词条（支持带 @@ 的 key 与去掉 @@ 的 key）；没有返回 undefined */
export function lookupEntry(dict, key) {
  if (!dict) return undefined
  const raw = String(key ?? '')
  const hit = dict[raw]
  if (hit !== undefined) return hit
  const stripped = stripKey(raw)
  return stripped === raw ? undefined : dict[stripped]
}

/**
 * 用指定词典翻译一句。
 * @param {string} lang 规范语言代码（决定复数规则）
 * @param {string} key 中文原文（可带 @@说明）
 * @param {Record<string, unknown>} [params]
 * @param {Record<string, string | Record<string, string>> | null} dict 语言词典
 */
export function translate(lang, key, params, dict) {
  const raw = String(key ?? '')
  if (lang === SOURCE_LANG) return interpolate(stripKey(raw), params)
  const hit = dict && (lookupEntry(dict, raw))
  if (hit === undefined) return interpolate(stripKey(raw), params)
  return interpolate(selectForm(lang, hit, params), params)
}

/** 数字千分位：按界面语言自己的分组习惯 */
export function formatNumber(lang, value) {
  const n = Number(value)
  if (!Number.isFinite(n)) return String(value ?? '')
  const tag = localeMeta(lang)?.intl || 'en-US'
  try {
    return n.toLocaleString(tag)
  } catch {
    return n.toLocaleString('en-US')
  }
}

/** 界面用 BCP-47 标记：给 <html lang> 用 */
export function langTag(lang) {
  const meta = localeMeta(lang)
  return meta?.htmlLang || meta?.code || String(lang || 'en')
}

/** Intl 使用的地区标记（es → es-419，pt-BR → pt-BR） */
export function intlTag(lang) {
  const meta = localeMeta(lang)
  return meta?.intl || 'en-US'
}

/** 列表连接符：中日用顿号，其余用逗号加空格 */
export function listSeparator(lang) {
  return lang === 'zh' || lang === 'zh-TW' || lang === 'ja' ? '、' : ', '
}

/** 该语言是否使用 CJK 文字（界面按文字估标签宽度用） */
export function isCjkLang(lang) {
  return !!localeMeta(lang)?.cjk
}
