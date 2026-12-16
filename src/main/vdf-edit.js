/**
 * VDF 的行级编辑 + 新脚本生成。
 *
 * 为什么不做「解析成对象再序列化」：那会把文件里的注释和排版全部抹掉，
 * 而这些 vdf 的注释本身就是文档（每条排除规则为什么存在都写在里面）。
 * 所以读取用 vdf.js 的解析器，写回一律走这里的定点行替换。
 */

import { t } from './i18n.js'

/* ------------------------------------------------------------------ *
 *  工具
 * ------------------------------------------------------------------ */

function escapeRe(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * VDF 字符串字面量。反斜杠原样保留（Valve 自己的路径就是单/双反斜杠），
 * 但 Valve 的引号字符串不支持转义引号 —— 值里真出现双引号只能换成单引号，
 * 否则会把字符串提前截断，连带把后面的字段也弄坏。
 */
function q(s) {
  return `"${String(s ?? '').replace(/"/g, "'")}"`
}

function eolOf(text) {
  return text.includes('\r\n') ? '\r\n' : '\n'
}

/** 根块开头 `{` 的位置：跳过整行注释，避免注释里的 `{` 被当成根块 */
function findRootOpen(text) {
  let offset = 0
  for (const line of String(text).split('\n')) {
    if (!line.trimStart().startsWith('//')) {
      const brace = line.indexOf('{')
      if (brace >= 0) return offset + brace
    }
    offset += line.length + 1
  }
  return -1
}

/* ------------------------------------------------------------------ *
 *  改单个字段
 *  已有活动行 -> 替换值
 *  只有被注释掉的行 -> 取消注释并写入（值为空时保持注释）
 *  都没有 -> 插到根块第一行之后
 * ------------------------------------------------------------------ */

export function setField(text, key, value) {
  const original = text
  const eol = eolOf(text)
  const k = escapeRe(key)
  // 行尾允许注释；值里不允许换行或双引号（Valve 本身也不支持转义引号）
  const activeRe = new RegExp(
    `^([ \\t]*)"${k}"([ \\t]+)"[^"\\r\\n]*"[ \\t]*(?://[^\\r\\n]*)?(\\r?)$`,
    'im'
  )
  const commentRe = new RegExp(
    `^([ \\t]*)(//[ \\t]*)"${k}"([ \\t]+)(?:"[^"\\r\\n]*")?([ \\t]*(?://[^\\r\\n]*)?)(\\r?)$`,
    'im'
  )

  const hasValue = value !== '' && value != null
  let out = text
  let mode = 'unchanged'

  if (activeRe.test(out)) {
    if (hasValue) {
      out = out.replace(activeRe, (...m) => {
        const comment = /\/\/[^\r\n]*/.exec(m[0])
        const cr = m[0].endsWith('\r') ? '\r' : ''
        return `${m[1]}${q(key)}${m[2]}${q(value)}${comment ? ' ' + comment[0] : ''}${cr}`
      })
      mode = 'updated'
    } else {
      // 置空 = 删除这行，不生成注释，也不留下 "SetLive" "" 这种半吊子状态
      const removeActiveRe = new RegExp(
        `^[ \\t]*"${k}"[ \\t]+"[^"\\r\\n]*"[ \\t]*(?://[^\\r\\n]*)?\\r?\\n?`,
        'im'
      )
      out = out.replace(removeActiveRe, '')
      mode = 'removed'
    }
  } else if (commentRe.test(out)) {
    out = out.replace(commentRe, (...m) =>
      hasValue
        ? `${m[1]}${q(key)}${m[3]}${q(value)}${m[4]}${m[5]}`
        : `${m[1]}${m[2]}${q(key)}${m[3]}""${m[4]}${m[5]}`
    )
    mode = hasValue ? 'uncommented' : 'unchanged'
  } else if (hasValue) {
    const idx = findRootOpen(out)
    if (idx === -1) return { text: original, changed: false, mode: 'no-root-block' }
    const nl = out.indexOf('\n', idx)
    const at = nl === -1 ? out.length : nl + 1
    out = `${out.slice(0, at)}\t${q(key)}\t\t${q(value)}${eol}${out.slice(at)}`
    mode = 'inserted'
  }

  return { text: out, changed: out !== original, mode }
}

/* ------------------------------------------------------------------ *
 *  改一组同名 key（FileExclusion 这种会重复出现的）
 *  整组替换；一个都没有时插到根块收尾大括号之前
 * ------------------------------------------------------------------ */

export function setList(text, key, values) {
  const original = text
  const eol = eolOf(text)
  const re = new RegExp(
    `^[ \\t]*"${escapeRe(key)}"[ \\t]+"[^"\\r\\n]*"[ \\t]*(?://[^\\r\\n]*)?(?:\\r?\\n|$)`,
    'gim'
  )
  const matches = [...text.matchAll(re)]
  const rendered = values.map((v) => `\t${q(key)}\t${q(v)}${eol}`).join('')

  let out
  if (matches.length) {
    // 只替换/删除匹配到的行本身，夹在中间的其它键和注释原样保留
    out = text
    for (let i = matches.length - 1; i >= 0; i--) {
      const m = matches[i]
      const start = m.index
      const end = start + m[0].length
      out = out.slice(0, start) + (i === 0 ? rendered : '') + out.slice(end)
    }
  } else if (values.length) {
    const close = text.lastIndexOf('}')
    if (close === -1) return { text: original, changed: false, mode: 'no-root-block' }
    const nl = text.lastIndexOf('\n', close)
    const at = nl === -1 ? close : nl + 1
    out = `${text.slice(0, at)}${rendered}${text.slice(at)}`
  } else {
    return { text: original, changed: false, mode: 'nothing-to-do' }
  }

  return { text: out, changed: out !== original, mode: matches.length ? 'replaced' : 'inserted' }
}

/** 删掉某个 key 的所有行 */
export function removeField(text, key) {
  const re = new RegExp(`^[ \\t]*"${escapeRe(key)}"[ \\t]+"[^"]*"[ \\t]*\\r?\\n?`, 'gim')
  const out = text.replace(re, '')
  return { text: out, changed: out !== text }
}

/** 往某个块的 { 之后插一行 */
export function insertIntoBlock(text, blockKey, line) {
  // 键和 `{` 之间的空白可能是换行 —— Valve 模板、renderAppVdf、手写脚本
  // 都是 "Depots" 换行再 `{`。只允许 [ \t] 的话这里永远匹配不到，
  // 表现就是「app 脚本里找不到 Depots 块」，加 Depot 直接失败。
  const re = new RegExp(`"${escapeRe(blockKey)}"[ \\t\\r\\n]*\\{`, 'i')
  const m = re.exec(text)
  if (!m) return { text, changed: false, mode: 'no-block' }
  let at = m.index + m[0].length
  const nl = text.indexOf('\n', at)
  let insertAt = nl === -1 ? text.length : nl + 1

  // 跳过块开头的说明性注释，让新条目排在注释后面而不是插到注释上面
  for (;;) {
    const rest = text.slice(insertAt)
    const cm = /^[ \t]*\/\/[^\n]*\r?\n/.exec(rest)
    if (!cm) break
    insertAt += cm[0].length
  }

  return {
    text: text.slice(0, insertAt) + line + '\n' + text.slice(insertAt),
    changed: true,
    mode: 'inserted'
  }
}

/** 删掉某个块里的某一行（按行内容精确匹配） */
export function removeLine(text, line) {
  const out = text.replace(
    new RegExp(`^[ \\t]*${escapeRe(line)}[ \\t]*\\r?\\n?`, 'm'),
    ''
  )
  return { text: out, changed: out !== text }
}

/* ------------------------------------------------------------------ *
 *  默认排除规则（新建 depot 时预填）
 * ------------------------------------------------------------------ */

export const DEFAULT_EXCLUSIONS = [
  '*.pdb',
  '*.log',
  '*.ps1',
  '*.bat',
  '*.cmd',
  'logs\\*',
  'tools\\*',
  'steam_appid.txt',
  '*BurstDebugInformation_DoNotShip\\*'
]

/** 根据平台给一份更贴合的默认排除列表 */
export function defaultExclusionsFor(platform = '') {
  const p = String(platform).toLowerCase()
  const base = [...DEFAULT_EXCLUSIONS]
  if (p.includes('macos') || p.includes('osx')) base.push('*.dSYM\\*', '*.sym')
  if (p.includes('linux')) base.push('*.debug', '*.sym')
  return base
}

/* ------------------------------------------------------------------ *
 *  平台
 * ------------------------------------------------------------------ */

export const PLATFORMS = [
  { id: 'win64', label: 'Windows 64', suffix: 'win64', steaminstall: 'windows' },
  { id: 'win32', label: 'Windows 32', suffix: 'win32', steaminstall: 'windows' },
  { id: 'macos', label: 'macOS', suffix: 'macos', steaminstall: 'macos' },
  { id: 'linux', label: 'Linux', suffix: 'linux', steaminstall: 'linux' },
  { id: 'linuxarm64', label: 'Linux ARM64', suffix: 'linuxarm64', steaminstall: 'linux' }
]

export function platformById(id) {
  return PLATFORMS.find((p) => p.id === id) || PLATFORMS[0]
}

/* ------------------------------------------------------------------ *
 *  Steamworks 新建 Depot 要填的字段（后台的 Depot 配置页就是这几项）
 *  名称 / DepotID / 语言 / 操作系统 / 架构
 *  本地 vdf 只需要 DepotID + ContentRoot，其余几项存 settings.depotMeta
 * ------------------------------------------------------------------ */

export const DEPOT_OS = [
  { id: 'windows', label: 'Windows' },
  { id: 'macos', label: 'macOS' },
  { id: 'linux', label: 'Linux' }
]

export const DEPOT_ARCH = [
  { id: '64', label: '64 位' }, // i18n-ignore
  { id: '32', label: '32 位' }, // i18n-ignore
  { id: 'arm64', label: 'ARM64' }
]

/**
 * 每个操作系统实际存在的架构。
 * 不该出现的选择就不列出来 —— 选了 Windows 还给人看 ARM64、选了 macOS 还给人看 32 位，
 * 只会让人以为是自己漏了什么。
 */
export const DEPOT_ARCH_BY_OS = {
  windows: ['64', '32'],
  macos: ['64'],
  linux: ['64', 'arm64']
}

/** 某个操作系统下能选的架构（永远至少有一个） */
export function depotArchsFor(os) {
  const ids = DEPOT_ARCH_BY_OS[os] || ['64']
  const list = DEPOT_ARCH.filter((a) => ids.includes(a.id))
  return list.length ? list : [DEPOT_ARCH[0]]
}

/** 后台常用的语言项，够覆盖绝大多数情况 */
export const DEPOT_LANGUAGES = [
  { id: 'all', label: '所有语言' }, // i18n-ignore
  { id: 'schinese', label: '简体中文' }, // i18n-ignore
  { id: 'tchinese', label: '繁体中文' }, // i18n-ignore
  { id: 'english', label: '英语' }, // i18n-ignore
  { id: 'japanese', label: '日语' }, // i18n-ignore
  { id: 'koreana', label: '韩语' }, // i18n-ignore
  { id: 'russian', label: '俄语' }, // i18n-ignore
  { id: 'french', label: '法语' }, // i18n-ignore
  { id: 'german', label: '德语' }, // i18n-ignore
  { id: 'spanish', label: '西班牙语' }, // i18n-ignore
  { id: 'portuguese', label: '葡萄牙语' }, // i18n-ignore
  { id: 'italian', label: '意大利语' } // i18n-ignore
]

/** (系统, 架构) -> 内部平台 id */
export function platformFromOsArch(os, arch) {
  const o = String(os || '').toLowerCase()
  const a = String(arch || '').toLowerCase()
  if (o === 'windows') return a === '32' ? 'win32' : 'win64'
  if (o === 'macos' || o === 'osx') return 'macos'
  if (o === 'linux') return a === 'arm64' ? 'linuxarm64' : 'linux'
  return null
}

/** 内部平台 id -> { os, arch } */
export function osArchFromPlatform(id) {
  const p = String(id || '').toLowerCase()
  if (p === 'win32') return { os: 'windows', arch: '32' }
  if (p === 'win64') return { os: 'windows', arch: '64' }
  if (p === 'macos') return { os: 'macos', arch: '64' }
  if (p === 'linux') return { os: 'linux', arch: '64' }
  if (p === 'linuxarm64') return { os: 'linux', arch: 'arm64' }
  return { os: '', arch: '' }
}

export function languageLabel(id) {
  // 语言表在模块加载时就定好了，label 保持中文，这里查到之后再按当前语言取
  const hit = DEPOT_LANGUAGES.find((l) => l.id === id)
  return hit ? t(hit.label) : id || t('所有语言')
}

/** 从 depot 文件名后缀猜平台 */
export function guessPlatform(fileName = '') {
  const n = String(fileName).toLowerCase()
  if (n.includes('linuxarm64')) return 'linuxarm64'
  if (n.includes('linux')) return 'linux'
  if (n.includes('macos') || n.includes('osx')) return 'macos'
  if (n.includes('win32')) return 'win32'
  if (n.includes('win64') || n.includes('windows')) return 'win64'
  return null
}

/* ------------------------------------------------------------------ *
 *  生成新脚本
 * ------------------------------------------------------------------ */

/**
 * 重写 app vdf 里那两段「随 Depot 数量变化」的说明文字。
 *
 * 它们是我自己生成的注释，但注释不会自己更新 —— 用户删掉一个 Depot 之后，
 * 文件头还写着「这个 App 管 3 个 Depot」，Depots 块里却只剩 1 条；
 * 多 Depot 时代那句「所以这里不设 App 层默认值」也会和上面真写着的
 * ContentRoot 自相矛盾。改完 depot 列表必须重新刷一遍。
 */
// i18n：这些说明会被写进 vdf 文件、也要按中文匹配删除，跟界面语言无关，本节含中文的行都标了 i18n-ignore
const NOTE_HEADER_RE = /^\/\/  这个 App 管 .*\r?\n(?:^\/\/  一次 run_app_build .*\r?\n)?/gm // i18n-ignore

// 体注换过写法，两代都要能删掉 —— 只删当代的话，旧的那行会永远留在文件里，
// 而且每保存一次就多叠一行。
const NOTE_BODY_RES = [
  /^[ \t]*\/\/ 这个 App (?:有多个|只有一个) Depot[^\n]*\r?\n(?:[ \t]*\/\/[^\n]*\r?\n)?/gm, // i18n-ignore
  /^[ \t]*\/\/ 这里的 ContentRoot[^\n]*\r?\n(?:[ \t]*\/\/ 每个 Depot 在各自的脚本里用[^\n]*\r?\n)?/gm // i18n-ignore
]

/* ------------------------------------------------------------------ *
 *  FileProperties / userconfig
 *  标记「玩家运行时会改的文件」（存档、进度、设置）。Steam 更新时不会用
 *  新构建里的版本覆盖玩家本地那份 —— 不标的话玩家一更新进度就回档。
 * ------------------------------------------------------------------ */

const UC_COMMENT = /^[ \t]*\/\/ --- 玩家运行时会改的文件[^\n]*\r?\n/gm // i18n-ignore
// 注意 key 和 { 之间要允许换行 —— 我们自己生成的就是分两行的
const FP_BLOCK = /[ \t]*"FileProperties"\s*\{[^}]*\}[ \t]*\r?\n?/gi

