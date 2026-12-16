/**
 * 小的确认/管理弹窗：BranchManageDialog / DeleteAppDialog / ClearAchievementsDialog /
 * ForgetDialog / AdoptOrphansDialog
 *
 * 「再点一次确认」的文案保留警示语气，别写成普通确认。
 */
export default {
  // —— BranchManageDialog：后台 / 本机分支状态 ——
  '管理分支': 'Manage branches',
  '当前分支': 'Current branch',
  '后台': 'Backend',
  '仅本机': 'Local only',
  '本机记录': 'Local record',
  '后台 BuildID {id}': 'Backend BuildID {id}',

  // —— BranchManageDialog：增删与报错 ——
  '新分支名': 'New branch name',
  'default 不能作为分支': '“default” can’t be used as a branch',
  '分支名，例如 qa / internal': 'Branch name, e.g. qa / internal',
  '添加': 'Add',
  '删除': 'Delete',
  '先切走当前分支，再删这条本机记录': 'Switch to another branch before deleting this local record',
  '只删本机记录，不影响后台': 'Deletes the local record only; the backend is unaffected',
  '这个分支已经在列表里了': 'That branch is already listed',
  '还没有记录过分支': 'No branches saved yet',
  '设置还没加载好，稍后再试': 'Settings haven’t finished loading — try again in a moment',
  '保存失败': 'Save failed',
  '保存失败：{error}': 'Save failed: {error}',
  '只管理本机记录；后台分支由 Steamworks 决定':
    'Manages local records only; backend branches are controlled by Steamworks',

  // —— DeleteAppDialog ——
  '删除 App「{name}」': 'Delete app “{name}”',
  '不可撤销。Steam 上已传的构建不受影响。':
    'This can’t be undone. Builds already uploaded to Steam aren’t affected.',
  '正在统计要删的东西…': 'Counting what will be deleted...',
  '一定会删': 'Will be deleted',
  '构建脚本目录': 'Build script folder',
  '{n} 个文件 · {size}': '{n} file · {size}|{n} files · {size}',
  '{n} 个 · {size}': '{n} file · {size}|{n} files · {size}',
  '包含 app_{id}.vdf 和所有 depot 脚本。以后再想要这个版本，得重新建一遍。':
    'Contains app_{id}.vdf and every depot script. If you need this app again later, you’ll have to recreate it from scratch.',
  '可选': 'Optional',
  '内容目录': 'Content folder',
  '同时删除内容目录和项目文件夹': 'Also delete the content folders and project folder',
  '（游戏构建产物，删了要重新打包，确认不需要了再勾）':
    '(game build output — deleting it means repackaging, so select this only if you’re sure you don’t need it)',
  '不存在': 'Missing',
  '不在设置里的 buildsRoot 之内，为安全起见不会删':
    'Not inside the buildsRoot configured in Settings — won’t be deleted, for safety',
  '跳过（不在 buildsRoot 内）': 'Skipped (outside buildsRoot)',
  '没有可删的内容目录，所以这次只会删脚本。':
    'No content folders can be deleted, so only the scripts will be removed.',
  'Steam 后台的 App / Depot 不受影响': 'Apps and depots in the Steamworks backend aren’t affected',
  '取消': 'Cancel',
  '删除中…': 'Deleting...',
  '确认删除（{n}）': 'Confirm delete ({n})',

  // —— ClearAchievementsDialog ——
  '清空成就': 'Clear achievements',
  '让本机 Steam 客户端执行 reset_all_stats，把当前登录账号在这个 App 下的成就和统计一起重置。':
    'Runs reset_all_stats through the local Steam client, resetting the achievements and stats in this app for the currently signed-in account.',
  '不联网，也不需要 Web API 密钥。': 'Works offline and requires no Web API key.',
  '已清空 {name} 的 Steam 成就': 'Steam achievements cleared for {name}',
  '清的是本机 Steam 客户端当前登录的账号。Steam 里的显示可能慢一步 —— 重启游戏或等一会儿再看。':
    'Only the account currently signed in to the local Steam client is affected. Steam may be slow to reflect the change — restart the game or check again shortly.',
  /* 这句中间夹着 <strong>，拆成三段翻：中文原文拼起来和原来一字不差 */
  '清的是': 'Clears achievements for ',
  '本机 Steam 客户端当前登录的账号': 'the account currently signed in on the local Steam client',
  '的成就。': '.',
  '工具不需要密码，也不会上传任何东西。': 'No password is required, and nothing is uploaded.',
  '再点一次下面那个红色按钮才会真的清空。关掉窗口就取消。':
    'Click the red button below again to actually clear your achievements. Closing this window cancels.',
  '正在调用 Steam 控制台… 期间会短暂把 Steam 切到前台，清完自动切回来。':
    'Opening the Steam console... Steam is briefly brought to the foreground while this runs, then switched back.',
  '如果 Steam 弹出了别的窗口，可能会失败，重试一次即可。':
    'If another Steam window pops up, this may fail — just retry once.',
  '重试': 'Retry',
  '确认清空（{n}）': 'Confirm clear ({n})',
  '清空全部成就': 'Clear all achievements',

  // —— ForgetDialog ——
  '删除登录凭证': "Delete credentials",
  '删除这台机器上保存的 Steam 登录凭证，之后构建需要重新登录。':
    'Deletes the Steam sign-in credentials saved on this machine; the next build will need to sign in again.',
  '会处理这些：': 'The following will be removed:',
  '正在检查…': 'Checking...',
  '再点一次下面那个红色按钮才会真的删除。关掉窗口就取消。':
    'Click the red button below again to actually delete them. Closing this window cancels.',
  '已删除 {n} 项登录信息': 'Deleted {n} sign-in item|Deleted {n} sign-in items',

  // —— AdoptOrphansDialog ——
  '把游离的 vdf 收进一个 App': 'Adopt orphan vdf files into an app',
  'App 名字（新文件夹的名字）': 'App name (the name of the new folder)',
  '例如 MyGame': 'e.g. MyGame',
  '会被搬走的文件': 'Files that will be moved',
  '只搬文件，不动磁盘上的游戏内容': 'Only files are moved — game content on disk is left alone',
  '搬运中…': 'Moving...',
  '收拢': 'Adopt',

  // —— 通用：空白处双击关闭 ——
  '再点一次空白处关闭窗口': 'Click a blank area again to close the window'
}
