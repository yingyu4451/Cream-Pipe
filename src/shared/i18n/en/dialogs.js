/**
 * 大弹窗：EditDrawer.vue / NewAppWizard.vue / DropDialog.vue
 */
export default {
  // —— EditDrawer / NewAppWizard：App 一行一条、名字与描述 ——
  'App 名字': 'App name',
  '描述': 'Description',
  '项目文件夹': 'Project folder',
  '构建输出目录': 'Build output folder',
  '未设置': 'Not set',
  '空': 'Empty',
  '默认': 'Default',
  '修改': 'Change',
  '改名': 'Rename',
  '改名中…': 'Renaming...',
  '确定': 'Confirm',
  '名字没变': 'Name unchanged',
  'AppID 不能空': 'AppID can’t be empty',
  '构建输出目录不能为空 —— 日志和构建缓存都放这儿':
    'Build output folder can’t be empty — logs and the build cache live here',
  'Steamworks 给这个 App 的唯一数字 ID；上传和读取后台都靠它':
    'The unique numeric ID Steamworks assigns to this app; uploads and backend lookups rely on it',
  '构建描述，写在 app vdf 的 Desc 字段里，用来区分不同构建':
    'Build description stored in the Desc field of the app vdf, used to tell builds apart',
  '项目文件夹：这个 App 各平台内容目录的父目录，Depot 默认放在它的平台子目录下':
    'Project folder: the parent of this app’s per-platform content folders; each depot defaults to its platform subfolder',
  '构建输出目录：存放构建日志和分块缓存；每个 App 独立目录':
    'Build output folder: stores build logs and chunk caches; each app has its own folder',
  'App 名字：scripts 下的文件夹名，改名会连同文件夹一起重命名':
    'App name: the folder name under scripts. Renaming also renames the folder itself.',

  // 改名说明：路径外面套着 font-mono，只能拆成几段翻；拼起来是
  // 「This renames the whole scripts\X folder to scripts\Y, and the script files
  //  are renamed with it. The content folder stays the same.」
  '会把': 'This renames the whole',
  '整个文件夹改成': 'folder to',
  '，脚本文件跟着重命名。内容目录': ', and the script files are renamed along with it. The content folder',
  '不动': ' stays the same',
  '。': '.',

  // —— EditDrawer：已忽略的提示 ——
  '已忽略的提示': 'Ignored notices',
  '{n} 条': '{n} notice|{n} notices',
  '永久忽略': 'Ignored forever',
  '本次忽略': 'Ignored for now',
  '恢复之后会重新出现在 App 头上的待处理里':
    'Once restored, it appears again under Needs attention at the top of the app',
  '恢复提示': 'Restore',

  // —— EditDrawer：脚本 / 删除 ——
  '用系统编辑器打开': 'Open in system editor',
  '删除APP': 'Delete app',
  '编辑 App': 'Edit app',
  '编辑 Depot {id}': 'Edit depot {id}',

  // —— EditDrawer：Depot 表单 ——
  '平台': 'Platform',
  '内容目录': 'Content folder',
  '改 DepotID 或平台会自动重命名脚本文件，并同步 app 脚本里的引用。':
    'Changing the DepotID or platform automatically renames the script files and updates the references in the app script.',
  'FileExclusion（{n} 条）': 'FileExclusion ({n} rule)|FileExclusion ({n} rules)',
  '没有任何排除规则 —— 内容目录里的日志、符号文件都会被传上去。':
    'With no exclusion rules in place, logs and symbol files in the content folder will be uploaded as well.',
  '加一条，例如 *.pdb 或 logs\\*': 'Add a rule, e.g. *.pdb or logs\\*',
  '这条规则已经有了': 'That rule is already listed',
  '这条已经有了': 'That entry is already listed',
  '添加': 'Add',
  'FileProperties / userconfig（{n} 条）':
    'FileProperties / userconfig ({n} entry)|FileProperties / userconfig ({n} entries)',
  '玩家运行时会改的文件：Steam 首次安装时放一份，之后升级不再覆盖':
    'Files players change while playing: Steam places a copy on first install and never overwrites it on updates',
  '保护存档': 'Save protection',
  '没有标记为玩家数据的文件 —— 玩家存档在升级时会被覆盖掉。':
    'No files are marked as player data, so player saves will be overwritten on updates.',
  '相对内容目录，例如 MyGame_Data/Progress': 'Path relative to the content folder, e.g. MyGame_Data/Progress',
  '确认删除 Depot（{n}）': 'Confirm delete depot ({n})',
  '删除depot': 'Delete depot',
  '会删掉文件 {file}，并从 app 脚本里移除引用。':
    'Deletes {file} and removes its reference from the app script.',
  'Steam 上已经传过的 depot 不受影响。5 秒内再点一次才真删。':
    'Depots already uploaded to Steam are unaffected. Click again within 5 seconds to actually delete this depot.',

  // —— DropDialog：读文件 / 分析结果 ——
  '文件导入': 'Import files',
  '已等 {n} 秒': '{n} second elapsed|{n} seconds elapsed',
  '正在读 {name}…': 'Reading {name}...',
  '正在读…': 'Reading...',
  '{n} 个文件': '{n} file|{n} files',
  '解压后的内容': 'the extracted contents',
  '这个文件夹': 'this folder',
  '（项目文件夹还没设置）': '(project folder not set yet)',
  '把{what}复制进 {dest}，并把后台 Depot {id} 的内容目录指到这里':
    'Copy {what} into {dest} and point the content folder of backend depot {id} there',
  '把{what}复制进 {dest}，并作为新 Depot {id} 的内容目录':
    'Copy {what} into {dest} and use it as the content folder for the new depot {id}',
  '把{what}复制进 {dest}，并把 {platform} Depot {id} 的内容目录指到这里':
    'Copy {what} into {dest} and point the content folder of the {platform} depot {id} there',
  '压缩包会先在这里解开再数一遍。包大的话要等几分钟 —— 别关窗口，也别再拖一次。':
    'The archive is extracted and counted here first. Large archives take a few minutes — don’t close the window or drag it in again.',
  '同时在读取后台 Depot…': 'Reading backend depots in parallel...',
  '平台没认出来': 'Platform not recognized',
  '压缩包': 'Archive',
  '名字里的 AppID {id}': 'AppID {id} in the name',
  '判断依据：{why}': 'Detected by: {why}',
  '特征：{list}': 'Markers: {list}',
  '文件太多，只统计了前 3 万个。': 'There are too many files — only the first 30,000 were counted.',

  // —— DropDialog：选 Depot ——
  '文件已经读完，后台 Depot 还在读取…列表稍后会自动补全。':
    'Files loaded; backend depots are still loading... the list will fill in automatically.',
  '导入哪个 Depot': 'Which depot to import into',
  '平台一致': 'Platform matches',
  '（没有内容目录）': '(no content folder)',
  '未在本地配置': 'Not configured locally',
  '新建一个 Depot': 'Create a new depot',
  '（这个 App 还没有 Depot）': '(this app has no depots yet)',
  '没读到后台：{error}': 'Couldn’t read the backend: {error}',
  '重试': 'Retry',
  '后台的 Depot 本地都配齐了{app}。': 'Every backend depot is already configured locally{app}.',
  '（{name}）': ' ({name})',
  '·已占用': '· In use',
  'Depot 名称': 'Depot name',
  '内容会复制到': 'Content will be copied to',
  '导入前会先清空这个目录里的旧文件。': 'Old files in this folder will be cleared before the import.',
  '＋ 脚本 {file}': '+ Script {file}',
  '处理中…': 'Processing...',
  '同步并导入': 'Sync and import',
  '复制并导入': 'Copy and import',
  '新建并导入': 'Create and import',

  // —— NewAppWizard：顶部字段与已知 App ——
  '<App名>': '<App name>',
  '（未填）': '(not set)',
  '↑↓ 选择，Enter 填入': '↑↓ to choose, Enter to fill in',
  '（没有名字）': '(no name)',
  '本地已有': 'Already local',
  '本地已有，不能再创建': 'Already exists locally — can’t create another',
  '读后台 Depot': 'Read backend depots',
  '新建 App': 'New app',
  '例如 MyGame': 'e.g. MyGame',
  '例如 1234560；输入可搜索已知 App': 'e.g. 1234560; type to search known apps',
  '展开已知 App 列表': 'Show known apps',
  '已知 App': 'Known apps',
  '没有匹配的 App —— 可以继续手填 AppID': 'No matching app — you can still enter the AppID manually',
  'AppID {id} 已经被本地 App「{names}」用了 —— 再建一个就是两个本地 App 指着同一个 Steam App，构建会传到同一处。':
    'AppID {id} is already used locally by “{names}” — creating another one means two local apps point at the same Steam app, and builds land in the same place.',
  '改用它': 'Use that app',
  '去设置里配': 'Set it up in Settings',
  '用 steamcmd 再试一次': 'Try again with steamcmd',

  // —— NewAppWizard：平台表 ——
  '平台 ↑↓': 'Platform ↑↓',
  '拖动排序：从上到下就是 DepotID +1、+2… 的顺序':
    'Drag to reorder: top to bottom sets the DepotID order (+1, +2, ...).',
  '例如 MyGame 正式版': 'e.g. MyGame release',

  // —— NewAppWizard：描述 / 会创建 ——
  '脚本': 'Scripts',
  '展开': 'Expand',
  '收起': 'Collapse',
  'DepotID 有重复 —— 同一个 App 下每个 DepotID 必须不一样。':
    'Duplicate DepotIDs — each depot in the same app must have a different DepotID.',
  '创建中…': 'Creating...',
  '创建（{n} 个 Depot）': 'Create ({n} depot)|Create ({n} depots)',

  // —— 通用按钮 ——
  '取消': 'Cancel',
  '保存': 'Save',
  '保存中…': 'Saving...',
  '添加 FileExclusion 阻挡示例': 'Add example FileExclusion rules',
  '示例规则': 'Example rules'
}
