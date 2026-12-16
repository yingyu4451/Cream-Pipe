import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import zlib from 'node:zlib'
import {
  ARCHIVE_EXT,
  TAR_COMPRESSED_EXT,
  archiveBaseName,
  extOf,
  extractArchive,
  guessAppIdFromName,
  isArchive,
  quickStats,
  safeRarPath
} from '../src/main/archive.js'

function tmpDir(t, prefix = 'archive-test-') {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  return dir
}

/** 生成最小可用的 ustar 归档，供 tar.gz 两步解压测试使用 */
function makeTar(files) {
  const blocks = []
  for (const { name, data } of files) {
    const buf = Buffer.from(data)
    const header = Buffer.alloc(512)
    header.write(name, 0, 100, 'utf8')
    header.write('0000644\0', 100, 8, 'ascii')
    header.write('0000000\0', 108, 8, 'ascii')
    header.write('0000000\0', 116, 8, 'ascii')
    header.write(buf.length.toString(8).padStart(11, '0') + '\0', 124, 12, 'ascii')
    header.write('00000000000\0', 136, 12, 'ascii')
    header.fill(0x20, 148, 156)
    header.write('0', 156, 1, 'ascii')
    header.write('ustar\0', 257, 6, 'ascii')
    header.write('00', 263, 2, 'ascii')
    let sum = 0
    for (const b of header) sum += b
    header.write(sum.toString(8).padStart(6, '0') + '\0 ', 148, 8, 'ascii')
    blocks.push(header, buf)
    const pad = (512 - (buf.length % 512)) % 512
    if (pad) blocks.push(Buffer.alloc(pad))
  }
  blocks.push(Buffer.alloc(1024))
  return Buffer.concat(blocks)
}

test('extOf 识别单扩展名与 tar 系双扩展名（大小写不敏感）', () => {
  assert.equal(extOf('Game.zip'), '.zip')
  assert.equal(extOf('Game.7Z'), '.7z')
  assert.equal(extOf('Game.rar'), '.rar')
  assert.equal(extOf('Game.tar'), '.tar')
  assert.equal(extOf('Game.tar.gz'), '.tar.gz')
  assert.equal(extOf('Game.TAR.GZ'), '.tar.gz')
  assert.equal(extOf('Game.tar.bz2'), '.tar.bz2')
  assert.equal(extOf('Game.tar.xz'), '.tar.xz')
  assert.equal(extOf('Game.tgz'), '.tgz')
  assert.equal(extOf('Game.tbz2'), '.tbz2')
  assert.equal(extOf('Game.txz'), '.txz')
  assert.equal(extOf('Game.txt'), '.txt')
  assert.equal(extOf('Game.gz'), '.gz')
  assert.equal(extOf('Game.tar.zst'), '.zst')
  assert.equal(extOf('no-extension'), '')
  assert.equal(extOf(path.join('some', 'dir', 'Build.tar.gz')), '.tar.gz')
})

test('ARCHIVE_EXT / TAR_COMPRESSED_EXT 列表保持完整', () => {
  assert.deepEqual(ARCHIVE_EXT, [
    '.zip',
    '.7z',
    '.rar',
    '.tar',
    '.tar.gz',
    '.tgz',
    '.tar.bz2',
    '.tbz2',
    '.tar.xz',
    '.txz'
  ])
  assert.deepEqual(TAR_COMPRESSED_EXT, ['.tar.gz', '.tgz', '.tar.bz2', '.tbz2', '.tar.xz', '.txz'])
  for (const ext of ARCHIVE_EXT) {
    assert.equal(isArchive(`Build${ext}`), true, ext)
    assert.equal(isArchive(`Build${ext.toUpperCase()}`), true, ext.toUpperCase())
  }
})

test('isArchive 拒绝不支持的扩展名和无扩展名路径', () => {
  for (const name of ['Game.gz', 'Game.tar.zst', 'Game.txt', 'Game', 'Game.zip.tmp', 'Game.rar.bak']) {
    assert.equal(isArchive(name), false, name)
  }
})

