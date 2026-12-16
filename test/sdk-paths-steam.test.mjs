import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {
  getPaths,
  locateAppFile,
  resolveDepotPath,
  safeInScripts,
  isInsideBuildsRoot,
  ensureContentDir,
  defaultContentRoot,
  defaultProjectDir
} from '../src/main/sdk-paths.js'
import { readSteamLogin, readSteamAccounts } from '../src/main/sdk-steam.js'
import { sdkStatus } from '../src/main/sdk-detect.js'
import {
  steamcmdBuilderDirName,
  steamcmdFileName,
  scriptFileNames
} from '../src/main/platform.js'
import { t as tr } from '../src/main/i18n.js'

function tmpDir(t, prefix = 'sdk-paths-test-') {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  return dir
}

function write(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, text)
}

test('getPaths 未设置 SDK 路径时全部返回空串', () => {
  const empty = {
    sdkRoot: '',
    contentBuilder: '',
    scriptsDir: '',
    builderDir: '',
    outputDir: '',
    steamcmd: '',
    checkScript: '',
    buildScript: ''
  }
  assert.deepEqual(getPaths({}), empty)
  assert.deepEqual(getPaths(undefined), empty)
  assert.deepEqual(getPaths({ sdkRoot: '   ' }), empty)
})

test('getPaths 按平台拼出 ContentBuilder 下的所有路径', () => {
  const sdkRoot = path.join(os.tmpdir(), 'FakeSteamSDK')
  const cb = path.join(sdkRoot, 'tools', 'ContentBuilder')
  const builderDir = path.join(cb, steamcmdBuilderDirName())
  const names = scriptFileNames()
  assert.deepEqual(getPaths({ sdkRoot: `  ${sdkRoot}  ` }), {
    sdkRoot,
    contentBuilder: cb,
    scriptsDir: path.join(cb, 'scripts'),
    builderDir,
    outputDir: path.join(cb, 'output'),
    steamcmd: path.join(builderDir, steamcmdFileName()),
    checkScript: path.join(cb, names.check),
    buildScript: path.join(cb, names.build)
  })
})

test('defaultContentRoot / defaultProjectDir 基于 buildsRoot 生成', () => {
  const buildsRoot = path.join(os.tmpdir(), 'BuildsRoot')
  assert.equal(defaultContentRoot('MyGame', 'macos', { buildsRoot }), path.join(buildsRoot, 'MyGame', 'macos'))
  assert.equal(defaultContentRoot('MyGame', 'win64', { buildsRoot }), path.join(buildsRoot, 'MyGame', 'win64'))
  assert.equal(defaultContentRoot('MyGame', 'linuxarm64', { buildsRoot }), path.join(buildsRoot, 'MyGame', 'linuxarm64'))
  // 未知平台回退到 win64（platformById 的第一个）
  assert.equal(defaultContentRoot('MyGame', 'nope', { buildsRoot }), path.join(buildsRoot, 'MyGame', 'win64'))
  assert.equal(defaultContentRoot('MyGame', 'win64', {}), '')
  assert.equal(defaultContentRoot('MyGame', 'win64', undefined), '')
  assert.equal(defaultProjectDir('MyGame', { buildsRoot }), path.join(buildsRoot, 'MyGame'))
  assert.equal(defaultProjectDir('MyGame', {}), '')
  assert.equal(defaultProjectDir('MyGame', undefined), '')
})

test('resolveDepotPath 保留绝对路径、相对路径按 app 目录拼接', () => {
  const appDir = path.join(os.tmpdir(), 'scripts', 'MyApp')
  const abs = path.join(os.tmpdir(), 'elsewhere', 'depot_1_win64.vdf')
  assert.equal(resolveDepotPath(appDir, 'depot_101_win64.vdf'), path.join(appDir, 'depot_101_win64.vdf'))
  assert.equal(resolveDepotPath(appDir, abs), abs)
  assert.equal(resolveDepotPath(appDir, ''), path.join(appDir, ''))
  assert.equal(resolveDepotPath(appDir, null), path.join(appDir, ''))
})

