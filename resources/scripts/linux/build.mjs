#!/usr/bin/env node
// steam-sdk-tool:script-version 4
/**
 * build.mjs — Linux 版 SteamPipe 构建/上传脚本（独立于 Windows 的 build.ps1）
 *
 * 不修改 Windows 的 build.ps1，也不依赖 PowerShell。行为与 Windows 脚本一致：
 *   - 自动从 scripts/<App>/app_*.vdf 找一个 app 构建脚本
 *   - 检查 AppID、Depot 引用、ContentRoot 是否存在且非空
 *   - 支持 STEAMSDK_SKIP_DEPOTS 跳过某些 Depot（只在临时 vdf 里注释，不改原文件）
 *   - --preview 在临时 vdf 里写入 preview "1"，不真正上传
 *   - --local 写入 Local 本地内容服务器路径
 *   - 通过 STEAMSDK_BUILD_PASSWORD / STEAMSDK_GUARD_CODE 环境变量把密码和
 *     Steam Guard 码喂给 steamcmd 的标准输入，绝不放命令行
 *   - 输出构建日志尾部；失败时给出诊断
 *
 * 用法（Linux/macOS 需要先运行一次 SDK 的 builder_linux/steamcmd 或
 * builder_osx/steamcmd 让它自更新）：
 *   node build.mjs --sdk /path/to/SteamSDK --app MyGame --user your_login --preview
 *   node build.mjs --content-builder /path/to/tools/ContentBuilder --app MyGame --user your_login
 *   # 复制到 ContentBuilder/ 根目录后可以直接：node build.mjs -App MyGame -User your_login -Preview
 *
 * 环境变量：
 *   STEAMSDK_BUILD_PASSWORD   Steam 密码（只走 stdin，不进命令行/日志）
 *   STEAMSDK_GUARD_CODE       Steam Guard / 手机令牌验证码（可选，作为 stdin 第二行）
 *   STEAMSDK_USE_CACHED_LOGIN 设为 1 且没有密码时只用 steamcmd 缓存登录，不等待密码输入
 *   STEAMSDK_SKIP_DEPOTS      逗号分隔的 DepotID 列表
 *   STEAMSDK_STEAMCMD         覆盖 steamcmd 可执行文件路径（可选）
 *   STEAMSDK_CONTENT_BUILDER  覆盖 ContentBuilder 目录（可选）
 *
 * 需要 Node.js 18+，无第三方依赖。
 */

import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url))

function usage() {
  console.log(`Usage:
  node build.mjs --sdk <SteamSDK> --app <App> --user <Steam account> [--preview]
  node build.mjs --content-builder <ContentBuilder> --app <App> --user <account>

Options (PowerShell-style names also accepted):
  -App, --app <name>              App folder name under ContentBuilder/scripts
  -User, --user <account>         Steam account name (not email)
  -AppScript, --app-script <name> pick a specific app_*.vdf instead of auto-detect
  -Preview, --preview             dry run: set preview "1" in a temporary vdf, upload nothing
  -Local, --local                 write Local content-server path; upload nothing to Steam
  -LocalRoot, --local-root <dir>  htdocs for Local (default: ../ContentServer/htdocs)
  -NoLoginCheck, --no-login-check accepted for parity with build.ps1
  -Sdk, --sdk <dir>               Steamworks SDK root (contains tools/ContentBuilder)
  -ContentBuilder, --content-builder <dir>
  -Steamcmd, --steamcmd <file>    override steamcmd executable
  -Help, --help

Password is read from STEAMSDK_BUILD_PASSWORD (stdin), never from argv.`)
}

