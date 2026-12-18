# steam-sdk-tool:script-version 5
#Requires -Version 5.1
<#
    build.ps1 - upload one Steam app build with the single shared SDK.

    One Steamworks SDK, one steamcmd, one script folder per AppID.
    No per-version copies of anything.

    由 SteamSDK 上传工作台随包提供；工具发现 SDK 里缺它时会自动写进
    tools\ContentBuilder\，已经存在的不覆盖（改坏了可在设置里点「安装/修复脚本」）。

    Usage:
        .\build.ps1 -App MyGame -User your_login -Preview   # dry run, uploads nothing
        .\build.ps1 -App MyGame -User your_login            # real upload

    The app script is picked up automatically from
        scripts\<App>\app_*.vdf
    or you can name it explicitly with -AppScript.
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [string]$App,

    [string]$AppScript,

    [string]$User,

    [switch]$Preview,

    # 把内容传进本地内容服务器（tools\ContentServer），不上传 Steam。
    [switch]$Local,

    [string]$LocalRoot,

    [switch]$NoLoginCheck
)

# 输出被重定向（工具是管道）时统一按 UTF-8 写：Windows PowerShell 5.1 和 pwsh 在没有
# 控制台的管道里默认按系统 ANSI（中文系统 936）输出，工具按 UTF-8 解码就会看到乱码。
try {
    if ([Console]::IsOutputRedirected) { [Console]::OutputEncoding = [Text.Encoding]::UTF8 }
} catch { }

$ErrorActionPreference = 'Stop'
$CB       = $PSScriptRoot
$steamcmd = Join-Path $CB 'builder\steamcmd.exe'
$outDir   = Join-Path $CB 'output'
$appDir   = Join-Path $CB "scripts\$App"

function Fail($msg) { Write-Host "ERROR: $msg" -ForegroundColor Red; exit 1 }

# ---- steamcmd 输出与失败诊断 ------------------------------------------------
# 退出码说不清原因：本机实测 0=成功、5=登录失败、6=构建失败，而构建失败的原因
# （AppID/DepotID 不匹配、Access Denied、ContentRoot 不存在……）只在输出文本里。
# 所以把 steamcmd 输出完整留一份，失败时按关键词翻成一句人话。
$script:consoleLines = New-Object System.Collections.Generic.List[string]

function Write-SteamcmdLine($line) {
    $s = [string]$line
    [void]$script:consoleLines.Add($s)
    Write-Host $s
}

