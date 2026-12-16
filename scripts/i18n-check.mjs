#!/usr/bin/env node
/**
 * 多语言文案自检。
 *
 *   node scripts/i18n-check.mjs                 # 源码迁移检查 + 所有语言词典
 *   node scripts/i18n-check.mjs --lang ja       # 只看某一种语言的问题（写词典时用）
 *   node scripts/i18n-check.mjs --lang ja --all # 不截断
 *   node scripts/i18n-check.mjs --dump src/renderer/src/components/TitleBar.vue
 *
 * 检查内容：
 *   1. 源码里 `t('中文原文')` 的 key 在英文词典里必须存在；源码里除 t()/problem()
 *      参数与注释外不应再有中文字符（i18n-ignore 豁免整行）。
 *   2. 每种语言的领域文件与 en 同名文件 key 完全一致（缺失/多余都算错）。
 *   3. 译文值格式正确：字符串或复数对象；占位符与 key 完全一致（每一种复数形态都要有）；
 *      复数写法符合该语言（竖线两段 / 对象 / 不需要复数）。
 *   4. 非 CJK 语言的译文里不能残留中日韩汉字；日文/繁体中文里提示混入的简体字；
 *      非 CJK 语言提示全角标点。
 *   5. 同一语言里，同一个 key 出现在多个领域文件时译文必须一致。
 */
