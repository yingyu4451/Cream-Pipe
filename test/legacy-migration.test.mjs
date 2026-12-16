import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { migrateLegacyUserData, sanitizeLegacySettings } from '../src/main/legacy-migration.js'
import { resolveBuildAuth, hasSteamcmdCachedLogin } from '../src/main/build-auth.js'
import { getPaths } from '../src/main/sdk-paths.js'

function tmpDir(t, prefix = 'cream-legacy-') {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  return dir
}

test('更名迁移只带明文设置和 Depot 缓存，不复制无法解密的凭据/密钥/Local State', (t) => {
  const appDataDir = tmpDir(t)
  const oldDir = path.join(appDataDir, 'steamsdk-tool')
  const newDir = path.join(appDataDir, 'cream-pipe')
  fs.mkdirSync(oldDir, { recursive: true })
  fs.writeFileSync(
    path.join(oldDir, 'settings.json'),
    JSON.stringify({
      sdkRoot: 'D:\\SteamSDK',
      account: 'olduser',
      rememberPassword: true,
      hasApiKey: true,
      language: 'zh'
    })
  )
  for (const name of ['credentials.bin', 'webapi.key', 'Local State']) {
    fs.writeFileSync(path.join(oldDir, name), 'encrypted-old-data')
  }
  fs.writeFileSync(path.join(oldDir, 'depot-platforms.json'), '{}')

  const r = migrateLegacyUserData({
    appDataDir,
    newUserDataDir: newDir,
    isPackaged: true
  })
  assert.deepEqual(r, { migrated: true, settings: true, depotCache: true })

  const s = JSON.parse(fs.readFileSync(path.join(newDir, 'settings.json'), 'utf8'))
  assert.equal(s.account, 'olduser')
  assert.equal(s.sdkRoot, 'D:\\SteamSDK')
  assert.equal(s.language, 'zh')
  assert.equal(s.rememberPassword, false)
  assert.equal(s.hasApiKey, false)

  for (const name of ['credentials.bin', 'webapi.key', 'Local State']) {
    assert.equal(fs.existsSync(path.join(newDir, name)), false, `${name} 不应被复制`)
  }
  assert.equal(fs.existsSync(path.join(newDir, 'depot-platforms.json')), true)
})

test('新目录已有设置、旧目录不存在或非打包版时不迁移', (t) => {
  const appDataDir = tmpDir(t)
  const oldDir = path.join(appDataDir, 'steamsdk-tool')
  const newDir = path.join(appDataDir, 'cream-pipe')
  fs.mkdirSync(oldDir, { recursive: true })
  fs.writeFileSync(path.join(oldDir, 'settings.json'), JSON.stringify({ account: 'olduser' }))

  assert.deepEqual(
    migrateLegacyUserData({ appDataDir, newUserDataDir: newDir, isPackaged: false }),
    { migrated: false, settings: false, depotCache: false }
  )
  assert.equal(fs.existsSync(newDir), false)

  fs.mkdirSync(newDir, { recursive: true })
  fs.writeFileSync(path.join(newDir, 'settings.json'), JSON.stringify({ account: 'newuser' }))
  migrateLegacyUserData({ appDataDir, newUserDataDir: newDir, isPackaged: true })
  assert.equal(JSON.parse(fs.readFileSync(path.join(newDir, 'settings.json'), 'utf8')).account, 'newuser')

  const missing = tmpDir(t)
  assert.deepEqual(
    migrateLegacyUserData({
      appDataDir: missing,
      newUserDataDir: path.join(missing, 'cream-pipe'),
      isPackaged: true
    }),
    { migrated: false, settings: false, depotCache: false }
  )
})

test('sanitizeLegacySettings 保留普通字段并关闭加密标记，非法输入也不抛', () => {
  const s = sanitizeLegacySettings({ account: 'u', rememberPassword: true, hasApiKey: true, sdkRoot: 'D:\\SDK' })
  assert.deepEqual(s, { account: 'u', rememberPassword: false, hasApiKey: false, sdkRoot: 'D:\\SDK' })
  assert.deepEqual(sanitizeLegacySettings(null), { rememberPassword: false, hasApiKey: false })
  assert.deepEqual(sanitizeLegacySettings([]), { rememberPassword: false, hasApiKey: false })
})

test('resolveBuildAuth：密码优先，没有密码时用 steamcmd 缓存，带验证码时不跳过密码', () => {
  assert.deepEqual(resolveBuildAuth({ password: 'pw', steamcmdCached: true }), {
    password: 'pw',
    useCachedLogin: false,
    missing: false
  })
  assert.deepEqual(resolveBuildAuth({ password: '', steamcmdCached: true }), {
    password: '',
    useCachedLogin: true,
    missing: false
  })
  assert.deepEqual(resolveBuildAuth({ password: '', steamcmdCached: true, guardCode: 'K4F2B' }), {
    password: '',
    useCachedLogin: false,
    missing: true
  })
  assert.deepEqual(resolveBuildAuth({ password: '', steamcmdCached: false }), {
    password: '',
    useCachedLogin: false,
    missing: true
  })
})

test('hasSteamcmdCachedLogin 读取 steamcmd 的 ConnectCache 令牌', (t) => {
  const sdkRoot = tmpDir(t, 'cream-sdk-')
  const configPath = path.join(getPaths({ sdkRoot }).builderDir, 'config', 'config.vdf')
  fs.mkdirSync(path.dirname(configPath), { recursive: true })
  fs.writeFileSync(
    configPath,
    `"InstallConfigStore" { "ConnectCache" { "abc12345" "${'a'.repeat(40)}" } }`
  )
  assert.equal(hasSteamcmdCachedLogin({ sdkRoot }), true)

  fs.writeFileSync(configPath, `"InstallConfigStore" { "ConnectCache" { } }`)
  assert.equal(hasSteamcmdCachedLogin({ sdkRoot }), false)
  assert.equal(hasSteamcmdCachedLogin({}), false)
})

test('Windows 与 macOS/Linux 构建脚本都支持只用 steamcmd 缓存登录', () => {
  const ps = fs.readFileSync(new URL('../resources/scripts/build.ps1', import.meta.url), 'utf8')
  const js = fs.readFileSync(new URL('../resources/scripts/linux/build.mjs', import.meta.url), 'utf8')
  assert.match(ps, /STEAMSDK_USE_CACHED_LOGIN/)
  assert.match(js, /STEAMSDK_USE_CACHED_LOGIN/)
  assert.match(ps, /\$null \| & \$steamcmd @cmdArgs/)
  assert.match(js, /cachedLogin/)
})
