import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  parseVdf,
  get,
  getString,
  getAllStrings,
  getBlock,
  pairs
} from '../src/main/vdf.js'
import {
  setField,
  setList,
  removeField,
  insertIntoBlock,
  removeLine,
  PLATFORMS,
  platformById,
  DEPOT_OS,
  DEPOT_ARCH,
  DEPOT_ARCH_BY_OS,
  DEPOT_LANGUAGES,
  depotArchsFor,
  platformFromOsArch,
  osArchFromPlatform,
  guessPlatform,
  readUserConfig,
  setUserConfig,
  refreshAppNotes,
  renderAppVdf,
  renderDepotVdf
} from '../src/main/vdf-edit.js'

const APP_VDF = `"AppBuild"
{
	"AppID"			"100"
	"Desc"			"My Game"
	"verbose"		"1"
	"ContentRoot"	"D:\\Builds\\MyGame"
	"BuildOutput"	"D:\\Builds\\MyGame\\output"
	"SetLive"		"beta"

	"Depots"
	{
		"101"	"depot_101_win64.vdf"
		"103"	"depot_103_macos.vdf"
	}
}
`

test('parseVdf 解析根块并取字符串字段（键名大小写不敏感）', () => {
  const root = parseVdf(APP_VDF)
  assert.equal(getString(root, 'AppID'), '100')
  assert.equal(getString(root, 'appid'), '100')
  assert.equal(getString(root, 'ContentRoot'), 'D:\\Builds\\MyGame')
  assert.equal(getString(root, 'desc'), 'My Game')
  assert.equal(getString(root, 'missing', 'fallback'), 'fallback')
  assert.equal(get(root, 'missing'), undefined)
  assert.equal(getString(root, 'Depots', 'not-string'), 'not-string')
})

test('parseVdf 读取重复键、嵌套块与键值对', () => {
  const text = `"DepotBuildConfig"
{
	"DepotID"		"101"
	"FileExclusion"	"*.pdb"
	"FileExclusion"	"*.log"
	"FileMapping"
	{
		"LocalPath"		"*"
		"DepotPath"		"."
		"recursive"		"1"
	}
	"Extra"	"unused"
}
`
  const root = parseVdf(text)
  assert.equal(getString(root, 'DepotID'), '101')
  assert.deepEqual(getAllStrings(root, 'fileexclusion'), ['*.pdb', '*.log'])
  assert.deepEqual(getAllStrings(root, 'FileMapping'), [])
  const block = getBlock(root, 'FileMapping')
  assert.equal(getString(block, 'LocalPath'), '*')
  assert.deepEqual(pairs(block), [
    { key: 'LocalPath', value: '*' },
    { key: 'DepotPath', value: '.' },
    { key: 'recursive', value: '1' }
  ])
  assert.equal(getBlock(root, 'Extra'), undefined)
  assert.deepEqual(pairs(undefined), [])
  assert.deepEqual(pairs({ type: 'object', entries: [{ key: 'a', value: { type: 'object' } }] }), [])
})

test('parseVdf 忽略注释、容忍无引号 token 和反斜杠路径', () => {
  const text = `// leading comment
"AppBuild"
{
	// inline-ish comment line
	AppID 100
	"ContentRoot"	"\\\\NAS\\share\\game\\"
	"Empty" ""
}
`
  const root = parseVdf(text)
  assert.equal(getString(root, 'AppID'), '100')
  assert.equal(getString(root, 'ContentRoot'), '\\\\NAS\\share\\game\\')
  assert.equal(getString(root, 'Empty'), '')
})

test('parseVdf 对没有单一根键的文档返回整棵根节点', () => {
  const root = parseVdf('"A" "1"\n"B" "2"\n')
  assert.equal(getString(root, 'A'), '1')
  assert.equal(getString(root, 'B'), '2')
  assert.deepEqual(pairs(root), [
    { key: 'A', value: '1' },
    { key: 'B', value: '2' }
  ])
  assert.deepEqual(pairs(parseVdf('')), [])
  // 非对象节点安全返回空值
  assert.equal(getString(null, 'A', 'x'), 'x')
  assert.deepEqual(getAllStrings(undefined, 'A'), [])
  assert.equal(getBlock({ type: 'object', entries: [] }, 'A'), undefined)
})

