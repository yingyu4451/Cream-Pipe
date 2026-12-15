/**
 * 后台构建面板与 SetAppBuildLive（BuildsDialog.vue / steamapi.js / index.js / store.js）
 */
export default {
  // —— 主进程：SetAppBuildLive ——
  'BuildID 必须是数字': 'BuildID must be a number',
  '分支名不能为空': 'Branch name cannot be empty',
  '上线需要 Steamworks Web API 密钥（发布商密钥）。请先到「设置」里填写。':
    'Publishing needs a Steamworks Web API publisher key. Add one in Settings first.',
  'Steam 要确认账号的 SteamID，但这台机器上没有读到登录过的 Steam 账号。请先在「设置」里登录一次 Steam。':
    'Steam needs the confirming account’s SteamID, but no signed-in Steam account was found on this machine. Sign in to Steam once in Settings first.',

  // —— store.js ——
  '这个 App 没有可用的 AppID': 'This app has no usable AppID',
  '上线失败': 'Couldn’t publish the build',
  'Build {id} 已上线到 {branch}': 'Build {id} is now live on {branch}',

  // —— BuildsDialog.vue ——
  '生成版本上线': 'Publish builds',
  '从后台刷新构建和分支': 'Refresh builds and branches from the backend',
  '需要 Steamworks Web API 密钥': 'Steamworks Web API key required',
  '查看生成版本并上线需要 Publisher 级别的 Web API 密钥；先到设置里填上。':
    'Viewing builds and publishing them needs a publisher-level Web API key. Add one in Settings first.',
  '正在读取生成版本…': 'Reading builds...',
  '当前密钥读不到构建历史': 'This key can’t read build history',
  '检查密钥权限，或在后台网页查看构建。':
    'Check the key permissions, or view builds on the Steamworks website.',
  '后台还没有构建记录': 'No builds in the backend yet',
  '这个 build 当前已上线到该分支': 'This build is currently live on this branch',
  '上线': 'Set live',
  '去设置': 'Go to settings',
  '最新': 'Latest',
  '确认后这里会自动更新；也可以先关掉，稍后再看':
    'This updates automatically once confirmed; you can also close and check later',
  '把 Build {id} 上线到': 'Set Build {id} live on',
  '已上线': 'already live',
  '这个 build 已经上线到该分支': 'This build is already live on that branch',
  '提交中…': 'Submitting...',
  '共 {n} 条构建记录': '{n} build record|{n} build records',
  '等了很久还没确认 —— 手机确认后点「刷新」':
    'No confirmation yet — approve it on your phone, then click Refresh',
  '已发送手机确认，请用 {account} 的 Steam 手机 App 确认':
    'Confirmation sent — approve it in the Steam mobile app for {account}',
  '已发送手机确认，请在 Steam 手机 App 里确认':
    'Confirmation sent — approve it in the Steam mobile app',

  // —— 入口（BranchPanel） ——
  '查看生成版本并上线 / 回滚': 'View builds; publish or roll back',
}