test('locateAppFile 找到 app_*.vdf、忽略 preview 并给出错误信息', (t) => {
  const sdkRoot = tmpDir(t)
  const scriptsDir = path.join(sdkRoot, 'tools', 'ContentBuilder', 'scripts')
  const appDir = path.join(scriptsDir, 'MyApp')
  write(path.join(appDir, 'app_100.vdf'), '"AppBuild" {}')
  write(path.join(appDir, 'app_050.vdf'), '"AppBuild" {}')
  write(path.join(appDir, '_preview_app_1.vdf'), '"AppBuild" {}')
  write(path.join(appDir, 'depot_101_win64.vdf'), '"DepotBuildConfig" {}')
  fs.mkdirSync(path.join(scriptsDir, 'EmptyApp'), { recursive: true })
  write(path.join(scriptsDir, 'EmptyApp', 'depot_1_win64.vdf'), '"DepotBuildConfig" {}')

  assert.deepEqual(locateAppFile('MyApp', { sdkRoot }), {
    dir: appDir,
    appFile: 'app_050.vdf',
    appPath: path.join(appDir, 'app_050.vdf')
  })

  assert.deepEqual(locateAppFile('NoSuchApp', { sdkRoot }), {
    error: tr('找不到目录 {dir}', { dir: path.join(scriptsDir, 'NoSuchApp') })
  })
  assert.deepEqual(locateAppFile('EmptyApp', { sdkRoot }), {
    error: tr('目录 {dir} 里没有 app_*.vdf', { dir: path.join(scriptsDir, 'EmptyApp') })
  })
  assert.deepEqual(locateAppFile('MyApp', {}), { error: tr('还没设置 SDK 路径') })
})

test('safeInScripts 只允许 scripts 目录内的路径', (t) => {
  const sdkRoot = tmpDir(t)
  const scriptsDir = path.join(sdkRoot, 'tools', 'ContentBuilder', 'scripts')
  const inside = path.join(scriptsDir, 'MyApp', 'app_100.vdf')
  assert.equal(safeInScripts(inside, { sdkRoot }), path.resolve(inside))

  const outside = path.join(sdkRoot, 'tools', 'ContentBuilder', 'other.vdf')
  assert.throws(
    () => safeInScripts(outside, { sdkRoot }),
    (e) => e.message === tr('拒绝访问 scripts 之外的路径：{path}', { path: path.resolve(outside) })
  )
  // 与 scripts 平级的相似前缀目录也不算在 scripts 里
  const sibling = `${scriptsDir}2${path.sep}evil.vdf`
  assert.throws(() => safeInScripts(sibling, { sdkRoot }), /拒绝访问 scripts 之外|Refusing to access/)
  assert.throws(() => safeInScripts(inside, {}), (e) => e.message === tr('还没设置 SDK 路径'))
})

test('isInsideBuildsRoot 严格判断 dir 位于 buildsRoot 之内', () => {
  const buildsRoot = path.join(os.tmpdir(), 'BuildsRoot')
  const settings = { buildsRoot }
  assert.equal(isInsideBuildsRoot(path.join(buildsRoot, 'MyGame', 'win64'), settings), true)
  assert.equal(isInsideBuildsRoot(buildsRoot, settings), false)
  assert.equal(isInsideBuildsRoot(path.dirname(buildsRoot), settings), false)
  assert.equal(isInsideBuildsRoot(`${buildsRoot}2${path.sep}MyGame`, settings), false)
  assert.equal(isInsideBuildsRoot('', settings), false)
  assert.equal(isInsideBuildsRoot(path.join(buildsRoot, 'x'), {}), false)
  assert.equal(isInsideBuildsRoot(path.join(buildsRoot, 'x'), undefined), false)
})

test('ensureContentDir 创建目录并报告 created，失败时返回 error', (t) => {
  const dir = tmpDir(t)
  const target = path.join(dir, 'MyGame', 'win64')
  assert.deepEqual(ensureContentDir(target), { path: target, created: true })
  assert.equal(fs.existsSync(target), true)
  assert.deepEqual(ensureContentDir(target), { path: target, created: false })
  assert.deepEqual(ensureContentDir(''), { path: '', created: false })

  const file = path.join(dir, 'not-a-dir')
  fs.writeFileSync(file, 'x')
  const failed = ensureContentDir(path.join(file, 'child'))
  assert.equal(failed.created, false)
  assert.equal(typeof failed.error, 'string')
  assert.ok(failed.error.length > 0)
})

const STEAM_CONFIG = `"InstallConfigStore"
{
	"Software"
	{
		"Valve"
		{
			"Steam"
			{
				"ConnectCache"
				{
					"abcd"		"0123456789abcdef0123456789abcdef0123456789abcdef"
				}
				"Accounts"
				{
					"firstuser"
					{
						"SteamID"		"76561198000000001"
					}
					"seconduser"
					{
						"SteamID"		"76561198000000002"
					}
				}
			}
		}
	}
}
`

