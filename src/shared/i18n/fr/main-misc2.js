/** 主进程其余工具层：src/main/{forget,localserver,runner,scripts}.js */
export default {
  // —— 清单项之间的顿号；主进程没有 listSeparator，只能用 t('、') ——
  '、': ', ',

  // --- forget.js：清单（describeLogin）---
  'steamcmd 缓存的登录令牌': 'Jeton de connexion mis en cache par steamcmd',
  '有（下次构建可以免密）': 'Présent (le prochain build peut se passer du mot de passe)',
  '没有': 'Aucun',
  'steamcmd 记住的账号名': 'Nom du compte mémorisé par steamcmd',
  'steamcmd 的用户档案': 'Profils utilisateur de steamcmd',
  '本机保存的密码': 'Mot de passe enregistré sur cette machine',
  '已加密存盘': 'Stocké chiffré',
  '构建日志里的账号名': 'Nom du compte dans le journal de build',

  // --- forget.js：清理结果 ---
  '花括号不配平，没敢写回去': 'Accolades non appariées — fichier non réécrit',
  'steamcmd 的登录令牌和账号名': 'Jeton de connexion et nom du compte steamcmd',
  'config.vdf 没清掉：{message}': 'Impossible de nettoyer config.vdf : {message}',
  '用户档案没删掉：{message}': 'Impossible de supprimer les profils utilisateur : {message}',
  '设置里记住的账号名': 'Nom du compte mémorisé dans les paramètres',
  '本地凭据没清掉：{message}': 'Impossible de supprimer les identifiants locaux : {message}',
  '构建日志里的账号名没清掉 —— steamcmd 正占着这个日志文件。把它的控制台窗口关掉再点一次「删除登录凭证」就行。（{reason}）':
    'Impossible d’effacer le nom du compte dans le journal de build — steamcmd utilise ce fichier. Fermez sa fenêtre de console puis cliquez à nouveau sur « Supprimer les identifiants de connexion ». ({reason})',

  // --- localserver.js：本地内容服务器状态与报错 ---
  '进程': 'Processus',
  '找不到 {path} —— 先在「构建目录」里跑一次带本地服务器的构建。':
    'Introuvable : {path} — lancez d’abord un build avec le serveur de contenu local depuis « Dossier de build ».',
  '端口 {port} 已经被占用：{holder}。': 'Le port {port} est déjà utilisé : {holder}.',
  '端口 {port} 已经被占用。': 'Le port {port} est déjà utilisé.',
  'Steam 客户端默认只连 80 端口，所以要么把占用它的程序关掉，要么换个端口（换端口后客户端那边多半连不上）。':
    'Le client Steam ne se connecte que sur le port 80 par défaut : fermez le programme qui l’occupe ou choisissez un autre port (le client ne se connectera probablement pas sur un autre port).',
  '换一个端口再试。': 'Essayez un autre port.',
  '没有权限监听 {port} 端口 —— 1024 以下的端口要管理员身份运行。':
    'Aucune permission pour écouter sur le port {port} — les ports inférieurs à 1024 nécessitent une exécution en administrateur.',
  '监听 {port} 端口失败：{message}': 'Échec de l’écoute sur le port {port} : {message}',
  '服务器起来了但 http://127.0.0.1:{port}/ 没有应答，已经停掉。':
    'Le serveur a démarré, mais http://127.0.0.1:{port}/ ne répond pas : il a été arrêté.',
  '找不到 Steam 安装目录（注册表里没有）': 'Dossier d’installation de Steam introuvable (absent du registre)',
  '写入失败：{message}': 'Échec de l’écriture : {message}',

  // --- runner.js：跑脚本 / 交互提示 ---
  '该任务没有可写入的 stdin': 'Cette tâche n’a pas de stdin accessible en écriture',
  '任务不存在或已结束': 'Cette tâche n’existe pas ou est déjà terminée',
  '脚本不存在：{path}': 'Script introuvable : {path}',
  'Steam 要你在手机上确认 —— 打开 Steam App，点「确认登录」。这边会自己继续':
    'Steam demande votre confirmation sur téléphone — ouvrez l’app Steam et appuyez sur « Confirmer la connexion ». La procédure reprendra automatiquement ici',
  '无法启动 {exe}：{message}': 'Impossible de démarrer {exe} : {message}',

  // --- scripts.js：自带构建脚本的安装 / 修复 ---
  '没有 ContentBuilder 目录 —— 先在设置里选对 SDK 路径':
    'Aucun dossier ContentBuilder — sélectionnez d’abord le bon chemin de SDK dans les paramètres',
  'ContentBuilder 目录不存在：{path}': 'Dossier ContentBuilder introuvable : {path}',
  '这个安装包里没找到自带的构建脚本（resources\\scripts），装包不完整':
    'Les scripts de build fournis (resources\\scripts) sont absents de ce paquet d’installation — le paquet est incomplet',
  '自带脚本缺失：{path}': 'Script fourni manquant : {path}',
  '写不进 {dir}（{files}）：{reason} —— 这个目录可能被占用或没有写权限':
    'Impossible d’écrire dans {dir} ({files}) : {reason} — le dossier est peut-être utilisé ou en lecture seule',
  '安装包里没找到自带的构建脚本': 'Les scripts de build fournis sont introuvables dans le paquet d’installation',

  // —— 构建时 Steam Guard 通知 / steamcmd 解析 ——
  'Steam 要 Steam Guard 验证码 —— 构建过程中没法中途补码，本次会失败；结束后在下面输入验证码重试':
    'Steam demande un code Steam Guard — impossible d’en fournir un en cours de build : cette exécution échouera ; une fois terminée, saisissez le code ci-dessous pour réessayer',
  'steamcmd 读到了 AppID {id} 的信息，但输出里没有 depots 数据（可能输出不完整）。':
    'steamcmd a lu les informations de l’AppID {id}, mais la sortie ne contient aucune donnée de dépôts (sortie peut-être incomplète).',
  'steamcmd 没读到平台信息': 'steamcmd n’a pas renvoyé d’informations de plateforme'
}