import { readFile, readdir } from 'node:fs/promises'
import { join, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const I18N_DIR = join(ROOT, 'src/shared/i18n')
const EN_DIR = join(I18N_DIR, 'en')
const SCAN_DIRS = ['src/main', 'src/preload', 'src/renderer']
const SCAN_FILES = ['src/renderer/index.html']
const SKIP_DIRS = new Set(['node_modules', 'dist', 'out', 'release'])
const SKIP_FILES = new Set(['src/shared/i18n/en/index.js', 'src/shared/i18n/core.js', 'src/shared/i18n/index.js'])

const ARGV = process.argv.slice(2)
const ALL = ARGV.includes('--all')
const LANG_ARG = (() => {
  const i = ARGV.indexOf('--lang')
  return i !== -1 ? ARGV[i + 1] : null
})()

// 语言元数据（纯 ESM，不依赖 electron/vue）。Node 对无 type 字段的 .js 会给出一次
// MODULE_TYPELESS_PACKAGE_JSON 提示，不影响结果。
const { LOCALES } = await import('../src/shared/i18n/locales.js')

const CJK = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/
const CJK_ALL = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g
// 简体中文特有、繁体中文里不该出现的常用字（用于给 zh-TW 提示）
const SIMPLIFIED_IN_TRAD = /[这个们时没关对错么为选项删载进运过还说让开闭点击设检确认验证账号码网络该发现实应处务单双变体图档启动压缩导离复贴测试钥续边远页签钮标题读写报视频质积录历类径软请输询帮组队协议规则许权释后]/
// 日文新字体里不会出现的简体字形（号/点/写/体 等在日文里同样合法，故不列入）
const SIMPLIFIED_IN_JA = /[这个们时没关对错么为选项删载进运过还说让开闭击设检确认验证账码网络该发现实应处务单双变图档启动压缩导离复贴测试钥续边远页签钮标题读报视频质积录历类径软请输询帮组队协议规则许权释后]/
const FULLWIDTH_PUNCT = /[，。；：！？（）【】「」『』、]/

// 少数 key 本身不含 {n}/{count}，但调用处会传 n 来选复数。目前只有
// DepotMatrix.vue 的 `files.length + t('个文件', { n: files.length })`：
// 原文只显示「个文件」后缀，译文同样不要带 {n}，但 ru/pl/uk 要写复数对象。
const EXTRA_COUNT_KEYS = new Set(['个文件'])

/* ------------------------------------------------------------------ 扫描源码 */

async function walk(dir, out = []) {
  let entries
  try {
    entries = await readdir(join(ROOT, dir), { withFileTypes: true })
  } catch {
    return out
  }
  for (const e of entries) {
    const rel = join(dir, e.name)
    if (e.isDirectory()) {
      if (SKIP_DIRS.has(e.name)) continue
      await walk(rel, out)
    } else if (/\.(js|mjs|cjs|vue|html)$/.test(e.name)) {
      out.push(rel)
    }
  }
  return out
}

function normalize(rel) {
  return rel.split(sep).join('/')
}

class Scanner {
  constructor(text) {
    this.text = text
    this.masked = [...text]
    this.starts = [0]
    for (let i = 0; i < text.length; i++) if (text[i] === '\n') this.starts.push(i + 1)
    this.keys = []
    this.hits = [] // 掩码后仍残留中文的位置
  }

  line(index) {
    let lo = 0
    let hi = this.starts.length - 1
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1
      if (this.starts[mid] <= index) lo = mid
      else hi = mid - 1
    }
    return lo + 1
  }

  blank(from, to) {
    for (let k = from; k < to && k < this.masked.length; k++) {
      if (this.masked[k] !== '\n') this.masked[k] = ' '
    }
  }

  /** 读完一个字符串字面量，返回 { end, value, closed } */
  readString(start) {
    const quote = this.text[start]
    let i = start + 1
    let value = ''
    while (i < this.text.length) {
      const c = this.text[i]
      if (c === '\\') {
        const next = this.text[i + 1]
        value += next === 'n' ? '\n' : next === 't' ? '\t' : next ?? ''
        i += 2
        continue
      }
      if (c === quote) return { end: i, value, closed: true }
      if (quote !== '`' && c === '\n') return { end: i, value, closed: false }
      value += c
      i++
    }
    return { end: this.text.length - 1, value, closed: false }
  }

  /**
   * 引号前面紧挨着的是不是「这里是词条」的裸调用。
   *   t('…')        —— 常规翻译
   *   problem('…')  —— 主进程 sdk.js 的待处理问题，显示时由 problemLabel() 翻译
   */
  isTranslateCall(quoteIndex) {
    let i = quoteIndex - 1
    while (i >= 0 && /\s/.test(this.text[i])) i--
    if (this.text[i] !== '(') return false
    i--
    while (i >= 0 && /\s/.test(this.text[i])) i--
    const end = i
    while (i >= 0 && /[A-Za-z0-9_$]/.test(this.text[i])) i--
    const name = this.text.slice(i + 1, end + 1)
    if (name !== 't' && name !== 'problem') return false
    const before = this.text[i]
    return !(before && /[A-Za-z0-9_$.]/.test(before))
  }

  /** 把 [from,to) 当 JS 扫：注释、字符串、t() 调用 */
  scanCode(from = 0, to = this.text.length) {
    let i = from
    while (i < to) {
      const c = this.text[i]

      if (c === '/' && this.text[i + 1] === '/') {
        const end = this.text.indexOf('\n', i)
        const stop = end === -1 || end > to ? to : end
        this.blank(i, stop)
        i = stop
        continue
      }

      if (c === '/' && this.text[i + 1] === '*') {
        const end = this.text.indexOf('*/', i + 2)
        const stop = end === -1 || end + 2 > to ? to : end + 2
        this.blank(i, stop)
        i = stop
        continue
      }

      if (c === '"' || c === "'" || c === '`') {
        const isKey = this.isTranslateCall(i)
        const { end, value, closed } = this.readString(i)
        const stop = Math.min(closed ? end + 1 : end, to)
        if (isKey) {
          this.keys.push({
            key: value,
            line: this.line(i),
            dynamic: c === '`' && value.includes('${')
          })
          this.blank(i, stop)
        }
        i = stop
        continue
      }

      i++
    }
  }

  /** Vue 模板：掩掉注释、标签本身和属性值，属性值当表达式再扫一遍 */
  scanTemplate(from, to) {
    const attrValues = []
    let i = from
    while (i < to) {
      const c = this.text[i]

      if (c === '<' && this.text[i + 1] === '!' && this.text[i + 2] === '-' && this.text[i + 3] === '-') {
        const end = this.text.indexOf('-->', i + 4)
        const stop = end === -1 || end + 3 > to ? to : end + 3
        this.blank(i, stop)
        i = stop
        continue
      }

      if (c === '<' && /[A-Za-z/]/.test(this.text[i + 1] || '')) {
        const tagStart = i
        let j = i + 1
        while (j < to) {
          const d = this.text[j]
          if (d === '>') {
            j++
            break
          }
          if (d === '"' || d === "'") {
            const { end, closed } = this.readString(j)
            const stop = Math.min(closed ? end + 1 : end, to)
            if (closed) attrValues.push([j + 1, end])
            this.blank(j, stop)
            j = stop
            continue
          }
          j++
        }
        this.blank(tagStart, j)
        i = j
        continue
      }

      i++
    }
    for (const [start, end] of attrValues) this.scanCode(start, end)
  }

  finish(ignoredLines) {
    const flat = this.masked.join('')
    const violations = []
    const seen = new Set()
    CJK_ALL.lastIndex = 0
    let m
    while ((m = CJK_ALL.exec(flat))) {
      const line = this.line(m.index)
      if (ignoredLines.has(line) || seen.has(line)) continue
      seen.add(line)
      violations.push({ line, text: (this.text.split('\n')[line - 1] || '').trim().slice(0, 200) })
    }
    return { keys: this.keys, violations: violations.sort((a, b) => a.line - b.line) }
  }
}

