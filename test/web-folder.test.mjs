import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { startWebServer } from '../src/main/web-server.js'

function setup(t, password = '') {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cream-web-test-'))
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }))
  const rendererDir = path.join(tmp, 'renderer')
  const uploadDir = path.join(tmp, 'uploads')
  fs.mkdirSync(rendererDir, { recursive: true })
  fs.mkdirSync(uploadDir, { recursive: true })
  fs.writeFileSync(path.join(rendererDir, 'index.html'), 'ok')
  return { tmp, rendererDir, uploadDir, password }
}

test('网页版目录浏览只列文件夹并校验密码', async (t) => {
  const { tmp, rendererDir, uploadDir } = setup(t, 'secret')
  const root = path.join(tmp, 'Root')
  fs.mkdirSync(path.join(root, 'Sub', 'Deep'), { recursive: true })
  fs.writeFileSync(path.join(root, 'file.txt'), 'x')
  const srv = await startWebServer({
    host: '127.0.0.1',
    port: 0,
    username: 'admin',
    password: 'secret',
    rendererDir,
    uploadDir,
    invoke: async () => ({ ok: true })
  })
  t.after(() => srv.close())

  const noAuth = await fetch(`${srv.url}/api/fs/list`)
  assert.equal(noAuth.status, 401)

  const headers = { Authorization: 'Basic ' + Buffer.from('admin:secret').toString('base64') }
  const res = await fetch(`${srv.url}/api/fs/list?path=${encodeURIComponent(root)}`, { headers })
  const data = await res.json()
  assert.equal(res.status, 200)
  assert.equal(data.ok, true)
  assert.equal(data.path, root)
  assert.equal(data.parent, tmp)
  assert.deepEqual(data.entries.map((e) => e.name), ['Sub'])
  assert.ok(data.roots.length >= 1)
})

test('网页版文件夹上传保留相对路径并拒绝路径穿越', async (t) => {
  const { tmp, rendererDir, uploadDir } = setup(t)
  const srv = await startWebServer({
    host: '127.0.0.1',
    port: 0,
    rendererDir,
    uploadDir,
    invoke: async () => ({ ok: true })
  })
  t.after(() => srv.close())

  const startRes = await fetch(`${srv.url}/api/drop-folder/start`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Demo Folder' })
  })
  const start = await startRes.json()
  assert.equal(startRes.status, 200)
  assert.equal(start.ok, true)
  assert.match(start.id, /^f-\d+-[a-f0-9]{8}$/)
  assert.equal(start.name, 'Demo Folder')

  const put = (rel, body) =>
    fetch(`${srv.url}/api/drop-folder/file?id=${start.id}&path=${encodeURIComponent(rel)}`, {
      method: 'POST',
      body
    })
  const a = await put('Demo Folder/readme.txt', 'hello')
  const b = await put('Demo Folder/Content/data.bin', 'abc')
  assert.equal(a.status, 200)
  assert.equal(b.status, 200)
  assert.equal(fs.readFileSync(path.join(start.path, 'readme.txt'), 'utf8'), 'hello')
  assert.equal(fs.readFileSync(path.join(start.path, 'Content', 'data.bin'), 'utf8'), 'abc')

  const bad = await put('Demo Folder/../evil.txt', 'bad')
  assert.equal(bad.status, 400)
  assert.equal(fs.existsSync(path.join(uploadDir, start.id, 'evil.txt')), false)
  assert.ok(tmp)
})
