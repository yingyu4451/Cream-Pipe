#!/usr/bin/env node
/**
 * 生成 Web API 中转服务器部署包：
 *   release/Cream-Pipe-relay-<version>.tar.gz
 *
 * 包内只有纯 Node 服务端，不需要 Electron，也没有浏览器客户端界面。
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const releaseDir = path.join(root, 'release')
const stageRoot = path.join(releaseDir, '.relay-stage')
const stage = path.join(stageRoot, 'cream-pipe-relay')
const archive = path.join(releaseDir, `Cream-Pipe-relay-${pkg.version}.tar.gz`)

fs.rmSync(stageRoot, { recursive: true, force: true })
fs.mkdirSync(stage, { recursive: true })

function copy(relSrc, relDest = relSrc) {
  const src = path.join(root, relSrc)
  const dest = path.join(stage, relDest)
  if (!fs.existsSync(src)) throw new Error(`missing ${relSrc}`)
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  fs.cpSync(src, dest, { recursive: true, dereference: true })
}

fs.writeFileSync(
  path.join(stage, 'package.json'),
  JSON.stringify(
    {
      name: 'cream-pipe-relay',
      version: pkg.version,
      private: true,
      license: pkg.license,
      description: 'Cream Pipe Web API relay server',
      scripts: { start: 'node server/relay.mjs' }
    },
    null,
    2
  ) + '\n'
)

copy('LICENSE')
copy('server/relay.mjs', 'server/relay.mjs')
copy('deploy/cream-pipe-relay.service', 'deploy/cream-pipe-relay.service')
copy('deploy/nginx.conf.example', 'deploy/nginx.conf.example')
copy('docs/relay-deployment.md', 'docs/relay-deployment.md')
copy('docs/relay-deployment.en.md', 'docs/relay-deployment.en.md')

if (process.platform !== 'win32') {
  try {
    fs.chmodSync(path.join(stage, 'server', 'relay.mjs'), 0o755)
  } catch {
    /* ignore */
  }
}

fs.mkdirSync(releaseDir, { recursive: true })
try {
  fs.rmSync(archive, { force: true })
  execFileSync('tar', ['-czf', archive, '-C', stageRoot, 'cream-pipe-relay'], { stdio: 'inherit' })
} finally {
  fs.rmSync(stageRoot, { recursive: true, force: true })
}

const size = fs.statSync(archive).size
console.log(`Relay bundle: ${path.relative(root, archive)} (${(size / 1024).toFixed(1)} KB)`)
