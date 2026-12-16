/**
 * 外壳：TitleBar.vue / Sidebar.vue / App.vue / EmptyState.vue / PathLink.vue 等通用件
 * 用法见 src/shared/i18n/core.js 顶部。键一律加引号——中文键里常有空格和括号。
 */
export default {
  // —— TitleBar：运行状态 ——
  '检查配置中': 'Checking config',
  '预览中': 'Previewing',
  '上传中': 'Uploading',

  // —— TitleBar：构建脚本 / 新版本提示 ——
  '构建脚本需更新': 'Build scripts need updating',
  'SDK 里的构建脚本和工具自带的版本不一致（{files}）。点这里同步成工具自带版本 —— 不更新的话，上传时「关掉某个 Depot」之类的开关可能不生效。':
    'The build scripts in your SDK don’t match the bundled version ({files}). Click to sync them to the bundled version. Until you update, switches such as “disable a depot” may not take effect during upload.',
  '有新版本，点开去设置里更新': 'New version available — click to update in Settings',
  'v{version} 可更新': 'v{version} available',

  // —— TitleBar：窗口按钮 ——
  '最小化': 'Minimize',
  '最大化': 'Maximize',
  '向下还原': 'Restore',
  '关闭': 'Close',

  // —— Sidebar：左侧导航 ——
  '工作台': 'Workbench',
  '构建历史': 'Build history',
  '设置': 'Settings',

  // —— Sidebar：App 列表头 / 空状态 ——
  '新建文件夹（把 App 拖进去分类）': 'New folder (drag apps in to group them)',
  '新建文件夹': 'New folder',
  '重新扫描 scripts 目录': 'Rescan the scripts folder',
  '新建 App（Demo / 正式版 / 新平台）': 'New app (demo / release / new platform)',
  '新建 App': 'New app',
  '文件夹名称': 'Folder name',
  '创建': 'Create',
  '还没有 App': 'No apps yet',
  '点右上角 + 新建一个，或把游戏文件夹拖进窗口。':
    'Click + in the top right to add one, or drag a game folder into the window.',
  '未分类': 'Uncategorized',
  '拖到这里移出文件夹': 'Drop here to move it out of the folder',

  // —— Sidebar：文件夹标题行 / 行内操作 ——
  '展开': 'Expand',
  '折叠': 'Collapse',
  '{action}「{name}」；拖动标题行可排序；把 App 拖到这里分类':
    '{action} “{name}” — drag the header row to reorder; drop an app here to group it',
  '取消': 'Cancel',
  '删除': 'Delete',
  '删除文件夹（里面的 App 回到未分类，App 本身不受影响）':
    'Delete folder (its apps move back to Uncategorized; the apps themselves are unaffected)',
  '删除文件夹（会先确认；里面的 App 回到未分类）':
    'Delete folder (you’ll be asked to confirm; its apps move back to Uncategorized)',
  '重命名文件夹': 'Rename folder',
  '调色：颜色与边框亮度': 'Color: hue and border brightness',

  // —— Sidebar：调色弹窗 ——
  '色相': 'Hue',
  '透明度': 'Opacity',
  '透明度（文件夹边框不透明度）': 'Opacity (folder border opacity)',
  '恢复默认': 'Reset to defaults',

  // —— Sidebar：健康状态 title ——

  // —— App：启动失败 / 读取中 / 拖放浮层 ——
  '启动失败': 'Startup failed',
  '正在读取 SDK…': 'Reading SDK...',
  '松手就分析': 'Drop to analyze',
  '文件夹或压缩包': 'A folder or an archive',

  // —— PathLink：路径链接 title ——
  '在资源管理器里打开：{path}': 'Open in File Explorer: {path}',
  '路径不存在，点一下试试：{path}': 'Path doesn’t exist — click to try anyway: {path}',

  // —— 网页版（web-api.js） ——
  '选择文件夹路径（输入服务器上的绝对路径）':
    'Folder path (enter an absolute path on the server)',
  '网页版无法直接打开服务器上的文件路径，请复制路径后手动访问。':
    'The web version can’t open file paths on the server directly — copy the path and open it manually.',
  '网页版无法打开服务器上的浏览器，请手动访问上面的地址。':
    'The web version can’t open a browser on the server — open the address above manually.',
  '网页版无法打开服务器上的终端窗口，请使用内置登录控制台。':
    'The web version can’t open a terminal window on the server — use the built-in sign-in console.',
  '网页版不支持自动更新，请更新服务器上的程序。':
    'The web version doesn’t support auto-update — update the app on the server.',
  '连接服务器失败：{message}': 'Couldn’t connect to the server: {message}',
  '未授权：请刷新页面重新登录': 'Unauthorized — refresh the page and sign in again',
  '请求失败（HTTP {status}）': 'Request failed (HTTP {status})',
  '上传压缩包失败：{message}': 'Couldn’t upload the archive: {message}',
  '正在上传压缩包…': 'Uploading archive...',
  "选择服务器上的文件夹": "Choose a folder on the server",
  "上一级": "Up",
  "选择当前文件夹": "Select this folder",
  "没有子文件夹": "No subfolders",
  "正在上传文件夹…": "Uploading folder...",
  "上传文件夹失败：{message}": "Couldn’t upload the folder: {message}",
  '网页版不支持直接拖入文件夹，请压缩成支持的压缩包后再拖入。':
    'The web version can’t accept folders directly — compress the folder into a supported archive first.'
}
