import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  DICTIONARIES,
  LOCALES,
  SOURCE_LANG,
  formatNumber,
  intlTag,
  langTag,
  listSeparator,
  localeMeta,
  normalizePref,
  resolveLang,
  translateIn
} from '../src/shared/i18n/index.js'
import {
  interpolate,
  selectForm,
  stripKey,
  translate
} from '../src/shared/i18n/core.js'

test('语言清单：17 种规范代码，互不重复，简体中文是源语言', () => {
  const codes = LOCALES.map((l) => l.code)
  assert.equal(codes.length, 17)
  assert.equal(new Set(codes).size, codes.length)
  assert.equal(SOURCE_LANG, 'zh')
  assert.ok(codes.includes('zh'))
  assert.equal(localeMeta('ZH-tw')?.code, 'zh-TW')
  assert.equal(localeMeta('xx'), null)
})

test('语言清单：除简体中文外每种语言都有词典，且与英文 key 完全一致', () => {
  const enKeys = Object.keys(DICTIONARIES.en).sort()
  assert.ok(enKeys.length > 1000)
  for (const meta of LOCALES) {
    if (meta.code === SOURCE_LANG) {
      assert.equal(DICTIONARIES[meta.code], undefined)
      continue
    }
    const dict = DICTIONARIES[meta.code]
    assert.ok(dict, `${meta.code} 词典存在`)
    assert.deepEqual(Object.keys(dict).sort(), enKeys, `${meta.code} 词条 key 与英文一致`)
  }
})

test('normalizePref：旧值、系统标签与别名收敛到规范代码', () => {
  const cases = [
    ['', 'auto'],
    ['auto', 'auto'],
    ['system', 'auto'],
    ['zh', 'zh'],
    ['zh_CN', 'zh'],
    ['zh-Hans', 'zh'],
    ['zh-Hans-SG', 'zh'],
    ['zh-TW', 'zh-TW'],
    ['zh_Hant', 'zh-TW'],
    ['zh-HK', 'zh-TW'],
    ['zh-MO', 'zh-TW'],
    ['zh-Hant-HK', 'zh-TW'],
    ['en', 'en'],
    ['EN-gb', 'en'],
    ['ja-JP', 'ja'],
    ['ko_KR', 'ko'],
    ['ru-RU', 'ru'],
    ['es', 'es'],
    ['es-MX', 'es'],
    ['es-419', 'es'],
    ['pt', 'pt-BR'],
    ['pt-PT', 'pt-BR'],
    ['pt_BR', 'pt-BR'],
    ['de-AT', 'de'],
    ['fr-CA', 'fr'],
    ['pl-PL', 'pl'],
    ['tr-TR', 'tr'],
    ['it-IT', 'it'],
    ['uk-UA', 'uk'],
    ['th-TH', 'th'],
    ['vi-VN', 'vi'],
    ['id-ID', 'id'],
    ['in', 'id'],
    ['nl-NL', 'auto'],
    ['sv', 'auto'],
    ['ar-SA', 'auto']
  ]
  for (const [input, expected] of cases) assert.equal(normalizePref(input), expected, `${input} → ${expected}`)
})

test('resolveLang：auto 按系统语言匹配，不支持的语言回退英文', () => {
  const cases = [
    ['zh-CN', 'zh'],
    ['zh-Hans-CN', 'zh'],
    ['zh-SG', 'zh'],
    ['zh', 'zh'],
    ['zh-TW', 'zh-TW'],
    ['zh-HK', 'zh-TW'],
    ['zh-Hant', 'zh-TW'],
    ['ja-JP', 'ja'],
    ['ko-KR', 'ko'],
    ['ru-RU', 'ru'],
    ['es-419', 'es'],
    ['es-ES', 'es'],
    ['pt-BR', 'pt-BR'],
    ['pt-PT', 'pt-BR'],
    ['de-DE', 'de'],
    ['fr-FR', 'fr'],
    ['tr-TR', 'tr'],
    ['it-IT', 'it'],
    ['uk-UA', 'uk'],
    ['th-TH', 'th'],
    ['vi-VN', 'vi'],
    ['id-ID', 'id'],
    ['in-ID', 'id'],
    ['en-GB', 'en'],
    ['nl-NL', 'en'],
    ['sv-SE', 'en'],
    ['ar-SA', 'en'],
    ['', 'zh']
  ]
  for (const [system, expected] of cases) assert.equal(resolveLang('auto', system), expected, `auto + ${system}`)
  assert.equal(resolveLang('ja', 'zh-CN'), 'ja')
  assert.equal(resolveLang('zh-TW', 'en-US'), 'zh-TW')
})

