/**
 * 后台构建面板与 SetAppBuildLive（BuildsDialog.vue / steamapi.js / index.js / store.js）
 */
export default {
  // —— 主进程：SetAppBuildLive ——
  'BuildID 必须是数字': 'BuildID must be a number',
  '分支名不能为空': 'Branch name can’t be empty',
  '上线需要 Steamworks Web API 密钥（发布商密钥）。请先到「设置」里填写。':
    'Setting builds live requires a Steamworks Web API publisher key. Add one in Settings first.',
  'Steam 要确认账号的 SteamID，但这台机器上没有读到登录过的 Steam 账号。请先在「设置」里登录一次 Steam。':
    'Steam needs the SteamID of the account confirming the change, but no signed-in Steam account was found on this machine. Sign in to Steam once in Settings first.',

  // —— store.js ——
  '这个 App 没有可用的 AppID': 'This app doesn’t have a usable AppID',
  '上线失败': 'Couldn’t set the build live',
  'Build {id} 已上线到 {branch}': 'Build {id} is now live on {branch}',

  // —— BuildsDialog.vue ——
  '生成版本上线': 'Publish builds',
  '从后台刷新构建和分支': 'Reload builds and branches from the backend',
  '需要 Steamworks Web API 密钥': 'Requires a Steamworks Web API key',
  '查看生成版本并上线需要 Publisher 级别的 Web API 密钥；先到设置里填上。':
    'Viewing and publishing builds requires a Publisher-level Web API key. Add one in Settings first.',
  '正在读取生成版本…': 'Loading builds...',
  '当前密钥读不到构建历史': 'This key can’t access build history',
  '检查密钥权限，或在后台网页查看构建。':
    'Check the key’s permissions, or view builds on the Steamworks website.',
  '后台还没有构建记录': 'The backend has no build records yet',
  '这个 build 当前已上线到该分支': 'This build is live on this branch right now',
  '上线': 'Set live',
  '去设置': 'Go to Settings',
  '最新': 'Latest',
  '确认后这里会自动更新；也可以先关掉，稍后再看':
    'This updates automatically once you confirm. You can also close it and check back later.',
  '把 Build {id} 上线到': 'Set build {id} live on',
  '已上线': 'Already live',
  '这个 build 已经上线到该分支': 'This build is already live on that branch',
  '提交中…': 'Submitting...',
  '共 {n} 条构建记录': '{n} build record|{n} build records',
  '等了很久还没确认 —— 手机确认后点「刷新」':
    'Still not confirmed — approve it on your phone, then click “Refresh”',
  '已发送手机确认，请用 {account} 的 Steam 手机 App 确认':
    'Confirmation sent — approve it on {account}’s Steam mobile app',
  '已发送手机确认，请在 Steam 手机 App 里确认':
    'Confirmation sent — approve it in your Steam mobile app',

  // —— 入口（BranchPanel） ——
  '查看生成版本并上线 / 回滚': 'View builds; set live or roll back',
}
