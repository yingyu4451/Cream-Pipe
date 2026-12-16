/**
 * 把文件夹 / 压缩包拖到窗口里，先看它是什么，再决定塞进哪个 Depot。
 *
 * 这里只做「看」和「放」，不猜用户想干什么 —— 平台的判断都给出依据，
 * 用户可以在弹窗里改。
 */

import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'
import bin7z from '7zip-bin'
import unrarNs from 'node-unrar-js'
import { platformById, platformFromOsArch } from './vdf-edit.js'
import { addDepot, updateDepotFields, readAppProjectDir, precheckDropDepot } from './sdk.js'
import { setDepotMeta } from './store.js'
import { t } from './i18n.js'
import { replaceDirContents, samePath } from './content-dir.mjs'

/** 支持的压缩包格式：zip/7z/tar 系用随包的 7za，rar 用 node-unrar-js（unrar 的 WASM 版） */
const ARCHIVE_EXT = ['.zip', '.7z', '.rar', '.tar', '.tar.gz', '.tgz', '.tar.bz2', '.tbz2', '.tar.xz', '.txz']
/** 这些是「压缩过的 tar」：7za 只能先剥外层压缩，再按 tar 解一遍 */
const TAR_COMPRESSED_EXT = ['.tar.gz', '.tgz', '.tar.bz2', '.tbz2', '.tar.xz', '.txz']

/** 走目录时最多看这么多项 —— 一个 Unity 包一万多个文件，全统计会很慢 */
const MAX_ENTRIES = 30000

// 模块加载时就会求值的常量表：label 保持中文，返回给界面时再 t(label)
const JUNK = [
  { re: /_BurstDebugInformation_DoNotShip$/i, label: 'Burst 调试信息目录', rule: '*BurstDebugInformation_DoNotShip\\*' }, // i18n-ignore
  { re: /\.pdb$/i, label: '符号文件 .pdb', rule: '*.pdb' }, // i18n-ignore
  { re: /\.dSYM$/i, label: '符号目录 .dSYM', rule: '*.dSYM\\*' }, // i18n-ignore
  { re: /\.log$/i, label: '日志 .log', rule: '*.log' }, // i18n-ignore
  { re: /^steam_appid\.txt$/i, label: 'steam_appid.txt', rule: 'steam_appid.txt' },
  { re: /^(logs|tools|CrashReports|Crashes)$/i, label: '调试目录', rule: null } // i18n-ignore
]

function extOf(p) {
  const b = path.basename(p).toLowerCase()
  for (const ext of ['.tar.gz', '.tar.bz2', '.tar.xz']) {
    if (b.endsWith(ext)) return ext
  }
  return path.extname(b)
}

export function isArchive(p) {
  return ARCHIVE_EXT.includes(extOf(p))
}

/** 从 Unity 自动生成的文件夹名里抠 AppID：MyGame Steam(Body-1234567) B0.7.9 20260429 */
export function guessAppIdFromName(name) {
  const m = String(name).match(/Steam\([A-Za-z]*-(\d{3,})\)/)
  return m ? m[1] : ''
}

/** realpath 失败（路径还不存在）时退回字面路径 */
function realPathSafe(p) {
  try {
    return fs.realpathSync.native(p)
  } catch {
    return path.resolve(p)
  }
}

/** child 是否正好是 parent 的下一层（不能等于 parent，也不能更深） */
function isDirectChild(parent, child) {
  const rel = path.relative(parent.toLowerCase(), child.toLowerCase())
  return !!rel && !rel.startsWith('..') && !path.isAbsolute(rel) && !rel.includes(path.sep)
}