test('setField 更新已有字段并保留行尾注释', () => {
  const text = '"AppBuild"\n{\n\t"AppID"\t\t"100" // keep\n\t"Desc"\t\t"old"\n}\n'
  const r = setField(text, 'AppID', '200')
  assert.equal(r.changed, true)
  assert.equal(r.mode, 'updated')
  assert.match(r.text, /^\t"AppID"\t\t"200" \/\/ keep$/m)
  assert.match(r.text, /^\t"Desc"\t\t"old"$/m)
  assert.equal(getString(parseVdf(r.text), 'AppID'), '200')
})

test('setField 值里出现双引号时换成单引号，避免截断 VDF 字符串', () => {
  const r = setField('"AppBuild"\n{\n\t"Desc"\t\t"old"\n}\n', 'Desc', 'a"b')
  assert.equal(r.changed, true)
  assert.match(r.text, /"Desc"\t\t"a'b"/)
  assert.equal(getString(parseVdf(r.text), 'Desc'), "a'b")
})

test('setField 尊重 CRLF 换行', () => {
  const crlf = '"AppBuild"\r\n{\r\n\t"AppID"\t\t"100"\r\n}\r\n'
  const r = setField(crlf, 'AppID', '200')
  assert.equal(r.text, '"AppBuild"\r\n{\r\n\t"AppID"\t\t"200"\r\n}\r\n')
  assert.equal(r.text.replace(/\r\n/g, '').includes('\n'), false)
})

test('setField 对已有字段传空值会删掉整行', () => {
  const text = '"AppBuild"\n{\n\t"SetLive"\t\t"beta"\n\t"AppID"\t"1"\n}\n'
  const r = setField(text, 'SetLive', '')
  assert.equal(r.changed, true)
  assert.equal(r.mode, 'removed')
  assert.equal(r.text.includes('SetLive'), false)
  assert.equal(getString(parseVdf(r.text), 'AppID'), '1')
})

test('setField 取消注释已有字段，值为空时保持注释', () => {
  const text = '"AppBuild"\n{\n\t// "SetLive" "beta" // note\n}\n'
  const on = setField(text, 'SetLive', 'prod')
  assert.equal(on.changed, true)
  assert.equal(on.mode, 'uncommented')
  assert.match(on.text, /^\t"SetLive" "prod" \/\/ note$/m)
  assert.equal(getString(parseVdf(on.text), 'SetLive'), 'prod')

  // 值为空时保持注释形态，但注释里的旧值会被清成 ""（仍然不是生效字段）
  const off = setField(text, 'SetLive', '')
  assert.equal(off.mode, 'unchanged')
  assert.equal(off.text, '"AppBuild"\n{\n\t// "SetLive" "" // note\n}\n')
  assert.equal(getString(parseVdf(off.text), 'SetLive'), '')
  // 已经是空值的注释行再写空值则完全不变
  const twice = setField(off.text, 'SetLive', '')
  assert.equal(twice.changed, false)
  assert.equal(twice.mode, 'unchanged')
  assert.equal(twice.text, off.text)
})

test('setField 缺失字段时插入到根块第一行之后', () => {
  const text = '"AppBuild"\n{\n\t"AppID"\t\t"100"\n}\n'
  const r = setField(text, 'Desc', 'Hello')
  assert.equal(r.changed, true)
  assert.equal(r.mode, 'inserted')
  assert.match(r.text, /"AppBuild"\n\{\n\t"Desc"\t\t"Hello"\n\t"AppID"\t\t"100"\n\}/)
  assert.equal(getString(parseVdf(r.text), 'Desc'), 'Hello')
})

test('setField 找不到根块时拒绝插入', () => {
  const text = '"AppID" "100"\n'
  const r = setField(text, 'Desc', 'Hello')
  assert.equal(r.changed, false)
  assert.equal(r.mode, 'no-root-block')
  assert.equal(r.text, text)
})

test('setList 整组替换重复键并保留其它行和注释', () => {
  const text =
    '"DepotBuildConfig"\n{\n\t"DepotID"\t"1"\n\t"FileExclusion"\t"*.pdb"\n\t// mid\n\t"FileExclusion"\t"*.log"\n}\n'
  const r = setList(text, 'FileExclusion', ['a', 'b'])
  assert.equal(r.changed, true)
  assert.equal(r.mode, 'replaced')
  assert.equal(r.text, '"DepotBuildConfig"\n{\n\t"DepotID"\t"1"\n\t"FileExclusion"\t"a"\n\t"FileExclusion"\t"b"\n\t// mid\n}\n')
  assert.deepEqual(getAllStrings(parseVdf(r.text), 'FileExclusion'), ['a', 'b'])
})