/** 找出 .vue 里最外层 <template> 的范围。 */
function templateRange(text) {
  const openStart = text.indexOf('<template')
  if (openStart === -1) return null
  const openEnd = text.indexOf('>', openStart)
  if (openEnd === -1) return null
  const closeStart = text.lastIndexOf('</template')
  if (closeStart <= openEnd) return null
  return [openEnd + 1, closeStart]
}

function analyze(text) {
  const scanner = new Scanner(text)
  const ignoredLines = new Set()
  text.split('\n').forEach((line, idx) => {
    if (line.includes('i18n-ignore')) ignoredLines.add(idx + 1)
  })

  const styleRe = /<style[^>]*>[\s\S]*?<\/style>/g
  let sm
  while ((sm = styleRe.exec(text))) scanner.blank(sm.index, sm.index + sm[0].length)

  const range = templateRange(text)
  if (range) scanner.scanTemplate(range[0], range[1])
  scanner.scanCode(0, text.length)

  return scanner.finish(ignoredLines)
}

/* -------------------------------------------------------------- 词典加载与校验 */

/** 领域文件只有一句 `export default {...}`，去掉前缀直接求值 */
function parseModule(src, file) {
  const text = String(src).replace(/^\uFEFF/, '')
  const body = text.replace(/^\s*export\s+default\s*/m, '')
  if (body === text) throw new Error(`${file} 里没有 export default`)
  const expr = body.replace(/;\s*$/, '')
  // eslint-disable-next-line no-new-func
  const obj = new Function(`"use strict"; return (${expr})`)()
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw new Error(`${file} 的默认导出不是对象`)
  return obj
}

function placeholders(text) {
  const set = new Set()
  for (const m of String(text).matchAll(/\{(\w+)\}/g)) set.add(m[1])
  return set
}

function sameJson(a, b) {
  return JSON.stringify(a) === JSON.stringify(b)
}

const PLURAL_CATEGORIES = new Map()
function pluralCategories(meta) {
  if (!PLURAL_CATEGORIES.has(meta.code)) {
    let cats = ['other']
    try {
      cats = new Intl.PluralRules(meta.intl).resolvedOptions().pluralCategories
    } catch {
      /* 保底 other */
    }
    PLURAL_CATEGORIES.set(meta.code, cats)
  }
  return PLURAL_CATEGORIES.get(meta.code)
}

/**
 * 校验一条译文；返回 { errors: string[], warnings: string[] }
 * value 允许字符串或复数对象。
 */
