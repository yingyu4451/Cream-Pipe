import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const MAIN = path.join(ROOT, 'src', 'main')
const read = (name) => fs.readFileSync(path.join(MAIN, name), 'utf8')

const SDK_EXPORTS = [
  'getPaths',
  'readSteamLogin',
  'readSteamAccounts',
  'sdkStatus',
  'detectSdkRoots',
  'globMatch',
  'analyzeContent',
  'readAppProjectDir',
  'resolveDepotPath',
  'readAppDepotRefs',
  'precheckDropDepot',
  'readApp',
  'scanApps',
  'scanOrphans',
  'adoptOrphans',
  'cleanupPreviewArtifacts',
  'syncDepotRoots',
  'suggestDepotId',
  'defaultContentRoot',
  'defaultProjectDir',
  'updateAppFields',
  'updateDepotFields',
  'addDepot',
  'removeDepot',
  'validateAppName',
  'renameApp',
  'createApp',
  'ensureDepotContentDir',
  'describeDelete',
  'deleteApp',
  'setAppBranch',
  'listHistory',
  'readLog'
]

const DROPZONE_EXPORTS = ['isArchive', 'guessAppIdFromName', 'analyzeTarget', 'applyDrop', 'cleanupProbe']

test('sdk.js 只作为 facade 再导出拆分前的 33 个具名函数', () => {
  const src = read('sdk.js')
  assert.equal(/^export\s+(?:async\s+)?(?:function|const|let|var|class)\b/m.test(src), false)
  assert.equal(/export\s+default\b/.test(src), false)

  const names = []
  for (const m of src.matchAll(/export\s*\{([^}]*)\}\s*from\s*['"]([^'"]+)['"]/g)) {
    const target = m[2]
    const targetFile = path.resolve(MAIN, target)
    assert.equal(fs.existsSync(targetFile), true, `missing target ${target}`)
    const targetSrc = fs.readFileSync(targetFile, 'utf8')
    for (const raw of m[1].split(',')) {
      const name = raw.trim()
      if (!name) continue
      names.push(name)
      const def = new RegExp(`export\\s+(?:async\\s+)?(?:function|const|let|var|class)\\s+${name}\\b`)
      assert.equal(def.test(targetSrc), true, `${target} should define ${name}`)
    }
  }
  assert.equal(names.length, SDK_EXPORTS.length)
  assert.deepEqual([...new Set(names)].sort(), [...SDK_EXPORTS].sort())
})

test('dropzone.js 保留拆分前的 5 个公开导出', () => {
  const src = read('dropzone.js')
  const names = []
  for (const m of src.matchAll(/^export\s+(?:async\s+)?function\s+(\w+)/gm)) names.push(m[1])
  for (const m of src.matchAll(/^export\s*\{([^}]*)\}(?:\s*from\s*['"]([^'"]+)['"])?/gm)) {
    for (const raw of m[1].split(',')) {
      const name = raw.trim()
      if (!name) continue
      names.push(name)
    }
  }
  assert.equal(names.length, DROPZONE_EXPORTS.length)
  assert.deepEqual([...new Set(names)].sort(), [...DROPZONE_EXPORTS].sort())
  // isArchive / guessAppIdFromName 由 archive.js 提供并在 dropzone 中再导出
  assert.match(src, /import\s*\{[^}]*\bisArchive\b[^}]*\}\s*from\s*['"]\.\/archive\.js['"]/)
  assert.match(src, /import\s*\{[^}]*\bguessAppIdFromName\b[^}]*\}\s*from\s*['"]\.\/archive\.js['"]/)
  const archiveSrc = read('archive.js')
  for (const name of ['isArchive', 'guessAppIdFromName']) {
    assert.match(archiveSrc, new RegExp(`export\\s+function\\s+${name}\\b`))
  }
  // 解压与格式识别已经移出 dropzone.js
  for (const moved of ['ARCHIVE_EXT', 'TAR_COMPRESSED_EXT', 'archiveBaseName', 'extractArchive', 'run7za', 'safeRarPath']) {
    assert.equal(new RegExp(`(?:function|const)\\s+${moved}\\b`).test(src), false, `${moved} should live in archive.js`)
  }
})

test('archive.js 提供可复用的纯函数导出', async () => {
  const mod = await import('../src/main/archive.js')
  for (const name of [
    'ARCHIVE_EXT',
    'TAR_COMPRESSED_EXT',
    'extOf',
    'isArchive',
    'guessAppIdFromName',
    'archiveBaseName',
    'safeRarPath',
    'quickStats',
    'extractArchive'
  ]) {
    assert.ok(name in mod, `archive.js should export ${name}`)
  }
  assert.equal(typeof mod.extractArchive, 'function')
  assert.equal(typeof mod.safeRarPath, 'function')
  assert.equal(typeof mod.archiveBaseName, 'function')
})