test('setList 传空数组删除全部匹配行，没匹配时不改动', () => {
  const text = '"DepotBuildConfig"\n{\n\t"DepotID"\t"1"\n\t"FileExclusion"\t"*.pdb"\n}\n'
  const cleared = setList(text, 'FileExclusion', [])
  assert.equal(cleared.changed, true)
  assert.equal(cleared.mode, 'replaced')
  assert.equal(cleared.text.includes('FileExclusion'), false)

  const noop = setList(cleared.text, 'FileExclusion', [])
  assert.equal(noop.changed, false)
  assert.equal(noop.mode, 'nothing-to-do')
  assert.equal(noop.text, cleared.text)
})

test('setList 无匹配且有新值时插入到根块收尾大括号之前', () => {
  const text = '"DepotBuildConfig"\n{\n\t"DepotID"\t"1"\n}\n'
  const r = setList(text, 'FileExclusion', ['logs\\*', '*.log'])
  assert.equal(r.changed, true)
  assert.equal(r.mode, 'inserted')
  assert.equal(r.text, '"DepotBuildConfig"\n{\n\t"DepotID"\t"1"\n\t"FileExclusion"\t"logs\\*"\n\t"FileExclusion"\t"*.log"\n}\n')
  assert.deepEqual(getAllStrings(parseVdf(r.text), 'FileExclusion'), ['logs\\*', '*.log'])
  const noRoot = setList('no braces', 'FileExclusion', ['a'])
  assert.equal(noRoot.mode, 'no-root-block')
  assert.equal(noRoot.changed, false)
})

test('removeField 删除某个键的所有行（大小写不敏感）', () => {
  const text = '"DepotBuildConfig"\n{\n\t"DepotID"\t"1"\n\t"SetLive"\t"a"\n\t"setlive"\t"b"\n\t"Other"\t"c"\n}\n'
  const r = removeField(text, 'SetLive')
  assert.equal(r.changed, true)
  assert.equal(/setlive/i.test(r.text), false)
  assert.match(r.text, /"Other"\t"c"/)
  const none = removeField(r.text, 'SetLive')
  assert.equal(none.changed, false)
})

test('insertIntoBlock 支持键与 { 换行并跳过块开头的说明注释', () => {
  const text = '"AppBuild"\n{\n\t"Depots"\n\t{\n\t\t// 注释\n\t\t"1"\t"a.vdf"\n\t}\n}\n'
  const r = insertIntoBlock(text, 'Depots', '\t\t"2"\t"b.vdf"')
  assert.equal(r.changed, true)
  assert.equal(r.mode, 'inserted')
  assert.equal(
    r.text,
    '"AppBuild"\n{\n\t"Depots"\n\t{\n\t\t// 注释\n\t\t"2"\t"b.vdf"\n\t\t"1"\t"a.vdf"\n\t}\n}\n'
  )
  assert.deepEqual(pairs(getBlock(parseVdf(r.text), 'Depots')), [
    { key: '2', value: 'b.vdf' },
    { key: '1', value: 'a.vdf' }
  ])
})

test('insertIntoBlock 找不到块时返回 no-block 不改文本', () => {
  const text = '"AppBuild"\n{\n}\n'
  const r = insertIntoBlock(text, 'Depots', '\t\t"1"\t"a.vdf"')
  assert.equal(r.changed, false)
  assert.equal(r.mode, 'no-block')
  assert.equal(r.text, text)
})

test('removeLine 精确删除带缩进的一行，找不到时 changed=false', () => {
  const text = '"AppBuild"\n{\n\t\t"101"\t"depot_101_win64.vdf"\n\t\t"103"\t"depot_103_macos.vdf"\n}\n'
  const r = removeLine(text, '"101"\t"depot_101_win64.vdf"')
  assert.equal(r.changed, true)
  assert.equal(r.text.includes('"101"'), false)
  assert.match(r.text, /"103"\t"depot_103_macos\.vdf"/)
  const r2 = removeLine(r.text, '"999"\t"x.vdf"')
  assert.equal(r2.changed, false)
  assert.equal(r2.text, r.text)
})