function validateValue(meta, key, value, enValue) {
  const errors = []
  const warnings = []
  const keyParams = placeholders(key)
  const hasCount = keyParams.has('n') || keyParams.has('count') || EXTRA_COUNT_KEYS.has(key)
  let forms = []

  if (typeof value === 'string') {
    if (!value.trim()) errors.push('译文为空')
    if (hasCount) {
      if (meta.plural === 'object') {
        errors.push(`该语言计数词条要写成复数对象 { ${pluralCategories(meta).join(', ')} }`)
        forms = [value]
      } else if (meta.plural === 'pipe') {
        const parts = value.split('|')
        if (parts.length > 2) errors.push('复数竖线最多只能有两段')
        forms = parts.length === 2 ? parts : [value]
      } else {
        if (value.includes('|')) errors.push('该语言不需要复数竖线，直接写普通字符串')
        forms = [value]
      }
    } else {
      forms = [value]
    }
  } else if (value && typeof value === 'object' && !Array.isArray(value)) {
    if (meta.plural === 'none') errors.push('该语言不需要复数对象')
    if (!hasCount) warnings.push('非计数词条使用了复数对象（只会取 other）')
    const cats = new Set(pluralCategories(meta))
    const keys = Object.keys(value)
    if (!keys.includes('other')) errors.push('复数对象缺少 other')
    for (const cat of keys) {
      if (!cats.has(cat)) errors.push(`未知的复数类别 "${cat}"（${meta.code} 允许：${[...cats].join(', ')}）`)
      if (typeof value[cat] !== 'string' || !value[cat].trim()) errors.push(`复数类别 ${cat} 不是非空字符串`)
      else forms.push(value[cat])
    }
    if (meta.plural === 'object' && hasCount) {
      for (const cat of cats) {
        if (typeof value[cat] !== 'string') errors.push(`缺少复数类别 ${cat}（${meta.code} 需要：${[...cats].join(', ')}）`)
      }
    }
  } else {
    errors.push('译文必须是字符串或复数对象')
  }

  for (const form of forms) {
    const fp = placeholders(form)
    for (const p of keyParams) if (!fp.has(p)) errors.push(`缺少占位符 {${p}}`)
    for (const p of fp) if (!keyParams.has(p)) errors.push(`多出占位符 {${p}}`)
    if (meta.cjk) {
      if (meta.code === 'zh-TW' && SIMPLIFIED_IN_TRAD.test(form)) {
        const ch = form.match(SIMPLIFIED_IN_TRAD)[0]
        warnings.push(`疑似简体字「${ch}」`)
      }
      if (meta.code === 'ja' && SIMPLIFIED_IN_JA.test(form)) {
        const ch = form.match(SIMPLIFIED_IN_JA)[0]
        warnings.push(`疑似简体中文用字「${ch}」`)
      }
    } else {
      if (CJK.test(form)) errors.push('译文里还有中日韩汉字')
      if (FULLWIDTH_PUNCT.test(form)) warnings.push('使用了全角标点')
    }
  }
  return { errors, warnings }
}

async function loadModules(dir, files, label) {
  const modules = {}
  const issues = []
  for (const file of files) {
    try {
      const src = await readFile(join(dir, file), 'utf8')
      modules[file] = parseModule(src, `${label}/${file}`)
    } catch (e) {
      modules[file] = {}
      issues.push({ file, kind: e.code === 'ENOENT' ? 'file-missing' : 'parse', msg: e.code === 'ENOENT' ? '缺少领域文件' : `解析失败：${e.message}` })
    }
  }
  return { modules, issues }
}

/**
 * 检查一种语言，返回 { errors:[{file,key,kind,msg}], warnings:[...], stats }
 */
function checkLocale(meta, enModules, files, localeModules, loadIssues, usedKeys) {
  const errors = []
  const warnings = [...loadIssues.map((i) => ({ file: i.file, key: '', kind: i.kind, msg: i.msg }))]
  const merged = new Map()

  for (const file of files) {
    const enObj = enModules[file] || {}
    const locObj = localeModules[file] || {}
    const enKeys = new Set(Object.keys(enObj))
    const locKeys = new Set(Object.keys(locObj))

    if (meta.code !== 'en') {
      for (const key of enKeys) if (!locKeys.has(key)) errors.push({ file, key, kind: 'missing', msg: '缺少词条' })
      for (const key of locKeys) if (!enKeys.has(key)) errors.push({ file, key, kind: 'extra', msg: '多出 en 没有的词条' })
    }

    for (const [key, value] of Object.entries(locObj)) {
      const enValue = enObj[key]
      const res = validateValue(meta, key, value, enValue)
      for (const msg of res.errors) errors.push({ file, key, kind: 'value', msg })
      for (const msg of res.warnings) warnings.push({ file, key, kind: 'warn', msg })
      if (merged.has(key)) {
        const prev = merged.get(key)
        if (!sameJson(prev.value, value)) {
          errors.push({ file, key, kind: 'conflict', msg: `与 ${prev.file} 的译文不一致` })
        }
      } else {
        merged.set(key, { value, file })
      }
    }
  }

  // 统计：与中文原文相同 / 与英文相同（只提示，不判错）
  let sameKey = 0
  let sameEn = 0
  const enMerged = new Map()
  for (const file of files) for (const [k, v] of Object.entries(enModules[file] || {})) if (!enMerged.has(k)) enMerged.set(k, v)
  for (const [key, { value }] of merged) {
    const forms = typeof value === 'string' ? [value] : Object.values(value)
    if (meta.code !== 'zh-TW' && forms.some((f) => f === key)) sameKey++
    if (meta.code !== 'en' && enMerged.has(key)) {
      const ev = enMerged.get(key)
      if (JSON.stringify(value) === JSON.stringify(ev)) sameEn++
    }
  }

  return { errors, warnings, merged, stats: { entries: merged.size, sameKey, sameEn } }
}