function parseArgs(argv) {
  const opts = {
    app: '',
    user: '',
    appScript: '',
    preview: false,
    local: false,
    localRoot: '',
    noLoginCheck: false,
    sdk: '',
    contentBuilder: '',
    steamcmd: ''
  }
  for (let i = 0; i < argv.length; i += 1) {
    const raw = argv[i]
    const eq = raw.indexOf('=')
    const key = (eq >= 0 ? raw.slice(0, eq) : raw).toLowerCase()
    const inline = eq >= 0 ? raw.slice(eq + 1) : null
    const val = () => {
      if (inline != null) return inline
      if (i + 1 >= argv.length) throw new Error(`Missing value for ${raw}`)
      i += 1
      return argv[i]
    }
    switch (key) {
      case '--app':
      case '-app':
        opts.app = val()
        break
      case '--user':
      case '-user':
        opts.user = val()
        break
      case '--app-script':
      case '-appscript':
        opts.appScript = val()
        break
      case '--preview':
      case '-preview':
        opts.preview = true
        break
      case '--local':
      case '-local':
        opts.local = true
        break
      case '--local-root':
      case '-localroot':
        opts.localRoot = val()
        break
      case '--no-login-check':
      case '-nologincheck':
        opts.noLoginCheck = true
        break
      case '--sdk':
      case '-sdk':
        opts.sdk = val()
        break
      case '--content-builder':
      case '-contentbuilder':
        opts.contentBuilder = val()
        break
      case '--steamcmd':
      case '-steamcmd':
        opts.steamcmd = val()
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
      'or copy build.mjs into ContentBuilder/.'
  )
}

function defaultSteamcmd(cb) {
  if (process.platform === 'linux') return path.join(cb, 'builder_linux', 'steamcmd')
  if (process.platform === 'darwin') return path.join(cb, 'builder_osx', 'steamcmd')
  return path.join(cb, 'builder', 'steamcmd.exe')
}

function fail(msg) {
  console.log(`ERROR: ${msg}`)
  process.exitCode = 1
}

function readUtf8(file) {
  return fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')
}

function resolveContentRoot(raw, baseDir) {
  if (!raw) return ''
  if (path.isAbsolute(raw)) return path.normalize(raw)
  return path.resolve(baseDir, String(raw).replace(/\\/g, '/'))
}

function findAppId(text) {
  const m = /^\s*"appid"\s+"([^"]+)"/im.exec(text)
  return m ? m[1] : null
}

function findContentRoot(text) {
  const m = /^\s*"contentroot"\s+"([^"]+)"/im.exec(text)
  return m ? m[1] : null
}

function findBuildOutput(text) {
  const m = /^\s*"buildoutput"\s+"([^"]+)"/im.exec(text)
  return m ? m[1] : null
}

function parseDepotRefs(parseText) {
  const block = /"Depots"\s*\{([^}]*)\}/is.exec(parseText)
  if (!block) return []
  const out = []
  const re = /"([^"]+)"\s+"([^"]+)"/g
  let m
  while ((m = re.exec(block[1]))) out.push({ id: m[1], file: m[2] })
  return out
}

function walkStats(root) {
  let files = 0
  let bytes = 0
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
      if (st.isDirectory()) visit(full)
      else if (st.isFile()) {
        files += 1
        bytes += st.size
      }
    }
  }
  visit(root)
  return { files, bytes }
}

function escapeRegExp(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function insertAfterLine(text, key, line, eol) {
  const re = new RegExp(`^(\\s*"${escapeRegExp(key)}"[^\\n]*\\r?\\n)`, 'im')
  if (!re.test(text)) return text
  return text.replace(re, (m) => m + line + eol)
}

/** 在临时 vdf 里写 preview / Local / 跳过 Depot；绝不写回原 vdf */
function buildPreparation({ appText, appId, buildOutput, preview, local, htdocs, skipIds }) {
  const eol = appText.includes('\r\n') ? '\r\n' : '\n'
  let t = appText

  // preview 由 --preview 唯一决定；正式上传强制写 0，避免旧 vdf 里残留 preview "1"
  const pv = preview ? '1' : '0'
  if (!/^\s*"preview"\s+"[^"]*"/im.test(t)) {
    if (!/^\s*"AppID"[^\n]*\r?\n/im.test(t)) {
      throw new Error('no AppID line in app vdf, cannot insert preview field')
    }
    t = insertAfterLine(t, 'AppID', `\t"preview"\t\t"0"`, eol)
  }
  t = t.replace(/^(\s*"preview"\s+)"[^"]*"/im, (m, p1) => `${p1}"${pv}"`)

  if (local) {
    const ins = htdocs
    if (/^\s*"Local"\s+"[^"]*"/im.test(t)) {
      t = t.replace(/^(\s*)"Local"([ \t]+)"[^"]*"/im, (m, a, b) => `${a}"Local"${b}"${ins}"`)
    } else if (/^\s*\/\/\s*"Local"/im.test(t)) {
      t = t.replace(/^(\s*)\/\/\s*"Local"([ \t]+)"[^"]*"/im, (m, a, b) => `${a}"Local"${b}"${ins}"`)
    } else {
      t = insertAfterLine(t, 'BuildOutput', `\t"Local"\t\t"${ins}"`, eol)
      if (!t || !/"Local"\s+"[^"]*"/im.test(t)) {
        t = insertAfterLine(t, 'AppID', `\t"Local"\t\t"${ins}"`, eol)
      }
    }
  }

  for (const id of skipIds) {
    const re = new RegExp(`^(\\s*)"${escapeRegExp(id)}"[ \\t]+"[^"]*"`, 'im')
    t = t.replace(re, (m) => `// ${m}`)
  }
  return t
}

