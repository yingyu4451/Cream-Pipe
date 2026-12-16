#!/usr/bin/env node
/**
 * 根据 src/renderer/src/icons.json 生成离线图标子集：
 *   - 运行时只打包实际用到的图标，不依赖 Iconify 在线 API；
 *   - 图标数据来自开发依赖 @iconify-json/tabler、@iconify-json/mdi；
 *   - 更改或新增图标：编辑 icons.json 后运行 `pnpm icons`。
 *
 * 图标集许可：Tabler Icons（MIT）、Material Design Icons（Apache-2.0）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const mapPath = path.join(root, 'src', 'renderer', 'src', 'icons.json')
const outPath = path.join(root, 'src', 'renderer', 'src', 'icon-data.js')
const map = JSON.parse(fs.readFileSync(mapPath, 'utf8'))

const groups = new Map()
for (const [component, id] of Object.entries(map)) {
  const [prefix, name] = String(id).split(':')
  if (!prefix || !name) throw new Error(`Invalid icon id for ${component}: ${id}`)
  if (!groups.has(prefix)) groups.set(prefix, new Map())
  const names = groups.get(prefix)
  if (!names.has(name)) names.set(name, component)
}

const collections = []
for (const [prefix, names] of groups) {
  const setPath = path.join(root, 'node_modules', '@iconify-json', prefix, 'icons.json')
  if (!fs.existsSync(setPath)) {
    throw new Error(`Missing icon set package @iconify-json/${prefix} (needed by: ${[...names.values()].join(', ')})`)
  }
  const set = JSON.parse(fs.readFileSync(setPath, 'utf8'))
  const icons = {}
  for (const [name, component] of names) {
    const data = set.icons?.[name]
    if (!data) throw new Error(`Icon not found: ${prefix}:${name} (from ${component})`)
    icons[name] = data
  }
  collections.push({
    prefix,
    width: set.width || 24,
    height: set.height || 24,
    icons
  })
}

const banner = `// 由 scripts/update-icons.mjs 根据 icons.json 生成，请勿手改。\n` +
  `// Iconify 离线图标子集；图标来自 Tabler Icons（MIT）与 Material Design Icons（Apache-2.0）。\n` +
  `// 更改图标：编辑 icons.json 后运行 pnpm icons。\n`

fs.writeFileSync(outPath, `${banner}export const iconCollections = ${JSON.stringify(collections, null, 2)}\n`)
const count = collections.reduce((sum, c) => sum + Object.keys(c.icons).length, 0)
console.log(`Wrote ${path.relative(root, outPath)}: ${count} icons in ${collections.map((c) => c.prefix).join(', ')}`)
