import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {
  emptyDir,
  isInside,
  normalizePath,
  replaceDirContents,
  samePath
} from '../src/main/content-dir.mjs'

function tmpDir(t, prefix = 'content-dir-test-') {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  return dir
}

function write(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, text)
}

const read = (file) => fs.readFileSync(file, 'utf8')
const exists = (file) => fs.existsSync(file)

test('normalizePath / samePath 忽略大小写与末尾分隔符', () => {
  const base = path.join(os.tmpdir(), 'CaseDir')
  assert.equal(normalizePath(base), base.toLowerCase())
  assert.equal(normalizePath(`${base}${path.sep}`), base.toLowerCase())
  assert.equal(normalizePath(`${base}${path.sep}${path.sep}`), base.toLowerCase())
  assert.equal(samePath(base.toUpperCase(), `${base}${path.sep}`), true)
  assert.equal(samePath('', ''), true)
  assert.equal(samePath(base, path.join(os.tmpdir(), 'OtherDir')), false)
})

test('isInside 判断相等与父子关系', () => {
  const base = path.join(os.tmpdir(), 'ParentDir')
  assert.equal(isInside(base, base), true)
  assert.equal(isInside(path.join(base, 'child'), base), true)
  assert.equal(isInside(path.join(base, 'child', 'deep'), base), true)
  assert.equal(isInside(base, path.join(base, 'child')), false)
  assert.equal(isInside(`${base}2`, base), false)
  assert.equal(isInside(path.join(os.tmpdir(), 'Elsewhere'), base), false)
})

test('replaceDirContents 先清空目标再复制，旧文件不残留', (t) => {
  const dir = tmpDir(t)
  const src = path.join(dir, 'src')
  const dest = path.join(dir, 'dest')
  write(path.join(src, 'a.txt'), 'SRC-new')
  write(path.join(src, 'sub', 'new.txt'), 'SRC-newfile')
  write(path.join(dest, 'a.txt'), 'DST-old')
  write(path.join(dest, 'stale.txt'), 'DST-stale')
  write(path.join(dest, 'sub', 'stale.txt'), 'DST-stale')

  const r = replaceDirContents(src, dest)
  assert.deepEqual(r, { skipped: false, staged: false })
  assert.equal(read(path.join(dest, 'a.txt')), 'SRC-new')
  assert.equal(read(path.join(dest, 'sub', 'new.txt')), 'SRC-newfile')
  assert.equal(exists(path.join(dest, 'stale.txt')), false)
  assert.equal(exists(path.join(dest, 'sub', 'stale.txt')), false)
  // 源目录不受影响
  assert.equal(read(path.join(src, 'a.txt')), 'SRC-new')
})

test('replaceDirContents 源和目标相同则跳过', (t) => {
  const dir = tmpDir(t)
  write(path.join(dir, 'a.txt'), 'KEEP')
  const r = replaceDirContents(dir, dir)
  assert.deepEqual(r, { skipped: true, staged: false })
  assert.equal(read(path.join(dir, 'a.txt')), 'KEEP')
})

test('replaceDirContents 能通过不同写法的同一路径识别源=目标', (t) => {
  const dir = tmpDir(t)
  write(path.join(dir, 'a.txt'), 'KEEP')
  const alt = dir.toUpperCase() + path.sep
  const r = replaceDirContents(dir, alt)
  assert.equal(r.skipped, true)
  assert.equal(read(path.join(dir, 'a.txt')), 'KEEP')
})

test('replaceDirContents 在源位于目标内时先暂存再清空', (t) => {
  const dir = tmpDir(t)
  const dest = path.join(dir, 'dest')
  const src = path.join(dest, 'inner')
  write(path.join(dest, 'rootfile.txt'), 'OLD')
  write(path.join(src, 'a.txt'), 'NEW')
  write(path.join(src, 'nested', 'b.txt'), 'NEW-B')

  // 故意把暂存区指到目标里面：内部应自动退回到目标旁边
  const r = replaceDirContents(src, dest, { stageRoot: path.join(dest, '.stage') })
  assert.deepEqual(r, { skipped: false, staged: true })
  assert.equal(read(path.join(dest, 'a.txt')), 'NEW')
  assert.equal(read(path.join(dest, 'nested', 'b.txt')), 'NEW-B')
  assert.equal(exists(path.join(dest, 'rootfile.txt')), false)
  assert.equal(exists(path.join(dest, 'inner')), false)
  assert.equal(exists(path.join(dest, '.stage')), false)
  assert.deepEqual(
    fs.readdirSync(dir).filter((n) => n.startsWith('.import-')),
    []
  )
})