function failureRules(text) {
  if (!text) return []
  // 与 resources/scripts/build.ps1 的 Get-FailureReasons 逐条一致；
  // 改这里时必须同步改那边（test/failure-diagnosis.test.mjs 会校验）。
  const rules = [
    [String.raw`App build file does not exist`, 'app 构建脚本不存在（脚本被移动/改名，或 App 文件夹里没有 app_*.vdf）'],
    [String.raw`has invalid format|KeyValues Error|Error while parsing text KeyValues|LoadFromBuffer: missing \{`, 'app/depot 的 VDF 格式错误（括号或引号不配对、字段缺失、编码不对）'],
    [String.raw`App build file.*has invalid appid|no AppID in|Missing AppID in build config`, 'App 构建脚本的 AppID 缺失或无效（应为 Steamworks 后台里的数字 AppID）'],
    [String.raw`App build file.*has no depots section|Empty depot section for app|No depots defined for appID|No valid depot specified for AppID|no depots listed`, '没有可构建的 Depot（App 脚本缺少 Depots 段，或没有填写有效的 Depot）'],
    [String.raw`Invalid depot ID:`, 'DepotID 格式无效（必须是 Steamworks 后台里的数字 ID）'],
    [String.raw`Found multiple entries for depot ID`, 'App 脚本里同一个 DepotID 配置了多次，删掉重复项'],
    [String.raw`Depot config root folder does not exist`, 'Depot 配置目录不存在（检查 scripts 下的 App 文件夹是否还在）'],
    [String.raw`Depot config file does not exist`, 'Depot 构建脚本不存在（Depots 里写的文件名要放在 app 脚本同目录下）'],
    [String.raw`Depot config file specifies wrong DepotID`, 'Depot 脚本里的 DepotID 与 App 脚本引用的 DepotID 不一致'],
    [String.raw`Content root folder does not exist|Missing content root for depot|Invalid content root for depot`, 'ContentRoot 不存在或没有配置（检查 Depot/App 的 ContentRoot，先构建出游戏内容）'],
    [String.raw`Invalid FileMapping for depot|Invalid FileExclusion for depot|Invalid InstallScript for depot|Invalid FileProperties for depot`, 'FileMapping / FileExclusion / FileProperties 配置无效（LocalPath 要填且为相对 ContentRoot 的路径）'],
    [String.raw`Invalid or duplicate file name|Colliding file mapping`, '文件名无效或重复，或多个文件被映射到了同一个 Depot 路径'],
    [String.raw`Build need at least one file to be merged`, 'Depot 里没有可上传的文件（内容目录为空，或 FileMapping 没匹配到文件）'],
    [String.raw`Failed to build file list(ing)?|Failed building file list`, '构建文件列表失败（源文件读不了或被占用，或路径非法）'],
    [String.raw`Failed building depots chunks|Failed to get chunk info in|Chunks out of order for|Failed to find all chunks for|Failed to process chunk|Failed finding (info|source file) for chunk|Failed posting read file for chunk|Failed to read chunk from file|Failed to read symlink`, '读取/分块源文件失败（文件被占用、删改、无权限，或符号链接坏了）；关闭占用程序后重试'],
    [String.raw`CEG file.*(already has been customized|was not post-processed)|Failed to check CEG files|Failed checking CEG files`, 'CEG 可执行文件处理异常（标记了 CEG 但没经过 CEG 后处理，或文件被改动）'],
    [String.raw`Failed to merge baseline manifest|Failed to finalize manifest|Failed writing manifest on local CS|Failed to parse manifest|Can't decode content manifest public key`, '生成/写入 depot manifest 失败（增量基线或本地构建缓存异常）；先重试，仍失败就清空该 App 的构建缓存'],
    [String.raw`Failed to open install script|Failed to sign install script|Failed to save signed install script|Failed to parse install script`, 'installscript 安装脚本处理失败（脚本缺失、格式不对，或 Steam 签名服务异常）'],
    [String.raw`Failed writing local CS file|Failed to open local CS file|Failed to write local CS file|Failed to create LCS folder|Failed downloading manifest file|Failed copy manifest file|Failed to decrypt manifest file`, '本地 ContentBuilder 缓存/输出目录写入失败（目录不可写、磁盘满、文件被占用，或本地内容服务器目录异常）'],
    [String.raw`Failed to initialize build on server.*Invalid Parameter`, 'AppID / DepotID 无效或不匹配（Steam 返回 Invalid Parameter，核对 Steamworks 后台里的 ID）'],
    [String.raw`Access Denied`, 'Steam 返回 Access Denied：没有该 App/Depot 的构建权限，或 AppID 与 DepotID 不属于同一个 App'],
    [String.raw`Failed to initialize build on server(?!.*(?:Access Denied|Invalid Parameter|Timeout))`, 'Steam 没有完成构建初始化（看括号里的 Steam 错误；稍后重试，持续失败就检查权限和 App/Depot ID）'],
    [String.raw`Failed to (get|parse) application info for app|Unknown app`, '拿不到 App 信息：AppID 不存在、账号没有该 App 的授权，或 Steam 暂时没返回'],
    [String.raw`Failed to get (list of )?missing chunks`, '查询待上传分块失败（Steam 服务超时或网络断开）：稍等重试，并检查网络/代理'],
    [String.raw`Failed starting to upload|No connection to upload depotID|Failed to get CDN auth token from Steam`, '开始上传 Depot 失败（拿不到上传服务器或 CDN 授权，或连接断开）：检查登录状态、网络和代理后重试'],
    [String.raw`Timeout uploading manifest`, '上传 depot manifest 超时（Steam 没在时限内确认清单）：通常是上传链路或 Steam 服务端暂时超时；等一会儿重试，已传分块会复用，失败不会上线'],
    [String.raw`Failed uploading manifest`, '上传 depot manifest 失败（连接中断或 HTTP 错误）：重试，并检查网络、代理和防火墙'],
    [String.raw`No progress while uploading chunks`, '上传分块长时间没有进度（连接卡住）：重试，并检查网络稳定性（必要时换网络或代理）'],
    [String.raw`No (manifest|chunk) upload host set|Empty serialized manifest`, 'Steam 没返回上传服务器，或生成的 manifest 为空（登录/网络/服务端异常）：重试并更新 steamcmd'],
    [String.raw`Failed finishing upload|No connection to finish`, '完成 Depot 上传失败（最后提交时连接断开或传输错误）：重试'],
    [String.raw`Failed uploading depot|Failed uploading content|Failed to upload|Upload failed`, '上传 Depot 内容失败（上传中断或 Steam 服务端异常）：重试，并检查网络/代理/防火墙'],
    [String.raw`Failed to commit build for app`, '提交构建失败（Steam 没接受最终构建）：看冒号后面的具体错误（常见是上传超时或权限问题）；稍后重试'],
    [String.raw`Failed to download manifest`, '下载旧的基线 manifest 失败（网络或权限问题）：重试'],
    [String.raw`Failed to open chunk store|Chunk offset gap|Failed to unpack chunk|SHA mismatch for chunk|Failed to verify chunk store`, '本地分块缓存异常（打不开、解包失败或校验不一致）：重试，必要时清空构建缓存'],
    [String.raw`No Connection|No connection|Connection Failed|Connection timeout|Connection closed|Connect failed|Connect timed out|Timed out connecting|Timed out waiting|Request Timeout|\(Timeout\)|\(Timed out\)|Timed out|timed out|Handshake|Disconnected By Remote Host|Invalid Protocol|dns_failed|steamcmd has been disconnected|Network.*(?:error|failed|unreachable)|Failed to connect|Could not connect|Unable to connect|0x402|0x606|0x602`, '连接 Steam 失败、超时或断开（网络/代理/防火墙问题，或 Steam 服务暂时不可用）：检查网络和代理后重试'],
    [String.raw`Invalid Password|Invalid Email|Illegal password|Password is not set|Cannot Use Old Password|Password reentry required`, 'Steam 账号或密码不对（确认账号登录名和密码；改过密码要重新登录 steamcmd）'],
    [String.raw`That Steam Guard code was invalid|Steam Guard code was invalid|Steam Guard code.*(?:invalid|incorrect|expired)|Invalid Login Auth Code|Expired Login Auth Code|Account Logon Denied|Account logon denied|two-factor|Two-factor|TwoFactor|SMS code failed|Verified Email Required|This computer has not been authenticated`, 'Steam Guard / 两步验证未通过（验证码错误、过期、没提供，或需要在邮箱/手机确认）；重新登录 steamcmd 并输入最新验证码'],
    [String.raw`Rate Limit|Too many accounts access this resource|Too many changes to this account`, '被 Steam 限流（登录/上传太频繁）：等几分钟再试'],
    [String.raw`No cached credentials|Cached credential is invalid|invalid cached credentials`, 'steamcmd 缓存凭据不可用（需要输入账号密码，或先退出/重新登录一次 steamcmd）'],
    [String.raw`Not logged on|Not Logged On|not logged in`, 'steamcmd 没有登录成功（看上面的登录输出：账号/密码/令牌/网络）'],
    [String.raw`No subscription|No site licenses found|Site License locked|missing license for depot|License expired`, '当前账号没有这个 App 的授权/许可（或登录账号不对）；确认账号拥有该 App 的构建权限'],
    [String.raw`Account Disabled|Account Locked|Account Locked Down|Banned|IP Login Restriction Failed|Limited user account|Account Not Featured|Account has been deleted|Account Not Found|Account associated with multiple players|Invalid Steam ID`, 'Steam 账号不存在或受限（被禁用/锁定/封禁）：需要先在 Steam 处理账号状态'],
    [String.raw`Logged In Elsewhere|Already Logged In Elsewhere`, '账号在别处保持登录：先退出其他 Steam 客户端或会话，再重试'],
    [String.raw`Steam client out of date`, 'steamcmd 版本过旧：运行 steamcmd 让它自更新，或换用最新 SDK 的 ContentBuilder'],
    [String.raw`The current Steam realm does not match`, '登录账号或网络的 Steam 区域与 App 区域不一致：换用对应区域的账号或网络后重试'],
    [String.raw`Failed to load platform info`, 'steamcmd 加载平台信息失败（安装不完整或目录损坏）：重新运行 steamcmd 自更新，或重新下载 SDK'],
    [String.raw`Invalid platform|Invalid OS Type`, '平台无效或当前系统不受支持（检查 Depot 的平台设置和 SDK 的 builder 是否匹配）'],
    [String.raw`Failed to parse parameters|Invalid number of parameters|Invalid parameters|Missing parameters`, 'steamcmd 参数解析失败（检查路径是否含特殊字符或引号问题）'],
    [String.raw`Unexpected error|Internal Server Error|Remote call failed|Corrupted or unrecoverable data error|I/O Operation Failed|Persistence Failed|Locking Failed|Invalid State|Feature Disabled`, 'Steam 服务端或 steamcmd 返回临时错误：稍后重试；持续失败就更新 steamcmd 并检查网络'],
    [String.raw`No space|disk space|disk quota|Not enough space|There is not enough space|The disk is full|ENOSPC|Insufficient disk`, '磁盘空间不足：清理磁盘后重试'],
    [String.raw`Access is denied|Permission denied|permission denied|EACCES|EPERM|being used by another process|sharing violation|The process cannot access the file`, '文件被占用或没有读写权限（关闭占用文件的程序，检查内容目录和 BuildOutput 的权限）'],
    [String.raw`path is too long|filename or extension is too long|The specified path is invalid|The filename, directory name, or volume label syntax is incorrect|The system cannot find the path specified|The system cannot find the file specified`, '路径或文件名有问题（路径过长、含非法字符，或文件被移动/删除）'],
  ]
  const reasons = []
  for (const [pattern, reason] of rules) {
    if (new RegExp(pattern, 'i').test(text) && !reasons.includes(reason)) reasons.push(reason)
  }
  return reasons
}

