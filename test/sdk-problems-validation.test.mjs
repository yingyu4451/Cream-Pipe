import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { collectProblems, problem } from '../src/main/sdk-problems.js'
import { suggestDepotId, validateAppName } from '../src/main/sdk-validate.js'
import { t as tr } from '../src/main/i18n.js'

function tmpDir(t, prefix = 'sdk-problems-test-') {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  return dir
}

const BALANCED = '"AppBuild"\n{\n\t"AppID"\t\t"100"\n\t"Depots"\n\t{\n\t}\n}\n'

function makeDepot(overrides = {}) {
  return {
    id: '101',
    file: 'depot_101_win64.vdf',
    depotId: '101',
    idMatches: true,
    missing: false,
    contentRoot: '',
    exclusions: [],
    hasFileMapping: true,
    analysis: { exists: true, suspicious: [] },
    ...overrides
  }
}

const keysOf = (list) => list.map((p) => p.key)

test('problem 构造带/不带参数的问题对象', () => {
  assert.deepEqual(problem('缺东西'), { key: '缺东西' })
  assert.deepEqual(problem('缺 {name}', { name: 'x' }), { key: '缺 {name}', params: { name: 'x' } })
})

test('collectProblems 对配置完整的单个 Depot 不报问题', (t) => {
  const root = tmpDir(t)
  const win64 = path.join(root, 'win64')
  fs.mkdirSync(win64)
  const problems = collectProblems({
    appId: '100',
    contentRoot: root,
    appText: BALANCED,
    depots: [makeDepot({ contentRoot: win64 })]
  })
  assert.deepEqual(problems, [])
})

test('collectProblems 报告缺失 AppID 和缺失 ContentRoot', (t) => {
  const root = tmpDir(t)
  const noId = collectProblems({
    appId: '',
    contentRoot: root,
    appText: BALANCED,
    depots: [makeDepot({ contentRoot: root })]
  })
  assert.ok(keysOf(noId).includes('app vdf 里没有 AppID'))

  const noRoot = collectProblems({
    appId: '100',
    contentRoot: '',
    appText: BALANCED,
    depots: [makeDepot({ contentRoot: '' })]
  })
  assert.ok(keysOf(noRoot).includes('app vdf 和 depot 脚本里都没有 ContentRoot'))

  // 缺失的 Depot 不参与「有没有 ContentRoot」的判断
  const missingDepot = collectProblems({
    appId: '100',
    contentRoot: '',
    appText: BALANCED,
    depots: [makeDepot({ missing: true, contentRoot: '', analysis: { exists: false, suspicious: [] } })]
  })
  assert.equal(keysOf(missingDepot).includes('app vdf 和 depot 脚本里都没有 ContentRoot'), false)
  assert.ok(keysOf(missingDepot).includes('Depot {id} 引用的脚本不存在：{file}'))
})

test('collectProblems 报告项目文件夹不存在', (t) => {
  const root = tmpDir(t)
  const missingRoot = path.join(root, 'no-such-project')
  const problems = collectProblems({
    appId: '100',
    contentRoot: missingRoot,
    appText: BALANCED,
    depots: [makeDepot({ contentRoot: missingRoot })]
  })
  const hit = problems.find((p) => p.key === '项目文件夹不存在：{path}')
  assert.ok(hit)
  assert.deepEqual(hit.params, { path: missingRoot })
})

test('collectProblems 检测两个 Depot 内容目录相同', (t) => {
  const root = tmpDir(t)
  const win64 = path.join(root, 'win64')
  fs.mkdirSync(win64)
  const problems = collectProblems({
    appId: '100',
    contentRoot: root,
    appText: BALANCED,
    depots: [
      makeDepot({ id: '101', contentRoot: win64 }),
      makeDepot({ id: '102', file: 'depot_102_win64.vdf', depotId: '102', contentRoot: win64 })
    ]
  })
  const hit = problems.find((p) => p.key === 'Depot {a} 和 {b} 的内容目录是同一个：{root}')
  assert.ok(hit)
  assert.deepEqual(hit.params, { a: '101', b: '102', root: win64 })
})

test('collectProblems 检测内容目录父子嵌套，与 Depot 顺序无关', (t) => {
  const root = tmpDir(t)
  const win64 = path.join(root, 'win64')
  fs.mkdirSync(win64)
  const outer = makeDepot({ id: '101', contentRoot: root })
  const inner = makeDepot({ id: '102', file: 'depot_102_win64.vdf', depotId: '102', contentRoot: win64 })
  const nestedKey =
    'Depot {outer} 的内容目录 {outerRoot} 套着 Depot {inner} 的 {innerRoot} —— 构建时会把对方的文件一起传上去'

  for (const depots of [[outer, inner], [inner, outer]]) {
    const hit = collectProblems({ appId: '100', contentRoot: root, appText: BALANCED, depots }).find(
      (p) => p.key === nestedKey
    )
    assert.ok(hit)
    assert.deepEqual(hit.params, {
      outer: '101',
      outerRoot: root,
      inner: '102',
      innerRoot: win64
    })
  }
})

test('collectProblems 报告 Depot 内容目录不在项目文件夹里', (t) => {
  const root = tmpDir(t)
  const project = path.join(root, 'project')
  const outside = path.join(root, 'downloads', 'build')
  fs.mkdirSync(project)
  fs.mkdirSync(outside, { recursive: true })
  const problems = collectProblems({
    appId: '100',
    contentRoot: project,
    appText: BALANCED,
    depots: [makeDepot({ contentRoot: outside })]
  })
  const hit = problems.find((p) => p.key === 'Depot {id} 上传的是 {root}，不在项目文件夹 {base} 里')
  assert.ok(hit)
  assert.deepEqual(hit.params, { id: '101', root: outside, base: project })
})