/* -------------------------------------------------------------------- CLI 分支 */

// 调试单个文件：node scripts/i18n-check.mjs --dump <相对路径>
const dumpIndex = ARGV.indexOf('--dump')
if (dumpIndex !== -1) {
  const target = normalize(ARGV[dumpIndex + 1] || '')
  const text = await readFile(join(ROOT, target), 'utf8')
  const scanner = new Scanner(text)
  const ignored = new Set()
  text.split('\n').forEach((line, idx) => {
    if (line.includes('i18n-ignore')) ignored.add(idx + 1)
  })
  const styleRe = /<style[^>]*>[\s\S]*?<\/style>/g
  let sm
  while ((sm = styleRe.exec(text))) scanner.blank(sm.index, sm.index + sm[0].length)
  const range = templateRange(text)
  console.log('templateRange =', range)
  if (range) scanner.scanTemplate(range[0], range[1])
  scanner.scanCode(0, text.length)
  const { keys, violations } = scanner.finish(ignored)
  console.log(`keys ${keys.length}, violations ${violations.length}`)
  const lines = text.split('\n')
  for (const v of violations.slice(0, 25)) {
    const masked = scanner.masked.join('').split('\n')[v.line - 1] || ''
    console.log(`\n--- 行 ${v.line}`)
    console.log('原文: ' + (lines[v.line - 1] || '').slice(0, 160))
    console.log('掩码: ' + masked.slice(0, 160))
  }
  process.exit(0)
}

if (LANG_ARG && !LOCALES.some((l) => l.code === LANG_ARG) && LANG_ARG !== 'zh') {
  console.error(`未知语言 "${LANG_ARG}"。可用：zh(源语言) / ${LOCALES.map((l) => l.code).join(' / ')}`)
  process.exit(2)
}

/* ------------------------------------------------------------ 扫描源码并收集 key */

const files = []
for (const dir of SCAN_DIRS) await walk(dir, files)
files.push(...SCAN_FILES)
const scanned = files.map(normalize).filter((f) => !SKIP_FILES.has(f))

const used = new Map()
const violations = []

for (const rel of scanned) {
  let text
  try {
    text = await readFile(join(ROOT, rel), 'utf8')
  } catch {
    continue
  }
  const { keys, violations: bad } = analyze(text)
  for (const k of keys) {
    if (!used.has(k.key)) used.set(k.key, [])
    used.get(k.key).push({ file: rel, line: k.line, dynamic: k.dynamic })
  }
  for (const v of bad) violations.push({ file: rel, ...v })
}

const dynamic = []
for (const [key, places] of used) {
  if (places.some((p) => p.dynamic)) dynamic.push({ key, file: places[0].file, line: places[0].line })
}

/* --------------------------------------------------------------- 加载全部语言词典 */

const enFiles = (await readdir(EN_DIR)).filter((f) => f.endsWith('.js') && f !== 'index.js').sort()
const enLoaded = await loadModules(EN_DIR, enFiles, 'en')
const enModules = enLoaded.modules

