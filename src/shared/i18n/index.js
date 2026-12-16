/**
 * 主进程 / 渲染层共用的翻译入口。
 *
 * 这里静态引入所有语言词典（打包后随应用发布，切换语言即时生效、不需要联网）。
 * 目标语言缺词时先回退英文，再回退简体中文原句。
 */
import { translate, lookupEntry } from './core.js'
import { canonicalLang, localeMeta, FALLBACK_LANG, SOURCE_LANG } from './locales.js'
import { en, enConflicts, enSource } from './en/index.js'
import zhTW from './zh-TW/index.js'
import ja from './ja/index.js'
import ko from './ko/index.js'
import ru from './ru/index.js'
import es from './es/index.js'
import ptBR from './pt-BR/index.js'
import de from './de/index.js'
import fr from './fr/index.js'
import pl from './pl/index.js'
import tr from './tr/index.js'
import it from './it/index.js'
import uk from './uk/index.js'
import th from './th/index.js'
import vi from './vi/index.js'
import id from './id/index.js'

export { en, enConflicts, enSource }
export {
  LANG_PREF,
  LOCALES,
  SOURCE_LANG,
  FALLBACK_LANG,
  normalizePref,
  resolveLang,
  stripKey,
  interpolate,
  formatNumber,
  langTag,
  intlTag,
  listSeparator,
  isCjkLang,
  pluralCategory,
  selectForm,
  lookupEntry
} from './core.js'
export { localeMeta as languageMeta, canonicalLang, localeMeta, isSupportedLang } from './locales.js'

/** 非源语言词典（键是规范语言代码） */
export const DICTIONARIES = {
  en,
  'zh-TW': zhTW,
  ja,
  ko,
  ru,
  es,
  'pt-BR': ptBR,
  de,
  fr,
  pl,
  tr,
  it,
  uk,
  th,
  vi,
  id
}

/**
 * 按生效语言翻译一句。
 * @param {string} lang 规范语言代码
 * @param {string} key 中文原文（可带 @@说明）
 * @param {Record<string, unknown>} [params]
 */
export function translateIn(lang, key, params) {
  const code = localeMeta(lang)?.code || canonicalLang(lang) || FALLBACK_LANG
  if (code === SOURCE_LANG) return translate(code, key, params, null)

  const dict = DICTIONARIES[code]
  if (dict && lookupEntry(dict, key) !== undefined) return translate(code, key, params, dict)

  if (code !== FALLBACK_LANG && lookupEntry(en, key) !== undefined) {
    return translate(FALLBACK_LANG, key, params, en)
  }
  return translate(SOURCE_LANG, key, params, null)
}