test('translate：占位符插值、@@ 说明、缺词回退中文原文', () => {
  const dict = {
    '已上传 {n} 个文件': 'Uploaded {n} file|Uploaded {n} files',
    '关闭@@window': 'Close',
    '有 {a} 和 {b}': '{a} and {b}'
  }
  assert.equal(stripKey('关闭@@window'), '关闭')
  assert.equal(translate('zh', '关闭@@window', null, dict), '关闭')
  assert.equal(translate('en', '关闭@@window', null, dict), 'Close')
  assert.equal(translate('en', '关闭', null, dict), '关闭')
  assert.equal(translate('en', '有 {a} 和 {b}', { a: 1 }, dict), '1 and {b}')
  assert.equal(translate('en', '已上传 {n} 个文件', { n: 'x' }, dict), 'Uploaded x file|Uploaded x files')
  assert.equal(interpolate('{a}-{b}', { a: 2 }), '2-{b}')
})

test('英文复数：1 取单数、0/2+ 取复数，带千分位也能判断', () => {
  const dict = { '{n} 个文件': '{n} file|{n} files' }
  const t = (n) => translate('en', '{n} 个文件', { n }, dict)
  assert.equal(t(0), '0 files')
  assert.equal(t(1), '1 file')
  assert.equal(t(2), '2 files')
  assert.equal(t('1'), '1 file')
  assert.equal(t('1,001'), '1,001 files')
  assert.equal(t('1,234'), '1,234 files')
  // 不是计数参数 → 竖线原样保留，不拆
  assert.equal(translate('en', 'A | B', {}, dict), 'A | B')
})

test('西/法/葡的 0 与 1 取形符合语言习惯', () => {
  const dict = { 'x {n}': '{n} archivo|{n} archivos', 'y {n}': '{n} fichier|{n} fichiers', 'z {n}': '{n} arquivo|{n} arquivos' }
  const es = (n) => translate('es', 'x {n}', { n }, dict)
  const fr = (n) => translate('fr', 'y {n}', { n }, dict)
  const pt = (n) => translate('pt-BR', 'z {n}', { n }, dict)
  assert.equal(es(0), '0 archivos')
  assert.equal(es(1), '1 archivo')
  assert.equal(es(2), '2 archivos')
  assert.equal(fr(0), '0 fichier')
  assert.equal(fr(1), '1 fichier')
  assert.equal(fr(2), '2 fichiers')
  assert.equal(pt(0), '0 arquivos')
  assert.equal(pt(1), '1 arquivo')
  assert.equal(pt(2), '2 arquivos')
})

test('俄语/乌克兰语四类复数按 CLDR 取形（one/few/many/other）', () => {
  const ruDict = {
    '{n} файл': { one: '{n} файл', few: '{n} файла', many: '{n} файлов', other: '{n} файла' }
  }
  const ru = (n) => translate('ru', '{n} файл', { n }, ruDict)
  assert.equal(ru(1), '1 файл')
  assert.equal(ru(21), '21 файл')
  assert.equal(ru(2), '2 файла')
  assert.equal(ru(22), '22 файла')
  assert.equal(ru(5), '5 файлов')
  assert.equal(ru(11), '11 файлов')
  assert.equal(ru(0), '0 файлов')
  assert.equal(ru(1.5), '1.5 файла')
  assert.equal(ru('1,021'), '1,021 файл')

  const ukDict = {
    '{n} файл': { one: '{n} файл', few: '{n} файли', many: '{n} файлів', other: '{n} файлу' }
  }
  const uk = (n) => translate('uk', '{n} файл', { n }, ukDict)
  assert.equal(uk(1), '1 файл')
  assert.equal(uk(2), '2 файли')
  assert.equal(uk(5), '5 файлів')
  assert.equal(uk(21), '21 файл')
  assert.equal(uk(22), '22 файли')
  assert.equal(uk(11), '11 файлів')
})