/** @type {Map<string, object>} */
const results = new Map()
for (const meta of LOCALES) {
  if (meta.code === 'zh') continue
  if (meta.code === 'en') {
    results.set('en', checkLocale(meta, enModules, enFiles, enModules, enLoaded.issues, new Set(used.keys())))
    continue
  }
  const dir = join(I18N_DIR, meta.code)
  let dirFiles = []
  try {
    dirFiles = (await readdir(dir)).filter((f) => f.endsWith('.js') && f !== 'index.js')
  } catch {
    /* 目录缺失：按空文件处理 */
  }
  // 多出来的领域文件也报出来（拼错文件名 / 遗留文件）
  const extras = dirFiles.filter((f) => !enFiles.includes(f))
  const loaded = await loadModules(dir, enFiles, meta.code)
  for (const extra of extras) {
    loaded.issues.push({ file: extra, kind: 'extra-file', msg: '多出 en 没有的领域文件' })
  }
  results.set(meta.code, checkLocale(meta, enModules, enFiles, loaded.modules, loaded.issues, new Set(used.keys())))
}

const enResult = results.get('en')
const enMerged = enResult.merged
const missingEn = []
for (const [key, places] of used) {
  if (key.includes('${')) continue
  if (!enMerged.has(key)) missingEn.push({ key, file: places[0].file, line: places[0].line })
}
const unused = []
for (const [key, meta] of enMerged) if (!used.has(key)) unused.push({ key, file: meta.file })

/* ----------------------------------------------------------------------- 输出 */

const show = (list, limit = 60) => (ALL ? list : list.slice(0, limit))
const kindLabel = {
  missing: '缺词条',
  extra: '多词条',
  value: '译文',
  conflict: '冲突',
  parse: '语法',
  'file-missing': '缺文件',
  'extra-file': '多文件',
  warn: '提示'
}

function printDetails(code, result, limit = 80) {
  const errors = result.errors
  if (!errors.length) return
  const shown = show(errors, limit)
  for (const e of shown) {
    const where = e.file ? `${e.file}` : ''
    const key = e.key ? `「${e.key}」` : ''
    console.log(`   [${kindLabel[e.kind] || e.kind}] ${where} ${key} — ${e.msg}`)
  }
  if (!ALL && errors.length > shown.length) {
    console.log(`   … 还有 ${errors.length - shown.length} 条（加 --all 看全部）`)
  }
}

function summarize(code, result) {
  const counts = {}
  for (const e of result.errors) counts[e.kind] = (counts[e.kind] || 0) + 1
  const parts = []
  for (const kind of ['file-missing', 'missing', 'extra', 'value', 'conflict', 'parse', 'extra-file']) {
    if (counts[kind]) parts.push(`${kindLabel[kind]} ${counts[kind]}`)
  }
  const warnKinds = {}
  for (const w of result.warnings) warnKinds[w.kind] = (warnKinds[w.kind] || 0) + 1
  const warnText = result.warnings.length ? `，提示 ${result.warnings.length}` : ''
  const sameText = `，同原文 ${result.stats.sameKey}，同英文 ${result.stats.sameEn}`
  const tail = parts.length ? `（${parts.join(' / ')}${warnText}${sameText}）` : `（${result.stats.entries} 条${warnText}${sameText}）`
  return `${counts && result.errors.length ? '✗' : '✓'} ${code.padEnd(6)} ${tail}`
}

console.log(`扫描 ${scanned.length} 个文件，t() 文案 ${used.size} 条，英文词条 ${enMerged.size} 条，支持语言 ${LOCALES.length} 种。`)

