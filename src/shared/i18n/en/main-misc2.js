/** 主进程其余工具层：src/main/{forget,localserver,runner,scripts}.js */
export default {
  // —— 清单项之间的顿号；主进程没有 listSeparator，只能用 t('、') ——
  '、': ', ',

  // --- forget.js：清单（describeLogin）---
  'steamcmd 缓存的登录令牌': 'Sign-in token cached by steamcmd',
  '有（下次构建可以免密）': 'Present (the next build can skip the password)',
  '没有': 'None',
  'steamcmd 记住的账号名': 'Account name remembered by steamcmd',
  'steamcmd 的用户档案': 'steamcmd user profiles',
  '本机保存的密码': 'Password saved on this machine',
  '已加密存盘': 'Stored encrypted',
  '构建日志里的账号名': 'Account name in the build log',

  // --- forget.js：清理结果 ---
  '花括号不配平，没敢写回去': 'Unbalanced braces — didn’t write the file back',
  'steamcmd 的登录令牌和账号名': 'steamcmd sign-in token and account name',
  'config.vdf 没清掉：{message}': 'Couldn’t clean config.vdf: {message}',
  '用户档案没删掉：{message}': 'Couldn’t delete the user profiles: {message}',
  '设置里记住的账号名': 'Account name remembered in Settings',
  '本地凭据没清掉：{message}': 'Couldn’t remove the local sign-in credentials: {message}',
  '构建日志里的账号名没清掉 —— steamcmd 正占着这个日志文件。把它的控制台窗口关掉再点一次「删除登录凭证」就行。（{reason}）':
    'Couldn’t scrub the account name from the build log — steamcmd is holding the log file open. Close its console window and click “Delete sign-in credentials” again. ({reason})',

  // --- localserver.js：本地内容服务器状态与报错 ---
  '进程': 'Process',
  '找不到 {path} —— 先在「构建目录」里跑一次带本地服务器的构建。':
    'Couldn’t find {path} — first run a build with the local content server from “Build folder”.',
  '端口 {port} 已经被占用：{holder}。': 'Port {port} is already in use: {holder}.',
  '端口 {port} 已经被占用。': 'Port {port} is already in use.',
  'Steam 客户端默认只连 80 端口，所以要么把占用它的程序关掉，要么换个端口（换端口后客户端那边多半连不上）。':
    'The Steam client only connects to port 80 by default, so either close whatever is using it or switch ports (the client probably won’t connect on a different port).',
  '换一个端口再试。': 'Try another port.',
  '没有权限监听 {port} 端口 —— 1024 以下的端口要管理员身份运行。':
    'No permission to listen on port {port} — ports below 1024 need administrator privileges.',
  '监听 {port} 端口失败：{message}': 'Couldn’t listen on port {port}: {message}',
  '服务器起来了但 http://127.0.0.1:{port}/ 没有应答，已经停掉。':
    'The server started, but http://127.0.0.1:{port}/ didn’t respond, so it was stopped.',
  '找不到 Steam 安装目录（注册表里没有）': 'Steam install folder not found (it isn’t in the registry)',
  '写入失败：{message}': 'Couldn’t write the file: {message}',

  // --- runner.js：跑脚本 / 交互提示 ---
  '该任务没有可写入的 stdin': 'This task has no writable stdin',
  '任务不存在或已结束': 'That task doesn’t exist or has already finished',
  '脚本不存在：{path}': 'Script not found: {path}',
  'Steam 要你在手机上确认 —— 打开 Steam App，点「确认登录」。这边会自己继续':
    'Steam needs you to confirm on your phone — open the Steam app and tap “Confirm login”. The task continues on its own after that',
  '无法启动 {exe}：{message}': 'Couldn’t start {exe}: {message}',

  // --- scripts.js：自带构建脚本的安装 / 修复 ---
  '没有 ContentBuilder 目录 —— 先在设置里选对 SDK 路径':
    'No ContentBuilder folder found — set the correct SDK path in Settings first',
  'ContentBuilder 目录不存在：{path}': 'ContentBuilder folder not found: {path}',
  '这个安装包里没找到自带的构建脚本（resources\\scripts），装包不完整':
    'The bundled build scripts (resources\\scripts) are missing from this installer — the package is incomplete',
  '自带脚本缺失：{path}': 'Bundled script missing: {path}',
  '写不进 {dir}（{files}）：{reason} —— 这个目录可能被占用或没有写权限':
    'Couldn’t write into {dir} ({files}): {reason} — the folder may be in use or not writable',
  '安装包里没找到自带的构建脚本': 'The bundled build scripts weren’t found in the install package',

  // —— 构建时 Steam Guard 通知 / steamcmd 解析 ——
  'Steam 要 Steam Guard 验证码 —— 构建过程中没法中途补码，本次会失败；结束后在下面输入验证码重试':
    'Steam is asking for a Steam Guard code — codes can’t be entered mid-build, so this run will fail. When it ends, enter the code below and retry',
  'steamcmd 读到了 AppID {id} 的信息，但输出里没有 depots 数据（可能输出不完整）。':
    'steamcmd returned info for AppID {id}, but the output has no depots data (it may be incomplete).',
  'steamcmd 没读到平台信息': 'steamcmd didn’t return platform information'
}
