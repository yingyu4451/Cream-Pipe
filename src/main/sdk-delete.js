/**
 * 删除 App 的描述与执行（从 sdk.js 拆出）。
 */

import fs from 'node:fs'
import { t } from './i18n.js'
import { readApp } from './sdk-apps.js'
import { walk } from './sdk-content.js'
import { isInsideBuildsRoot } from './sdk-paths.js'

/** 先算清楚会删掉什么，让确认框能显示真实数字 */
export function describeDelete(appDirName, settings) {
  const app = readApp(appDirName, settings)
  if (app.error) return { ok: false, error: app.error }

  let scriptFiles = 0
  let scriptBytes = 0
  try {
    for (const f of walk(app.dir)) {
      scriptFiles++
      scriptBytes += f.size
    }
  } catch {
    /* ignore */
  }

  const content = app.depots.map((d) => {
    const cr = d.contentRoot
    const exists = !!cr && fs.existsSync(cr)
    const a = d.analysis || {}
    return {
      depotId: d.id,
      platform: d.platform,
      path: cr,
      exists,
      files: a.fileCount || 0,
      bytes: a.totalBytes || 0,
      // 只有位于 buildsRoot 里面的目录才允许删
      deletable: exists && isInsideBuildsRoot(cr, settings)
    }
  })

  // 项目文件夹是 App 层 ContentRoot，也是各平台内容目录的父目录。
  // App 创建时还不一定有 Depot，项目文件夹本身也可能还留着用户放进去的文件。
  const projectPath = String(app.projectDir || '').trim()
  const projectExists = !!projectPath && fs.existsSync(projectPath)
  const project = {
    path: projectPath,
    exists: projectExists,
    // 和内容目录用同一条安全边界：只允许删 buildsRoot 里面的目录
    deletable: projectExists && isInsideBuildsRoot(projectPath, settings)
  }

  return {
    ok: true,
    dirName: app.dirName,
    appId: app.appId,
    scripts: { path: app.dir, files: scriptFiles, bytes: scriptBytes },
    project,
    content
  }
}

/**
 * 删掉一个 App。
 * 默认只删 scripts 下的脚本目录；内容目录和项目文件夹要显式 deleteContent 才动，
 * 而且都必须位于 buildsRoot 之内 —— 构建产物是最贵的东西，不能手滑删掉。
 */
export function deleteApp(appDirName, { deleteContent = false } = {}, settings) {
  const app = readApp(appDirName, settings)
  if (app.error) return { ok: false, error: app.error }

  const removed = { scripts: [], content: [], skipped: [], project: '' }

  if (deleteContent) {
    for (const d of app.depots) {
      const cr = d.contentRoot
      if (!cr || !fs.existsSync(cr)) continue
      if (!isInsideBuildsRoot(cr, settings)) {
        removed.skipped.push(cr)
        continue
      }
      try {
        fs.rmSync(cr, { recursive: true, force: true })
        removed.content.push(cr)
      } catch (e) {
        removed.skipped.push(`${cr}（${e.message}）`)
      }
    }

    // 各内容目录处理完后再删项目文件夹：内容目录通常就是它下面的平台子目录，
    // 子目录先删掉，这里再把项目文件夹本身和剩余文件一起清掉。
    const projectDir = String(app.projectDir || '').trim()
    if (projectDir && fs.existsSync(projectDir)) {
      if (!isInsideBuildsRoot(projectDir, settings)) {
        removed.skipped.push(projectDir)
      } else {
        try {
          fs.rmSync(projectDir, { recursive: true, force: true })
          removed.project = projectDir
        } catch (e) {
          removed.skipped.push(`${projectDir}（${e.message}）`)
        }
      }
    }
  }

  try {
    removed.scripts = fs.readdirSync(app.dir)
    fs.rmSync(app.dir, { recursive: true, force: true })
  } catch (e) {
    return { ok: false, error: t('删除脚本目录失败：{message}', { message: e.message }) }
  }

  return { ok: true, dirName: appDirName, appId: app.appId, removed }
}