function Get-FailureReasons([string]$text) {
    # 与 resources/scripts/linux/build.mjs 的 failureRules 逐条一致；
    # 改这里时必须同步改那边（test/failure-diagnosis.test.mjs 会校验）。
    $rules = @(
        @{ Re = 'App build file does not exist'; Reason = 'app 构建脚本不存在（脚本被移动/改名，或 App 文件夹里没有 app_*.vdf）' },
        @{ Re = 'has invalid format|KeyValues Error|Error while parsing text KeyValues|LoadFromBuffer: missing \{'; Reason = 'app/depot 的 VDF 格式错误（括号或引号不配对、字段缺失、编码不对）' },
        @{ Re = 'App build file.*has invalid appid|no AppID in|Missing AppID in build config'; Reason = 'App 构建脚本的 AppID 缺失或无效（应为 Steamworks 后台里的数字 AppID）' },
        @{ Re = 'App build file.*has no depots section|Empty depot section for app|No depots defined for appID|No valid depot specified for AppID|no depots listed'; Reason = '没有可构建的 Depot（App 脚本缺少 Depots 段，或没有填写有效的 Depot）' },
        @{ Re = 'Invalid depot ID:'; Reason = 'DepotID 格式无效（必须是 Steamworks 后台里的数字 ID）' },
        @{ Re = 'Found multiple entries for depot ID'; Reason = 'App 脚本里同一个 DepotID 配置了多次，删掉重复项' },
        @{ Re = 'Depot config root folder does not exist'; Reason = 'Depot 配置目录不存在（检查 scripts 下的 App 文件夹是否还在）' },
        @{ Re = 'Depot config file does not exist'; Reason = 'Depot 构建脚本不存在（Depots 里写的文件名要放在 app 脚本同目录下）' },
        @{ Re = 'Depot config file specifies wrong DepotID'; Reason = 'Depot 脚本里的 DepotID 与 App 脚本引用的 DepotID 不一致' },
        @{ Re = 'Content root folder does not exist|Missing content root for depot|Invalid content root for depot'; Reason = 'ContentRoot 不存在或没有配置（检查 Depot/App 的 ContentRoot，先构建出游戏内容）' },
        @{ Re = 'Invalid FileMapping for depot|Invalid FileExclusion for depot|Invalid InstallScript for depot|Invalid FileProperties for depot'; Reason = 'FileMapping / FileExclusion / FileProperties 配置无效（LocalPath 要填且为相对 ContentRoot 的路径）' },
        @{ Re = 'Invalid or duplicate file name|Colliding file mapping'; Reason = '文件名无效或重复，或多个文件被映射到了同一个 Depot 路径' },
        @{ Re = 'Build need at least one file to be merged'; Reason = 'Depot 里没有可上传的文件（内容目录为空，或 FileMapping 没匹配到文件）' },
        @{ Re = 'Failed to build file list(ing)?|Failed building file list'; Reason = '构建文件列表失败（源文件读不了或被占用，或路径非法）' },
        @{ Re = 'Failed building depots chunks|Failed to get chunk info in|Chunks out of order for|Failed to find all chunks for|Failed to process chunk|Failed finding (info|source file) for chunk|Failed posting read file for chunk|Failed to read chunk from file|Failed to read symlink'; Reason = '读取/分块源文件失败（文件被占用、删改、无权限，或符号链接坏了）；关闭占用程序后重试' },
        @{ Re = 'CEG file.*(already has been customized|was not post-processed)|Failed to check CEG files|Failed checking CEG files'; Reason = 'CEG 可执行文件处理异常（标记了 CEG 但没经过 CEG 后处理，或文件被改动）' },
        @{ Re = 'Failed to merge baseline manifest|Failed to finalize manifest|Failed writing manifest on local CS|Failed to parse manifest|Can''t decode content manifest public key'; Reason = '生成/写入 depot manifest 失败（增量基线或本地构建缓存异常）；先重试，仍失败就清空该 App 的构建缓存' },
        @{ Re = 'Failed to open install script|Failed to sign install script|Failed to save signed install script|Failed to parse install script'; Reason = 'installscript 安装脚本处理失败（脚本缺失、格式不对，或 Steam 签名服务异常）' },
        @{ Re = 'Failed writing local CS file|Failed to open local CS file|Failed to write local CS file|Failed to create LCS folder|Failed downloading manifest file|Failed copy manifest file|Failed to decrypt manifest file'; Reason = '本地 ContentBuilder 缓存/输出目录写入失败（目录不可写、磁盘满、文件被占用，或本地内容服务器目录异常）' },
        @{ Re = 'Failed to initialize build on server.*Invalid Parameter'; Reason = 'AppID / DepotID 无效或不匹配（Steam 返回 Invalid Parameter，核对 Steamworks 后台里的 ID）' },
        @{ Re = 'Access Denied'; Reason = 'Steam 返回 Access Denied：没有该 App/Depot 的构建权限，或 AppID 与 DepotID 不属于同一个 App' },
        @{ Re = 'Failed to initialize build on server(?!.*(?:Access Denied|Invalid Parameter|Timeout))'; Reason = 'Steam 没有完成构建初始化（看括号里的 Steam 错误；稍后重试，持续失败就检查权限和 App/Depot ID）' },
        @{ Re = 'Failed to (get|parse) application info for app|Unknown app'; Reason = '拿不到 App 信息：AppID 不存在、账号没有该 App 的授权，或 Steam 暂时没返回' },
        @{ Re = 'Failed to get (list of )?missing chunks'; Reason = '查询待上传分块失败（Steam 服务超时或网络断开）：稍等重试，并检查网络/代理' },
        @{ Re = 'Failed starting to upload|No connection to upload depotID|Failed to get CDN auth token from Steam'; Reason = '开始上传 Depot 失败（拿不到上传服务器或 CDN 授权，或连接断开）：检查登录状态、网络和代理后重试' },
        @{ Re = 'Timeout uploading manifest'; Reason = '上传 depot manifest 超时（Steam 没在时限内确认清单）：通常是上传链路或 Steam 服务端暂时超时；等一会儿重试，已传分块会复用，失败不会上线' },
        @{ Re = 'Failed uploading manifest'; Reason = '上传 depot manifest 失败（连接中断或 HTTP 错误）：重试，并检查网络、代理和防火墙' },
        @{ Re = 'No progress while uploading chunks'; Reason = '上传分块长时间没有进度（连接卡住）：重试，并检查网络稳定性（必要时换网络或代理）' },
        @{ Re = 'No (manifest|chunk) upload host set|Empty serialized manifest'; Reason = 'Steam 没返回上传服务器，或生成的 manifest 为空（登录/网络/服务端异常）：重试并更新 steamcmd' },
        @{ Re = 'Failed finishing upload|No connection to finish'; Reason = '完成 Depot 上传失败（最后提交时连接断开或传输错误）：重试' },
        @{ Re = 'Failed uploading depot|Failed uploading content|Failed to upload|Upload failed'; Reason = '上传 Depot 内容失败（上传中断或 Steam 服务端异常）：重试，并检查网络/代理/防火墙' },
        @{ Re = 'Failed to commit build for app'; Reason = '提交构建失败（Steam 没接受最终构建）：看冒号后面的具体错误（常见是上传超时或权限问题）；稍后重试' },
        @{ Re = 'Failed to download manifest'; Reason = '下载旧的基线 manifest 失败（网络或权限问题）：重试' },
        @{ Re = 'Failed to open chunk store|Chunk offset gap|Failed to unpack chunk|SHA mismatch for chunk|Failed to verify chunk store'; Reason = '本地分块缓存异常（打不开、解包失败或校验不一致）：重试，必要时清空构建缓存' },
        @{ Re = 'No Connection|No connection|Connection Failed|Connection timeout|Connection closed|Connect failed|Connect timed out|Timed out connecting|Timed out waiting|Request Timeout|\(Timeout\)|\(Timed out\)|Timed out|timed out|Handshake|Disconnected By Remote Host|Invalid Protocol|dns_failed|steamcmd has been disconnected|Network.*(?:error|failed|unreachable)|Failed to connect|Could not connect|Unable to connect|0x402|0x606|0x602'; Reason = '连接 Steam 失败、超时或断开（网络/代理/防火墙问题，或 Steam 服务暂时不可用）：检查网络和代理后重试' },
        @{ Re = 'Invalid Password|Invalid Email|Illegal password|Password is not set|Cannot Use Old Password|Password reentry required'; Reason = 'Steam 账号或密码不对（确认账号登录名和密码；改过密码要重新登录 steamcmd）' },
        @{ Re = 'That Steam Guard code was invalid|Steam Guard code was invalid|Steam Guard code.*(?:invalid|incorrect|expired)|Invalid Login Auth Code|Expired Login Auth Code|Account Logon Denied|Account logon denied|two-factor|Two-factor|TwoFactor|SMS code failed|Verified Email Required|This computer has not been authenticated'; Reason = 'Steam Guard / 两步验证未通过（验证码错误、过期、没提供，或需要在邮箱/手机确认）；重新登录 steamcmd 并输入最新验证码' },
        @{ Re = 'Rate Limit|Too many accounts access this resource|Too many changes to this account'; Reason = '被 Steam 限流（登录/上传太频繁）：等几分钟再试' },
        @{ Re = 'No cached credentials|Cached credential is invalid|invalid cached credentials'; Reason = 'steamcmd 缓存凭据不可用（需要输入账号密码，或先退出/重新登录一次 steamcmd）' },
        @{ Re = 'Not logged on|Not Logged On|not logged in'; Reason = 'steamcmd 没有登录成功（看上面的登录输出：账号/密码/令牌/网络）' },
        @{ Re = 'No subscription|No site licenses found|Site License locked|missing license for depot|License expired'; Reason = '当前账号没有这个 App 的授权/许可（或登录账号不对）；确认账号拥有该 App 的构建权限' },
        @{ Re = 'Account Disabled|Account Locked|Account Locked Down|Banned|IP Login Restriction Failed|Limited user account|Account Not Featured|Account has been deleted|Account Not Found|Account associated with multiple players|Invalid Steam ID'; Reason = 'Steam 账号不存在或受限（被禁用/锁定/封禁）：需要先在 Steam 处理账号状态' },
        @{ Re = 'Logged In Elsewhere|Already Logged In Elsewhere'; Reason = '账号在别处保持登录：先退出其他 Steam 客户端或会话，再重试' },
        @{ Re = 'Steam client out of date'; Reason = 'steamcmd 版本过旧：运行 steamcmd 让它自更新，或换用最新 SDK 的 ContentBuilder' },
        @{ Re = 'The current Steam realm does not match'; Reason = '登录账号或网络的 Steam 区域与 App 区域不一致：换用对应区域的账号或网络后重试' },
        @{ Re = 'Failed to load platform info'; Reason = 'steamcmd 加载平台信息失败（安装不完整或目录损坏）：重新运行 steamcmd 自更新，或重新下载 SDK' },
        @{ Re = 'Invalid platform|Invalid OS Type'; Reason = '平台无效或当前系统不受支持（检查 Depot 的平台设置和 SDK 的 builder 是否匹配）' },
        @{ Re = 'Failed to parse parameters|Invalid number of parameters|Invalid parameters|Missing parameters'; Reason = 'steamcmd 参数解析失败（检查路径是否含特殊字符或引号问题）' },
        @{ Re = 'Unexpected error|Internal Server Error|Remote call failed|Corrupted or unrecoverable data error|I/O Operation Failed|Persistence Failed|Locking Failed|Invalid State|Feature Disabled'; Reason = 'Steam 服务端或 steamcmd 返回临时错误：稍后重试；持续失败就更新 steamcmd 并检查网络' },
        @{ Re = 'No space|disk space|disk quota|Not enough space|There is not enough space|The disk is full|ENOSPC|Insufficient disk'; Reason = '磁盘空间不足：清理磁盘后重试' },
        @{ Re = 'Access is denied|Permission denied|permission denied|EACCES|EPERM|being used by another process|sharing violation|The process cannot access the file'; Reason = '文件被占用或没有读写权限（关闭占用文件的程序，检查内容目录和 BuildOutput 的权限）' },
        @{ Re = 'path is too long|filename or extension is too long|The specified path is invalid|The filename, directory name, or volume label syntax is incorrect|The system cannot find the path specified|The system cannot find the file specified'; Reason = '路径或文件名有问题（路径过长、含非法字符，或文件被移动/删除）' }
    )
    $reasons = @()
    foreach ($r in $rules) {
        if ($text -and ($text -match $r.Re) -and ($reasons -notcontains $r.Reason)) {
            $reasons += $r.Reason
        }
    }
    return $reasons
}