/** 从 depot 脚本里读出打了 userconfig 的 LocalPath 列表 */
export function readUserConfig(text = '') {
  const out = []
  for (const m of String(text).matchAll(FP_BLOCK)) {
    const body = m[0]
    if (!/userconfig/i.test(body)) continue
    const lm = /"LocalPath"[ \t]+"([^"]*)"/i.exec(body)
    if (lm && lm[1].trim()) out.push(lm[1])
  }
  return out
}

/** 整组替换 depot 脚本里的 userconfig 块；空数组 = 全部删掉 */
export function setUserConfig(text, list = []) {
  const original = text
  const uc = (Array.isArray(list) ? list : []).map((s) => String(s ?? '').trim()).filter(Boolean)

  // 先清掉旧的（连同我们自己写的那行分组注释）
  let out = text.replace(UC_COMMENT, '')
  // 只删带 userconfig 的块；用户手写的其它 FileProperties 原样留着
  out = out.replace(FP_BLOCK, (m) => (/userconfig/i.test(m) ? '' : m))

  if (uc.length) {
    const block =
      '\n' +
      uc
        .map(
          (p) =>
            `\t"FileProperties"\n\t{\n\t\t"LocalPath"\t${q(p)}\n\t\t"Attributes"\t"userconfig"\n\t}\n`
        )
        .join('\n')
    const fm = /"FileMapping"[ \t]*\{[^}]*\}[ \t]*\r?\n/i.exec(out)
    if (fm) {
      const at = fm.index + fm[0].length
      out = out.slice(0, at) + block + out.slice(at)
    } else {
      const dm = /^([ \t]*"DepotID"[^\n]*\r?\n)/m.exec(out)
      if (!dm) return { text: original, changed: false, mode: 'no-anchor' }
      out = out.slice(0, dm.index + dm[0].length) + block + out.slice(dm.index + dm[0].length)
    }
  }

  out = out.replace(/\n{3,}/g, '\n\n')
  return { text: out, changed: out !== original, mode: uc.length ? 'replaced' : 'cleared' }
}