test('archiveBaseName 去掉压缩包扩展名并清洗非法字符', () => {
  assert.equal(archiveBaseName('Game.zip'), 'Game')
  assert.equal(archiveBaseName('Game.7z'), 'Game')
  assert.equal(archiveBaseName('Game.rar'), 'Game')
  assert.equal(archiveBaseName('Game.tar'), 'Game')
  assert.equal(archiveBaseName('Game.tar.gz'), 'Game')
  assert.equal(archiveBaseName('Game.TAR.GZ'), 'Game')
  assert.equal(archiveBaseName('Game.tgz'), 'Game')
  assert.equal(archiveBaseName('Game.tar.bz2'), 'Game')
  assert.equal(archiveBaseName('Game.tbz2'), 'Game')
  assert.equal(archiveBaseName('Game.tar.xz'), 'Game')
  assert.equal(archiveBaseName('Game.txz'), 'Game')
  assert.equal(archiveBaseName('MyGame Steam(Body-1234567) B0.7.9 20260429.tar.gz'), 'MyGame Steam(Body-1234567) B0.7.9 20260429')
  assert.equal(archiveBaseName('game:name*?.zip'), 'game_name__')
  assert.equal(archiveBaseName('bad*name?.zip'), 'bad_name_')
  assert.equal(archiveBaseName('a/b/game.zip'), 'game')
  assert.equal(archiveBaseName('  trimmed.zip  '), 'trimmed.zip')
  assert.equal(archiveBaseName('.zip'), 'archive')
  assert.equal(archiveBaseName('..zip'), '.')
  assert.equal(archiveBaseName('no-ext'), 'no-ext')
  // 带非法字符且去掉扩展名后为空时，仍回退到 archive
  assert.equal(archiveBaseName('?.tar.gz'), '_')
})

test('archiveBaseName 空白名字回退到 archive', () => {
  assert.equal(archiveBaseName('   '), 'archive')
  assert.equal(archiveBaseName(' .zip'), 'archive')
})

test('guessAppIdFromName 从 Unity 生成的文件夹名里提取数字 AppID', () => {
  assert.equal(guessAppIdFromName('MyGame Steam(Body-1234567) B0.7.9 20260429'), '1234567')
  assert.equal(guessAppIdFromName('MyGame Steam(Beta-98765)'), '98765')
  assert.equal(guessAppIdFromName(path.join('tmp', 'Game Steam(Body-424242)')), '424242')
  assert.equal(guessAppIdFromName('Game Steam(Body-12)'), '')
  assert.equal(guessAppIdFromName('Game Steam(Body-)'), '')
  assert.equal(guessAppIdFromName('Game Steam(1234567)'), '')
  assert.equal(guessAppIdFromName('NoSteamName'), '')
  assert.equal(guessAppIdFromName(''), '')
})

test('safeRarPath 只保留安全的相对路径段', () => {
  const join = (...parts) => parts.join(path.sep)
  assert.equal(safeRarPath('folder/file.txt'), join('folder', 'file.txt'))
  assert.equal(safeRarPath('folder/sub/file.txt'), join('folder', 'sub', 'file.txt'))
  assert.equal(safeRarPath('..\\..\\evil.txt'), 'evil.txt')
  assert.equal(safeRarPath('../../etc/passwd'), join('etc', 'passwd'))
  assert.equal(safeRarPath('/etc/passwd'), join('etc', 'passwd'))
  assert.equal(safeRarPath('C:\\Windows\\system32\\cmd.exe'), join('Windows', 'system32', 'cmd.exe'))
  assert.equal(safeRarPath('C:/Users/me/file.txt'), join('Users', 'me', 'file.txt'))
  assert.equal(safeRarPath('a/./b/../c'), join('a', 'b', 'c'))
  assert.equal(safeRarPath('trailer/..'), 'trailer')
  assert.equal(safeRarPath('..'), '_')
  assert.equal(safeRarPath('.'), '_')
  assert.equal(safeRarPath(''), '_')
  assert.equal(safeRarPath('///'), '_')
  assert.equal(safeRarPath(null), '_')
  assert.equal(safeRarPath('bad<>:"|?*name.txt'), 'bad' + '_'.repeat(7) + 'name.txt')
  assert.equal(safeRarPath('ctl\x00\x1fname.txt'), 'ctl__name.txt')

  for (const input of ['../evil.txt', 'a/../../b.txt', '/abs/path', 'C:\\Windows\\x', '..', 'a/./b']) {
    const out = safeRarPath(input)
    assert.equal(path.isAbsolute(out), false, input)
    const segments = out.split(/[\\/]+/)
    assert.equal(segments.includes('..'), false, input)
    assert.equal(segments.includes('.'), false, input)
  }
})