function Write-FailureDiagnosis([string]$text, $exitCode, [string]$consoleLogPath) {
    $reasons = @(Get-FailureReasons -text $text)
    Write-Host "--- 失败诊断 ---" -ForegroundColor Red
    if ($reasons.Count -gt 0) {
        foreach ($r in $reasons) { Write-Host "  原因: $r" -ForegroundColor Red }
    } else {
        Write-Host "  原因: 没能自动识别（看原始输出或下面的完整日志）" -ForegroundColor Red
    }
    if ($text) {
        $rawLines = @(($text -split "`r?`n") |
            Where-Object { $_ -match 'error|fail|timeout|timed out|invalid|access denied|not logged|no connection|no subscription|rate limit|keyvalues|does not exist|no space|no progress|missing|denied|cannot' } |
            Select-Object -Last 6 | ForEach-Object { $_.Trim() } | Where-Object { $_ })
        foreach ($l in $rawLines) { Write-Host "  原文: $l" -ForegroundColor DarkGray }
    }
    if ($null -ne $exitCode) { Write-Host "  steamcmd exit code: $exitCode" -ForegroundColor DarkGray }
    if ($consoleLogPath -and (Test-Path -LiteralPath $consoleLogPath)) {
        Write-Host "  完整 steamcmd 输出: $consoleLogPath" -ForegroundColor DarkGray
    }
}