test('readSteamLogin / readSteamAccounts 解析 steamcmd 缓存的登录态', (t) => {
  const sdkRoot = tmpDir(t)
  const configPath = path.join(sdkRoot, 'tools', 'ContentBuilder', steamcmdBuilderDirName(), 'config', 'config.vdf')
  write(configPath, STEAM_CONFIG)

  assert.deepEqual(readSteamLogin({ sdkRoot }), {
    cached: true,
    account: 'firstuser',
    steamId: '76561198000000001',
    configPath,
    exists: true
  })
  assert.deepEqual(readSteamAccounts({ sdkRoot }), [
    { account: 'firstuser', steamId: '76561198000000001' },
    { account: 'seconduser', steamId: '76561198000000002' }
  ])
})

test('readSteamLogin / readSteamAccounts 对空 ConnectCache 与无 Accounts 返回空值', (t) => {
  const sdkRoot = tmpDir(t)
  const configPath = path.join(sdkRoot, 'tools', 'ContentBuilder', steamcmdBuilderDirName(), 'config', 'config.vdf')
  write(
    configPath,
    '"InstallConfigStore"\n{\n\t"Software"\n\t{\n\t\t"Valve"\n\t\t{\n\t\t\t"Steam"\n\t\t\t{\n\t\t\t\t"ConnectCache"\n\t\t\t\t{\n\t\t\t\t\t"abcd"\t\t"short"\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n}\n'
  )
  assert.deepEqual(readSteamLogin({ sdkRoot }), {
    cached: false,
    account: '',
    steamId: '',
    configPath,
    exists: true
  })
  assert.deepEqual(readSteamAccounts({ sdkRoot }), [])

  // 文件读取失败（这里把 config.vdf 做成目录）时不抛错
  fs.rmSync(configPath)
  fs.mkdirSync(configPath, { recursive: true })
  assert.deepEqual(readSteamLogin({ sdkRoot }), {
    cached: false,
    account: '',
    steamId: '',
    configPath,
    exists: false
  })
  assert.deepEqual(readSteamAccounts({ sdkRoot }), [])
})

test('readSteamLogin 对缺失的配置文件返回 exists=false', (t) => {
  const sdkRoot = tmpDir(t)
  const configPath = path.join(sdkRoot, 'tools', 'ContentBuilder', steamcmdBuilderDirName(), 'config', 'config.vdf')
  const r = readSteamLogin({ sdkRoot })
  // 非 Windows 上会继续检查用户主目录下的候选路径；无论命中哪个，都不应声称读取成功
  if (r.configPath === configPath) {
    assert.equal(r.exists, false)
    assert.equal(r.cached, false)
    assert.equal(r.account, '')
    assert.equal(r.steamId, '')
  } else {
    assert.equal(typeof r.configPath, 'string')
  }
  assert.deepEqual(readSteamAccounts({ sdkRoot }).every((a) => a.account && a.steamId), true)
})

test('sdkStatus 报告 SDK 目录/脚本/steamcmd 的存在状态与脚本名', (t) => {
  const sdkRoot = tmpDir(t)
  const cb = path.join(sdkRoot, 'tools', 'ContentBuilder')
  const scriptsDir = path.join(cb, 'scripts')
  fs.mkdirSync(scriptsDir, { recursive: true })
  const names = scriptFileNames()
  const steamcmd = path.join(cb, steamcmdBuilderDirName(), steamcmdFileName())
  write(steamcmd, '')

  const s = sdkStatus({ sdkRoot })
  assert.equal(s.sdkRoot, sdkRoot)
  assert.equal(s.contentBuilder, cb)
  assert.equal(s.scriptsDir, scriptsDir)
  assert.equal(s.sdkRootExists, true)
  assert.equal(s.contentBuilderExists, true)
  assert.equal(s.scriptsDirExists, true)
  assert.equal(s.steamcmdExists, true)
  assert.equal(s.checkScriptExists, false)
  assert.equal(s.buildScriptExists, false)
  assert.equal(s.outputDirExists, false)
  assert.equal(s.steamcmdName, steamcmdFileName())
  assert.equal(s.buildScriptName, names.build)
  assert.equal(s.checkScriptName, names.check)
  assert.equal(s.scriptsBundled, false)
  assert.deepEqual(s.missingScripts, [names.build, names.check])
  assert.deepEqual(s.staleScripts, [])

  // 建出 check/build 脚本和 output 目录后状态变为存在
  write(path.join(cb, names.check), '// check')
  write(path.join(cb, names.build), '// build')
  fs.mkdirSync(path.join(cb, 'output'))
  const s2 = sdkStatus({ sdkRoot })
  assert.equal(s2.checkScriptExists, true)
  assert.equal(s2.buildScriptExists, true)
  assert.equal(s2.outputDirExists, true)
  assert.deepEqual(s2.missingScripts, [])

  // 未设置 SDK 路径时全部为 false，不抛错
  const empty = sdkStatus({})
  assert.equal(empty.sdkRootExists, false)
  assert.equal(empty.scriptsDirExists, false)
})
