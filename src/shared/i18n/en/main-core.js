/** 主进程核心：src/main/index.js、src/main/sdk.js、src/main/store.js */
export default {
  // —— 后台 Depot 读取 ——
  '还没有配置 Steam 账号名（设置 → 账号）': 'No Steam account name configured yet (Settings → Account)',
  '需要 Steam 账号 {account} 的密码才能用 steamcmd 查后台 Depot（设置里没存密码）':
    'steamcmd needs the password for Steam account {account} to query backend depots (no password is saved in Settings)',
  'steamcmd 查询失败：{message}': 'steamcmd query failed: {message}',
  '想在向导里直接读后台 Depot，二选一：\n  • 在「设置」里保存 Steam 账号密码（用上传构建的那个账号），或者\n  • 找管理员要一个 Steamworks Web API 密钥，填在「设置」里。':
    'To read backend depots right here in the wizard, do one of the following:\n  • Save the Steam account password (the one used for uploads) in Settings, or\n  • Ask an admin for a Steamworks Web API key and enter it in Settings.',
  '这个 App 没有 AppID，没法查后台': 'This app has no AppID, so the backend can’t be queried',
  '还没有配置 Web API 密钥': 'No Web API key configured yet',

  // —— SDK 路径与构建脚本 ——
  '还没设置 SDK 路径': 'SDK path isn’t set yet',
  'SDK 路径里没有 tools\\ContentBuilder': 'The SDK path doesn’t contain tools\\ContentBuilder',
  '找不到 {label} —— SDK 路径没指向带 tools\\ContentBuilder 的目录：{path}':
    'Couldn’t find {label} — the SDK path doesn’t point to a folder containing tools\\ContentBuilder: {path}',
  '缺少 {label}，工具自带的也没能写进去（{dir}）。到设置里点「安装/修复脚本」重试。':
    '{label} is missing, and the bundled copy couldn’t be written either ({dir}). Click “Install/repair scripts” in Settings to try again.',
  '拒绝访问 ContentBuilder 之外的路径：{path}': 'Refusing to access a path outside ContentBuilder: {path}',
  '选择 SteamSDK 根目录': 'Select the SteamSDK root folder',
  '找不到 {path}': 'Couldn’t find {path}',
  'build.ps1 未找到，请在设置里检查 SDK 路径': 'build.ps1 wasn’t found — check the SDK path in Settings',

  // —— 本地服务器 / 通知 / 成就 ——
  '服务器没在跑，先点「启动」。': 'The server isn’t running. Click “Start” first.',
  'http://127.0.0.1:{port}/ 没有应答 —— 端口上可能挂着别的东西。先「停止」再「启动」一次。':
    'http://127.0.0.1:{port}/ isn’t responding — something else may be using the port. Click “Stop” and then “Start” again.',
  '系统不支持通知': 'Notifications aren’t supported on this system',
  '没选中 App。': 'No app selected.',
  '这个 App 的构建脚本里没有 AppID，清不了成就。':
    'This app’s build script has no AppID, so achievements can’t be cleared.',
  '清空成就目前只支持 Windows。': 'Clearing achievements is currently supported on Windows only.',

  // —— 运行与登录 ——
  '查询超时': 'Request timed out',
  '参数不对': 'Invalid parameters',
  '检查 {app}': 'Check {app}',
  '检查全部': 'Check all',
  'check.ps1 启动失败': 'Failed to start check.ps1',
  '还没填 Steam 账号名（设置 → 登录凭据）—— 上传要用它登录 steamcmd。':
    'No Steam account name entered yet (Settings → Sign-in credentials) — uploads use it to sign in to steamcmd.',
  '需要 Steam 账号密码：steamcmd 没有缓存凭据。请在下方输入，或先点「登录一次」。':
    'Steam account password required: steamcmd has no cached credentials. Enter the password below, or click “Sign in once” first.',
  '本地服务器': 'Local server',
  '正式上传': 'Upload',
  '找不到可用的终端程序，请使用内置登录控制台。':
    'No usable terminal was found. Use the built-in sign-in console instead.',

  // —— 路径与外链 ——
  '路径为空': 'Path is empty',
  '路径不存在：{path}': 'Path doesn’t exist: {path}',
  '只允许打开 http/https': 'Only http/https URLs are allowed',

  // —— 关窗确认 / 更新安装 ——
  '停止任务并退出': 'Stop tasks and quit',
  '还有任务在运行': 'Tasks are still running',
  '还有构建或检查任务在运行': 'A build or check is still running',
  '现在退出会中止正在运行的任务。': 'Quitting now will abort the task in progress.',
  '还有任务在运行，等它结束或中止后再安装更新':
    'A task is still running — wait for it to finish or cancel it, then install the update'
}
