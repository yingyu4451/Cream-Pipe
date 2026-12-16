import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { globMatch } from '../src/main/sdk-glob.js'
import { analyzeContent, walk } from '../src/main/sdk-content.js'
import { extractScalar, referencedDepotIds, lit, depotMapLineRe, readText } from '../src/main/sdk-text.js'

function tmpDir(t, prefix = 'sdk-content-test-') {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  return dir
}

function write(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, text)
}

const slash = (s) => String(s).replace(/\\/g, '/')

test('globMatch 支持 * 跨目录、? 单字符、大小写不敏感', () => {
  assert.equal(globMatch('logs\\a\\b.txt', 'logs\\*'), true)
  assert.equal(globMatch('logs/a/b.txt', 'logs/*'), true)
  assert.equal(globMatch('logs\\a\\b.log', 'logs\\*.log'), true)
  assert.equal(globMatch('other\\a.log', 'logs\\*.log'), false)
  assert.equal(globMatch('x\\y\\z.txt', '*.txt'), true)
  assert.equal(globMatch('a\\b', 'a\\?'), true)
  assert.equal(globMatch('a\\bc', 'a\\?'), false)
  assert.equal(globMatch('Logs\\FILE.LOG', 'logs\\*.log'), true)
  assert.equal(globMatch('sub\\logs\\x.log', 'logs\\*'), false)
})

test('globMatch 转义正则特殊字符并按完整路径匹配', () => {
  assert.equal(globMatch('a+b(1).txt', 'a+b(1).txt'), true)
  assert.equal(globMatch('aab(1).txt', 'a+b(1).txt'), false)
  assert.equal(globMatch('file[1].txt', 'file[1].txt'), true)
  assert.equal(globMatch('file1.txt', 'file[1].txt'), false)
  assert.equal(globMatch('build.exe', '*.pdb'), false)
  assert.equal(globMatch('', '*'), true)
  assert.equal(globMatch(null, '*'), true)
  // 同一规则重复使用（命中内部缓存）结果稳定
  assert.equal(globMatch('logs\\x.log', 'logs\\*'), true)
  assert.equal(globMatch('logs\\x.log', 'logs\\*'), true)
})

test('walk 递归列出文件并带上相对路径和大小', (t) => {
  const dir = tmpDir(t)
  write(path.join(dir, 'a.txt'), '12345')
  write(path.join(dir, 'sub', 'b.txt'), '123')
  const files = walk(dir)
  assert.deepEqual(
    files.map((f) => slash(f.rel)).sort(),
    ['a.txt', 'sub/b.txt']
  )
  assert.equal(files.find((f) => f.rel.endsWith('a.txt')).size, 5)
  assert.equal(files.find((f) => f.rel.endsWith('b.txt')).size, 3)
  assert.ok(files.every((f) => f.mtime > 0))
  assert.deepEqual(walk(path.join(dir, 'missing')), [])
})

test('analyzeContent 按排除规则区分上传/排除文件并标出可疑调试文件', (t) => {
  const dir = tmpDir(t)
  write(path.join(dir, 'game.exe'), 'EXE!')
  write(path.join(dir, 'data', 'config.json'), '{}')
  write(path.join(dir, 'mem-diag-report.txt'), 'REPORT')
  write(path.join(dir, 'sub', 'app.log'), 'LOG')
  write(path.join(dir, 'doNotShip.info'), 'X')
  write(path.join(dir, 'logs', 'player.log'), 'LOG!')
  write(path.join(dir, 'sub', 'debug.pdb'), 'PDB')
  write(path.join(dir, 'CrashDump', 'dump.dmp'), 'DUMP')

  const exclusions = ['logs\\*', '*.pdb', 'CrashDump\\*']
  const a = analyzeContent(dir, exclusions)

  assert.equal(a.exists, true)
  assert.equal(a.contentRoot, dir)
  assert.equal(a.fileCount, 8)
  assert.equal(a.totalBytes, 4 + 2 + 6 + 3 + 1 + 4 + 3 + 4)
  assert.equal(a.excludedCount, 3)
  assert.equal(a.excludedBytes, 4 + 3 + 4)
  assert.equal(a.uploadCount, 5)
  assert.equal(a.uploadBytes, 4 + 2 + 6 + 3 + 1)

  assert.deepEqual(
    a.excluded.map((f) => ({ rel: slash(f.rel), rule: f.rule })).sort((x, y) => x.rel.localeCompare(y.rel)),
    [
      { rel: 'CrashDump/dump.dmp', rule: 'CrashDump\\*' },
      { rel: 'logs/player.log', rule: 'logs\\*' },
      { rel: 'sub/debug.pdb', rule: '*.pdb' }
    ]
  )
  assert.deepEqual(
    a.suspicious.map((f) => slash(f.rel)).sort(),
    ['doNotShip.info', 'mem-diag-report.txt', 'sub/app.log']
  )

  // 上传时间取的是「会被上传的文件」里最新的 mtime
  const includedFiles = ['game.exe', 'data/config.json', 'mem-diag-report.txt', 'sub/app.log', 'doNotShip.info']
  const expectedMtime = Math.max(...includedFiles.map((f) => fs.statSync(path.join(dir, ...f.split('/'))).mtimeMs))
  assert.ok(Math.abs(a.newestUploadMtime - expectedMtime) < 1, `${a.newestUploadMtime} vs ${expectedMtime}`)
})

