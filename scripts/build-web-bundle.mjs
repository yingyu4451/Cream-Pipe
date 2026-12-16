#!/usr/bin/env node
/**
 * 生成可直接部署到 nginx 的网页版压缩包：
 *   release/Cream-Pipe-web-<version>.tar.gz
 *
 * 包内结构：
 *   package.json
 *   server/web.cjs            ← Node 后端启动器（scripts/web-node.cjs）
 *   out/main/index.js         ← 编译后的主进程（--web 模式）
 *   out/renderer/**           ← 静态前端（nginx root 指到这里）
 *   resources/scripts/**      ← 随包的 build/check 脚本
 *   node_modules/{7zip-bin,node-pty,node-unrar-js}  ← 后端运行时依赖
 *   deploy/nginx.conf.example, deploy/cream-pipe-web.service
 *   docs/web-deployment*.md
 *
 * 先跑 `pnpm build`（或 `pnpm build:web`）再执行。
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const releaseDir = path.join(root, 'release')
const stageRoot = path.join(releaseDir, '.web-stage')
const stage = path.join(stageRoot, 'cream-pipe-web')
const archive = path.join(releaseDir, `Cream-Pipe-web-${pkg.version}.tar.gz`)

if (!fs.existsSync(path.join(root, 'out', 'main', 'index.js'))) {
  console.error('out/main/index.js missing — run `pnpm build` first')
  process.exit(1)
}
if (!fs.existsSync(path.join(root, 'out', 'renderer', 'index.html'))) {
  console.error('out/renderer/index.html missing — run `pnpm build` first')
  process.exit(1)
}

fs.rmSync(stageRoot, { recursive: true, force: true })
fs.mkdirSync(stage, { recursive: true })

function copy(relSrc, relDest = relSrc) {
  const src = path.join(root, relSrc)
  const dest = path.join(stage, relDest)
  if (!fs.existsSync(src)) throw new Error(`missing ${relSrc}`)
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  // dereference：pnpm 的 node_modules 顶层条目是指向 .pnpm 的符号链接，
  // 必须把真实目录内容复制进部署包，否则 Linux 上解压后链接会断
  fs.cpSync(src, dest, { recursive: true, dereference: true })
}

// 精简版 package.json：只留运行时信息，版本号与平台保持一致
const webPkg = {
  name: pkg.name,
  version: pkg.version,
  private: true,
  description: pkg.description,
  repository: pkg.repository,
  main: pkg.main,
  dependencies: {
    '7zip-bin': pkg.dependencies['7zip-bin'],
    'node-pty': pkg.dependencies['node-pty'],
    'node-unrar-js': pkg.dependencies['node-unrar-js']
  }
}
fs.writeFileSync(path.join(stage, 'package.json'), JSON.stringify(webPkg, null, 2) + '\n')

copy('out/main/index.js', 'out/main/index.js')
copy('out/renderer', 'out/renderer')
copy('resources/scripts', 'resources/scripts')
copy('scripts/web-node.cjs', 'server/web.cjs')
copy('deploy/nginx.conf.example', 'deploy/nginx.conf.example')
copy('deploy/cream-pipe-web.service', 'deploy/cream-pipe-web.service')
copy('docs/web-deployment.md', 'docs/web-deployment.md')
copy('docs/web-deployment.en.md', 'docs/web-deployment.en.md')

// ---- 运行时依赖（不需要 electron / electron-updater） ----
copy('node_modules/7zip-bin', 'node_modules/7zip-bin')
copy('node_modules/node-unrar-js', 'node_modules/node-unrar-js')

// node-pty 只带运行时需要的部分，去掉体积很大的 .pdb 和测试/源码映射
const ptySrc = path.join(root, 'node_modules', 'node-pty')
const ptyDest = path.join(stage, 'node_modules', 'node-pty')
fs.mkdirSync(ptyDest, { recursive: true })
fs.copyFileSync(path.join(ptySrc, 'package.json'), path.join(ptyDest, 'package.json'))
for (const sub of ['lib', 'prebuilds']) {
  fs.cpSync(path.join(ptySrc, sub), path.join(ptyDest, sub), {
    recursive: true,
    dereference: true,
    filter: (src) => !/\.(pdb|map)$/i.test(src) && !/\.test\.js$/i.test(src)
  })
}
// 也带上 license/typings（体积很小）
for (const extra of ['LICENSE', 'typings']) {
  const p = path.join(ptySrc, extra)
  if (fs.existsSync(p)) fs.cpSync(p, path.join(ptyDest, extra), { recursive: true, dereference: true })
}

// 保证 Unix 下的可执行位（在 Linux/macOS runner 上构建时尤其重要）
if (process.platform !== 'win32') {
  for (const rel of [
    'node_modules/7zip-bin/linux/x64/7za',
    'node_modules/7zip-bin/linux/arm64/7za',
    'node_modules/7zip-bin/mac/x64/7za',
    'node_modules/7zip-bin/mac/arm64/7za',
    'node_modules/node-pty/prebuilds/darwin-x64/spawn-helper',
    'node_modules/node-pty/prebuilds/darwin-arm64/spawn-helper'
  ]) {
    const p = path.join(stage, rel)
    if (fs.existsSync(p)) {
      try {
        fs.chmodSync(p, 0o755)
      } catch {
        /* ignore */
      }
    }
  }
}

fs.mkdirSync(releaseDir, { recursive: true })
try {
  fs.rmSync(archive, { force: true })
  execFileSync('tar', ['-czf', archive, '-C', stageRoot, 'cream-pipe-web'], { stdio: 'inherit' })
} finally {
  fs.rmSync(stageRoot, { recursive: true, force: true })
}

const size = fs.statSync(archive).size
console.log(`Web bundle: ${path.relative(root, archive)} (${(size / 1024 / 1024).toFixed(2)} MB)`)