if (-not (Test-Path $steamcmd)) { Fail "steamcmd not found: $steamcmd" }
if (-not (Test-Path $appDir))   { Fail "app folder not found: $appDir" }
if (-not $User) { Fail "no -User given: pass the Steam account name, e.g. -User your_login" }

# ---- locate the app build script -------------------------------------------
if ($AppScript) {
    $appVdf = Join-Path $appDir $AppScript
} else {
    $candidates = @(Get-ChildItem $appDir -File -Filter 'app_*.vdf' |
                    Where-Object { $_.Name -notlike '_preview_*' })
    if ($candidates.Count -eq 0) { Fail "no app_*.vdf in $appDir" }
    if ($candidates.Count -gt 1) { Fail "several app_*.vdf in $appDir; use -AppScript to pick one" }
    $appVdf = $candidates[0].FullName
}
if (-not (Test-Path $appVdf)) { Fail "app build script not found: $appVdf" }

# vdf 是 UTF-8（工具写出来时不带 BOM），必须显式指定编码：Windows PowerShell 5.1
# 默认按系统 ANSI（中文系统 936）解码，中文路径/目录会被读坏，内容目录就全部对不上。
$appText = Get-Content -LiteralPath $appVdf -Raw -Encoding UTF8

# vdf 里 // 到行尾是注释，注释掉的行等于不存在。解析时先用去掉注释的文本：
# 否则「被注释掉的 depot」也会被算进 Depots，steamcmd 实际又不建它，
# 日志里就会出现 Depots : 2 却只建了 1 个 depot 的假象。
# （check.ps1 一直按去注释后的文本解析，这里对齐。）
$parseText = [regex]::Replace($appText, '(?m)//.*$', '')