test('analyzeContent 对不存在的内容目录返回空统计', () => {
  const missing = path.join(os.tmpdir(), `definitely-missing-${Date.now()}-${Math.random()}`)
  assert.deepEqual(analyzeContent(missing, ['*.log']), {
    contentRoot: missing,
    exists: false,
    fileCount: 0,
    totalBytes: 0,
    newestUploadMtime: 0,
    excludedCount: 0,
    excludedBytes: 0,
    uploadCount: 0,
    uploadBytes: 0,
    excluded: [],
    suspicious: []
  })
  assert.equal(analyzeContent(null, []).exists, false)
  assert.equal(analyzeContent('', []).exists, false)
})

test('analyzeContent 明细最多回传 200 条，计数仍是全量', (t) => {
  const dir = tmpDir(t)
  for (let i = 0; i < 205; i++) {
    write(path.join(dir, `logs-${String(i).padStart(3, '0')}.log`), 'x')
  }
  const a = analyzeContent(dir, [])
  assert.equal(a.fileCount, 205)
  assert.equal(a.uploadCount, 205)
  assert.equal(a.excluded.length, 0)
  assert.equal(a.suspicious.length, 200)
  assert.equal(a.suspicious[0].size, 1)
})

test('sdk-text 的 extractScalar 大小写不敏感，读不到返回 null', () => {
  const text = '"AppBuild"\n{\n\t"AppID"\t\t"123456"\n\t"DepotID"\t"999"\n}\n'
  assert.equal(extractScalar(text, 'appid'), '123456')
  assert.equal(extractScalar(text, 'DEPOTID'), '999')
  assert.equal(extractScalar(text, 'Missing'), null)
  assert.equal(extractScalar('', 'AppID'), null)
  assert.equal(extractScalar('"AppID" ""', 'AppID'), '')
})

test('sdk-text 的 referencedDepotIds 去重提取 depot 脚本里的 DepotID', () => {
  const appText = `"AppBuild"
{
	"Depots"
	{
		"111"	"depot_111_win64.vdf"
		"222"	"C:\\scripts\\depot-222_macos.vdf"
		"333"	"depot_333_linux.vdf"
		"444"	"../depot_444_win32.vdf"
		"555"	"depot_111_win64.vdf"
		"666"	"not-a-depot.vdf"
	}
}
`
  assert.deepEqual(referencedDepotIds(appText).sort(), ['111', '222', '333', '444'])
  assert.deepEqual(referencedDepotIds('"AppBuild" { "Depots" { } }'), [])
  assert.deepEqual(referencedDepotIds(''), [])
})

test('sdk-text 的 lit 转义正则元字符，depotMapLineRe 匹配映射行', () => {
  assert.equal(lit('a.b'), '"a\\.b"')
  assert.equal(lit('123'), '"123"')
  const text = '"AppBuild"\n{\n\t"Depots"\n\t{\n\t\t"101"\t"depot_101_win64.vdf" // keep\n\t}\n}\n'
  assert.equal(depotMapLineRe('101', 'depot_101_win64.vdf').test(text), true)
  assert.equal(depotMapLineRe('102', 'depot_102_win64.vdf').test(text), false)
  const m = 'xxx\n\t\t"101"\t"depot_101_win64.vdf"\t// keep\n'.match(depotMapLineRe('101', 'depot_101_win64.vdf'))
  assert.ok(m)
  assert.equal(m[1], '\t\t')
  assert.equal(m[2], '\t')
})

test('sdk-text 的 readText 读取成功返回文本，失败返回 null', (t) => {
  const dir = tmpDir(t)
  const file = path.join(dir, 'a.txt')
  fs.writeFileSync(file, 'hello')
  assert.equal(readText(file), 'hello')
  assert.equal(readText(path.join(dir, 'missing.txt')), null)
})
