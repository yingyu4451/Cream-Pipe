import { execFile } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { t } from './i18n.js'

/**
 * 清空成就走的是 Steam 客户端**自带的控制台**，不联网、不需要 Web API 密钥：
 *
 *   steam://nav/console  打开控制台页面（只在页面首次挂载时自动聚焦输入框）
 *   reset_all_stats <AppID>  把当前登录账号在这个 App 下的成就和统计一起重置
 *
 * 控制台页面没有对外接口，只能在窗口获得焦点后模拟鼠标 / 键盘输入。所以这里用一段
 * PowerShell：
 *   1. 找到 Steam 主窗口（steamwebhelper 进程里标题为 Steam 的可见窗口）；
 *   2. 打开 steam://nav/console；
 *   3. 把 Steam 切到前台（切不到就中止，避免把命令敲进别的窗口）；
 *   4. 点一下控制台输入框拿焦点，Ctrl+U 清空旧内容，再用 SendInput 的 Unicode
 *      字符事件输入命令 + 回车（新版 Steam 控制台会吞掉 SendKeys 敲出来的空格）；
 *   5. 盯 Steam 的 console_log.txt，等 `reset_all_stats success/failed for appid N`；
 *   6. 把原来的前台窗口和鼠标位置切回去。
 *
 * 结果以一行 JSON 打印到 stdout，Node 这边解析。
 */

/**
 * PowerShell 脚本回传的 code 是内部标识（不做 i18n），文案在 friendly() 里
 * 按当前界面语言取 —— 不能在模块顶层求值 t()，那时语言设置还没加载。
 */

