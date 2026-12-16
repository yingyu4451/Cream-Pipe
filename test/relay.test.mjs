import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import http from 'node:http'
import { parseRelayArgs, startRelayServer } from '../server/relay.mjs'

function tempDir(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cream-relay-test-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  return dir
}

async function startFakeSteam(t, expectedKey) {
  const seen = []
  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost')
    let body = ''
    for await (const chunk of req) body += chunk
    seen.push({ path: url.pathname, query: Object.fromEntries(url.searchParams), method: req.method, body })
    const key = url.searchParams.get('key') || new URLSearchParams(body).get('key')
    const json = (status, obj) => {
      res.writeHead(status, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify(obj))
    }
    if (url.pathname === '/ISteamApps/GetPartnerAppListForWebAPIKey/v2/') {
      if (key !== expectedKey) return json(403, { response: { error: { errormsg: 'Forbidden' } } })
      return json(200, { response: { applist: { apps: { app: [{ appid: 1, app_name: 'One' }, { appid: 2, app_name: 'Two' }] } } } })
    }
    if (url.pathname === '/ISteamApps/GetAppBuilds/v1/') {
      return json(200, { response: { appid: 1, builds: [{ BuildID: 10 }] } })
    }
    if (url.pathname === '/ISteamApps/SetAppBuildLive/v2/') {
      res.writeHead(201, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ response: {} }))
      return
    }
    return json(404, {})
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise((resolve) => server.close(resolve)))
  const addr = server.address()
  return { origin: `http://127.0.0.1:${addr.port}`, seen }
}

const basic = (user, pw) => ({ Authorization: 'Basic ' + Buffer.from(`${user}:${pw}`).toString('base64') })

test('中转服务器参数校验：非回环地址必须设置管理员密码', () => {
  const bad = parseRelayArgs(['--host', '0.0.0.0'], {})
  assert.equal(bad.ok, false)
  const ok = parseRelayArgs(['--host', '0.0.0.0', '--admin-password', 'pw'], {})
  assert.equal(ok.ok, true)
  assert.equal(ok.adminPassword, 'pw')
})

test('中转服务器：管理页配置密钥、下发客户端密钥并代理白名单 Web API', async (t) => {
  const dataDir = tempDir(t)
  const steamKey = 'a'.repeat(32)
  const fake = await startFakeSteam(t, steamKey)
  const srv = await startRelayServer({
    host: '127.0.0.1',
    port: 0,
    dataDir,
    adminUser: 'admin',
    adminPassword: 'admin-pw',
    secret: 'test-secret',
    steamOrigin: fake.origin
  })
  t.after(() => srv.close())
  const auth = basic('admin', 'admin-pw')

  assert.equal((await fetch(srv.url + '/')).status, 401)
  const page = await fetch(srv.url + '/', { headers: auth })
  assert.equal(page.status, 200)
  assert.match(await page.text(), /Web API 中转服务器/)

  let state = await (await fetch(srv.url + '/admin/api/state', { headers: auth })).json()
  assert.equal(state.steamKey.has, false)
  assert.match(state.clientKey, /^cp_/)

  const api = (pathname, options = {}) =>
    fetch(srv.url + pathname, {
      ...options,
      headers: { ...auth, 'Content-Type': 'application/json', ...(options.headers || {}) }
    })

  const save = await (await api('/admin/api/steam-key', { method: 'POST', body: JSON.stringify({ key: steamKey }) })).json()
  assert.equal(save.ok, true)
  assert.equal(save.tail, 'aaaa')
  state = await (await fetch(srv.url + '/admin/api/state', { headers: auth })).json()
  assert.equal(state.steamKey.has, true)
  assert.equal(state.steamKey.tail, 'aaaa')

  const tested = await (await api('/admin/api/steam-key/test', { method: 'POST', body: '{}' })).json()
  assert.equal(tested.ok, true)
  assert.equal(tested.count, 2)

  const steamCall = (clientKey, body) =>
    fetch(srv.url + '/api/steam', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + clientKey },
      body: JSON.stringify(body)
    })

  const noAuth = await fetch(srv.url + '/api/steam', { method: 'POST', body: '{}' })
  assert.equal(noAuth.status, 401)
  const wrongAuth = await steamCall('cp_wrong', { endpoint: '/ISteamApps/GetAppBuilds/v1/', method: 'GET', params: { appid: 1 } })
  assert.equal(wrongAuth.status, 401)

  const builds = await steamCall(state.clientKey, {
    endpoint: '/ISteamApps/GetAppBuilds/v1/',
    method: 'GET',
    params: { appid: 1, count: 5, depot_details: 1 }
  })
  const buildsJson = await builds.json()
  assert.equal(buildsJson.ok, true)
  assert.equal(buildsJson.status, 200)
  assert.match(buildsJson.text, /BuildID/)
  const call = fake.seen.find((x) => x.path === '/ISteamApps/GetAppBuilds/v1/')
  assert.equal(call.query.key, steamKey)
  assert.equal(call.query.appid, '1')

  const live = await steamCall(state.clientKey, {
    endpoint: '/ISteamApps/SetAppBuildLive/v2/',
    method: 'POST',
    params: { appid: 1, buildid: 10, betakey: 'qa' }
  })
  const liveJson = await live.json()
  assert.equal(liveJson.ok, true)
  assert.equal(liveJson.status, 201)

  const badEndpoint = await steamCall(state.clientKey, {
    endpoint: '/ISteamApps/GetAppList/v2/',
    method: 'GET',
    params: {}
  })
  assert.equal(badEndpoint.status, 400)
  const badParam = await steamCall(state.clientKey, {
    endpoint: '/ISteamApps/GetAppBuilds/v1/',
    method: 'GET',
    params: { appid: 1, evil: 'x' }
  })
  assert.equal(badParam.status, 400)

  const regen = await (await api('/admin/api/client-key/regenerate', { method: 'POST', body: '{}' })).json()
  assert.equal(regen.ok, true)
  assert.notEqual(regen.clientKey, state.clientKey)
  assert.equal((await steamCall(state.clientKey, { endpoint: '/ISteamApps/GetPartnerAppListForWebAPIKey/v2/', method: 'GET', params: {} })).status, 401)
  assert.equal((await steamCall(regen.clientKey, { endpoint: '/ISteamApps/GetPartnerAppListForWebAPIKey/v2/', method: 'GET', params: {} })).status, 200)
})

test('中转服务器：未配置 Steamworks 密钥时返回明确错误', async (t) => {
  const dataDir = tempDir(t)
  const srv = await startRelayServer({
    host: '127.0.0.1',
    port: 0,
    dataDir,
    adminPassword: 'admin-pw',
    secret: 'test-secret',
    steamOrigin: 'http://127.0.0.1:1'
  })
  t.after(() => srv.close())
  const res = await fetch(srv.url + '/api/steam', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + srv.clientKey },
    body: JSON.stringify({ endpoint: '/ISteamApps/GetPartnerAppListForWebAPIKey/v2/', method: 'GET', params: {} })
  })
  assert.equal(res.status, 400)
  const data = await res.json()
  assert.equal(data.code, 'steam_key_missing')
})