export function refreshAppNotes(text, { depotCount = 0, platforms = [] } = {}) {
  // 不再向 VDF 生成注释：只清掉旧版本生成过的说明文字，保留用户自己的注释。
  let out = text.replace(NOTE_HEADER_RE, '')
  for (const re of NOTE_BODY_RES) out = out.replace(re, '')
  return out.replace(/\n{3,}/g, '\n\n')
}

export function renderAppVdf({
  appId,
  name = '',
  desc = '',
  contentRoot = '',
  buildOutput = '',
  setLive = '',
  verbose = false,
  local = '',
  depots = []
}) {
  const depotLines = depots
    .map((d) => `\t\t${q(d.id)}\t${q(d.file)}`)
    .join('\n')

  const lines = [
    '"AppBuild"',
    '{',
    `\t"AppID"\t\t\t${q(appId)}`,
    `\t"Desc"\t\t\t${q(desc)}`,
    `\t"verbose"\t\t${q(verbose ? '1' : '0')}`,
    `\t"preview"\t\t"0"`,
    `\t"ContentRoot"\t${q(contentRoot)}`,
    `\t"BuildOutput"\t${q(buildOutput)}`
  ]
  if (setLive) lines.push(`\t"SetLive"\t\t${q(setLive)}`)
  if (local) lines.push(`\t"Local"\t\t${q(local)}`)
  lines.push('', '\t"Depots"', '\t{')
  if (depotLines) lines.push(depotLines)
  lines.push('\t}', '}')
  return lines.join('\n') + '\n'
}

export function renderDepotVdf({
  depotId,
  playerName = '',
  platform = 'win64',
  contentRoot = '',
  exclusions = DEFAULT_EXCLUSIONS,
  userConfig = []
}) {
  const uc = userConfig.map((s) => String(s ?? '').trim()).filter(Boolean)
  const lines = [
    '"DepotBuildConfig"',
    '{',
    `\t"DepotID"\t\t${q(depotId)}`,
    '',
    `\t"contentroot"\t${q(contentRoot)}`,
    '',
    '\t"FileMapping"',
    '\t{',
    '\t\t"LocalPath"\t\t"*"',
    '\t\t"DepotPath"\t\t"."',
    '\t\t"recursive"\t\t"1"',
    '\t}'
  ]
  for (const p of uc) {
    lines.push(
      '',
      '\t"FileProperties"',
      '\t{',
      `\t\t"LocalPath"\t${q(p)}`,
      '\t\t"Attributes"\t"userconfig"',
      '\t}'
    )
  }
  if (exclusions.length) {
    lines.push('')
    for (const e of exclusions) lines.push(`\t"FileExclusion"\t${q(e)}`)
  }
  lines.push('}')
  return lines.join('\n') + '\n'
}