test('波兰语复数：1 one / 2 few / 5 many / 12 many / 22 few', () => {
  const dict = {
    '{n} plik': { one: '{n} plik', few: '{n} pliki', many: '{n} plików', other: '{n} pliku' }
  }
  const pl = (n) => translate('pl', '{n} plik', { n }, dict)
  assert.equal(pl(0), '0 plików')
  assert.equal(pl(1), '1 plik')
  assert.equal(pl(2), '2 pliki')
  assert.equal(pl(5), '5 plików')
  assert.equal(pl(12), '12 plików')
  assert.equal(pl(22), '22 pliki')
  assert.equal(pl(1.5), '1.5 pliku')
})

test('复数对象缺类别时回退 other；没有计数参数时取 other', () => {
  assert.equal(selectForm('ru', { one: 'one', other: 'other' }, { n: 2 }), 'other')
  assert.equal(selectForm('ru', { one: 'one', other: 'other' }, { n: 1 }), 'one')
  assert.equal(selectForm('ru', { one: 'one', few: 'few', many: 'many', other: 'other' }, {}), 'other')
})

test('key 本身没有占位符但调用处传了 n（如「个文件」）也按 n 选形', () => {
  const enDict = { 个文件: 'file|files' }
  assert.equal(translate('en', '个文件', { n: 1 }, enDict), 'file')
  assert.equal(translate('en', '个文件', { n: 2 }, enDict), 'files')
  const plDict = { 个文件: { one: 'plik', few: 'pliki', many: 'plików', other: 'pliku' } }
  assert.equal(translate('pl', '个文件', { n: 2 }, plDict), 'pliki')
  assert.equal(translate('pl', '个文件', { n: 5 }, plDict), 'plików')
  // 波兰语只有正好 1 用 one；21 属于 many（21 plików）
  assert.equal(translate('pl', '个文件', { n: 21 }, plDict), 'plików')
})

test('翻译入口：源语言直出、英文查词、未知 key 回退、不支持语言回退英文', () => {
  assert.equal(translateIn('zh', '界面语言'), '界面语言')
  assert.equal(translateIn('zh', '关闭@@window'), '关闭')
  assert.equal(typeof translateIn('en', '界面语言'), 'string')
  assert.notEqual(translateIn('en', '界面语言'), '界面语言')
  assert.equal(translateIn('ja', '__不存在的词条__'), '__不存在的词条__')
  assert.equal(translateIn('nl', '界面语言'), translateIn('en', '界面语言'))
})

test('数字、语言标记与列表分隔符', () => {
  assert.equal(formatNumber('en', 1234567), '1,234,567')
  assert.equal(formatNumber('zh', 1234567), '1,234,567')
  assert.equal(formatNumber('de', 1234567), '1.234.567')
  assert.equal(langTag('zh'), 'zh-CN')
  assert.equal(langTag('zh-TW'), 'zh-TW')
  assert.equal(langTag('ja'), 'ja')
  assert.equal(langTag('pt-BR'), 'pt-BR')
  assert.equal(langTag('en'), 'en')
  assert.equal(intlTag('es'), 'es-419')
  assert.equal(listSeparator('zh'), '、')
  assert.equal(listSeparator('ja'), '、')
  assert.equal(listSeparator('zh-TW'), '、')
  assert.equal(listSeparator('en'), ', ')
  assert.equal(listSeparator('de'), ', ')
})
