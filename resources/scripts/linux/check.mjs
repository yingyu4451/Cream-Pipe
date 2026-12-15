#!/usr/bin/env node
// steam-sdk-tool:script-version 1
/**
 * check.mjs — Linux 版的 SteamPipe 配置/内容检查脚本（独立于 Windows 的 check.ps1）
 *
 * 用法：
 *   node check.mjs --sdk /path/to/SteamSDK
 *   node check.mjs --content-builder /path/to/SteamSDK/tools/ContentBuilder --app MyGame
 *   node check.mjs --sdk /path/to/SteamSDK --app MyGame --show-included
 *   # 也可以把本文件复制到 ContentBuilder/ 根目录后直接：node check.mjs
 *
 * 与 Windows 的 tools\ContentBuilder\check.ps1 做同样的离线检查：
 *   - app_*.vdf 括号是否配平、AppID 是否存在
 *   - app vdf 引用的 depot 脚本是否存在、DepotID 是否对得上、FileMapping 是否存在
 *   - ContentRoot 是否存在且非空
 *   - 按 FileExclusion 计算真正会上传的文件，并提示疑似调试文件
 *
 * 不登录 Steam、不修改任何 VDF；只读取并打印报告。
 * 需要 Node.js 18+，无第三方依赖。
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url))
const SKIP_DIRS = new Set(['_templates', '_new_app_template'])
const SUSPICIOUS_EXT = new Set(['.log', '.pdb', '.ps1', '.bat', '.cmd', '.ilk', '.exp', '.iobj', '.ipdb'])
const SUSPICIOUS_PARTS = ['DoNotShip', 'PlayerLogs', 'mem-diag', 'CrashDump', 'Crash_']

function usage() {
  console.log(`Usage:
  node check.mjs --sdk <SteamSDK>            check all apps (SDK root contains tools/ContentBuilder)
  node check.mjs --content-builder <dir>     check all apps (directory is ContentBuilder)
  node check.mjs --app <name>                check only one App folder
  node check.mjs --show-included             print files that would be uploaded (first 40)
  node check.mjs --sdk <SteamSDK> --app <name> --show-included

Options (PowerShell-style names also accepted):
  -App, --app <name>
  -ShowIncluded, --show-included
  -Sdk, --sdk <dir>                 Steamworks SDK root
  -ContentBuilder, --content-builder <dir>
  -Help, --help

The script can also be copied into ContentBuilder/ and run as: node check.mjs`)
}

function takeValue(argv, i) {
  if (i + 1 >= argv.length) throw new Error(`Missing value for ${argv[i]}`)
  return argv[i + 1]
}

function parseArgs(argv) {
  const opts = { app: '', showIncluded: false, sdk: '', contentBuilder: '' }
  for (let i = 0; i < argv.length; i += 1) {
    const raw = argv[i]
    const eq = raw.indexOf('=')
    const key = (eq >= 0 ? raw.slice(0, eq) : raw).toLowerCase()
    const inline = eq >= 0 ? raw.slice(eq + 1) : null
    const val = () => {
      if (inline != null) return inline
      const v = takeValue(argv, i)
      i += 1
      return v
    }
    switch (key) {
      case '--app':
      case '-app':
        opts.app = val()
        break
      case '--show-included':
      case '-showincluded':
        opts.showIncluded = true
        break
      case '--sdk':
      case '-sdk':
        opts.sdk = val()
        break
      case '--content-builder':
      case '-contentbuilder':
        opts.contentBuilder = val()
        break
      case '--help':
      case '-help':
      case '-h':
      case '/?':
        usage()
        process.exit(0)
        break
      default:
        throw new Error(`Unknown argument: ${raw} (use --help)`)
    }
  }
  return opts
}

function findContentBuilder(opts) {
  if (opts.contentBuilder) {
    const dir = path.resolve(opts.contentBuilder)
    if (!fs.existsSync(path.join(dir, 'scripts'))) {
      throw new Error(`ContentBuilder not found or has no scripts folder: ${dir}`)
    }
    return dir
  }
  if (opts.sdk) {
    const root = path.resolve(opts.sdk)
    const direct = path.join(root, 'tools', 'ContentBuilder')
    const candidate = fs.existsSync(path.join(direct, 'scripts')) ? direct : root
    if (!fs.existsSync(path.join(candidate, 'scripts'))) {
      throw new Error(`ContentBuilder not found under SDK root: ${root}`)
    }
    return candidate
  }
  // 复制到 ContentBuilder/ 根目录直接运行时
  if (fs.existsSync(path.join(SCRIPT_DIR, 'scripts'))) return SCRIPT_DIR
  const env = process.env.STEAMSDK_CONTENT_BUILDER || ''
  if (env) {
    const dir = path.resolve(env)
    if (!fs.existsSync(path.join(dir, 'scripts'))) {
      throw new Error(`STEAMSDK_CONTENT_BUILDER does not contain a scripts folder: ${dir}`)
    }
    return dir
  }
  throw new Error(
    'ContentBuilder not found. Pass --sdk <SteamSDK> or --content-builder <.../tools/ContentBuilder>, ' +
      'or copy check.mjs into ContentBuilder/.'
  )
}

function readVdf(file) {
  const raw = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')
  const text = raw.replace(/\/\/.*$/gm, '')
  const pairs = []
  const re = /"([^"]+)"\s+"([^"]+)"/g
  let m
  while ((m = re.exec(text))) pairs.push({ key: m[1], value: m[2] })
  return {
    path: file,
    text,
    open: (text.match(/\{/g) || []).length,
    close: (text.match(/\}/g) || []).length,
    pairs
  }
}

function getKey(vdf, key) {
  const k = key.toLowerCase()
  const hit = vdf.pairs.find((p) => p.key.toLowerCase() === k)
  return hit ? hit.value : null
}

function getExclusions(vdf) {
  return vdf.pairs.filter((p) => p.key.toLowerCase() === 'fileexclusion').map((p) => p.value)
}

function resolveContentRoot(raw, baseDir) {
  if (!raw) return ''
  if (path.isAbsolute(raw)) return path.normalize(raw)
  return path.resolve(baseDir, raw.replace(/\\/g, '/'))
}

/** 和工具里 sdk.js / PowerShell -like 保持一致的通配符匹配：* 跨目录、大小写不敏感 */
function globToRegExp(pattern) {
  let out = ''
  for (const ch of pattern) {
    if (ch === '*') out += '.*'
    else if (ch === '?') out += '.'
    else out += ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  }
  return new RegExp(`^${out}$`, 'i')
}

