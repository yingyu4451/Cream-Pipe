/**
 * 后台构建面板与 SetAppBuildLive（BuildsDialog.vue / steamapi.js / index.js / store.js）
 */
export default {
  // —— 主进程：SetAppBuildLive ——
  'BuildID 必须是数字': 'BuildID must be a number',
  '分支名不能为空': 'Branch name cannot be empty',
  '设置 live 需要 Steamworks Web API 密钥（发布商密钥）。请先到「设置」里填写。':
    'Setting a build live needs a Steamworks Web API publisher key. Add one in Settings first.',
  'Steam 要确认账号的 SteamID，但这台机器上没有读到登录过的 Steam 账号。请先在「设置」里登录一次 Steam。':
    'Steam needs the confirming account’s SteamID, but no signed-in Steam account was found on this machine. Sign in to Steam once in Settings first.',

  // —— store.js ——
  '这个 App 没有可用的 AppID': 'This app has no usable AppID',
  '设置 live 失败': 'Couldn’t set the build live',
  'Build {id} 已设为 {branch} 的 live': 'Build {id} is now live on {branch}',

  // —— BuildsDialog.vue ——
  '后台构建': 'Backend builds',
  '从后台刷新构建和分支': 'Refresh builds and branches from the backend',
  '需要 Steamworks Web API 密钥': 'Steamworks Web API key required',
  '查看后台构建、设置 live 需要 Publisher 级别的 Web API 密钥；先到设置里填上。':
    'Viewing backend builds and setting a build live needs a publisher-level Web API key. Add one in Settings first.',
  '正在读取后台构建…': 'Reading backend builds...',
  '分支指向': 'Branch heads',
  '当前密钥读不到构建历史': 'This key can’t read build history',
  '检查密钥权限，或在后台网页查看构建。':
    'Check the key permissions, or view builds on the Steamworks website.',
  '后台还没有构建记录': 'No builds in the backend yet',
  '这个 build 当前是该分支的 live': 'This build is currently live on this branch',
  '设为 live': 'Set live',
  '确认后这里会自动更新；也可以先关掉，稍后再看':
    'This updates automatically once confirmed; you can also close and check later',
  '把 Build {id} 设为': 'Set Build {id} live on',
  '已是 live': 'already live',
  '这个 build 已经是该分支的 live': 'This build is already live on that branch',
  '提交中…': 'Submitting...',
  '共 {n} 条构建记录': '{n} build record|{n} build records',
  '等了很久还没确认 —— 手机确认后点「刷新」':
    'No confirmation yet — approve it on your phone, then click Refresh',
  '已发送手机确认，请用 {account} 的 Steam 手机 App 确认':
    'Confirmation sent — approve it in the Steam mobile app for {account}',
  '已发送手机确认，请在 Steam 手机 App 里确认':
    'Confirmation sent — approve it in the Steam mobile app',

  // —— 入口（BranchPanel / ConsoleLog） ——
  '查看后台最近构建，设 live 或回滚': 'View recent backend builds; set live or roll back',
  '上传成功。还差一步：把这次构建设为 live（分支由 SetLive 决定）。':
    'Uploaded. One step left: set this build live (the branch is determined by SetLive).'
}