/** 构造 PowerShell 脚本：只有 AppID 是变量，其余全是常量。 */
const PS_SCRIPT = String.raw`$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$OutputEncoding = [Text.Encoding]::UTF8
Add-Type @"
using System;
using System.Text;
using System.Runtime.InteropServices;
public class SteamAchWin {
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
  [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr hWnd);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr hWnd);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern int GetWindowText(IntPtr hWnd, StringBuilder sb, int max);
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint pid);
  [DllImport("user32.dll")] public static extern bool AttachThreadInput(uint idAttach, uint idAttachTo, bool fAttach);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr hWnd, out RECT rect);
  [DllImport("user32.dll")] public static extern bool SetCursorPos(int x, int y);
  [DllImport("user32.dll")] public static extern bool GetCursorPos(out POINT pt);
  [DllImport("user32.dll")] public static extern void mouse_event(uint flags, uint dx, uint dy, uint data, UIntPtr extra);
  [DllImport("user32.dll")] public static extern void keybd_event(byte vk, byte scan, uint flags, UIntPtr extra);
  [DllImport("user32.dll")] public static extern int GetDpiForWindow(IntPtr hWnd);
  [DllImport("user32.dll", SetLastError = true)] public static extern uint SendInput(uint n, INPUT[] inputs, int size);
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int Left; public int Top; public int Right; public int Bottom; }
  [StructLayout(LayoutKind.Sequential)] public struct POINT { public int X; public int Y; }
  [StructLayout(LayoutKind.Sequential)] public struct KEYBDINPUT { public ushort wVk; public ushort wScan; public uint dwFlags; public uint time; public IntPtr dwExtraInfo; }
  [StructLayout(LayoutKind.Sequential)] public struct MOUSEINPUT { public int dx; public int dy; public uint mouseData; public uint dwFlags; public uint time; public IntPtr dwExtraInfo; }
  [StructLayout(LayoutKind.Sequential)] public struct HARDWAREINPUT { public uint uMsg; public ushort wParamL; public ushort wParamH; }
  [StructLayout(LayoutKind.Explicit)] public struct INPUTUNION { [FieldOffset(0)] public MOUSEINPUT mi; [FieldOffset(0)] public KEYBDINPUT ki; [FieldOffset(0)] public HARDWAREINPUT hi; }
  [StructLayout(LayoutKind.Sequential)] public struct INPUT { public uint type; public INPUTUNION u; }
  public static int[] RectOf(IntPtr h) { RECT r; GetWindowRect(h, out r); return new int[] { r.Left, r.Top, r.Right, r.Bottom }; }
  public static int[] CursorPos() { POINT p; GetCursorPos(out p); return new int[] { p.X, p.Y }; }
  public delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lParam);
  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumWindowsProc cb, IntPtr lParam);
  static INPUT KeyInput(ushort vk, uint flags) { INPUT i = new INPUT(); i.type = 1; i.u.ki.wVk = vk; i.u.ki.dwFlags = flags; return i; }
  // 新版 Steam 控制台会把 SendKeys 的空格键当界面操作吞掉（命令变成 reset_all_stats5235870）。 // i18n-ignore PowerShell 注释
  // SendInput 的 Unicode 字符事件（KEYEVENTF_UNICODE）不经过按键映射，空格也能原样进输入框。 // i18n-ignore PowerShell 注释
  public static int SendUnicode(string s) {
    INPUT[] arr = new INPUT[s.Length * 2];
    for (int i = 0; i < s.Length; i++) {
      INPUT down = new INPUT(); down.type = 1; down.u.ki.wScan = (ushort)s[i]; down.u.ki.dwFlags = 0x0004;
      INPUT up = new INPUT(); up.type = 1; up.u.ki.wScan = (ushort)s[i]; up.u.ki.dwFlags = 0x0006;
      arr[i * 2] = down; arr[i * 2 + 1] = up;
    }
    return (int)SendInput((uint)arr.Length, arr, Marshal.SizeOf(typeof(INPUT)));
  }
  public static int SendEnter() {
    INPUT[] arr = new INPUT[] { KeyInput(0x0D, 0), KeyInput(0x0D, 2) };
    return (int)SendInput(2, arr, Marshal.SizeOf(typeof(INPUT)));
  }
  public static int SendCtrlU() {
    INPUT[] arr = new INPUT[] { KeyInput(0x11, 0), KeyInput(0x55, 0), KeyInput(0x55, 2), KeyInput(0x11, 2) };
    return (int)SendInput(4, arr, Marshal.SizeOf(typeof(INPUT)));
  }
}
"@

# DPI 感知：不声明的话，进程拿到的坐标被系统按主屏 DPI 虚拟化， // i18n-ignore PowerShell 注释（不是界面文案）
# 第二块屏幕上的 Steam 窗口算出来的点击位置会被裁剪到主屏边缘，点不中输入框。 // i18n-ignore PowerShell 注释（不是界面文案）
try { [void][SteamAchWin]::SetProcessDPIAware() } catch { }

$AppId = __APP_ID__

$steam = Get-Process -Name steam -ErrorAction SilentlyContinue
if (-not $steam) {
  Write-Output '{"ok":false,"code":"steam_not_running"}'
  exit 0
}

$steamPath = $null
$reg = Get-ItemProperty 'HKCU:\Software\Valve\Steam' -ErrorAction SilentlyContinue
if ($reg -and $reg.SteamPath) { $steamPath = $reg.SteamPath }
if (-not $steamPath) {
  $reg2 = Get-ItemProperty 'HKLM:\SOFTWARE\WOW6432Node\Valve\Steam' -ErrorAction SilentlyContinue
  if ($reg2 -and $reg2.InstallPath) { $steamPath = $reg2.InstallPath }
}
if (-not $steamPath) {
  Write-Output '{"ok":false,"code":"steam_path_not_found"}'
  exit 0
}

$script:target = [IntPtr]::Zero
$enum = [SteamAchWin+EnumWindowsProc]{
  param($h, $l)
  if (-not [SteamAchWin]::IsWindowVisible($h)) { return $true }
  [uint32]$procId = 0
  [void][SteamAchWin]::GetWindowThreadProcessId($h, [ref]$procId)
  if ($procId -eq 0) { return $true }
  try { $name = (Get-Process -Id ([int]$procId) -ErrorAction Stop).ProcessName } catch { return $true }
  if ($name -ne 'steamwebhelper') { return $true }
  $sb = New-Object System.Text.StringBuilder 256
  [void][SteamAchWin]::GetWindowText($h, $sb, 256)
  if ($sb.ToString() -eq 'Steam') {
    $script:target = $h
    return $false
  }
  return $true
}
[void][SteamAchWin]::EnumWindows($enum, [IntPtr]::Zero)
if ($script:target -eq [IntPtr]::Zero) {
  Write-Output '{"ok":false,"code":"steam_window_not_found"}'
  exit 0
}

$prev = [SteamAchWin]::GetForegroundWindow()

$log = Join-Path $steamPath 'logs\console_log.txt'

# Steam 窗口最小化/藏起来时，steam://nav/console 不一定能把控制台页打开； // i18n-ignore PowerShell 注释（不是界面文案）
# 所以顺序是：先恢复窗口 → 切前台 → 再 nav。 // i18n-ignore PowerShell 注释（不是界面文案）
if ([SteamAchWin]::IsIconic($script:target)) { [void][SteamAchWin]::ShowWindow($script:target, 9) }
if (-not [SteamAchWin]::IsWindowVisible($script:target)) { [void][SteamAchWin]::ShowWindow($script:target, 5) }
Start-Sleep -Milliseconds 150

# 先把 Steam 切到前台（刚点完按钮，工具窗口还是前台，这时候最容易拿到前台权限）； // i18n-ignore PowerShell 注释（不是界面文案）
# 切不到就中止，避免把命令敲进别人正在用的窗口。 // i18n-ignore PowerShell 注释（不是界面文案）
for ($i = 0; $i -lt 8; $i++) {
  [void][SteamAchWin]::SetForegroundWindow($script:target)
  Start-Sleep -Milliseconds 120
  if ([SteamAchWin]::GetForegroundWindow() -eq $script:target) { break }
  # ALT 键会解除 Windows 的前台锁，是最稳的一招 // i18n-ignore PowerShell 注释（不是界面文案）
  [SteamAchWin]::keybd_event(0x12, 0, 0, [UIntPtr]::Zero)
  Start-Sleep -Milliseconds 30
  [void][SteamAchWin]::SetForegroundWindow($script:target)
  [SteamAchWin]::keybd_event(0x12, 0, 2, [UIntPtr]::Zero)
  Start-Sleep -Milliseconds 80
  if ([SteamAchWin]::GetForegroundWindow() -eq $script:target) { break }
  [uint32]$fgPid = 0
  [uint32]$tPid = 0
  $fg = [SteamAchWin]::GetForegroundWindow()
  $fgThread = [SteamAchWin]::GetWindowThreadProcessId($fg, [ref]$fgPid)
  $tThread = [SteamAchWin]::GetWindowThreadProcessId($script:target, [ref]$tPid)
  if ($fgThread -ne 0 -and $tThread -ne 0) {
    [void][SteamAchWin]::AttachThreadInput($fgThread, $tThread, $true)
    [void][SteamAchWin]::SetForegroundWindow($script:target)
    [void][SteamAchWin]::AttachThreadInput($fgThread, $tThread, $false)
  }
  Start-Sleep -Milliseconds 150
}
Start-Sleep -Milliseconds 150

$fg2 = [SteamAchWin]::GetForegroundWindow()
if ($fg2 -ne $script:target) {
  $sb = New-Object System.Text.StringBuilder 256
  [void][SteamAchWin]::GetWindowText($fg2, $sb, 256)
  [uint32]$dbgPid = 0
  [void][SteamAchWin]::GetWindowThreadProcessId($fg2, [ref]$dbgPid)
  $esc = $sb.ToString().Replace('\', '\\').Replace('"', '\"')
  [void][SteamAchWin]::SetForegroundWindow($prev)
  Write-Output ('{"ok":false,"code":"focus_failed","fg":"' + $esc + '","fgPid":' + $dbgPid + '}')
  exit 0
}

# Steam 已经在前台，这时打开控制台页才会真的切过去 // i18n-ignore PowerShell 注释（不是界面文案）
try {
  Start-Process 'steam://nav/console' | Out-Null
} catch {
  [void][SteamAchWin]::SetForegroundWindow($prev)
  Write-Output '{"ok":false,"code":"open_console_failed"}'
  exit 0
}
Start-Sleep -Milliseconds 2200

# 页面加载期间前台可能又被抢走，再切一下 // i18n-ignore PowerShell 注释（不是界面文案）
$stillFg = $false
for ($i = 0; $i -lt 4; $i++) {
  [void][SteamAchWin]::SetForegroundWindow($script:target)
  Start-Sleep -Milliseconds 100
  if ([SteamAchWin]::GetForegroundWindow() -eq $script:target) { $stillFg = $true; break }
  [SteamAchWin]::keybd_event(0x12, 0, 0, [UIntPtr]::Zero)
  Start-Sleep -Milliseconds 30
  [void][SteamAchWin]::SetForegroundWindow($script:target)
  [SteamAchWin]::keybd_event(0x12, 0, 2, [UIntPtr]::Zero)
  Start-Sleep -Milliseconds 100
  if ([SteamAchWin]::GetForegroundWindow() -eq $script:target) { $stillFg = $true; break }
}
if (-not $stillFg) {
  [void][SteamAchWin]::SetForegroundWindow($prev)
  Write-Output '{"ok":false,"code":"focus_failed"}'
  exit 0
}

# 控制台页的输入框只在页面第一次挂载时自动聚焦（sp.js 里 useEffect 里 Focus()）， // i18n-ignore PowerShell 注释（不是界面文案）
# 之后再 nav/console 不会重新聚焦；而且新版 Steam 客户端底部多了一条工具栏， // i18n-ignore PowerShell 注释（不是界面文案）
# 原来「窗口底边往上 28px」的点击位置已经点到「管理下载」上了。 // i18n-ignore PowerShell 注释（不是界面文案）
# 所以每次都先点一下控制台输入框拿焦点，再清空旧内容、输入命令。 // i18n-ignore PowerShell 注释（不是界面文案）
# 记得用户鼠标位置，结束时还原，别把光标留在 Steam 窗口上。 // i18n-ignore PowerShell 注释（不是界面文案）
$cursor = [SteamAchWin]::CursorPos()

[int64]$before = 0
if (Test-Path $log) { $before = (Get-Item $log).Length }

function Read-Appended([int64]$from) {
  if (-not (Test-Path $log)) { return '' }
  $len = (Get-Item $log).Length
  if ($len -le $from) { return '' }
  $fs = [System.IO.File]::Open($log, 'Open', 'Read', 'ReadWrite')
  try {
    $fs.Position = $from
    $sr = New-Object System.IO.StreamReader($fs)
    return $sr.ReadToEnd()
  } finally {
    $fs.Close()
  }
}

$pattern = 'reset_all_stats (success|failed) for appid ' + $AppId
function Wait-Result([int]$seconds) {
  $dl = (Get-Date).AddSeconds($seconds)
  while ((Get-Date) -lt $dl) {
    Start-Sleep -Milliseconds 300
    $t = Read-Appended $before
    $m = [regex]::Matches($t, $pattern)
    if ($m.Count -gt 0) { return $m[$m.Count - 1].Value }
  }
  return ''
}

$cmd = 'reset_all_stats ' + $AppId
# 用 SendInput 的 Unicode 字符事件输入命令；不再用 SendKeys（新版 Steam 会吞掉空格键）。 // i18n-ignore PowerShell 注释（不是界面文案）
function Send-Command {
  $typed = [SteamAchWin]::SendUnicode($cmd)
  Start-Sleep -Milliseconds 120
  $entered = [SteamAchWin]::SendEnter()
  return (($typed -eq ($cmd.Length * 2)) -and ($entered -eq 2))
}

# 点一下控制台底部的输入框（在 Steam 底部工具栏上方约 80 DIP 处）。 // i18n-ignore PowerShell 注释（不是界面文案）
# 成功返回空串，失败返回错误 code。 // i18n-ignore PowerShell 注释（不是界面文案）
function Focus-ConsoleInput {
  $r = $null
  try { $r = [SteamAchWin]::RectOf($script:target) } catch { $r = $null }
  if ($null -eq $r -or $r.Count -lt 4) { return 'rect_failed' }
  $scale = [SteamAchWin]::GetDpiForWindow($script:target) / 96.0
  if ($scale -le 0) { $scale = 1.0 }
  $clickX = [int](($r[0] + $r[2]) / 2)
  $clickY = [int]($r[3] - 80 * $scale)
  [void][SteamAchWin]::SetForegroundWindow($script:target)
  Start-Sleep -Milliseconds 120
  $placed = $false
  for ($i = 0; $i -lt 3; $i++) {
    [void][SteamAchWin]::SetCursorPos($clickX, $clickY)
    Start-Sleep -Milliseconds 90
    # 光标没到位说明坐标被系统裁掉了（多屏不同 DPI / 窗口在屏幕外），点了也白点。 // i18n-ignore PowerShell 注释（不是界面文案）
    $now = [SteamAchWin]::CursorPos()
    if ([Math]::Abs($now[0] - $clickX) -le 3 -and [Math]::Abs($now[1] - $clickY) -le 3) { $placed = $true; break }
  }
  if (-not $placed) {
    [void][SteamAchWin]::SetCursorPos($cursor[0], $cursor[1])
    return 'click_failed'
  }
  [SteamAchWin]::mouse_event(0x0002, 0, 0, 0, [UIntPtr]::Zero)
  [SteamAchWin]::mouse_event(0x0004, 0, 0, 0, [UIntPtr]::Zero)
  Start-Sleep -Milliseconds 180
  [void][SteamAchWin]::SetCursorPos($cursor[0], $cursor[1])
  return ''
}

# 敲之前再确认一次前台，避免把命令敲进别的窗口 // i18n-ignore PowerShell 注释（不是界面文案）
if ([SteamAchWin]::GetForegroundWindow() -ne $script:target) {
  [void][SteamAchWin]::SetForegroundWindow($prev)
  Write-Output '{"ok":false,"code":"focus_failed"}'
  exit 0
}

$focusErr = Focus-ConsoleInput
if ($focusErr -ne '') {
  [void][SteamAchWin]::SetForegroundWindow($prev)
  Write-Output ('{"ok":false,"code":"' + $focusErr + '"}')
  exit 0
}

# 点完再确认前台还是 Steam，被抢走就停手，别把命令敲进别人的窗口。 // i18n-ignore PowerShell 注释（不是界面文案）
$fgClick = [SteamAchWin]::GetForegroundWindow()
if ($fgClick -ne $script:target) {
  $sbLost = New-Object System.Text.StringBuilder 256
  [void][SteamAchWin]::GetWindowText($fgClick, $sbLost, 256)
  [uint32]$lostPid2 = 0
  [void][SteamAchWin]::GetWindowThreadProcessId($fgClick, [ref]$lostPid2)
  $escLost = $sbLost.ToString().Replace('\', '\\').Replace('"', '\"')
  [void][SteamAchWin]::SetCursorPos($cursor[0], $cursor[1])
  [void][SteamAchWin]::SetForegroundWindow($prev)
  Write-Output ('{"ok":false,"code":"focus_lost","fg":"' + $escLost + '","fgPid":' + $lostPid2 + '}')
  exit 0
}

# 清掉输入框里可能残留的旧内容（Steam 控制台里 Ctrl+U 清空输入框），再输入命令。 // i18n-ignore PowerShell 注释（不是界面文案）
[void][SteamAchWin]::SendCtrlU()
Start-Sleep -Milliseconds 100
if (-not (Send-Command)) {
  [void][SteamAchWin]::SetCursorPos($cursor[0], $cursor[1])
  [void][SteamAchWin]::SetForegroundWindow($prev)
  Write-Output '{"ok":false,"code":"send_keys_failed"}'
  exit 0
}

$line = Wait-Result 5
if ($line -eq '') {
  # 第一次没等到：可能页面还没加载完、焦点又被抢走。再点一次输入框、清空后重敲。 // i18n-ignore PowerShell 注释（不是界面文案）
  $focusErr = Focus-ConsoleInput
  if ($focusErr -ne '') {
    [void][SteamAchWin]::SetForegroundWindow($prev)
    Write-Output ('{"ok":false,"code":"' + $focusErr + '"}')
    exit 0
  }
  [void][SteamAchWin]::SendCtrlU()
  Start-Sleep -Milliseconds 100
  [void](Send-Command)
  $line = Wait-Result 10
}

[void][SteamAchWin]::SetCursorPos($cursor[0], $cursor[1])
[void][SteamAchWin]::SetForegroundWindow($prev)
if ($line -ne '') {
  if ($line -match ' success ') { $ok = 'true' } else { $ok = 'false' }
  $esc = $line.Replace('\', '\\').Replace('"', '\"')
  Write-Output ('{"ok":true,"success":' + $ok + ',"line":"' + $esc + '"}')
  exit 0
}
Write-Output '{"ok":false,"code":"timeout"}'
`