function makeMatcher(patterns) {
  const rules = patterns.map((p) => ({
    raw: p,
    re: globToRegExp(String(p).replace(/\//g, '\\'))
  }))
  return (rel) => rules.find((r) => r.re.test(String(rel).replace(/\//g, '\\')))
}

function walkFiles(root) {
  const out = []
  const visit = (dir) => {
    let entries
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true })
    } catch {
      return
    }
    for (const e of entries) {
      const full = path.join(dir, e.name)
      let st
      try {
        st = fs.lstatSync(full)
      } catch {
        continue
      }
      if (st.isSymbolicLink()) continue
      if (st.isDirectory()) {
        visit(full)
      } else if (st.isFile()) {
        out.push({ full, size: st.size })
      }
    }
  }
  visit(root)
  return out
}

function formatMb(bytes) {
  return (bytes / (1024 * 1024)).toFixed(1)
}

function main() {
  const opts = parseArgs(process.argv.slice(2))
  const cb = findContentBuilder(opts)
  const scriptsDir = path.join(cb, 'scripts')

  let apps
  if (opts.app) {
    apps = [opts.app]
  } else {
    apps = fs
      .readdirSync(scriptsDir, { withFileTypes: true })
      .filter((e) => e.isDirectory() && !SKIP_DIRS.has(e.name))
      .map((e) => e.name)
      .sort((a, b) => a.localeCompare(b))
  }

  let totalProblems = 0

  for (const appName of apps) {
    const dir = path.join(scriptsDir, appName)
    console.log('')
    console.log(`=== ${appName} ===`)

    if (!fs.existsSync(dir)) {
      console.log(`  MISSING FOLDER: ${dir}`)
      totalProblems += 1
      continue
    }

    let appVdfs
    try {
      appVdfs = fs
        .readdirSync(dir, { withFileTypes: true })
        .filter((e) => e.isFile() && /^app_.*\.vdf$/i.test(e.name) && !e.name.startsWith('_preview_'))
        .map((e) => e.name)
        .sort((a, b) => a.localeCompare(b))
    } catch {
      appVdfs = []
    }
    if (appVdfs.length === 0) {
      console.log('  no app_*.vdf')
      totalProblems += 1
      continue
    }

    for (const appVdfName of appVdfs) {
      const appVdfPath = path.join(dir, appVdfName)
      const problems = []
      let av
      try {
        av = readVdf(appVdfPath)
      } catch (e) {
        console.log(`  ${appVdfName}`)
        console.log(`    PROBLEM: cannot read: ${e.message}`)
        totalProblems += 1
        continue
      }

      if (av.open !== av.close) {
        problems.push(`unbalanced braces: ${av.open} '{' vs ${av.close} '}'`)
      }

      const appId = getKey(av, 'AppID')
      const contentRaw = getKey(av, 'ContentRoot')
      if (!appId) problems.push('no AppID')
      const appContentRoot = resolveContentRoot(contentRaw, dir)

      console.log(`  ${appVdfName}`)
      console.log(`    AppID      : ${appId || ''}`)
      console.log(`    ContentRoot: ${contentRaw ? appContentRoot : '(未设置 — 各 depot 用各自的)'}`)

      const depotRefs = []
      const depotsBlock = /"Depots"\s*\{([^}]*)\}/is.exec(av.text)
      if (depotsBlock) {
        const re = /"([^"]+)"\s+"([^"]+)"/g
        let m
        while ((m = re.exec(depotsBlock[1]))) depotRefs.push({ id: m[1], file: m[2] })
      }
      if (depotRefs.length === 0) problems.push('no depots listed')

      const allExclusions = []
      const contentRoots = []

      for (const d of depotRefs) {
        const dp = path.isAbsolute(d.file) ? d.file : path.join(dir, d.file.replace(/\\/g, '/'))
        if (!fs.existsSync(dp)) {
          problems.push(`depot script not found: ${d.file}`)
          console.log(`    depot ${d.id} : FILE MISSING (${d.file})`)
          continue
        }
        let dv
        try {
          dv = readVdf(dp)
        } catch (e) {
          problems.push(`cannot read depot script ${d.file}: ${e.message}`)
          console.log(`    depot ${d.id} : READ FAILED (${d.file})`)
          continue
        }
        if (dv.open !== dv.close) problems.push(`unbalanced braces in ${d.file}`)

        const dvId = getKey(dv, 'DepotID')
        if (String(dvId ?? '').toLowerCase() !== String(d.id).toLowerCase()) {
          problems.push(`DepotID mismatch: app says '${d.id}', ${d.file} says '${dvId ?? ''}'`)
        }
        if (!/"FileMapping"\s*\{/i.test(dv.text)) problems.push(`no FileMapping block in ${d.file}`)

        const ownRaw = getKey(dv, 'contentroot')
        const own = !!ownRaw
        let crRaw = ownRaw
        let crBase = path.dirname(dp)
        if (!crRaw) {
          crRaw = contentRaw
          crBase = dir
        }
        let cr = ''
        if (crRaw) cr = resolveContentRoot(crRaw, crBase)
        if (!cr) {
          problems.push(`${d.file} 没有 contentroot，app 脚本也没有 -> 上传时会不知道传哪个目录`)
        } else {
          contentRoots.push(cr)
        }
        allExclusions.push(...getExclusions(dv))

        const mark = String(dvId ?? '').toLowerCase() === String(d.id).toLowerCase() ? 'ok' : 'MISMATCH'
        const src = own ? 'own' : 'app'
        console.log(`    depot ${d.id} : ${d.file} [${mark}] [${src}] contentroot=${cr}`)
      }

      const uniqueExclusions = [...new Set(allExclusions)]
      console.log(`    exclusions : ${uniqueExclusions.length} rules`)
      const matchExclusion = makeMatcher(uniqueExclusions)

      const uniqueRoots = [...new Set(contentRoots.filter(Boolean))]
      for (const cr of uniqueRoots) {
        if (!fs.existsSync(cr)) {
          problems.push(`ContentRoot does not exist: ${cr}`)
          continue
        }
        const files = walkFiles(cr)
        if (files.length === 0) {
          problems.push(`ContentRoot is empty: ${cr}`)
          continue
        }

        let excluded = 0
        const included = []
        for (const f of files) {
          const rel = path.relative(cr, f.full)
          if (matchExclusion(rel)) excluded += 1
          else included.push({ full: f.full, rel, size: f.size })
        }
        const includedBytes = included.reduce((n, f) => n + f.size, 0)
        console.log(
          `    content    : ${files.length} files on disk, ${excluded} excluded, ${included.length} would upload (${formatMb(includedBytes)} MB)`
        )

        const suspicious = included.filter((f) => {
          const ext = path.extname(f.rel).toLowerCase()
          if (SUSPICIOUS_EXT.has(ext)) return true
          const low = f.rel.toLowerCase()
          return SUSPICIOUS_PARTS.some((part) => low.includes(part.toLowerCase()))
        })

        if (suspicious.length > 0) {
          problems.push(`${suspicious.length} suspicious file(s) would still be uploaded`)
          console.log('    SUSPICIOUS (would be uploaded):')
          for (const f of suspicious.slice(0, 25)) console.log(`       ${f.rel}`)
        }
        if (opts.showIncluded) {
          console.log('    included files:')
          for (const f of included.slice(0, 40)) console.log(`       ${f.rel}`)
          if (included.length > 40) console.log(`       ... and ${included.length - 40} more`)
        }
      }

      if (problems.length > 0) {
        console.log('    PROBLEMS:')
        for (const p of problems) console.log(`      - ${p}`)
        totalProblems += problems.length
      } else {
        console.log('    OK')
      }
    }
  }

  console.log('')
  if (totalProblems === 0) {
    console.log('ALL CHECKS PASSED')
    process.exitCode = 0
  } else {
    console.log(`${totalProblems} problem(s) found`)
    process.exitCode = 1
  }
}

try {
  main()
} catch (e) {
  console.error(`ERROR: ${e.message}`)
  process.exitCode = 1
}