# SetLive：上传成功后 Steam 会自动把这次构建设为这个分支的 live；default / public 在 SetLive 里无效
$setLive = ''
if ($parseText -match '(?im)^\s*"SetLive"\s+"([^"]*)"') {
    $setLive = $Matches[1].Trim()
    if ($setLive -in @('default', 'public')) { $setLive = '' }
}

# 日志和构建缓存跟着 BuildOutput 走：每个 App 的缓存目录是分开的，
# 写死在 ContentBuilder\output 会读不到别的 App 的日志。
$buildOutput = $null
if ($parseText -match '(?im)^\s*"BuildOutput"\s+"([^"]+)"') { $buildOutput = $Matches[1] }
if ($buildOutput) { $outDir = $buildOutput }

if ($parseText -notmatch '(?im)^\s*"appid"\s+"([^"]+)"') { Fail "no AppID in $appVdf" }
$appId = $Matches[1]

# App 层 ContentRoot = 给「没写自己 contentroot 的 depot」用的默认值。
# 一个 App 挂多个平台时，每个 depot 都有各自的 contentroot，
# App 层这个值基本没用，所以不强制它存在。
$appContentRoot = $null
if ($parseText -match '(?im)^\s*"contentroot"\s+"([^"]+)"') { $appContentRoot = $Matches[1] }

# ---- depots ----------------------------------------------------------------
$depotRefs = @()
if ($parseText -match '(?is)"Depots"\s*\{([^}]*)\}') {
    foreach ($m in [regex]::Matches($Matches[1], '"([^"]+)"\s+"([^"]+)"')) {
        $depotRefs += [pscustomobject]@{ Id = $m.Groups[1].Value; File = $m.Groups[2].Value }
    }
}
if ($depotRefs.Count -eq 0) { Fail "no depots listed in the Depots block of $appVdf" }

# 工具里给每个 Depot 加了「是否上传」开关，关掉的 DepotID 走这个环境变量传进来。
# 这里在临时 vdf 里把它们的 depot 行注释掉，用户的原 vdf 一个字都不改。
$skipIds = @()
if ($env:STEAMSDK_SKIP_DEPOTS) {
    $skipIds = @($env:STEAMSDK_SKIP_DEPOTS.Split(',') |
        ForEach-Object { $_.Trim() } |
        Where-Object { $_ -match '^\d+$' })
}
$skipped = @($depotRefs | Where-Object { $skipIds -contains $_.Id })
if ($skipIds.Count -gt 0 -and $skipped.Count -eq 0) {
    Write-Host "Skip       : $($skipIds -join ',')  (none of them is in this App, ignored)" -ForegroundColor DarkGray
}

Write-Host ""
Write-Host "App        : $App"      -ForegroundColor Cyan
Write-Host "AppID      : $appId"
Write-Host "Script     : $appVdf"
Write-Host "Preview    : $([bool]$Preview)"
Write-Host "Depots     : $($depotRefs.Count)"
if ($skipped.Count -gt 0) {
    Write-Host "Skip       : $($skipped.Id -join ',')  (won't be uploaded)" -ForegroundColor Yellow
}
Write-Host ""