/** 把脚本回传的 code 翻成给界面看的文案（调用时才取字典）。 */
function friendly(code) {
  switch (code) {
    case 'steam_not_running':
      return t('Steam 没在运行。先打开 Steam 客户端再试。')
    case 'steam_path_not_found':
      return t('找不到 Steam 的安装路径（注册表里没有）。')
    case 'steam_window_not_found':
      return t('没找到 Steam 主窗口。先把 Steam 主界面打开，再试一次。')
    case 'focus_failed':
      return t('切不到 Steam 窗口（可能被别的窗口挡住了）。再试一次。')
    case 'open_console_failed':
      return t('打不开 Steam 控制台页面。')
    case 'rect_failed':
      return t('读不到 Steam 窗口的位置。再试一次。')
    case 'click_failed':
      return t('点不到 Steam 控制台的输入框（窗口可能在屏幕外）。把 Steam 窗口拖回屏幕里再试。')
    case 'focus_lost':
      return t('切到 Steam 后焦点又被别的窗口抢走了。等别的程序安静下来再试一次。')
    case 'send_keys_failed':
      return t('模拟键盘输入失败。')
    case 'timeout':
      return t('没等到 Steam 控制台的返回。确认 Steam 已登录，然后重试。')
    default:
      return t('清空失败，Steam 返回了未知错误。')
  }
}

