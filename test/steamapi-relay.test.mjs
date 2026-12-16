import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import http from 'node:http'
import { startRelayServer } from '../server/relay.mjs'
import {
  SteamApiError,
  getPartnerApps,
  getAppDepotVersions,
  getAppBetas,
  getAppBuilds,
  setAppBuildLive
} from '../src/main/steamapi.js'

function tempDir(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cream-steamapi-relay-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  return dir
}

async function fakeSteam(t, expectedKey) {
  const seen = []
  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost')
    let body = ''
    for await (const chunk of req) body += chunk
    const key = url.searchParams.get('key') || new URLSearchParams(body).get('key')
    seen.push({ path: url.pathname, method: req.method, query: Object.fromEntries(url.searchParams), body })
    const json = (status, obj) => {
      res.writeHead(status, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify(obj))
    }
    if (key !== expectedKey) return json(403, { response: { error: { errormsg: 'Forbidden' } } })
    if (url.pathname === '/ISteamApps/GetPartnerAppListForWebAPIKey/v2/') {
      return json(200, { response: { applist: { apps: { app: [{ appid: 100, app_name: 'Demo' }] } } } })
    }
    if (url.pathname === '/ISteamApps/GetAppDepotVersions/v1/') {
      return json(200, { response: { appid: 100, depots: { 101: {} } } })
    }
    if (url.pathname === '/ISteamApps/GetAppBetas/v1/') {
      return json(200, { response: { appid: 100, betas: { public: { BuildID: 20, Description: 'main' } } } })
    }
    if (url.pathname === '/ISteamApps/GetAppBuilds/v1/') {
      return json(200, {
        response: {
          appid: 100,
          builds: {
            20: {
              BuildID: 20,
              CreationTime: 1700000000,
              depots: { 101: { DepotID: 101, ManifestID: 555, Size: 123 } }
            }
          }
        }
      })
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
  return { origin: `http://127.0.0.1:${server.address().port}`, seen }
}

test('桌面端 Steam API 模块通过中转服务器读取并写回 Steam API', async (t) => {
  const dataDir = tempDir(t)
  const steamKey = 'b'.repeat(32)
  const fake = await fakeSteam(t, steamKey)
  const srv = await startRelayServer({
    host: '127.0.0.1',
    port: 0,
    dataDir,
    adminPassword: 'admin-pw',
    secret: 'test-secret',
    steamOrigin: fake.origin
  })
  t.after(() => srv.close())
  const basic = { Authorization: 'Basic ' + Buffer.from('admin:admin-pw').toString('base64') }
  const save = await fetch(srv.url + '/admin/api/steam-key', {
    method: 'POST',
    headers: { ...basic, 'Content-Type': 'application/json' },
    body: JSON.stringify({ key: steamKey })
  })
  assert.equal(save.status, 200)

  const access = { mode: 'relay', available: true, url: srv.url, token: srv.clientKey }
  const apps = await getPartnerApps(access)
  assert.deepEqual(apps, [{ appid: '100', name: 'Demo' }])

  const depots = await getAppDepotVersions(access, '100')
  assert.equal(depots.depots[0].depotid, '101')
  const betas = await getAppBetas(access, '100')
  assert.equal(betas.betas[0].betakey, 'public')
  const builds = await getAppBuilds(access, '100', 5)
  assert.equal(builds.builds[0].buildid, '20')
  assert.equal(builds.builds[0].depots[0].manifestid, '555')

  const live = await setAppBuildLive(access, { appid: '100', buildid: '20', betakey: 'public', steamid: '123' })
  assert.equal(live.pending, true)
  assert.equal(fake.seen.find((x) => x.path === '/ISteamApps/GetPartnerAppListForWebAPIKey/v2/').query.key, steamKey)

  const bad = { mode: 'relay', available: true, url: srv.url, token: 'cp_wrong' }
  await assert.rejects(
    () => getPartnerApps(bad),
    (e) => e instanceof SteamApiError && e.status === 401 && /拒绝访问/.test(e.message)
  )
})

test('桌面端中转请求：服务器未配置 Steamworks 密钥时抛出明确错误', async (t) => {
  const srv = await startRelayServer({
    host: '127.0.0.1',
    port: 0,
    dataDir: tempDir(t),
    adminPassword: 'admin-pw',
    secret: 'test-secret',
    steamOrigin: 'http://127.0.0.1:1'
  })
  t.after(() => srv.close())
  const access = { mode: 'relay', available: true, url: srv.url, token: srv.clientKey }
  await assert.rejects(
    () => getPartnerApps(access),
    (e) => e instanceof SteamApiError && e.status === 400 && /Steamworks Web API 密钥/.test(e.message)
  )
})
