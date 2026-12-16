#!/usr/bin/env node
/**
 * 显式运行 test/ 下的测试文件。
 * Node 24 的 `node --test test` 会把目录参数当模块加载；而不带参数的 `node --test`
 * 又会把 scripts/test-*.mjs 等历史脚本也当成测试。跨平台且可预测的做法是自己列文件。
 */
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const testDir = path.join(root, 'test')
const files = fs
  .readdirSync(testDir)
  .filter((name) => name.endsWith('.test.mjs'))
  .sort()
  .map((name) => path.join(testDir, name))

if (!files.length) {
  console.error('No test/*.test.mjs files found')
  process.exit(1)
}

const result = spawnSync(process.execPath, ['--test', ...files], {
  cwd: root,
  stdio: 'inherit'
})
process.exit(result.status ?? 1)
