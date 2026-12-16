import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const psSource = fs.readFileSync(path.join(root, 'resources', 'scripts', 'build.ps1'), 'utf8')
const jsSource = fs.readFileSync(path.join(root, 'resources', 'scripts', 'linux', 'build.mjs'), 'utf8')

function between(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker)
  const end = source.indexOf(endMarker, start)
  assert.ok(start >= 0 && end > start, `找不到标记：${startMarker} / ${endMarker}`)
  return source.slice(start, end)
}

function parsePsRules() {
  const block = between(psSource, 'function Get-FailureReasons', 'function Write-FailureDiagnosis')
  const entries = [
    ...block.matchAll(/@\{\s*Re\s*=\s*'((?:[^']|'')*)'\s*;\s*Reason\s*=\s*'((?:[^']|'')*)'\s*\}/g)
  ]
  return entries.map((m) => ({
    pattern: m[1].replace(/''/g, "'"),
    reason: m[2].replace(/''/g, "'")
  }))
}

function parseJsRules() {
  const block = between(jsSource, 'function failureRules(text)', 'function writeFailureDiagnosis')
  const entries = [...block.matchAll(/\[String\.raw`([^`]*)`,\s*'((?:[^'\\]|\\.)*)'\]/g)]
  return entries.map((m) => ({
    pattern: m[1],
    reason: m[2].replace(/\\(['\\])/g, '$1')
  }))
}

// 直接取脚本里真正的 failureRules 函数来跑，避免只验证正则表、漏掉函数本身的回归。
const jsFailureRulesBlock = between(jsSource, 'function failureRules(text)', 'function writeFailureDiagnosis')
const jsFailureRules = new Function(`${jsFailureRulesBlock}; return failureRules`)()

// 与脚本里的 failureRules 相同的匹配逻辑：按 i 标志逐条匹配，原因去重并保持顺序。
function diagnose(rules, text) {
  const reasons = []
  for (const { pattern, reason } of rules) {
    if (new RegExp(pattern, 'i').test(text) && !reasons.includes(reason)) reasons.push(reason)
  }
  return reasons
}

const psRules = parsePsRules()
const jsRules = parseJsRules()

test('Windows 与 macOS/Linux 的失败诊断规则逐条一致', () => {
  assert.ok(jsRules.length >= 50, `规则数量异常：${jsRules.length}`)
  assert.deepEqual(psRules, jsRules)
})

// 每条规则对应一条真实的 steamcmd / SteamPipe 错误文本，顺序与脚本里的规则一致。
// 新增或调整规则时，同步调整这里的样例。
const SAMPLES = [
  String.raw`[2026-12-16 20:03:18]: ERROR! App build file does not exist: D:\build\app_3739300.vdf.`,
  String.raw`ERROR! Depot config file has invalid format: depot_3739301_win64.vdf.`,
  String.raw`ERROR! App build file app_3739300.vdf has invalid appid.`,
  String.raw`ERROR! App build file app_3739300.vdf has no depots section.`,
  String.raw`ERROR! Invalid depot ID: 37393o1.`,
  String.raw`ERROR! Found multiple entries for depot ID 3739301.`,
  String.raw`ERROR! Depot config root folder does not exist: D:\x\scripts\Cat Squeeze.`,
  String.raw`ERROR! Depot config file does not exist: depot_3739301_win64.vdf.`,
  String.raw`ERROR! Depot config file specifies wrong DepotID: 3739302.`,
  String.raw`ERROR! Content root folder does not exist: D:\x\build\windows.`,
  String.raw`Invalid FileMapping for depot 3739301, LocalPath not set.`,
  String.raw`Colliding file mapping of "a.txt" and "b.txt".`,
  String.raw`Build need at least one file to be merged`,
  String.raw`Failed building file list`,
  String.raw`Failed finding source file for chunk "0123abcd"`,
  String.raw`File "game.exe" is marked as CEG file but was not post-processed by CEG`,
  String.raw`Failed to finalize manifest`,
  String.raw`Failed to sign install script D:\x\installscript.vdf.`,
  String.raw`Failed writing local CS file "D:\x\depot\3739301\chunk\abc" (1024 bytes).`,
  String.raw`Failed to initialize build on server (Invalid Parameter) Failure`,
  String.raw`Failed to initialize build on server (Access Denied) Failure`,
  String.raw`Failed to initialize build on server (Service Unavailable) Failure`,
  String.raw`ERROR! Failed to get application info for app 3739300 (check login and subscription)`,
  String.raw`Failed to get list of missing chunks (service timeout)`,
  String.raw`Failed starting to upload (Failure) Failure`,
  String.raw`[2026-12-16 20:04:37]: ERROR! Timeout uploading manifest (size 97844)`,
  String.raw`ERROR! Failed uploading manifest (bytes 0 sent, HTTP error 0).`,
  String.raw`No progress while uploading chunks (3 chunks missing)`,
  String.raw`No manifest upload host set`,
  String.raw`Failed finishing upload (Failure, transport error 5) Failure`,
  String.raw`ERROR! Failed uploading depot`,
  String.raw`ERROR! Failed to commit build for AppID 3739300 : Failure`,
  String.raw`Failed to download manifest "abc" (request failed)`,
  String.raw`Failed to open chunk store "D:\x\steamapps\content"`,
  String.raw`FAILED (No Connection)`,
  String.raw`FAILED (Invalid Password)`,
  String.raw`ERROR (Two-factor code mismatch)`,
  String.raw`FAILED (Rate Limit Exceeded)`,
  String.raw`FAILED (No cached credentials and @NoPromptForPassword is set)`,
  String.raw`ERROR! Not logged on`,
  String.raw`ERROR (No subscription)`,
  String.raw`ERROR (Account Disabled)`,
  String.raw`FAILED (Logged In Elsewhere)`,
  String.raw`FAILED (Steam client out of date)`,
  String.raw`ERROR (The current Steam realm does not match the requested resource)`,
  String.raw`ERROR! Failed to load platform info`,
  String.raw`FAILED (Invalid Platform)`,
  String.raw`ERROR! Failed to parse parameters`,
  String.raw`FAILED (Unexpected error)`,
  String.raw`ERROR! No space left on device`,
  String.raw`The process cannot access the file because it is being used by another process.`,
  String.raw`The system cannot find the path specified.`
]

test('每条诊断规则都能命中对应的真实错误样例', () => {
  assert.equal(SAMPLES.length, jsRules.length, '新增/删除规则时要同步更新测试样例')
  SAMPLES.forEach((text, i) => {
    const expected = jsRules[i].reason
    assert.ok(jsFailureRules(text).includes(expected), `Linux 第 ${i + 1} 条没有命中：${text}`)
    assert.ok(diagnose(psRules, text).includes(expected), `Windows 第 ${i + 1} 条没有命中：${text}`)
  })
})

test('这次 Cat Squeeze 的日志只给出上传 manifest 超时的原因', () => {
  const expected = jsRules.find((r) => r.pattern === 'Timeout uploading manifest').reason
  const log = [
    '[2026-12-16 20:03:18]: Starting AppID 3739300 build (flags 0x0).',
    '[2026-12-16 20:03:18]: Building depot 3739301...',
    '',
    'Building file mapping...',
    'Scanning content',
    'Uploading content...',
    '[2026-12-16 20:04:37]: ERROR! Timeout uploading manifest (size 97844)',
    '[2026-12-16 20:04:37]: ERROR! Build for depot 3739301 failed : Failure'
  ].join('\n')
  assert.deepEqual(jsFailureRules(log), [expected])
  assert.deepEqual(diagnose(psRules, log), [expected])
})

test('登录成功时也会出现的提示文本不会被误判成失败原因', () => {
  const info = [
    'Steam Console Client (c) Valve Corporation - version 1794537082',
    'Using password from STEAMSDK_BUILD_PASSWORD.',
    'Logging in using cached credentials.',
    'Steam Guard code provided.',
    'Cached credentials not found.',
    'Proceeding with login using username/password.',
    'Waiting for client config...OK',
    'Building file mapping...',
    'Uploading content...'
  ].join('\n')
  assert.deepEqual(jsFailureRules(info), [])
  assert.deepEqual(diagnose(psRules, info), [])
})

test('同一条原因只输出一次', () => {
  const accessDenied = jsRules.find((r) => r.pattern === 'Access Denied').reason
  const text = [
    'Failed to initialize build on server (Access Denied) Failure',
    'Failed to initialize build on server (Access Denied) Failure'
  ].join('\n')
  assert.deepEqual(jsFailureRules(text), [accessDenied])
  assert.deepEqual(diagnose(psRules, text), [accessDenied])
})
