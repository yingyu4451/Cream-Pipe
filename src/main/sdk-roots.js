/**
 * Depot 内容目录重排：把每个 Depot 的内容目录同步到「项目文件夹\<平台后缀>」。
 *
 * 从 sdk.js 拆出。
 */

import path from 'node:path'
import { t } from './i18n.js'
import { platformById, guessPlatform } from './vdf-edit.js'
import { readApp } from './sdk-apps.js'
import { updateAppFields, updateDepotFields } from './sdk-write.js'
import { ensureContentDir } from './sdk-paths.js'

/**
 * 把一个 App 下每个 Depot 的内容目录重排成「项目文件夹\<平台后缀>」。
 *
 * 一个 App 一个项目文件夹、各平台在它下面分子目录（MyGame\win64、MyGame\macos…），
 * 这是 Steam 的原生玩法。换了项目文件夹之后各 Depot 的路径必须跟着走，
 * 否则它们还指着旧地方，构建时读到的是过期的内容。
 */
export function syncDepotRoots(appDirName, projectDir, settings) {
  const app = readApp(appDirName, settings)
  if (app.error) return { ok: false, error: app.error }

  const base = String(projectDir ?? app.contentRoot ?? '').trim()
  if (!base) return { ok: false, error: t('项目文件夹是空的') }

  const same = (a, b) =>
    path.resolve(String(a || '')).replace(/[\\/]+$/, '').toLowerCase() ===
    path.resolve(String(b || '')).replace(/[\\/]+$/, '').toLowerCase()

  const changed = []
  const dirsCreated = []
  // 项目文件夹本身也要落进 app vdf —— 界面上那一格读的就是它。
  // 不写的话用户点完「重排」再打开编辑，项目文件夹还是空的。
  if (!same(app.contentRoot, base)) {
    const ra = updateAppFields(appDirName, { contentRoot: base }, settings)
    if (!ra.ok) return { ok: false, error: ra.error }
  }
  for (const d of app.depots) {
    if (d.missing) continue
    // d.platform 是显示名（Windows 64 / macOS…），platformById 要的是 id
    // （win64 / macos…）；用错会把所有非 win64 的 Depot 都改到 win64 目录。
    const want = path.join(base, platformById(d.platformId || guessPlatform(d.file) || 'win64').suffix)
    if (same(d.contentRoot, want)) continue
    const r = updateDepotFields(appDirName, d.file, { contentRoot: want }, settings)
    if (!r.ok) return { ok: false, error: r.error }
    const m = ensureContentDir(want)
    if (m.created) dirsCreated.push(want)
    changed.push({ depotId: d.id, platform: d.platform, from: d.contentRoot, to: want })
  }
  ensureContentDir(base)
  return { ok: true, projectDir: base, changed, dirsCreated }
}