/** 把 replaceDirContents 抛出的错误翻译成用户看得懂的话 */
function copyErrorMessage(e, src, dest) {
  if (e?.code === 'root') return t('不能清空整个磁盘：{path}', { path: dest })
  if (e?.code === 'dest-in-source') {
    return t('源文件夹包含了目标内容目录，不能先清空再导入：{src} → {dest}', { src, dest })
  }
  if (e?.code === 'missing-source') return t('找不到要导入的文件夹：{path}', { path: src })
  if (e?.code === 'empty-source') return t('要导入的文件夹是空的，没有清空目标目录')
  if (e?.code === 'unreadable-source') {
    return t('读不了要导入的文件夹：{message}', { message: e?.message || '' })
  }
  if (e?.code === 'dest-unavailable') {
    return t('目标内容目录不可用：{message}', { message: e?.message || '' })
  }
  if (e?.phase === 'stage') return t('准备导入暂存目录失败：{message}', { message: e?.message || '' })
  if (e?.phase === 'clear') {
    return t('清空内容目录失败：{message}（可能有文件被占用，关掉占用它的程序再试）', {
      message: e?.message || ''
    })
  }
  return t('复制失败：{message}（旧文件已清空，重新导入一次即可）', { message: e?.message || '' })
}

/** 从名字里猜平台：.../win64、.../macos、MyGame_Win64 之类 */
function platformFromName(name) {
  const n = String(name).toLowerCase()
  if (/mac|osx|darwin/.test(n)) return 'macos'
  if (/linuxarm|arm64/.test(n)) return 'linuxarm64'
  if (/linux/.test(n)) return 'linux'
  if (/win32|x86(?!_64)|32bit/.test(n)) return 'win32'
  if (/win64|win|x64/.test(n)) return 'win64'
  return ''
}

/**
 * 看一个目录：什么平台、多少文件、有没有 Unity 特征、有没有该排除的垃圾。
 * 只看两层深，够判断了。
 */
function inspectDir(dir) {
  const out = {
    files: 0,
    bytes: 0,
    truncated: false,
    top: [], // 根下的条目名
    markers: [],
    junk: [],
    hasAppBundle: false,
    appBundles: [],
    exeNames: [],
    hasDataDir: false,
    hasUnityPlayerDll: false,
    hasUnityPlayerSo: false,
    hasMacUnity: false,
    executableLinux: []
  }
  // 同一条规则只报一次；比较的是中文原文，和界面语言无关
  const seenJunk = new Set()

  const walk = (d, depth) => {
    let entries
    try {
      entries = fs.readdirSync(d, { withFileTypes: true })
    } catch {
      return
    }
    for (const e of entries) {
      if (out.files >= MAX_ENTRIES) {
        out.truncated = true
        return
      }
      const full = path.join(d, e.name)
      const rel = path.relative(dir, full)
      if (depth === 0) out.top.push(e.name)

      // 垃圾特征只看目录名和文件名，不看内容
      if (depth <= 3) {
        for (const j of JUNK) {
          if (j.re.test(e.name) && !seenJunk.has(j.label)) {
            seenJunk.add(j.label)
            out.junk.push({ label: t(j.label), sample: rel, rule: j.rule })
          }
        }
      }

      if (e.isDirectory()) {
        if (e.name.toLowerCase().endsWith('.app')) {
          out.hasAppBundle = true
          if (out.appBundles.length < 8) out.appBundles.push(rel)
          // .app 里面的文件一样会被传上去，所以照样数进去
        }
        if (depth === 0 && e.name.endsWith('_Data')) out.hasDataDir = true
        if (depth < 6) walk(full, depth + 1)
        continue
      }

      let st = null
      try {
        st = fs.statSync(full)
      } catch {
        /* 读不到就不算 */
      }
      out.files++
      if (st) out.bytes += st.size

      const low = e.name.toLowerCase()
      if (low === 'unityplayer.dll') out.hasUnityPlayerDll = true
      if (low === 'unityplayer.so') out.hasUnityPlayerSo = true
      if (/unityplayer.*\.dylib$/i.test(e.name)) out.hasMacUnity = true
      if (low.endsWith('.exe') && out.exeNames.length < 8) out.exeNames.push(e.name)
      // Linux 构建的启动器通常没有扩展名、且带执行位
      if (depth === 0 && !path.extname(e.name) && st && (st.mode & 0o111)) {
        if (out.executableLinux.length < 8) out.executableLinux.push(e.name)
      }
    }
  }

  walk(dir, 0)

  // ---- 判断平台，并记下依据 ----
  const why = []
  let platform = ''
  if (out.hasAppBundle || out.hasMacUnity) {
    platform = 'macos'
    why.push(out.hasAppBundle ? t('根下有 .app bundle') : t('有 UnityPlayer 的 .dylib'))
  } else if (out.hasUnityPlayerSo || out.executableLinux.length) {
    platform = 'linux'
    why.push(out.hasUnityPlayerSo ? t('有 UnityPlayer.so') : t('有可执行的 {name}', { name: out.executableLinux[0] }))
  } else if (out.hasUnityPlayerDll || out.exeNames.length || out.hasDataDir) {
    platform = 'win64'
    why.push(
      out.hasUnityPlayerDll
        ? t('有 UnityPlayer.dll')
        : out.exeNames.length
          ? t('有 {name}', { name: out.exeNames[0] })
          : t('有 *_Data 目录')
    )
  }

  if (out.hasDataDir) out.markers.push(t('Unity 构建（*_Data 目录）'))
  if (out.hasUnityPlayerDll) out.markers.push('UnityPlayer.dll → Windows')
  if (out.hasUnityPlayerSo) out.markers.push('UnityPlayer.so → Linux')
  if (out.hasMacUnity) out.markers.push('UnityPlayer dylib → macOS')
  if (out.hasAppBundle) out.markers.push(t('{n} 个 .app bundle', { n: out.appBundles.length }))

  const nameGuess = platformFromName(path.basename(dir))
  if (nameGuess && !platform) {
    platform = nameGuess
    why.push(t('文件夹名里有「{name}」', { name: nameGuess }))
  }

  return { ...out, platform, why }
}