/**
 * 清空某个 App 的全部 Steam 成就（本机 Steam 客户端控制台）。
 * @param {string|number} appId
 * @returns {Promise<{ ok: boolean, error?: string, line?: string }>}
 */
export function clearAppAchievements(appId) {
  return new Promise((resolve) => {
    const id = Number(appId)
    if (!Number.isFinite(id) || id <= 0) {
      resolve({ ok: false, error: t('这个 App 的构建脚本里没有可用的 AppID。') })
      return
    }

    const file = path.join(os.tmpdir(), `steamsdk-clear-ach-${process.pid}-${Date.now()}.ps1`)
    try {
      // 必须带 UTF-8 BOM：Windows PowerShell 5.1 读没有 BOM 的 .ps1 会按 ANSI 解码，
      // 脚本里的中文注释会被读坏，直接报 ParserError。
      fs.writeFileSync(file, '\ufeff' + PS_SCRIPT.replace('__APP_ID__', String(Math.trunc(id))), 'utf8')
    } catch (e) {
      resolve({ ok: false, error: t('写临时脚本失败：{error}', { error: e.message }) })
      return
    }

    execFile(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', file],
      { windowsHide: true, timeout: 30000 },
      (err, stdout) => {
        fs.unlink(file, () => {})

        const lines = String(stdout || '')
          .split(/\r?\n/)
          .map((s) => s.trim())
          .filter(Boolean)
        let data = null
        for (let i = lines.length - 1; i >= 0; i -= 1) {
          if (!lines[i].startsWith('{')) continue
          try {
            data = JSON.parse(lines[i])
            break
          } catch {
            /* 继续往上找 */
          }
        }

        if (!data) {
          resolve({
            ok: false,
            error: err?.message
              ? t('清空失败：没拿到 Steam 的返回（{error}）。', { error: err.message })
              : t('清空失败：没拿到 Steam 的返回。')
          })
          return
        }
        if (data.ok === false) {
          const msg = friendly(data.code)
          const message =
            (data.code === 'focus_failed' || data.code === 'focus_lost') && data.fg
              ? t('{msg}（当前前台窗口是「{window}」）', { msg, window: data.fg })
              : msg
          resolve({ ok: false, error: message })
          return
        }
        if (data.success === true) {
          resolve({ ok: true, line: data.line || '' })
          return
        }
        resolve({
          ok: false,
          error: t('Steam 返回「清空失败」。确认这个账号拥有该 App，并且已经登录 Steam。')
        })
      }
    )
  })
}