test('replaceDirContents 使用 stageRoot 作为临时暂存位置并在结束后清理', (t) => {
  const dir = tmpDir(t)
  const dest = path.join(dir, 'dest')
  const src = path.join(dest, 'inner')
  const stageRoot = path.join(dir, 'stage')
  write(path.join(src, 'a.txt'), 'NEW')
  write(path.join(dest, 'old.txt'), 'OLD')
  const r = replaceDirContents(src, dest, { stageRoot })
  assert.equal(r.staged, true)
  assert.equal(read(path.join(dest, 'a.txt')), 'NEW')
  assert.equal(exists(path.join(dest, 'old.txt')), false)
  // 暂存副本用完即删；暂存根目录本身保留（可能被其它导入共用）
  assert.deepEqual(fs.readdirSync(stageRoot), [])
})

test('replaceDirContents 拒绝目标在源里面，且不改动任何文件', (t) => {
  const dir = tmpDir(t)
  const src = path.join(dir, 'src')
  const dest = path.join(src, 'child')
  write(path.join(src, 'a.txt'), 'KEEP')
  write(path.join(dest, 'b.txt'), 'KEEP-B')
  assert.throws(
    () => replaceDirContents(src, dest),
    (e) => e.code === 'dest-in-source' && e.phase === 'layout'
  )
  assert.equal(read(path.join(src, 'a.txt')), 'KEEP')
  assert.equal(read(path.join(dest, 'b.txt')), 'KEEP-B')
})

test('replaceDirContents 对缺失/非目录/空源抛出可识别的错误', (t) => {
  const dir = tmpDir(t)
  const dest = path.join(dir, 'dest')
  write(path.join(dest, 'keep.txt'), 'KEEP')

  assert.throws(
    () => replaceDirContents(path.join(dir, 'missing'), dest),
    (e) => e.code === 'missing-source' && e.phase === 'layout'
  )

  const file = path.join(dir, 'not-a-dir.txt')
  write(file, 'x')
  assert.throws(
    () => replaceDirContents(file, dest),
    (e) => e.code === 'missing-source' && e.phase === 'layout'
  )

  const empty = path.join(dir, 'empty')
  fs.mkdirSync(empty)
  assert.throws(
    () => replaceDirContents(empty, dest),
    (e) => e.code === 'empty-source' && e.phase === 'layout'
  )
  // 以上失败都不能动目标里已有的内容
  assert.equal(read(path.join(dest, 'keep.txt')), 'KEEP')
})

test('replaceDirContents 目标不存在时会自动创建', (t) => {
  const dir = tmpDir(t)
  const src = path.join(dir, 'src')
  const dest = path.join(dir, 'new', 'dest')
  write(path.join(src, 'a.txt'), 'A')
  const r = replaceDirContents(src, dest)
  assert.equal(r.skipped, false)
  assert.equal(read(path.join(dest, 'a.txt')), 'A')
})

test('emptyDir 只清空内容、保留目录本身，目录不存在时不报错', (t) => {
  const dir = tmpDir(t)
  write(path.join(dir, 'a.txt'), 'A')
  write(path.join(dir, 'sub', 'b.txt'), 'B')
  emptyDir(dir)
  assert.equal(exists(dir), true)
  assert.deepEqual(fs.readdirSync(dir), [])
  assert.doesNotThrow(() => emptyDir(path.join(dir, 'missing')))
})

test('emptyDir 拒绝清空磁盘根目录', () => {
  const root = path.parse(process.cwd()).root
  assert.throws(
    () => emptyDir(root),
    (e) => e.code === 'root'
  )
})
