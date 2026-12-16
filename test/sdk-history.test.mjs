import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { listHistory, readLog } from '../src/main/sdk-history.js'
import { t as tr } from '../src/main/i18n.js'

function tmpDir(t, prefix = 'sdk-history-test-') {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  return dir
}

function writeWithMtime(file, text, mtimeMs) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, text)
  const when = new Date(mtimeMs)
  fs.utimesSync(file, when, when)
}

test('listHistory 列出 output 根目录与各子目录的 .log 文件并按时间倒序', (t) => {
  const sdkRoot = tmpDir(t)
  const outputDir = path.join(sdkRoot, 'tools', 'ContentBuilder', 'output')
  fs.mkdirSync(outputDir, { recursive: true })
  const now = Date.now()
  writeWithMtime(path.join(outputDir, 'recent.log'), 'AAAA', now - 1000)
  writeWithMtime(path.join(outputDir, 'AppA', 'old.log'), 'BB', now - 30000)
  writeWithMtime(path.join(outputDir, 'AppB', 'build.LOG'), 'CCC', now - 15000)
  writeWithMtime(path.join(outputDir, 'AppB', 'notes.txt'), 'ignored')
  writeWithMtime(path.join(outputDir, 'stray.txt'), 'ignored')
  fs.mkdirSync(path.join(outputDir, 'EmptyDir'))

  const items = listHistory({ sdkRoot })
  assert.equal(items.length, 3)
  assert.deepEqual(
    items.map((i) => ({ name: i.name, group: i.group, size: i.size })),
    [
      { name: 'recent.log', group: '最近', size: 4 },
      { name: 'build.LOG', group: 'AppB', size: 3 },
      { name: 'old.log', group: 'AppA', size: 2 }
    ]
  )
  assert.equal(items[0].file, path.join(outputDir, 'recent.log'))
  assert.equal(items[1].file, path.join(outputDir, 'AppB', 'build.LOG'))
  assert.ok(items[0].mtime >= items[1].mtime && items[1].mtime >= items[2].mtime)
})

test('listHistory 在未设置 SDK 或 output 目录不存在时返回空数组', (t) => {
  assert.deepEqual(listHistory({}), [])
  const sdkRoot = tmpDir(t)
  assert.deepEqual(listHistory({ sdkRoot }), [])
})

test('readLog 读取小文件返回完整内容', (t) => {
  const dir = tmpDir(t)
  const file = path.join(dir, 'small.log')
  fs.writeFileSync(file, 'line1\nline2\n')
  assert.equal(readLog(file), 'line1\nline2\n')
  assert.equal(readLog(file, 1024), 'line1\nline2\n')
})

test('readLog 超过上限时只读取尾部并加提示行', (t) => {
  const dir = tmpDir(t)
  const file = path.join(dir, 'big.log')
  fs.writeFileSync(file, '0123456789ABCDEFGHIJ')
  const out = readLog(file, 10)
  const header = tr('…（仅显示最后 {kb} KB）…', { kb: Math.round(10 / 1024) })
  assert.equal(out, `${header}\nABCDEFGHIJ`)
  // 中文默认语言下提示行包含 KB；自定义 maxBytes 时 kb 四舍五入到 0
  assert.match(out.split('\n')[0], /KB/)
})

test('readLog 读取失败时返回带错误信息的字符串而不抛错', (t) => {
  const dir = tmpDir(t)
  const missing = path.join(dir, 'missing.log')
  const out = readLog(missing)
  const prefix = tr('读取日志失败：{message}', { message: '' })
  assert.equal(typeof out, 'string')
  assert.ok(out.startsWith(prefix), out)
  assert.ok(out.length > prefix.length)
})