function writeFailureDiagnosis(text, exitCode, consoleLogPath) {
  const reasons = failureRules(text)
  console.log('--- 失败诊断 ---')
  if (reasons.length) {
    for (const r of reasons) console.log(`  原因: ${r}`)
  } else {
    console.log('  原因: 没能自动识别（看原始输出或下面的完整日志）')
  }
  if (text) {
    const rawLines = String(text)
      .split(/\r?\n/)
      .filter((l) =>
        /error|fail|timeout|timed out|invalid|access denied|not logged|no connection|no subscription|rate limit|keyvalues|does not exist|no space|no progress|missing|denied|cannot/i.test(l)
      )
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(-6)
    for (const l of rawLines) console.log(`  原文: ${l}`)
  }
  if (exitCode !== null && exitCode !== undefined) console.log(`  steamcmd exit code: ${exitCode}`)
  if (consoleLogPath && fs.existsSync(consoleLogPath)) console.log(`  完整 steamcmd 输出: ${consoleLogPath}`)
}

async function runSteamcmd(steamcmd, args, { password, guard, collect, cachedLogin = false }) {
  return await new Promise((resolve) => {
    let child
    try {
      child = spawn(steamcmd, args, {
        stdio: [password || cachedLogin ? 'pipe' : 'inherit', 'pipe', 'pipe'],
        windowsHide: process.platform === 'win32'
      })
    } catch (e) {
      resolve({ code: null, error: e, lines: [] })
      return
    }

    const lines = []
    let outBuf = ''
    let errBuf = ''
    const pushLines = (buf, chunk) => {
      buf += chunk
      const parts = buf.split(/\r?\n/)
      const rest = parts.pop() ?? ''
      for (const line of parts) lines.push(line)
      return rest
    }
    const onOut = (chunk) => {
      process.stdout.write(chunk)
      if (collect) outBuf = pushLines(outBuf, chunk)
    }
    const onErr = (chunk) => {
      process.stderr.write(chunk)
      if (collect) errBuf = pushLines(errBuf, chunk)
    }
    child.stdout?.on('data', onOut)
    child.stderr?.on('data', onErr)

    let spawnError = null
    child.on('error', (e) => {
      spawnError = e
      resolve({ code: null, error: e, lines: [] })
    })

    if (password) {
      child.stdin.write(password)
      if (guard) child.stdin.write(`\n${guard}`)
      child.stdin.write('\n')
      child.stdin.end()
    } else if (cachedLogin) {
      // 只用缓存登录：立刻给 EOF，缓存失效时也别停在 password: 提示上
      child.stdin.end()
    }

    child.on('close', (code) => {
      if (collect) {
        if (outBuf) lines.push(outBuf)
        if (errBuf) lines.push(errBuf)
      }
      resolve({ code, error: spawnError, lines })
    })
  })
}