$rows = @()
foreach ($d in $depotRefs) {
    # app vdf 里 depot 可以写成裸文件名，也可以写成绝对路径（Valve 模板/手写的常见）。
    # Join-Path 不会因为子路径是绝对的就重置：Join-Path 'D:\a' 'D:\b' 会拼成 'D:\a\D:\b'。
    $dp = if ([IO.Path]::IsPathRooted($d.File)) { $d.File } else { Join-Path $appDir $d.File }
    if (-not (Test-Path $dp)) { Fail "depot script not found: $dp" }

    $dtext = Get-Content -LiteralPath $dp -Raw -Encoding UTF8
    $cr = $null
    if ($dtext -match '(?im)^\s*"contentroot"\s+"([^"]+)"') { $cr = $Matches[1] }
    $own = [bool]$cr
    if (-not $cr) {
        if (-not $appContentRoot) {
            Fail "depot $($d.Id) ($($d.File)) has no contentroot, and the app script has none either"
        }
        $cr = $appContentRoot
    }
    $rows += [pscustomobject]@{ Id = $d.Id; File = $d.File; Root = $cr; Own = $own; Skip = ($skipIds -contains $d.Id) }
}

if ($rows.Count -gt 0 -and @($rows | Where-Object { $_.Skip }).Count -eq $rows.Count) {
    Fail "all depots have upload turned off -> nothing to build (turn at least one on in the Depot card)"
}