test('平台表与 (系统, 架构) 映射', () => {
  assert.deepEqual(
    PLATFORMS.map((p) => p.id),
    ['win64', 'win32', 'macos', 'linux', 'linuxarm64']
  )
  assert.equal(platformById('macos').suffix, 'macos')
  assert.equal(platformById('unknown').id, 'win64')
  assert.equal(platformFromOsArch('windows', '64'), 'win64')
  assert.equal(platformFromOsArch('windows', '32'), 'win32')
  assert.equal(platformFromOsArch('macos', '64'), 'macos')
  assert.equal(platformFromOsArch('linux', '64'), 'linux')
  assert.equal(platformFromOsArch('linux', 'arm64'), 'linuxarm64')
  assert.equal(platformFromOsArch('unknown', '64'), null)
  for (const p of PLATFORMS) {
    const oa = osArchFromPlatform(p.id)
    assert.equal(platformFromOsArch(oa.os, oa.arch), p.id)
  }
  assert.deepEqual(osArchFromPlatform('unknown'), { os: '', arch: '' })
  assert.deepEqual(depotArchsFor('windows').map((a) => a.id), ['64', '32'])
  assert.deepEqual(depotArchsFor('macos').map((a) => a.id), ['64'])
  assert.deepEqual(depotArchsFor('linux').map((a) => a.id), ['64', 'arm64'])
  assert.deepEqual(depotArchsFor('unknown').map((a) => a.id), ['64'])
  assert.deepEqual(Object.keys(DEPOT_ARCH_BY_OS), ['windows', 'macos', 'linux'])
  assert.ok(DEPOT_OS.length === 3 && DEPOT_ARCH.length === 3 && DEPOT_LANGUAGES.length >= 10)
})

test('guessPlatform 按文件名/路径后缀猜平台', () => {
  assert.equal(guessPlatform('depot_101_win64.vdf'), 'win64')
  assert.equal(guessPlatform('depot_101_win32.vdf'), 'win32')
  assert.equal(guessPlatform('depot_103_macos.vdf'), 'macos')
  assert.equal(guessPlatform('depot_104_osx.vdf'), 'macos')
  assert.equal(guessPlatform('depot_105_linux.vdf'), 'linux')
  assert.equal(guessPlatform('depot_106_linuxarm64.vdf'), 'linuxarm64')
  assert.equal(guessPlatform('D:\\Builds\\Game\\Windows\\content'), 'win64')
  assert.equal(guessPlatform('Mystery.vdf'), null)
  assert.equal(guessPlatform(), null)
})

test('readUserConfig / setUserConfig 读写玩家运行时会改的文件标记', () => {
  const rendered = renderDepotVdf({
    depotId: '101',
    platform: 'win64',
    contentRoot: 'D:\\Builds\\Game\\win64',
    exclusions: ['*.pdb'],
    userConfig: ['saves/*.sav', 'settings.ini']
  })
  assert.deepEqual(readUserConfig(rendered), ['saves/*.sav', 'settings.ini'])
  const root = parseVdf(rendered)
  assert.equal(getString(root, 'DepotID'), '101')
  assert.equal(getString(root, 'contentroot'), 'D:\\Builds\\Game\\win64')
  assert.deepEqual(getAllStrings(root, 'FileExclusion'), ['*.pdb'])
  assert.equal(getBlock(root, 'FileProperties')?.type, 'object')

  // 只读出带 userconfig 属性的 FileProperties
  const readmeBlock = '\t"FileProperties"\n\t{\n\t\t"LocalPath"\t"readme.txt"\n\t\t"Attributes"\t"other"\n\t}\n'
  const mixed = rendered.replace(/\n\}\n$/, `\n${readmeBlock}}\n`)
  assert.deepEqual(readUserConfig(mixed), ['saves/*.sav', 'settings.ini'])

  const cleared = setUserConfig(mixed, [])
  assert.equal(cleared.changed, true)
  assert.equal(cleared.mode, 'cleared')
  assert.deepEqual(readUserConfig(cleared.text), [])
  // 非 userconfig 的 FileProperties 不该被删
  assert.match(cleared.text, /"LocalPath"\t"readme\.txt"/)
  assert.match(cleared.text, /"LocalPath"\t+"\*"/)
  assert.match(cleared.text, /"FileExclusion"\t"\*\.pdb"/)

  const updated = setUserConfig(mixed, ['only.dat'])
  assert.deepEqual(readUserConfig(updated.text), ['only.dat'])
  assert.match(updated.text, /"LocalPath"\t"readme\.txt"/)

  const noAnchor = '"DepotBuildConfig"\n{\n}\n'
  const r = setUserConfig(noAnchor, ['a.sav'])
  assert.equal(r.changed, false)
  assert.equal(r.mode, 'no-anchor')
  assert.equal(r.text, noAnchor)
})