async function main() {
  const opts = parseArgs(process.argv.slice(2))
  if (!opts.app) throw new Error('no -App given')
  const cb = findContentBuilder(opts)
  const appDir = path.join(cb, 'scripts', opts.app)
  const steamcmd = opts.steamcmd
    ? path.resolve(opts.steamcmd)
    : process.env.STEAMSDK_STEAMCMD
      ? path.resolve(process.env.STEAMSDK_STEAMCMD)
      : defaultSteamcmd(cb)

  if (!fs.existsSync(steamcmd)) throw new Error(`steamcmd not found: ${steamcmd}`)
  if (!fs.existsSync(appDir)) throw new Error(`app folder not found: ${appDir}`)
  if (!opts.user) throw new Error('no -User given: pass the Steam account name, e.g. -User your_login')

  let appVdf
  if (opts.appScript) {
    appVdf = path.isAbsolute(opts.appScript)
      ? opts.appScript
      : path.join(appDir, opts.appScript)
  } else {
    let candidates
    try {
      candidates = fs
        .readdirSync(appDir, { withFileTypes: true })
        .filter((e) => e.isFile() && /^app_.*\.vdf$/i.test(e.name) && !e.name.startsWith('_preview_'))
        .map((e) => path.join(appDir, e.name))
        .sort()
    } catch {
      candidates = []
    }
    if (candidates.length === 0) throw new Error(`no app_*.vdf in ${appDir}`)
    if (candidates.length > 1) {
      throw new Error(`several app_*.vdf in ${appDir}; use -AppScript to pick one`)
    }
    appVdf = candidates[0]
  }
  if (!fs.existsSync(appVdf)) throw new Error(`app build script not found: ${appVdf}`)

  const appText = readUtf8(appVdf)
  const parseText = appText.replace(/\/\/.*$/gm, '')
  // SetLive：上传成功后 Steam 会自动把这次构建设为这个分支的 live；default / public 在 SetLive 里无效
  const setLiveMatch = parseText.match(/^\s*"SetLive"\s+"([^"]*)"/im)
  const setLiveRaw = setLiveMatch ? setLiveMatch[1].trim() : ''
  const setLive = setLiveRaw && !['default', 'public'].includes(setLiveRaw) ? setLiveRaw : ''
  const buildOutputRaw = findBuildOutput(parseText)
  const buildOutput = resolveContentRoot(buildOutputRaw, path.dirname(appVdf))
  const appId = findAppId(parseText)
  if (!appId) throw new Error(`no AppID in ${appVdf}`)
  const appContentRoot = resolveContentRoot(findContentRoot(parseText), appDir)
  const depotRefs = parseDepotRefs(parseText)
  if (depotRefs.length === 0) throw new Error(`no depots listed in the Depots block of ${appVdf}`)

  const skipIds = (process.env.STEAMSDK_SKIP_DEPOTS || '')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => /^\d+$/.test(s))
  const skipped = depotRefs.filter((d) => skipIds.includes(d.id))
  if (skipIds.length > 0 && skipped.length === 0) {
    console.log(`Skip       : ${skipIds.join(',')}  (none of them is in this App, ignored)`)
  }

  console.log('')
  console.log(`App        : ${opts.app}`)
  console.log(`AppID      : ${appId}`)
  console.log(`Script     : ${appVdf}`)
  console.log(`Preview    : ${opts.preview}`)
  console.log(`Depots     : ${depotRefs.length}`)
  if (skipped.length > 0) console.log(`Skip       : ${skipped.map((d) => d.id).join(',')}  (won't be uploaded)`)
  console.log('')

  const rows = []
  for (const d of depotRefs) {
    const dp = path.isAbsolute(d.file) ? d.file : path.join(appDir, d.file.replace(/\\/g, '/'))
    if (!fs.existsSync(dp)) throw new Error(`depot script not found: ${dp}`)
    const dtext = readUtf8(dp)
    let crRaw = findContentRoot(dtext)
    const own = !!crRaw
    if (!crRaw) crRaw = findContentRoot(parseText)
    const cr = resolveContentRoot(crRaw, own ? path.dirname(dp) : appDir)
    if (!cr) throw new Error(`depot ${d.id} (${d.file}) has no contentroot, and the app script has none either`)
    rows.push({ id: d.id, file: d.file, root: cr, own, skip: skipIds.includes(d.id) })
  }

  if (rows.length > 0 && rows.every((r) => r.skip)) {
    throw new Error('all depots have upload turned off -> nothing to build (turn at least one on in the Depot card)')
  }

  let bad = 0
  for (const r of rows) {
    if (r.skip) {
      console.log(`  depot ${String(r.id).padEnd(10)} ${String(r.file).padEnd(30)} [skip] won't be uploaded`)
      continue
    }
    const src = r.own ? 'own' : 'app'
    if (!fs.existsSync(r.root)) {
      console.log(`  depot ${String(r.id).padEnd(10)} ${String(r.file).padEnd(30)} [${src}] MISSING ROOT: ${r.root}`)
      bad += 1
      continue
    }
    const stats = walkStats(r.root)
    if (stats.files === 0) {
      console.log(`  depot ${String(r.id).padEnd(10)} ${String(r.file).padEnd(30)} [${src}] EMPTY: ${r.root}`)
      bad += 1
      continue
    }
    console.log(
      `  depot ${String(r.id).padEnd(10)} ${String(r.file).padEnd(30)} [${src}] ${String(stats.files).padStart(6)} files ${(stats.bytes / (1024 * 1024)).toFixed(1).padStart(9)} MB  ${r.root}`
    )
  }
  console.log('')
  if (bad > 0) throw new Error(`${bad} depot(s) have a missing or empty ContentRoot -> build the game first, or fix the path in the vdf`)

  // 顶层目录/文件里的调试残留提示
  const junkNames = ['logs', 'tools', 'SinglePlayerDeathDebug.log']
  for (const root of [...new Set(rows.map((r) => r.root))]) {
    let entries = []
    try {
      entries = fs.readdirSync(root, { withFileTypes: true }).map((e) => e.name)
    } catch {
      continue
    }
    const junk = entries.filter((n) => junkNames.includes(n) || /BurstDebugInformation_DoNotShip/.test(n))
    if (junk.length) {
      console.log(`Debug/QA leftovers in ${root} (must be excluded by its depot vdf):`)
      for (const j of junk) console.log(`   - ${j}`)
      console.log("   If any of these show up as 'Added' in the build log, fix FileExclusion.")
    }
  }

  let htdocs = ''
  if (opts.local) {
    htdocs = opts.localRoot ? path.resolve(opts.localRoot) : path.resolve(cb, '..', 'ContentServer', 'htdocs')
    if (!fs.existsSync(htdocs)) throw new Error(`local content server htdocs not found: ${htdocs}`)
  }

  const tempVdf = path.join(appDir, '_preview_' + path.basename(appVdf))
  let runVdf = appVdf
  try {
    const prepared = buildPreparation({
      appText,
      appId,
      buildOutput,
      preview: opts.preview,
      local: opts.local,
      htdocs,
      skipIds
    })
    fs.writeFileSync(tempVdf, prepared, 'utf8')
    runVdf = tempVdf

    console.log('')
    if (opts.preview) console.log('Preview build: nothing will be uploaded.')
    if (opts.local) console.log(`Local build: content goes to ${htdocs}, not to Steam.`)

    const outDir = buildOutput || path.join(cb, 'output')
    const logFile = path.join(outDir, `app_build_${appId}.log`)
    const logCandidates = []
    if (buildOutput) logCandidates.push(logFile)
    logCandidates.push(path.join(appDir, 'buildoutput', `app_build_${appId}.log`))
    logCandidates.push(logFile)
    const uniqueLogCandidates = [...new Set(logCandidates)]

    const consoleDir = buildOutput || path.join(appDir, 'buildoutput')
    fs.mkdirSync(consoleDir, { recursive: true })
    const consoleLogPath = path.join(consoleDir, `app_build_${appId}_console.log`)

    const args = ['+login', opts.user, '+run_app_build', runVdf, '+quit']
    const password = process.env.STEAMSDK_BUILD_PASSWORD || ''
    const guard = process.env.STEAMSDK_GUARD_CODE || ''
    const cachedLogin = !password && process.env.STEAMSDK_USE_CACHED_LOGIN === '1'

    console.log('')
    console.log(`> steamcmd +login ${opts.user} +run_app_build ${runVdf} +quit`)
    console.log('')
    if (password) {
      console.log('Using password from STEAMSDK_BUILD_PASSWORD.')
      if (guard) console.log('Using Steam Guard code from STEAMSDK_GUARD_CODE.')
    } else if (cachedLogin) {
      console.log('Using cached steamcmd login (no password needed).')
    } else {
      console.log('No STEAMSDK_BUILD_PASSWORD set; steamcmd will prompt.')
    }

    const res = await runSteamcmd(steamcmd, args, {
      password,
      guard,
      collect: true,
      cachedLogin
    })
    const exit = res.code
    if (res.error) {
      console.log(`ERROR: failed to start steamcmd: ${res.error.message}`)
      process.exitCode = 1
      return
    }
    if (res.lines.length > 0) {
      try {
        fs.writeFileSync(consoleLogPath, res.lines.join('\n'), 'utf8')
      } catch {
        /* 日志写不了不阻断 */
      }
    }

    const foundLog = uniqueLogCandidates.find((c) => fs.existsSync(c))
    console.log('')
    if (foundLog) {
      console.log(`--- ${foundLog} (tail) ---`)
      const logText = readUtf8(foundLog)
      const allLines = logText.replace(/\r?\n$/, '').split(/\r?\n/)
      for (const l of allLines.slice(-25)) console.log(`  ${l}`)
      const ok = /Successfully finished/.test(logText)
      console.log('')
      if (ok) {
        console.log('OK: build finished.')
        if (opts.preview) console.log('    (preview only - nothing was uploaded)')
        else if (setLive) console.log(`    SetLive: ${setLive}`)
        else {
          console.log('    Next: Steamworks partner site -> your app -> Builds,')
          console.log('          then set the build live on the branch you want.')
        }
      } else {
        console.log("FAILED: no 'Successfully finished' in the log.")
        writeFailureDiagnosis(`${res.lines.join('\n')}\n${logText}`, exit, consoleLogPath)
        process.exitCode = 1
        return
      }
    } else {
      console.log('No build log found. Tried:')
      for (const c of uniqueLogCandidates) console.log(`  - ${c}`)
      console.log("steamcmd's log location depends on BuildOutput in the app vdf; if the build really succeeded, check the Steamworks build page.")
      writeFailureDiagnosis(res.lines.join('\n'), exit, consoleLogPath)
      process.exitCode = 1
      return
    }

    if (exit !== 0) {
      console.log(`steamcmd exit code: ${exit}`)
      if (fs.existsSync(consoleLogPath)) console.log(`  完整 steamcmd 输出: ${consoleLogPath}`)
      process.exitCode = exit || 1
    }
  } finally {
    try {
      if (fs.existsSync(tempVdf)) fs.unlinkSync(tempVdf)
    } catch {
      /* ignore cleanup failure */
    }
  }
}

main().catch((e) => {
  console.log(`ERROR: ${e.message}`)
  process.exitCode = 1
})