$bad = 0
foreach ($r in $rows) {
    if ($r.Skip) {
        Write-Host ("  depot {0,-10} {1,-30} [skip] won't be uploaded" -f $r.Id, $r.File) -ForegroundColor DarkGray
        continue
    }
    $src = if ($r.Own) { 'own' } else { 'app' }
    if (-not (Test-Path $r.Root)) {
        Write-Host ("  depot {0,-10} {1,-30} [{2}] MISSING ROOT: {3}" -f $r.Id, $r.File, $src, $r.Root) -ForegroundColor Red
        $bad++
        continue
    }
    $stats = Get-ChildItem $r.Root -Recurse -Force -File -ErrorAction SilentlyContinue |
             Measure-Object -Property Length -Sum
    if ($stats.Count -eq 0) {
        Write-Host ("  depot {0,-10} {1,-30} [{2}] EMPTY: {3}" -f $r.Id, $r.File, $src, $r.Root) -ForegroundColor Red
        $bad++
        continue
    }
    Write-Host ("  depot {0,-10} {1,-30} [{2}] {3,6} files {4,9:N1} MB  {5}" -f `
        $r.Id, $r.File, $src, $stats.Count, ($stats.Sum / 1MB), $r.Root) -ForegroundColor Green
}
Write-Host ""

if ($bad -gt 0) {
    Fail "$bad depot(s) have a missing or empty ContentRoot -> build the game first, or fix the path in the vdf"
}

# ---- junk that must never reach a depot ------------------------------------
$junkNames = @('logs', 'tools', 'SinglePlayerDeathDebug.log')
foreach ($root in ($rows.Root | Select-Object -Unique)) {
    $junk = @(Get-ChildItem $root -Force -ErrorAction SilentlyContinue |
              Where-Object { $junkNames -contains $_.Name -or $_.Name -like '*BurstDebugInformation_DoNotShip' })
    if ($junk.Count -gt 0) {
        Write-Host "Debug/QA leftovers in $root (must be excluded by its depot vdf):" -ForegroundColor Yellow
        foreach ($j in $junk) { Write-Host "   - $($j.Name)" -ForegroundColor Yellow }
        Write-Host "   If any of these show up as 'Added' in the build log, fix FileExclusion." -ForegroundColor Yellow
    }
}

# ---- preview / local 都只在临时 vdf 里生效 --------------------------------
# preview 由 -Preview 这个开关**唯一**决定：带它就是 1，不带就强制写成 0。
# 这样「正式上传」永远真的上传 —— 不会再出现 vdf 里留着 preview "1"、
# 点了好几次正式上传结果全是空跑的情况。
$runVdf = $appVdf
$tempVdf = $null
$t = $appText

$pv = if ($Preview) { '1' } else { '0' }
if ($t -notmatch '(?im)^\s*"preview"\s+"[^"]*"') {
    # 老脚本里可能整行被注释掉或压根没有，补一行在 AppID 后面
    $t = $t -replace '(?im)^(\s*"AppID"[^\n]*\r?\n)', "`$1`t`"preview`"`t`t`"0`"`r`n"
}
$t = $t -replace '(?im)^(\s*"preview"\s+)"[^"]*"', ('$1"' + $pv + '"')

if ($Local) {
    $htdocs = $LocalRoot
    if (-not $htdocs) { $htdocs = [IO.Path]::GetFullPath((Join-Path $CB '..\ContentServer\htdocs')) }
    if (-not (Test-Path $htdocs)) { Fail "local content server htdocs not found: $htdocs" }
    $ins = $htdocs -replace '\$', '$$'
    if ($t -match '(?im)^\s*"Local"\s+"[^"]*"') {
        $t = $t -replace '(?im)^(\s*)"Local"(\s+)"[^"]*"', "`$1`"Local`"`$2`"$ins`""
    } elseif ($t -match '(?im)^\s*//\s*"Local"') {
        $t = $t -replace '(?im)^(\s*)//\s*"Local"(\s+)"[^"]*"', "`$1`"Local`"`$2`"$ins`""
    } else {
        $t = $t -replace '(?im)^(\s*"BuildOutput"[^\n]*\r?\n)', "`$1`t`"Local`"`t`t`"$ins`"`r`n"
    }
}

# The temp copy must sit next to the depot vdf: depot scripts are
# referenced by relative filename.
# 不用 Set-Content -Encoding ASCII —— 那会把 Desc 和注释里的中文写成 ????，
# 路径里有中文时更糟。写不带 BOM 的 UTF-8。

# 上传开关关掉的 Depot：在临时 vdf 里把对应的 depot 行注释掉，
# steamcmd 就不会构建它。用户的原 vdf 一个字都不动。
foreach ($id in $skipIds) {
    $idEsc = [regex]::Escape($id)
    $t = $t -replace ('(?im)^(\s*)"' + $idEsc + '"\s+"[^"]*"'), '// $0'
}

$tempVdf = Join-Path $appDir ("_preview_" + [IO.Path]::GetFileName($appVdf))
[IO.File]::WriteAllText($tempVdf, $t, (New-Object Text.UTF8Encoding($false)))
$runVdf = $tempVdf
Write-Host ""
if ($Preview) { Write-Host "Preview build: nothing will be uploaded." -ForegroundColor Yellow }
if ($Local)   { Write-Host "Local build: content goes to $htdocs, not to Steam." -ForegroundColor Yellow }

# 日志放哪：vdf 配了 BuildOutput 就跟着它；没配的话 steamcmd 默认写到
# <app 脚本目录>\buildoutput\（2026-10-27 实测，不是 ContentBuilder\output）。
# 两处都找，否则旧 vdf（没有 BuildOutput）会误报「没有构建日志」+ 退出码 1。
$logFile = Join-Path $outDir ("app_build_{0}.log" -f $appId)
$logCandidates = @()
if ($buildOutput) { $logCandidates += $logFile }
$logCandidates += (Join-Path $appDir ("buildoutput\app_build_{0}.log" -f $appId))
$logCandidates += $logFile
$logCandidates = @($logCandidates | Select-Object -Unique)

$consoleDir = if ($buildOutput) { $buildOutput } else { Join-Path $appDir 'buildoutput' }
if (-not (Test-Path $consoleDir)) { New-Item -ItemType Directory -Path $consoleDir -Force | Out-Null }
$consoleLogPath = Join-Path $consoleDir ("app_build_{0}_console.log" -f $appId)
$exit = $null

try {
    Write-Host ""
    Write-Host "> steamcmd +login $User +run_app_build $runVdf +quit" -ForegroundColor DarkGray
    Write-Host ""

    $cmdArgs = @('+login', $User, '+run_app_build', $runVdf, '+quit')

    # 密码只从环境变量拿，绝不放进命令行：
    #   * 不会出现在进程列表 / steamcmd 的参数里
    #   * steamcmd 的 stdout 接管道时是块缓冲的，它的 "password:" 提示
    #     根本刷不出来，所以「看到提示再回答」这条路走不通，
    #     只能提前把密码写进它的 stdin，让它自己读走。
    $pw = $env:STEAMSDK_BUILD_PASSWORD
    # 没有密码但 steamcmd 自己有缓存登录令牌时，工具会设置 STEAMSDK_USE_CACHED_LOGIN=1。
    # 这时不能让 steamcmd 停在 password: 提示上等用户输入（工具是管道启动的）。
    # 账号绑了手机令牌 / 邮箱令牌时，steamcmd 登完密码还会要一个 Steam Guard 码。
    # 它的提示走 stdout，接管道时是块缓冲的、经常刷不出来，所以不能等提示 ——
    # 直接把码作为 stdin 的第二行写进去（steamcmd 是先读 password: 再读 code:）。
    $guard = $env:STEAMSDK_GUARD_CODE
    if ($pw) {
        Write-Host "Using password from STEAMSDK_BUILD_PASSWORD." -ForegroundColor DarkGray
        if ($guard) {
            Write-Host "Using Steam Guard code from STEAMSDK_GUARD_CODE." -ForegroundColor DarkGray
            "$pw`n$guard" | & $steamcmd @cmdArgs 2>&1 | ForEach-Object { Write-SteamcmdLine $_ }
        } else {
            $pw | & $steamcmd @cmdArgs 2>&1 | ForEach-Object { Write-SteamcmdLine $_ }
        }
        $exit = $LASTEXITCODE
        if ($script:consoleLines.Count -gt 0) {
            try { [IO.File]::WriteAllLines($consoleLogPath, $script:consoleLines, (New-Object Text.UTF8Encoding($false))) } catch { }
        }
    } elseif ($env:STEAMSDK_USE_CACHED_LOGIN -eq '1') {
        Write-Host "Using cached steamcmd login (no password needed)." -ForegroundColor DarkGray
        # stdin 立即给 EOF：缓存令牌有效就正常登录，失效时也不会卡在 password: 提示
        $null | & $steamcmd @cmdArgs 2>&1 | ForEach-Object { Write-SteamcmdLine $_ }
        $exit = $LASTEXITCODE
        if ($script:consoleLines.Count -gt 0) {
            try { [IO.File]::WriteAllLines($consoleLogPath, $script:consoleLines, (New-Object Text.UTF8Encoding($false))) } catch { }
        }
    } else {
        Write-Host "No STEAMSDK_BUILD_PASSWORD set; steamcmd will prompt." -ForegroundColor DarkGray
        & $steamcmd @cmdArgs
        $exit = $LASTEXITCODE
    }

    $logFile = $null
    foreach ($candidate in $logCandidates) {
        if (Test-Path $candidate) { $logFile = $candidate; break }
    }

    Write-Host ""
    if ($logFile) {
        Write-Host "--- $logFile (tail) ---" -ForegroundColor DarkGray
        Get-Content -LiteralPath $logFile -Tail 25 -Encoding UTF8 | ForEach-Object { Write-Host "  $_" }
        $logText = Get-Content -LiteralPath $logFile -Raw -Encoding UTF8
        $ok = $logText -match 'Successfully finished'
        Write-Host ""
        if ($ok) {
            Write-Host "OK: build finished." -ForegroundColor Green
            if ($Preview) {
                Write-Host "    (preview only - nothing was uploaded)" -ForegroundColor Yellow
            } elseif ($setLive) {
                Write-Host "    SetLive: $setLive" -ForegroundColor Gray
            } else {
                Write-Host "    Next: Steamworks partner site -> your app -> Builds," -ForegroundColor Gray
                Write-Host "          then set the build live on the branch you want." -ForegroundColor Gray
            }
        } else {
            Write-Host "FAILED: no 'Successfully finished' in the log." -ForegroundColor Red
            $diag = (($script:consoleLines -join "`n") + "`n" + $logText)
            Write-FailureDiagnosis -text $diag -exitCode $exit -consoleLogPath $consoleLogPath
            exit 1
        }
    } else {
        Write-Host "No build log found. Tried:" -ForegroundColor Red
        foreach ($candidate in $logCandidates) { Write-Host "  - $candidate" -ForegroundColor Red }
        $hint = "steamcmd's log location depends on BuildOutput in the app vdf;"
        $hint += " if the build really succeeded, check the Steamworks build page."
        Write-Host $hint -ForegroundColor Yellow
        Write-FailureDiagnosis -text ($script:consoleLines -join "`n") -exitCode $exit -consoleLogPath $consoleLogPath
        exit 1
    }

    if ($exit -ne 0) {
        Write-Host "steamcmd exit code: $exit" -ForegroundColor Red
        if (Test-Path -LiteralPath $consoleLogPath) { Write-Host "  完整 steamcmd 输出: $consoleLogPath" -ForegroundColor DarkGray }
        exit $exit
    }
}
finally {
    if ($tempVdf -and (Test-Path $tempVdf)) { Remove-Item -LiteralPath $tempVdf -Force }
}