test('renderAppVdf 生成可解析的 app 脚本，SetLive/Local 按需出现', () => {
  const text = renderAppVdf({
    appId: '100',
    name: 'My Game',
    desc: 'My "Game"',
    contentRoot: 'D:\\Builds\\MyGame',
    buildOutput: 'D:\\Builds\\MyGame\\output',
    setLive: 'beta',
    verbose: true,
    local: 'D:\\Local',
    depots: [
      { id: '101', file: 'depot_101_win64.vdf' },
      { id: '103', file: 'depot_103_macos.vdf' }
    ]
  })
  const root = parseVdf(text)
  assert.equal(getString(root, 'AppID'), '100')
  assert.equal(getString(root, 'Desc'), "My 'Game'")
  assert.equal(getString(root, 'verbose'), '1')
  assert.equal(getString(root, 'preview'), '0')
  assert.equal(getString(root, 'ContentRoot'), 'D:\\Builds\\MyGame')
  assert.equal(getString(root, 'BuildOutput'), 'D:\\Builds\\MyGame\\output')
  assert.equal(getString(root, 'SetLive'), 'beta')
  assert.equal(getString(root, 'Local'), 'D:\\Local')
  assert.deepEqual(pairs(getBlock(root, 'Depots')), [
    { key: '101', value: 'depot_101_win64.vdf' },
    { key: '103', value: 'depot_103_macos.vdf' }
  ])

  const minimal = renderAppVdf({ appId: '100', verbose: false, depots: [] })
  assert.equal(minimal.includes('SetLive'), false)
  assert.equal(minimal.includes('"Local"'), false)
  assert.equal(getString(parseVdf(minimal), 'verbose'), '0')
})

test('renderDepotVdf 生成可解析的 depot 脚本并保留 userConfig 值', () => {
  const text = renderDepotVdf({
    depotId: '101',
    platform: 'macos',
    contentRoot: 'D:\\Builds\\Game\\macos',
    userConfig: [' saves/*.sav ', '', 'settings.ini'],
    exclusions: ['*.pdb', '*.log']
  })
  const root = parseVdf(text)
  assert.equal(getString(root, 'DepotID'), '101')
  assert.deepEqual(getAllStrings(root, 'FileExclusion'), ['*.pdb', '*.log'])
  assert.deepEqual(readUserConfig(text), ['saves/*.sav', 'settings.ini'])
  const mapping = getBlock(root, 'FileMapping')
  assert.equal(getString(mapping, 'LocalPath'), '*')
  assert.equal(getString(mapping, 'DepotPath'), '.')
  assert.equal(getString(mapping, 'recursive'), '1')

  const bare = renderDepotVdf({ depotId: '102', contentRoot: 'C:\\content' })
  assert.equal(bare.includes('FileExclusion'), false)
  assert.equal(bare.includes('FileProperties'), false)
  assert.equal(getBlock(parseVdf(bare), 'FileMapping')?.type, 'object')
})

test('refreshAppNotes 只清理旧版本生成的说明注释并合并多余空行', () => {
  const text = [
    '"AppBuild"',
    '{',
    '//  这个 App 管 3 个 Depot',
    '//  一次 run_app_build 会把它们一起传上去',
    '\t// 这个 App 有多个 Depot，所以这里不设 App 层默认值',
    '\t// 每个 Depot 在各自的脚本里用自己的 ContentRoot',
    '\t// 用户自己的注释',
    '\t"AppID" "100"',
    '',
    '',
    '',
    '}',
    ''
  ].join('\n')
  const out = refreshAppNotes(text, { depotCount: 1, platforms: ['win64'] })
  assert.equal(out.includes('这个 App 管 3 个 Depot'), false)
  assert.equal(out.includes('这个 App 有多个 Depot'), false)
  assert.equal(out.includes('用户自己的注释'), true)
  assert.equal(out.includes('\n\n\n'), false)
  assert.equal(getString(parseVdf(out), 'AppID'), '100')
})

test('refreshAppNotes 对没有旧注释的文本保持内容不变', () => {
  const clean = '"AppBuild"\n{\n\t"AppID"\t\t"100"\n}\n'
  assert.equal(refreshAppNotes(clean, { depotCount: 1, platforms: ['win64'] }), clean)
})