test('quickStats 统计目录内的文件数和字节数', (t) => {
  const dir = tmpDir(t)
  fs.mkdirSync(path.join(dir, 'sub'), { recursive: true })
  fs.writeFileSync(path.join(dir, 'a.txt'), '12345')
  fs.writeFileSync(path.join(dir, 'sub', 'b.txt'), '123')
  assert.deepEqual(quickStats(dir), { files: 2, bytes: 8 })
  assert.deepEqual(quickStats(path.join(dir, 'missing')), { files: 0, bytes: 0 })
  const capped = quickStats(dir, 1)
  assert.equal(capped.files, 1)
  assert.ok(capped.bytes === 5 || capped.bytes === 3)
})

test('extractArchive 拒绝不支持的压缩格式', async (t) => {
  const dir = tmpDir(t)
  const file = path.join(dir, 'notes.txt')
  fs.writeFileSync(file, 'hello')
  const r = await extractArchive(file, path.join(dir, 'out'))
  assert.equal(r.ok, false)
  assert.match(r.error, /txt/)
  assert.equal(fs.existsSync(path.join(dir, 'out')), false)
})

test('extractArchive 对 .tar.gz 先剥外层再按 tar 解一次', async (t) => {
  const dir = tmpDir(t)
  const archive = path.join(dir, 'Sample Bundle.tar.gz')
  const tar = makeTar([{ name: 'sub/hello.txt', data: 'hello tar world' }])
  fs.writeFileSync(archive, zlib.gzipSync(tar))

  const progress = []
  const r = await extractArchive(archive, path.join(dir, 'out'), (p) => progress.push(p))
  assert.equal(r.ok, true)
  assert.equal(r.extracted, true)
  assert.equal(r.dir, path.join(dir, 'out', 'Sample Bundle'))
  const extracted = path.join(r.dir, 'sub', 'hello.txt')
  assert.equal(fs.readFileSync(extracted, 'utf8'), 'hello tar world')
  // 中间的 .tar 已被删掉，只留下解出来的内容
  const entries = fs.readdirSync(r.dir)
  assert.deepEqual(entries, ['sub'])
  for (const p of progress) {
    assert.equal(p.phase, 'extract')
    assert.equal(typeof p.text, 'string')
    assert.equal(typeof p.files, 'number')
    assert.equal(typeof p.bytes, 'number')
  }
})

test('extractArchive 重跑同一个压缩包会清掉旧的探测目录', async (t) => {
  const dir = tmpDir(t)
  const archive = path.join(dir, 'Again.tar.gz')
  fs.writeFileSync(archive, zlib.gzipSync(makeTar([{ name: 'fresh.txt', data: 'new' }])))
  const dest = path.join(dir, 'out', 'Again')
  fs.mkdirSync(path.join(dest, 'stale'), { recursive: true })
  fs.writeFileSync(path.join(dest, 'stale', 'old.txt'), 'old')

  const r = await extractArchive(archive, path.join(dir, 'out'))
  assert.equal(r.ok, true)
  assert.equal(fs.existsSync(path.join(dest, 'stale')), false)
  assert.equal(fs.readFileSync(path.join(dest, 'fresh.txt'), 'utf8'), 'new')
})