/** 粗略数一下目录里有多少东西 —— 只用来报进度，够用就行 */
function quickStats(dir, cap = 200000) {
  let files = 0
  let bytes = 0
  const walk = (d) => {
    let entries
    try {
      entries = fs.readdirSync(d, { withFileTypes: true })
    } catch {
      return
    }
    for (const e of entries) {
      if (files >= cap) return
      const full = path.join(d, e.name)
      if (e.isDirectory()) {
        walk(full)
        continue
      }
      files++
      try {
        bytes += fs.statSync(full).size
      } catch {
        /* 读不到就不算 */
      }
    }
  }
  walk(dir)
  return { files, bytes }
}

/** 去掉压缩包扩展名后的目录名（`.tar.gz` 这种双扩展名要整体去掉） */
function archiveBaseName(archive) {
  const name = path.basename(archive)
  const lower = name.toLowerCase()
  let base = name
  for (const ext of ARCHIVE_EXT) {
    if (lower.endsWith(ext)) {
      base = name.slice(0, name.length - ext.length)
      break
    }
  }
  return base.replace(/[\\/:*?"<>|]/g, '_').trim() || 'archive'
}

/** 7zip-bin 里的 7za 路径；打包进 asar 后必须换成 app.asar.unpacked 才能执行 */
function sevenZipPath() {
  const raw = bin7z?.path7za || '7za'
  if (raw.includes('app.asar')) {
    const unpacked = raw.replace(/([\\/])app\.asar([\\/])/, '$1app.asar.unpacked$2')
    if (fs.existsSync(unpacked)) return unpacked
  }
  return raw
}

function run7za(archive, dest, extraArgs = []) {
  return new Promise((resolve) => {
    let child
    try {
      // 用异步 spawn 而不是 spawnSync：同步版本会把主进程整段堵死，进度也送不出去
      child = spawn(sevenZipPath(), ['x', '-y', '-bd', '-sccUTF-8', ...extraArgs, `-o${dest}`, archive], {
        windowsHide: true,
        stdio: ['ignore', 'pipe', 'pipe']
      })
    } catch (e) {
      resolve({ ok: false, error: t('解压失败：{message}', { message: e?.message || String(e) }) })
      return
    }
    let spawnError = null
    const outChunks = []
    let outBytes = 0
    const pushOut = (b) => {
      outChunks.push(b)
      outBytes += b.length
      while (outBytes > 32768 && outChunks.length > 1) outBytes -= outChunks.shift().length
    }
    child.on('error', (e) => {
      spawnError = e
    })
    child.stdout.on('data', pushOut)
    child.stderr.on('data', pushOut)

    let timedOut = false
    const killTimer = setTimeout(() => {
      timedOut = true
      try {
        child.kill()
      } catch {
        /* 已经退了 */
      }
    }, 20 * 60 * 1000)

    child.on('close', (code) => {
      clearTimeout(killTimer)
      // 按完整字节流统一解码，避免多字节 UTF-8 中文被 chunk 边界截断
      const text = Buffer.concat(outChunks).toString('utf8')
      if (spawnError) {
        resolve({ ok: false, error: t('解压失败：{message}', { message: spawnError.message }) })
        return
      }
      if (timedOut) {
        resolve({ ok: false, error: t('解压超时') })
        return
      }
      if (code !== 0) {
        const tail = text.trim().split(/\r?\n/).filter(Boolean).slice(-4).join('\n')
        resolve({ ok: false, error: tail || t('解压失败') })
        return
      }
      resolve({ ok: true })
    })
  })
}

/** RAR 条目路径只保留安全的相对段，防止 ../ 或绝对路径写到目标目录之外 */
function safeRarPath(name) {
  const parts = String(name ?? '')
    .replace(/\\/g, '/')
    .split('/')
    .filter((seg) => seg && seg !== '.' && seg !== '..' && !/^[a-zA-Z]:$/.test(seg))
    .map((seg) => seg.replace(/[<>:"|?*\x00-\x1f]/g, '_'))
  return parts.join(path.sep) || '_'
}

async function extractRar(archive, dest) {
  const createExtractorFromFile =
    unrarNs?.createExtractorFromFile || unrarNs?.default?.createExtractorFromFile
  if (typeof createExtractorFromFile !== 'function') {
    return { ok: false, error: t('RAR 解压组件不可用') }
  }
  try {
    const extractor = await createExtractorFromFile({
      filepath: archive,
      targetPath: dest,
      filenameTransform: safeRarPath
    })
    let count = 0
    for (const _h of extractor.getFileList().fileHeaders) {
      count += 1
      if (count > 200000) return { ok: false, error: t('压缩包里的文件太多，无法导入') }
    }
    // unrar 的 WASM 解压是同步的：每处理一些条目让出一次事件循环，
    // 定时器才能把 quickStats 的进度送出去，界面不会全程卡住。
    let n = 0
    for (const _f of extractor.extract().files) {
      n += 1
      if (n % 25 === 0) await new Promise((r) => setImmediate(r))
    }
    return { ok: true }
  } catch (e) {
    return {
      ok: false,
      error: t('解压失败：{message}', { message: e?.message || String(e) })
    }
  }
}

/** 压缩包：先解出来再看。zip/7z/tar 系走随包的 7za，rar 走 unrar（WASM）。 */
async function extractArchive(archive, destRoot, onProgress) {
  const ext = extOf(archive)
  if (!ARCHIVE_EXT.includes(ext)) {
    return { ok: false, error: t('不支持的压缩格式：{ext}', { ext: ext || path.basename(archive) }) }
  }
  const dest = path.join(destRoot, archiveBaseName(archive))
  if (fs.existsSync(dest)) {
    // 上一次拖同一个包留下的探测目录。那是我们自己的暂存区，直接清掉重来
    try {
      fs.rmSync(dest, { recursive: true, force: true })
    } catch {
      /* 删不掉时解压会报错，不递归强行删除未知内容 */
    }
  }
  fs.mkdirSync(dest, { recursive: true })

  const poll = setInterval(() => {
    try {
      onProgress?.({ phase: 'extract', text: t('正在解压…'), ...quickStats(dest) })
    } catch {
      /* 报进度失败不影响解压 */
    }
  }, 700)

  try {
    if (ext === '.rar') {
      const r = await extractRar(archive, dest)
      if (!r.ok) return { ok: false, error: r.error }
      return { ok: true, dir: dest, extracted: true }
    }
    let r = await run7za(archive, dest)
    if (!r.ok) return { ok: false, error: r.error }
    if (TAR_COMPRESSED_EXT.includes(ext)) {
      // 7za 对 .tar.gz/.tar.xz/.tar.bz2 只剥外层，落下一个中间 .tar；再按 tar 解一次
      const entries = fs.readdirSync(dest, { withFileTypes: true })
      if (entries.length === 1 && entries[0].isFile()) {
        const innerTar = path.join(dest, entries[0].name)
        r = await run7za(innerTar, dest, ['-ttar'])
        if (!r.ok) return { ok: false, error: r.error }
        try {
          fs.rmSync(innerTar, { force: true })
        } catch {
          /* 中间 tar 删不掉不影响已解出来的内容 */
        }
      }
    }
    return { ok: true, dir: dest, extracted: true }
  } finally {
    clearInterval(poll)
  }
}

/** 解压出来的如果是「一个文件夹套着所有东西」，就往下钻一层 */
function unwrapSingleDir(dir) {
  let cur = dir
  for (let i = 0; i < 3; i++) {
    let entries
    try {
      entries = fs.readdirSync(cur, { withFileTypes: true })
    } catch {
      return cur
    }
    const dirs = entries.filter((e) => e.isDirectory())
    const files = entries.filter((e) => !e.isDirectory())
    if (dirs.length === 1 && files.length === 0 && !dirs[0].name.toLowerCase().endsWith('.app')) {
      cur = path.join(cur, dirs[0].name)
      continue
    }
    return cur
  }
  return cur
}

/**
 * 第一步：看。压缩包只解压到临时位置看内容，真正的解压留到 apply 的时候。
 */
export async function analyzeTarget(target, settings, onProgress) {
  const say = (o) => {
    try {
      onProgress?.(o)
    } catch {
      /* 报进度失败不该影响正事 */
    }
  }
  const p = String(target || '').trim()
  if (!p) return { ok: false, error: t('没拿到路径') }
  if (!fs.existsSync(p)) return { ok: false, error: t('找不到：{path}', { path: p }) }

  let st
  try {
    st = fs.statSync(p)
  } catch (e) {
    return { ok: false, error: t('读不了：{message}', { message: e.message }) }
  }

  const name = path.basename(p)
  const base = {
    ok: true,
    target: p,
    name,
    appIdGuess: guessAppIdFromName(name)
  }

  if (st.isDirectory()) {
    say({ phase: 'scan', text: t('正在统计文件…'), files: 0, bytes: 0 })
    const info = inspectDir(p)
    return {
      ...base,
      kind: 'folder',
      dir: p,
      files: info.files,
      bytes: info.bytes,
      truncated: info.truncated,
      platform: info.platform,
      platformLabel: info.platform ? platformById(info.platform).label : '',
      why: info.why,
      markers: info.markers,
      junk: info.junk,
      hasAppBundle: info.hasAppBundle,
      appBundles: info.appBundles,
      top: info.top.slice(0, 12)
    }
  }

  if (!st.isFile()) return { ok: false, error: t('只能拖文件夹或者压缩包') }

  if (!isArchive(p)) {
    return { ok: false, error: t('{name} 不是压缩包。拖文件夹，或者支持的压缩包。', { name }) }
  }

  // 先解到临时目录看，apply 的时候再决定最终落在哪
  const tmpRoot = path.join(settings?.buildsRoot || path.dirname(p), '.drop-probe')
  // 探测缓存只留一份：上次分析（或上次运行崩溃）留下的旧目录先清掉，
  // 否则每拖一个新包就多占一份解压空间。
  try {
    fs.rmSync(tmpRoot, { recursive: true, force: true })
  } catch {}
  let probe
  try {
    say({ phase: 'extract', text: t('正在解压…'), files: 0, bytes: 0 })
    probe = await extractArchive(p, tmpRoot, say)
  } catch (e) {
    return { ok: false, error: t('解压失败：{message}', { message: e.message }) }
  }
  if (!probe.ok) return { ok: false, error: probe.error }

  const inner = unwrapSingleDir(probe.dir)
  say({ phase: 'scan', text: t('正在统计文件…'), files: 0, bytes: 0 })
  const info = inspectDir(inner)
  return {
    ...base,
    kind: 'archive',
    archive: p,
    probeDir: probe.dir,
    dir: inner,
    files: info.files,
    bytes: info.bytes,
    truncated: info.truncated,
    platform: info.platform || platformFromName(name),
    platformLabel: info.platform ? platformById(info.platform).label : '',
    why: info.why,
    markers: info.markers,
    junk: info.junk,
    hasAppBundle: info.hasAppBundle,
    appBundles: info.appBundles,
    top: info.top.slice(0, 12)
  }
}

/**
 * 第二步：放。
 *
 * 只有一种做法：先清空「项目文件夹\<平台>」里的旧内容，再把源文件夹复制进去，
 * 再把目标 Depot 的 contentRoot 指到那个目录（新建 Depot 时 contentRoot 直接就是它）。
 * 源和目标是同一个目录时跳过，不算错误（这种情况绝不能清空）。
 *
 * depotFile 为空表示要新建一个 Depot。
 */
export async function applyDrop(spec, settings) {
  const appDirName = String(spec?.appDirName || '').trim()
  if (!appDirName) return { ok: false, error: t('先选一个 App') }

  // 目标就是界面算好的「项目文件夹\<平台>」，没有它没法放
  const contentRootInput = String(spec?.contentRoot || '').trim()
  if (!contentRootInput) {
    return { ok: false, error: t('没拿到要放进去的项目平台目录 —— 先在界面上选一个项目文件夹') }
  }
  const contentRootAbs = path.resolve(contentRootInput)

  const platform = String(spec?.platform || '').trim() || 'win64'
  const plat = platformById(platform)

  // depotFile 为空 = 新建 Depot。新建前先把能静态校验的错挡掉，
  // 别等复制完几十 G 才报「DepotID 不是数字」。
  const depotFileInput = String(spec?.depotFile || '').trim()
  const newDepotId = String(spec?.depotId || '').trim()
  if (!depotFileInput) {
    if (!/^\d+$/.test(newDepotId)) return { ok: false, error: t('DepotID 必须是数字') }
    const osArch = spec?.os && spec?.arch ? platformFromOsArch(spec.os, spec.arch) : null
    if (osArch && osArch !== platform) {
      return { ok: false, error: t('系统 + 架构组合出来是 {os}，和选的 {platform} 不一致', { os: platformById(osArch).label, platform: plat.label }) }
    }
  }

  // ---- 0. 删除边界：导入会先清空目标目录，只允许清空「项目文件夹\平台」这一层 ----
  const project = readAppProjectDir(appDirName, settings)
  if (project.error) return { ok: false, error: project.error }
  const projectDir = String(project.projectDir || '').trim()
  if (!projectDir) {
    return { ok: false, error: t('这个 App 还没有项目文件夹，先在「编辑」里设置再导入') }
  }
  const projectAbs = path.resolve(projectDir)
  if (path.parse(projectAbs).root === projectAbs) {
    return { ok: false, error: t('项目文件夹是整个磁盘的根目录，拒绝清空：{path}', { path: projectAbs }) }
  }
  // 先按字面路径确认是「项目文件夹\平台」；目标已存在时再用 realpath 复核，
  // 防止平台目录其实是指向别处的 junction / 符号链接。
  if (!isDirectChild(projectAbs, contentRootAbs)) {
    return {
      ok: false,
      error: t('只能导入到项目文件夹下的平台子目录，拒绝清空：{path}', { path: contentRootAbs })
    }
  }
  const realProject = realPathSafe(projectAbs)
  const realTarget = realPathSafe(contentRootAbs)
  if (fs.existsSync(contentRootAbs) && !isDirectChild(realProject, realTarget)) {
    return {
      ok: false,
      error: t('只能导入到项目文件夹下的平台子目录，拒绝清空：{path}', { path: contentRootAbs })
    }
  }
  if (path.parse(realTarget).root === realTarget) {
    return { ok: false, error: t('不能清空整个磁盘：{path}', { path: contentRootAbs }) }
  }
  if (settings?.buildsRoot && samePath(realTarget, settings.buildsRoot)) {
    return { ok: false, error: t('不能清空构建根目录：{path}', { path: contentRootAbs }) }
  }

  // ---- 0.5 Depot 侧校验：必须在清空内容目录之前做 ----
  // 以前先清空复制、再让 addDepot / updateDepotFields 校验，校验失败时旧构建已经被清掉了。
  const pre = precheckDropDepot(
    appDirName,
    {
      depotFile: depotFileInput,
      depotId: newDepotId,
      platform,
      allowDuplicatePlatform: !!spec?.allowDuplicatePlatform
    },
    settings
  )
  if (!pre.ok) {
    return { ok: false, error: pre.error, duplicatePlatform: pre.duplicatePlatform, platform: pre.platform }
  }

  // ---- 1. 先把源文件夹落到磁盘上 ----
  let srcDir = ''
  let extractedTo = ''
  let usedProbeRoot = ''
  if (spec?.kind === 'archive') {
    /* 分析那一步已经把包解到 .drop-probe 了，这里接着用，不再解一遍
     * （再解要多花十几秒、多占一份空间）。
     * 但 .drop-probe 是临时目录、回头会被清掉，所以先把解出来的东西
     * 挪到 buildsRoot 下暂存，复制完再删掉。 */
    const reused = String(spec?.dir || '').trim()
    const buildsRoot = String(settings?.buildsRoot || path.dirname(spec.archive)).trim()
    const probeRoot = path.join(buildsRoot, '.drop-probe')
    const inProbe =
      reused &&
      fs.existsSync(reused) &&
      path.resolve(reused).toLowerCase().startsWith(path.resolve(probeRoot).toLowerCase() + path.sep)
    if (inProbe) {
      // 分析阶段已经解压在 .drop-probe 里了，直接从探测区复制，结束后统一清掉。
      // 不再挪到 buildsRoot 根下的同名目录 —— 那个位置可能是别的 App 的项目文件夹。
      srcDir = reused
      usedProbeRoot = probeRoot
    } else {
      // 没得复用就重新解压，同样只落在 .drop-probe 里，绝不碰 buildsRoot 下的既有目录
      if (!fs.existsSync(probeRoot)) fs.mkdirSync(probeRoot, { recursive: true })
      const r = await extractArchive(spec.archive, probeRoot)
      if (!r || r.ok === false) return { ok: false, error: r?.error || t('解压失败') }
      srcDir = unwrapSingleDir(r.dir)
      usedProbeRoot = probeRoot
    }
  } else {
    srcDir = String(spec?.dir || spec?.target || '').trim()
  }
  if (!srcDir || !fs.existsSync(srcDir)) return { ok: false, error: t('找不到要导入的文件夹：{path}', { path: srcDir }) }
  const srcAbs = path.resolve(srcDir)

  // 解压暂存/探测目录用完就清，成功失败都不留多余副本。
  const cleanupStaging = () => {
    try {
      if (extractedTo) {
        const abs = path.resolve(extractedTo)
        const root = path.resolve(String(settings?.buildsRoot || path.dirname(extractedTo)))
        const inRoot = abs.toLowerCase().startsWith(root.toLowerCase() + path.sep)
        if (inRoot && abs.toLowerCase() !== contentRootAbs.toLowerCase()) {
          fs.rmSync(abs, { recursive: true, force: true })
        }
      }
    } catch {}
    if (usedProbeRoot) {
      try {
        fs.rmSync(usedProbeRoot, { recursive: true, force: true })
      } catch {
        /* 探测目录清不掉不影响导入结果 */
      }
    }
    cleanupProbe(settings)
  }

  // ---- 2. 先清空项目平台目录再复制，最后把目标 Depot 的 contentRoot 指过去 ----
  let depotFile = depotFileInput
  let created = null
  try {
    // 源就是目标（用户把项目平台目录自己拖了进来）时跳过；绝不能先清空
    if (!samePath(srcAbs, contentRootAbs)) {
      try {
        replaceDirContents(srcAbs, contentRootAbs, {
          stageRoot: path.join(settings?.buildsRoot || path.dirname(contentRootAbs), '.drop-probe')
        })
      } catch (e) {
        return { ok: false, error: copyErrorMessage(e, srcAbs, contentRootAbs) }
      }
    }

    if (!depotFile) {
      const res = addDepot(
        appDirName,
        {
          depotId: newDepotId,
          platform,
          contentRoot: contentRootAbs,
          name: String(spec?.depotName || '').trim() || `${appDirName} ${plat.label}`,
          os: spec?.os || '',
          arch: spec?.arch || '',
          language: spec?.language || 'all',
          allowDuplicatePlatform: !!spec?.allowDuplicatePlatform
        },
        settings
      )
      if (!res || res.ok === false) return { ok: false, error: res?.error || t('新建 Depot 失败') }
      created = res
      depotFile = res.file || ''
    } else {
      // 已有 Depot：不管它之前指向哪儿，一律重指到项目平台目录
      const r = updateDepotFields(appDirName, depotFile, { contentRoot: contentRootAbs }, settings)
      if (r && r.ok === false) return { ok: false, error: r.error || t('更新 Depot 内容目录失败') }
    }
  } finally {
    cleanupStaging()
  }

  // 这个 Depot 的打包文件是刚刚导进去的 —— 记下时间，Depot 详情里显示
  const depotId =
    String(spec?.depotId || '').trim() || (String(depotFile).match(/depot_(\d+)_/i)?.[1] || '')
  const importedAt = Date.now()
  if (/^\d+$/.test(depotId)) {
    try {
      setDepotMeta(depotId, { importedAt })
    } catch {}
  }

  return {
    ok: true,
    mode: 'copy',
    platform,
    depotFile,
    depotId,
    importedAt,
    contentRoot: contentRootAbs,
    srcDir,
    extractedTo,
    created: created ? { depotId: spec.depotId, depotFile: created.file } : null
  }
}

/** 解压出来的探测目录用完就删 */
export function cleanupProbe(settings) {
  const buildsRoot = String(settings?.buildsRoot || '').trim()
  if (!buildsRoot) return { ok: true, removed: '', skipped: true }
  const root = path.join(buildsRoot, '.drop-probe')
  try {
    if (fs.existsSync(root)) fs.rmSync(root, { recursive: true, force: true })
    return { ok: true, removed: root }
  } catch (e) {
    return { ok: false, error: e.message }
  }
}
