/**
 * 界面语言清单与元数据。
 *
 * - `code` 是写进 settings.json 的规范值，也是词典目录名（简体中文 `zh` 是
 *   源语言，没有词典目录）。
 * - `label` 是语言自称，切换界面里永远按自己的语言显示，不随当前界面翻译。
 * - `intl` / `htmlLang` 给 Intl 与 <html lang> 用。
 * - `aliases` 是小写别名；系统语言（zh-Hant-TW、pt-PT、es-419…）与旧设置
 *   都靠它收敛到规范值。
 * - `plural` 描述该语言的复数写法：
 *     'none'   —— 数词后面的名词不变（中日韩、泰、越、印尼、土耳其）
 *     'pipe'   —— 两段式 `单数|复数`（英、西、葡、法、德、意）
 *     'object' —— 需要按 CLDR 复数类别写对象（俄、波、乌：one / few / many / other）
 * - `cjk` 用于按文字估标签宽度（CJK 标签短）。
 */

export const LOCALES = [
  {
    code: 'en',
    label: 'English',
    htmlLang: 'en',
    intl: 'en-US',
    plural: 'pipe',
    cjk: false,
    aliases: ['en-us', 'en-gb', 'en-au', 'en-ca', 'en-nz', 'en-ie', 'en-in']
  },
  {
    code: 'zh',
    label: '简体中文',
    htmlLang: 'zh-CN',
    intl: 'zh-CN',
    plural: 'none',
    cjk: true,
    aliases: ['zh-cn', 'zh-hans', 'zh-hans-cn', 'zh-sg', 'zh-hans-sg', 'zh-my']
  },
  {
    code: 'zh-TW',
    label: '繁體中文',
    htmlLang: 'zh-TW',
    intl: 'zh-TW',
    plural: 'none',
    cjk: true,
    aliases: ['zh-tw', 'zh-hant', 'zh-hant-tw', 'zh-hk', 'zh-hant-hk', 'zh-mo', 'zh-hant-mo']
  },
  {
    code: 'ja',
    label: '日本語',
    htmlLang: 'ja',
    intl: 'ja-JP',
    plural: 'none',
    cjk: true,
    aliases: ['ja-jp']
  },
  {
    code: 'ko',
    label: '한국어',
    htmlLang: 'ko',
    intl: 'ko-KR',
    plural: 'none',
    cjk: false,
    aliases: ['ko-kr']
  },
  {
    code: 'ru',
    label: 'Русский',
    htmlLang: 'ru',
    intl: 'ru-RU',
    plural: 'object',
    cjk: false,
    aliases: ['ru-ru']
  },
  {
    code: 'es',
    label: 'Español (Latinoamérica)',
    htmlLang: 'es',
    intl: 'es-419',
    plural: 'pipe',
    cjk: false,
    aliases: ['es-es', 'es-419', 'es-mx', 'es-ar', 'es-co', 'es-cl', 'es-pe', 'es-ve', 'es-us']
  },
  {
    code: 'pt-BR',
    label: 'Português (Brasil)',
    htmlLang: 'pt-BR',
    intl: 'pt-BR',
    plural: 'pipe',
    cjk: false,
    aliases: ['pt', 'pt-pt', 'pt-br']
  },
  {
    code: 'de',
    label: 'Deutsch',
    htmlLang: 'de',
    intl: 'de-DE',
    plural: 'pipe',
    cjk: false,
    aliases: ['de-de', 'de-at', 'de-ch']
  },
  {
    code: 'fr',
    label: 'Français',
    htmlLang: 'fr',
    intl: 'fr-FR',
    plural: 'pipe',
    cjk: false,
    aliases: ['fr-fr', 'fr-ca', 'fr-be', 'fr-ch']
  },
  {
    code: 'pl',
    label: 'Polski',
    htmlLang: 'pl',
    intl: 'pl-PL',
    plural: 'object',
    cjk: false,
    aliases: ['pl-pl']
  },
  {
    code: 'tr',
    label: 'Türkçe',
    htmlLang: 'tr',
    intl: 'tr-TR',
    plural: 'none',
    cjk: false,
    aliases: ['tr-tr']
  },
  {
    code: 'it',
    label: 'Italiano',
    htmlLang: 'it',
    intl: 'it-IT',
    plural: 'pipe',
    cjk: false,
    aliases: ['it-it', 'it-ch']
  },
  {
    code: 'uk',
    label: 'Українська',
    htmlLang: 'uk',
    intl: 'uk-UA',
    plural: 'object',
    cjk: false,
    aliases: ['uk-ua']
  },
  {
    code: 'th',
    label: 'ไทย',
    htmlLang: 'th',
    intl: 'th-TH',
    plural: 'none',
    cjk: false,
    aliases: ['th-th']
  },
  {
    code: 'vi',
    label: 'Tiếng Việt',
    htmlLang: 'vi',
    intl: 'vi-VN',
    plural: 'none',
    cjk: false,
    aliases: ['vi-vn']
  },
  {
    code: 'id',
    label: 'Bahasa Indonesia',
    htmlLang: 'id',
    intl: 'id-ID',
    plural: 'none',
    cjk: false,
    aliases: ['in', 'in-id', 'id-id']
  }
]

/** 源语言：源码里的中文原文即 key */
export const SOURCE_LANG = 'zh'
/** 兜底语言：目标语言缺词时先回退到它，再回退到源语言 */
export const FALLBACK_LANG = 'en'

/** 用户偏好里允许出现的值：'auto' 或任一受支持语言 */
export const LANG_PREF = ['auto', ...LOCALES.map((l) => l.code)]

const BY_CODE = new Map(LOCALES.map((l) => [l.code.toLowerCase(), l]))
const BY_ALIAS = new Map()
for (const locale of LOCALES) {
  BY_ALIAS.set(locale.code.toLowerCase(), locale.code)
  for (const alias of locale.aliases || []) BY_ALIAS.set(alias, locale.code)
}

/** 按规范值或别名取语言元数据；不认识的返回 null */
export function localeMeta(value) {
  return BY_CODE.get(String(value || '').trim().toLowerCase()) || null
}

/** 别名归一：zh-Hant-TW → zh-TW，pt-PT → pt-BR，es-MX → es；不认识返回 '' */
export function canonicalLang(value) {
  const raw = String(value || '').trim().toLowerCase().replace(/_/g, '-')
  if (!raw) return ''
  if (raw.startsWith('zh')) {
    // 繁体地区的系统标签：zh-TW / zh-HK / zh-MO / zh-Hant / zh-Hant-HK …
    if (/(?:^|-)(?:hant|tw|hk|mo)(?:-|$)/.test(raw)) return 'zh-TW'
    return 'zh'
  }
  const exact = BY_ALIAS.get(raw)
  if (exact) return exact
  const base = raw.split('-')[0]
  return BY_ALIAS.get(base) || ''
}

export function isSupportedLang(value) {
  return !!localeMeta(value)
}
