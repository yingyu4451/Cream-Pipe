/**
 * 外壳：TitleBar.vue / Sidebar.vue / App.vue / EmptyState.vue / PathLink.vue 等通用件
 * 用法见 src/shared/i18n/core.js 顶部。键一律加引号——中文键里常有空格和括号。
 */
export default {
  // —— TitleBar：运行状态 ——
  '检查配置中': 'Vérification de la configuration',
  '预览中': 'Aperçu en cours',
  '上传中': 'Envoi en cours',

  // —— TitleBar：构建脚本 / 新版本提示 ——
  '构建脚本需更新': 'Scripts de build à mettre à jour',
  'SDK 里的构建脚本和工具自带的版本不一致（{files}）。点这里同步成工具自带版本 —— 不更新的话，上传时「关掉某个 Depot」之类的开关可能不生效。':
    'Les scripts de build du SDK diffèrent de ceux fournis avec l’outil ({files}). Cliquez ici pour les synchroniser. Sans cela, des réglages comme « désactiver un dépôt » risquent de ne pas s’appliquer pendant l’envoi.',
  '有新版本，点开去设置里更新': 'Nouvelle version disponible — ouvrez les paramètres pour la mettre à jour',
  'v{version} 可更新': 'v{version} disponible',

  // —— TitleBar：窗口按钮 ——
  '最小化': 'Réduire',
  '最大化': 'Agrandir',
  '向下还原': 'Restaurer',
  '关闭': 'Fermer',

  // —— Sidebar：左侧导航 ——
  '工作台': 'Espace de travail',
  '构建历史': 'Historique des builds',
  '设置': 'Paramètres',

  // —— Sidebar：App 列表头 / 空状态 ——
  '新建文件夹（把 App 拖进去分类）': 'Nouveau dossier (glissez-y des apps pour les classer)',
  '新建文件夹': 'Nouveau dossier',
  '重新扫描 scripts 目录': 'Analyser à nouveau le dossier scripts',
  '新建 App（Demo / 正式版 / 新平台）': 'Nouvelle app (démo / version finale / nouvelle plateforme)',
  '新建 App': 'Nouvelle app',
  '文件夹名称': 'Nom du dossier',
  '创建': 'Créer',
  '还没有 App': 'Aucune app pour le moment',
  '点右上角 + 新建一个，或把游戏文件夹拖进窗口。':
    'Cliquez sur + en haut à droite pour en créer une, ou glissez un dossier de jeu dans la fenêtre.',
  '未分类': 'Non classées',
  '拖到这里移出文件夹': 'Déposez ici pour sortir du dossier',

  // —— Sidebar：文件夹标题行 / 行内操作 ——
  '展开': 'Développer',
  '折叠': 'Réduire',
  '{action}「{name}」；拖动标题行可排序；把 App 拖到这里分类':
    '{action} « {name} » — faites glisser l’en-tête pour réordonner ; déposez une app ici pour la classer',
  '取消': 'Annuler',
  '删除': 'Supprimer',
  '删除文件夹（里面的 App 回到未分类，App 本身不受影响）':
    'Supprimer le dossier (les apps qu’il contient reviennent dans Non classées ; les apps elles-mêmes ne sont pas affectées)',
  '删除文件夹（会先确认；里面的 App 回到未分类）':
    'Supprimer le dossier (une confirmation est demandée ; les apps qu’il contient reviennent dans Non classées)',
  '重命名文件夹': 'Renommer le dossier',
  '调色：颜色与边框亮度': 'Couleur : teinte et intensité de la bordure',

  // —— Sidebar：调色弹窗 ——
  '色相': 'Teinte',
  '透明度': 'Opacité',
  '透明度（文件夹边框不透明度）': 'Opacité (opacité de la bordure du dossier)',
  '恢复默认': 'Rétablir les valeurs par défaut',

  // —— Sidebar：健康状态 title ——

  // —— App：启动失败 / 读取中 / 拖放浮层 ——
  '启动失败': 'Échec du démarrage',
  '正在读取 SDK…': 'Lecture du SDK…',
  '松手就分析': 'Lâchez pour analyser',
  '文件夹或压缩包': 'Un dossier ou une archive',

  // —— PathLink：路径链接 title ——
  '在资源管理器里打开：{path}': 'Ouvrir dans l’Explorateur de fichiers : {path}',
  '路径不存在，点一下试试：{path}': 'Chemin introuvable — cliquez pour essayer quand même : {path}',

  // —— 网页版（web-api.js） ——
  '选择文件夹路径（输入服务器上的绝对路径）':
    'Chemin du dossier (saisissez un chemin absolu sur le serveur)',
  '网页版无法直接打开服务器上的文件路径，请复制路径后手动访问。':
    'La version web ne peut pas ouvrir directement les chemins de fichiers du serveur — copiez le chemin et ouvrez-le manuellement.',
  '网页版无法打开服务器上的浏览器，请手动访问上面的地址。':
    'La version web ne peut pas ouvrir de navigateur sur le serveur — ouvrez l’adresse ci-dessus manuellement.',
  '网页版无法打开服务器上的终端窗口，请使用内置登录控制台。':
    'La version web ne peut pas ouvrir de fenêtre de terminal sur le serveur — utilisez la console de connexion intégrée.',
  '网页版不支持自动更新，请更新服务器上的程序。':
    'La version web ne gère pas les mises à jour automatiques — mettez à jour l’application sur le serveur.',
  '连接服务器失败：{message}': 'Connexion au serveur impossible : {message}',
  '未授权：请刷新页面重新登录': 'Non autorisé — actualisez la page et reconnectez-vous',
  '请求失败（HTTP {status}）': 'Échec de la requête (HTTP {status})',
  '上传压缩包失败：{message}': 'Échec de l’envoi de l’archive : {message}',
  '正在上传压缩包…': 'Envoi de l’archive…',
  "选择服务器上的文件夹": "Choisir un dossier sur le serveur",
  "上一级": "Dossier parent",
  "选择当前文件夹": "Choisir ce dossier",
  "没有子文件夹": "Aucun sous-dossier",
  "正在上传文件夹…": "Envoi du dossier…",
  "上传文件夹失败：{message}": "Échec de l’envoi du dossier : {message}",
  '网页版不支持直接拖入文件夹，请压缩成支持的压缩包后再拖入。':
    'La version web n’accepte pas les dossiers directement — compressez le dossier dans une archive prise en charge, puis glissez-la.'
}
