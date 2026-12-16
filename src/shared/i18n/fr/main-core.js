/** 主进程核心：src/main/index.js、src/main/sdk.js、src/main/store.js */
export default {
  // —— 后台 Depot 读取 ——
  '还没有配置 Steam 账号名（设置 → 账号）': 'Aucun nom de compte Steam configuré (Paramètres → Compte)',
  '需要 Steam 账号 {account} 的密码才能用 steamcmd 查后台 Depot（设置里没存密码）':
    'Le mot de passe du compte Steam {account} est requis pour interroger les dépôts du backend avec steamcmd (aucun mot de passe enregistré dans les paramètres)',
  'steamcmd 查询失败：{message}': 'Échec de la requête steamcmd : {message}',
  '想在向导里直接读后台 Depot，二选一：\n  • 在「设置」里保存 Steam 账号密码（用上传构建的那个账号），或者\n  • 找管理员要一个 Steamworks Web API 密钥，填在「设置」里。':
    'Pour lire les dépôts du backend directement dans l’assistant, deux options :\n  • enregistrer le mot de passe du compte Steam (celui utilisé pour les envois) dans « Paramètres », ou\n  • demander une clé Web API Steamworks à un administrateur et la saisir dans « Paramètres ».',
  '这个 App 没有 AppID，没法查后台': 'Cette app n’a pas d’AppID, impossible d’interroger le backend',
  '还没有配置 Web API 密钥': 'Aucune clé Web API configurée pour le moment',

  // —— SDK 路径与构建脚本 ——
  '还没设置 SDK 路径': 'Aucun chemin de SDK défini pour le moment',
  'SDK 路径里没有 tools\\ContentBuilder': 'Le chemin du SDK ne contient pas tools\\ContentBuilder',
  '找不到 {label} —— SDK 路径没指向带 tools\\ContentBuilder 的目录：{path}':
    '{label} introuvable — le chemin du SDK ne pointe pas vers un dossier contenant tools\\ContentBuilder : {path}',
  '缺少 {label}，工具自带的也没能写进去（{dir}）。到设置里点「安装/修复脚本」重试。':
    '{label} manquant, et la copie fournie avec l’outil n’a pas pu être écrite non plus ({dir}). Cliquez sur « Installer/réparer les scripts » dans les paramètres pour réessayer.',
  '拒绝访问 ContentBuilder 之外的路径：{path}': 'Accès refusé à un chemin hors de ContentBuilder : {path}',
  '选择 SteamSDK 根目录': 'Sélectionner la racine du SteamSDK',
  '找不到 {path}': 'Introuvable : {path}',
  'build.ps1 未找到，请在设置里检查 SDK 路径': 'build.ps1 introuvable — vérifiez le chemin du SDK dans les paramètres',

  // —— 本地服务器 / 通知 / 成就 ——
  '服务器没在跑，先点「启动」。': 'Le serveur n’est pas démarré. Cliquez d’abord sur « Démarrer ».',
  'http://127.0.0.1:{port}/ 没有应答 —— 端口上可能挂着别的东西。先「停止」再「启动」一次。':
    'http://127.0.0.1:{port}/ ne répond pas — autre chose utilise peut-être le port. Cliquez sur « Arrêter » puis « Démarrer » à nouveau.',
  '系统不支持通知': 'Les notifications ne sont pas prises en charge par le système',
  '没选中 App。': 'Aucune app sélectionnée.',
  '这个 App 的构建脚本里没有 AppID，清不了成就。':
    'Le script de build de cette app ne contient pas d’AppID : impossible de réinitialiser les succès.',
  '清空成就目前只支持 Windows。': 'La réinitialisation des succès n’est prise en charge que sur Windows pour l’instant.',

  // —— 运行与登录 ——
  '查询超时': 'Délai d’attente dépassé',
  '参数不对': 'Paramètres invalides',
  '检查 {app}': 'Vérifier {app}',
  '检查全部': 'Tout vérifier',
  'check.ps1 启动失败': 'Échec du démarrage de check.ps1',
  '还没填 Steam 账号名（设置 → 登录凭据）—— 上传要用它登录 steamcmd。':
    'Aucun nom de compte Steam saisi (Paramètres → Identifiants de connexion) — il sert à se connecter à steamcmd pour les envois.',
  '需要 Steam 账号密码：steamcmd 没有缓存凭据。请在下方输入，或先点「登录一次」。':
    'Mot de passe du compte Steam requis : steamcmd n’a aucun identifiant en cache. Saisissez-le ci-dessous ou cliquez d’abord sur « Se connecter une fois ».',
  '本地服务器': 'Serveur local',
  '正式上传': 'Envoyer',
  '找不到可用的终端程序，请使用内置登录控制台。':
    'Aucun terminal utilisable trouvé — utilisez la console de connexion intégrée.',

  // —— 路径与外链 ——
  '路径为空': 'Le chemin est vide',
  '路径不存在：{path}': 'Le chemin n’existe pas : {path}',
  '只允许打开 http/https': 'Seules les URL http/https peuvent être ouvertes',

  // —— 关窗确认 / 更新安装 ——
  '停止任务并退出': 'Arrêter les tâches et quitter',
  '还有任务在运行': 'Des tâches sont encore en cours',
  '还有构建或检查任务在运行': 'Un build ou une vérification est encore en cours',
  '现在退出会中止正在运行的任务。': 'Quitter maintenant interrompra la tâche en cours.',
  '还有任务在运行，等它结束或中止后再安装更新':
    'Une tâche est encore en cours — attendez qu’elle finisse ou annulez-la avant d’installer la mise à jour'
}