test('collectProblems 检测 app vdf 花括号不配对', (t) => {
  const root = tmpDir(t)
  const problems = collectProblems({
    appId: '100',
    contentRoot: root,
    appText: '"AppBuild"\n{\n\t"Depots"\n\t{\n',
    depots: [makeDepot({ contentRoot: root })]
  })
  const hit = problems.find((p) => p.key === 'app vdf 花括号不配对：{open} 个 { / {close} 个 }')
  assert.ok(hit)
  assert.deepEqual(hit.params, { open: 2, close: 0 })
})

test('collectProblems 逐 Depot 报告 ID 不一致 / 缺 FileMapping / 可疑调试文件', (t) => {
  const root = tmpDir(t)
  const win64 = path.join(root, 'win64')
  fs.mkdirSync(win64)
  const problems = collectProblems({
    appId: '100',
    contentRoot: root,
    appText: BALANCED,
    depots: [
      makeDepot({
        depotId: '999',
        idMatches: false,
        hasFileMapping: false,
        contentRoot: win64,
        analysis: { exists: true, suspicious: [{ rel: 'a.log' }, { rel: 'b.pdb' }] }
      })
    ]
  })
  const mismatch = problems.find((p) => p.key === 'DepotID 不一致：app 写 {app}，{file} 写 {depot}')
  assert.ok(mismatch)
  assert.deepEqual(mismatch.params, { app: '101', file: 'depot_101_win64.vdf', depot: '999' })

  const mapping = problems.find((p) => p.key === '{file} 缺少 FileMapping 块')
  assert.ok(mapping)
  assert.deepEqual(mapping.params, { file: 'depot_101_win64.vdf' })

  const suspicious = problems.find((p) => p.key === '{file}：还有 {n} 个疑似调试文件会被上传')
  assert.ok(suspicious)
  assert.deepEqual(suspicious.params, { file: 'depot_101_win64.vdf', n: 2 })
})

test('collectProblems 在 analysis 不存在时仍可安全判断（跳过可疑文件条目）', (t) => {
  const root = tmpDir(t)
  const problems = collectProblems({
    appId: '100',
    contentRoot: root,
    appText: BALANCED,
    depots: [makeDepot({ missing: true, contentRoot: '', analysis: undefined })]
  })
  assert.ok(keysOf(problems).includes('Depot {id} 引用的脚本不存在：{file}'))
  assert.equal(problems.some((p) => p.key.includes('疑似调试文件')), false)
})

test('validateAppName 接受合法名称并 trim', () => {
  const valid = [
    ['MyGame', 'MyGame'],
    ['  My Game  ', 'My Game'],
    ['MyGame Steam(Body-1234567) B0.7.9', 'MyGame Steam(Body-1234567) B0.7.9'],
    ['游戏 1.0（中文）【测试】', '游戏 1.0（中文）【测试】'],
    ['a_b-c.d', 'a_b-c.d'],
    ['a'.repeat(64), 'a'.repeat(64)]
  ]
  for (const [input, expected] of valid) {
    assert.deepEqual(validateAppName(input), { ok: true, name: expected }, input)
  }
})

test('validateAppName 拒绝空名、下划线开头、非法字符、控制字符和超长名称', () => {
  assert.deepEqual(validateAppName(''), { ok: false, error: tr('名字不能为空') })
  assert.deepEqual(validateAppName('   '), { ok: false, error: tr('名字不能为空') })
  assert.deepEqual(validateAppName(null), { ok: false, error: tr('名字不能为空') })
  assert.deepEqual(validateAppName('_hidden'), {
    ok: false,
    error: tr('名字不能以下划线开头（_ 开头的目录会被扫描跳过）')
  })
  const badChars = tr('名字里不能有 \\ / : * ? " < > | 这几个字符')
  for (const ch of ['\\', '/', ':', '*', '?', '"', '<', '>', '|']) {
    assert.deepEqual(validateAppName(`bad${ch}name`), { ok: false, error: badChars }, ch)
  }
  assert.deepEqual(validateAppName('bad\u0001name'), { ok: false, error: tr('名字里不能有控制字符') })
  const allowed = tr('名字里只能用字母、数字、下划线、点、横线、空格、括号或中文')
  for (const ch of ['@', '#', '$', '%', '!', "'", '&', '{', '}']) {
    assert.deepEqual(validateAppName(`bad${ch}name`), { ok: false, error: allowed }, ch)
  }
  assert.deepEqual(validateAppName('.'), { ok: false, error: tr('名字不合法') })
  assert.deepEqual(validateAppName('..'), { ok: false, error: tr('名字不合法') })
  assert.deepEqual(validateAppName('a'.repeat(65)), {
    ok: false,
    error: tr('名字太长了（最多 64 字）')
  })
})

test('suggestDepotId 在 AppID 为正数时给出 +1，否则返回空串', () => {
  assert.equal(suggestDepotId('100'), '101')
  assert.equal(suggestDepotId(100), '101')
  assert.equal(suggestDepotId(' 42 '), '43')
  assert.equal(suggestDepotId('0'), '')
  assert.equal(suggestDepotId('-5'), '')
  assert.equal(suggestDepotId('abc'), '')
  assert.equal(suggestDepotId(''), '')
  assert.equal(suggestDepotId(null), '')
  assert.equal(suggestDepotId(undefined), '')
  assert.equal(suggestDepotId('1.5'), '2.5')
})