if (LANG_ARG) {
  if (LANG_ARG === 'zh') {
    console.log('\n简体中文是源语言：源码里的中文原文直接显示，没有词典。改用其他语言代码，或去掉 --lang 检查全部。')
    process.exit(0)
  }
  const meta = LOCALES.find((l) => l.code === LANG_ARG)
  const result = results.get(meta.code)
  console.log(`\n${meta.label}（${meta.code}）：${result.errors.length} 条错误，${result.warnings.length} 条提示`)
  console.log(`   词条 ${result.stats.entries} 条；与中文原文相同 ${result.stats.sameKey} 条；与英文相同 ${result.stats.sameEn} 条`)
  const kinds = {}
  for (const e of result.errors) kinds[e.kind] = (kinds[e.kind] || 0) + 1
  const kindText = Object.entries(kinds).map(([k, n]) => `${kindLabel[k] || k} ${n}`).join('，')
  if (kindText) console.log(`   错误分类：${kindText}`)
  if (result.errors.length) printDetails(meta.code, result, ALL ? Infinity : 100)
  const warnSamples = result.warnings.slice(0, ALL ? result.warnings.length : 30)
  if (result.warnings.length) {
    console.log(`\n提示（${result.warnings.length} 条，不计入失败）：`)
    for (const w of warnSamples) {
      console.log(`   ${w.file}${w.key ? ` 「${w.key.slice(0, 60)}」` : ''} — ${w.msg}`)
    }
    if (!ALL && result.warnings.length > warnSamples.length) {
      console.log(`   … 还有 ${result.warnings.length - warnSamples.length} 条提示（加 --all 看全部）`)
    }
  }
  // 源码层面（en 缺词、未迁移中文等）仍一并报出
  if (dynamic.length) {
    console.log(`\n✗ 动态拼接的 t()（运行时查不到字典，改成 {参数}）: ${dynamic.length} 条`)
    for (const d of show(dynamic)) console.log(`   ${d.file}:${d.line}  ${d.key}`)
  }
  if (missingEn.length) {
    console.log(`\n✗ 缺英文词条: ${missingEn.length} 条`)
    for (const m of show(missingEn)) console.log(`   ${m.file}:${m.line}  「${m.key}」`)
  }
  if (violations.length) {
    console.log(`\n✗ 仍未走 t() 的中文: ${violations.length} 处`)
    for (const v of show(violations)) console.log(`   ${v.file}:${v.line}  ${v.text}`)
  }
  const fail = result.errors.length + dynamic.length + missingEn.length + violations.length
  console.log(fail ? `\n共 ${fail} 个问题需要修。` : `\n✓ ${meta.label}（${meta.code}）文案检查通过`)
  process.exit(fail ? 1 : 0)
}

console.log('\n源码：')
let sourceFail = 0
if (dynamic.length) {
  sourceFail += dynamic.length
  console.log(`✗ 动态拼接的 t(): ${dynamic.length} 条`)
  for (const d of show(dynamic)) console.log(`   ${d.file}:${d.line}  ${d.key}`)
}
if (missingEn.length) {
  sourceFail += missingEn.length
  console.log(`✗ 缺英文词条: ${missingEn.length} 条`)
  for (const m of show(missingEn)) console.log(`   ${m.file}:${m.line}  「${m.key}」`)
}
if (violations.length) {
  sourceFail += violations.length
  console.log(`✗ 仍未走 t() 的中文: ${violations.length} 处`)
  for (const v of show(violations)) console.log(`   ${v.file}:${v.line}  ${v.text}`)
}
if (!sourceFail) console.log('✓ t() 文案全部进了英文词典，源码里没有遗漏的中文。')

console.log('\n词典：')
const failingLocales = []
for (const meta of LOCALES) {
  if (meta.code === 'zh') {
    console.log('✓ zh     源语言（中文原文即界面文字）')
    continue
  }
  const result = results.get(meta.code)
  console.log(summarize(meta.code, result))
  if (result.errors.length) {
    failingLocales.push(meta.code)
    printDetails(meta.code, result, 4)
  }
}

if (unused.length) {
  console.log(`\n⚠ 英文词典里没被扫到的词条: ${unused.length} 条（部分是通过 t(变量) 动态使用的，见 docs/i18n-guide.md）`)
  for (const u of show(unused, 20)) console.log(`   「${u.key}」 来自 en/${u.file}`)
}

if (enResult.errors.length) {
  console.log(`\n英文词典自身有 ${enResult.errors.length} 条问题。`)
}
if (failingLocales.length) {
  console.log(`\n✗ ${failingLocales.length} 种语言未通过：${failingLocales.join(', ')}。用 --lang <代码> --all 查看明细。`)
}

const totalFail = sourceFail + (enResult.errors.length ? enResult.errors.length : 0) + failingLocales.length
if (!totalFail) {
  console.log(`\n✓ 全部 ${LOCALES.length} 种语言文案检查通过`)
  process.exit(0)
}
console.log('\n✗ 文案检查未通过。')
process.exit(1)
