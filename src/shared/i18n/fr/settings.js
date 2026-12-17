/**
 * 设置与日志：SettingsView.vue / HistoryView.vue / LoginConsole.vue
 * 用法见 src/shared/i18n/core.js 顶部。键一律加引号。
 */
export default {
  // —— 界面语言（切换语言的地方本身当然也得能翻）——
  '界面语言': 'Langue de l’interface',
  '跟随系统': 'Suivre le système',
  '跟随系统 → {name}': 'Suit le système → {name}',

  // —— 设置页：页面骨架 ——
  'SDK 路径': 'Chemin du SDK',
  '项目文件夹默认创建位置': 'Emplacement par défaut du dossier du projet',
  '默认项目文件夹不能为空': 'Le dossier du projet par défaut ne peut pas être vide',
  '默认项目文件夹已保存': 'Dossier du projet par défaut enregistré',
  '选择…': 'Choisir…',
  '保存': 'Enregistrer',

  // —— 设置页：SDK 路径 ——
  '打开 Steamworks 官方下载页。要登录有该 App 权限的 Steamworks 账号，没有匿名直链':
    'Ouvre la page de téléchargement officielle Steamworks. Connexion requise avec un compte Steamworks ayant accès à cette app ; aucun lien direct anonyme',
  '下载 Steamworks SDK': 'Télécharger le SDK Steamworks',
  '在资源管理器里打开构建目录：{path}': 'Ouvrir le dossier de build dans l’Explorateur de fichiers : {path}',
  '还没检测到构建目录，先把上面的 SDK 路径指到解压后的 SteamSDK':
    'Aucun dossier de build détecté pour l’instant — indiquez d’abord ci-dessus le chemin du SteamSDK extrait',
  '构建目录': 'Dossier de build',
  '还没装 SDK —— 下完解压到任意目录，再把上面的路径指过去':
    'SDK non installé — téléchargez-le, extrayez-le où vous voulez, puis indiquez le chemin ci-dessus',
  'SDK 根目录': 'Racine du SDK',
  'scripts 目录': 'Dossier scripts',
  'output 目录': 'Dossier output',
  '把工具自带的 build.ps1 / check.ps1 写进 SDK 的 tools\\ContentBuilder（内容一样的不重写）':
    'Écrit les build.ps1 / check.ps1 fournis avec l’outil dans tools\\ContentBuilder du SDK (les fichiers identiques ne sont pas réécrits)',
  '写入中…': 'Écriture…',
  '安装/修复脚本': 'Installer/réparer les scripts',
  '这个安装包不完整（缺自带的 {files}）—— 重新装一次工具':
    'Ce paquet d’installation est incomplet (fichiers fournis manquants : {files}) — réinstallez l’outil',
  '{files} 没写进去': '{files} n’ont pas pu être écrits',
  '脚本和工具自带的版本不一致': 'Les scripts diffèrent de ceux fournis avec l’outil',
  '写入失败': 'Échec de l’écriture',
  '已写入 {n} 个脚本': '{n} script écrit|{n} scripts écrits',
  '脚本已是最新': 'Les scripts sont à jour',
  '路径已保存，检查已刷新': 'Chemin enregistré — vérifications actualisées',
  '打不开构建目录': 'Impossible d’ouvrir le dossier de build',

  // —— 设置页：登录凭据 ——
  '登录凭据': 'Identifiants de connexion',
  '已保存': 'Enregistré',
  '未保存': 'Non enregistré',
  '系统不支持加密存储': 'Ce système ne prend pas en charge le stockage chiffré',
  'Steam 账号名（不是邮箱）': 'Nom du compte Steam (pas l’e-mail)',
  'Steam 密码': 'Mot de passe Steam',
  'Steam Guard 验证码': 'Code Steam Guard',
  '例如 K4F2B': 'Par exemple K4F2B',
  '等你在手机上点确认 —— 打开 Steam App，点「确认登录」':
    'En attente de votre confirmation sur téléphone — ouvrez l’app Steam et appuyez sur « Confirmer la connexion »',
  '正在用 steamcmd 登录，第一次要十几秒…':
    'Connexion via steamcmd — la première fois prend une quinzaine de secondes…',
  '登录验证通过，账号和密码已保存': 'Connexion vérifiée — compte et mot de passe enregistrés',
  'Steam 说密码不对（Invalid Password）——账号名不是邮箱，检查一下大小写':
    'Steam indique un mot de passe incorrect (Invalid Password) — le nom du compte n’est pas une adresse e-mail ; vérifiez les majuscules',
  'Steam 要一个 Steam Guard 验证码，填到上面后再点一次「登录 Steam」':
    'Steam demande un code Steam Guard — saisissez-le ci-dessus puis cliquez à nouveau sur « Se connecter à Steam »',
  '等手机确认超时了 —— 在 Steam App 右下角盾牌里点「确认登录」后再试':
    'Délai dépassé pour la confirmation mobile — appuyez sur « Confirmer la connexion » sous le bouclier en bas à droite de l’app Steam, puis réessayez',
  'Steam 暂时限制了登录尝试（Rate Limit），等几分钟再试':
    'Steam limite temporairement les tentatives de connexion (Rate Limit) — réessayez dans quelques minutes',
  '找不到 steamcmd.exe —— 先在上面把 SDK 路径配对':
    'steamcmd.exe introuvable — corrigez d’abord le chemin du SDK ci-dessus',
  '先填 Steam 账号名': 'Saisissez d’abord le nom du compte Steam',
  '先填 Steam 密码': 'Saisissez d’abord le mot de passe Steam',
  '密码没存上': 'Impossible d’enregistrer le mot de passe',
  '登录没成功，也没认出具体原因': 'Échec de la connexion, cause non identifiée',
  '打开系统命令行窗口，自己用 steamcmd 登录（内置窗口打不开时用这个）':
    'Ouvrir une fenêtre de commande système et se connecter soi-même avec steamcmd (à utiliser si la fenêtre intégrée ne s’ouvre pas)',
  '打开 steamcmd': 'Ouvrir steamcmd',
  '删除登录凭证': "Effacer les identifiants",
  '正在登录…': 'Connexion…',
  '登录 Steam': "Se connecter",

  // —— 设置页：Web API 密钥 ——
  'Steamworks Web API 密钥': 'Clé Web API Steamworks',
  '已保存 ····{tail}': 'Enregistrée ····{tail}',
  '32 位十六进制 Publisher 密钥': 'Clé Publisher hexadécimale de 32 caractères',
  '加密保存': 'Chiffrer et enregistrer',
  '清除': 'Effacer',
  '测试中…': 'Test…',
  '测试密钥': 'Tester la clé',
  '获取密钥': 'Obtenir une clé',
  '密钥已用 DPAPI 加密保存': 'Clé chiffrée avec DPAPI et enregistrée',
  '已清除密钥': 'Clé effacée',
  '密钥无效或权限不够（需要 Publisher 级别）':
    'Clé invalide ou permissions insuffisantes (niveau Publisher requis)',
  "本地密钥": "Clé locale",
  "服务器中转": "Relais serveur",
  "服务器地址": "Adresse du serveur",
  "服务器访问密钥": "Clé d’accès au serveur",
  "已保存，留空则不修改": "Enregistré — laissez vide pour ne pas modifier",
  "测试连接": "Tester la connexion",
  "打开服务器管理页": "Ouvrir la page d’administration du serveur",
  "服务器配置已保存": "Paramètres du serveur enregistrés",
  "已清除服务器配置": "Paramètres du serveur effacés",
  "服务器地址格式不正确": "Adresse du serveur incorrecte",
  "请输入服务器访问密钥": "Saisissez la clé d’accès au serveur",
  "还没有配置 Web API 中转服务器": "Aucun serveur relais Web API configuré",
  "连接 Web API 中转服务器失败：{message}": "Impossible de contacter le serveur relais Web API : {message}",
  "中转服务器拒绝访问：服务器访问密钥无效或已失效": "Le serveur relais a refusé l’accès : la clé d’accès est incorrecte ou a expiré",
  "中转服务器还没有配置 Steamworks Web API 密钥": "Le serveur relais n’a pas de clé Steamworks Web API configurée",
  '密钥可用，能看到 {n} 个 App': 'Clé valide — {n} app visible|Clé valide — {n} apps visibles',

  // —— 设置页：界面缩放 ——
  '界面缩放': 'Zoom de l’interface',
  '缩小 5%': 'Réduire de 5 %',
  '界面缩放百分比': 'Pourcentage de zoom de l’interface',
  '放大 5%': 'Agrandir de 5 %',

  // —— 设置页：关于与更新 ——
  '关于': 'À propos',
  '读取版本中…': 'Lecture de la version…',
  '有新版本 v{version}': 'v{version} disponible',
  '已是最新': 'À jour',
  '检查中…': 'Vérification…',
  '检查更新': 'Rechercher une mise à jour',
  '新版本': 'Nouvelle version',
  '（当前 v{current}）': ' (actuelle : v{current})',
  '增量下载': 'Téléchargement incrémentiel',
  '（全量 {size}）': ' (complet : {size})',
  '未知大小': 'Taille inconnue',
  '下载新版安装包；装在系统里的版本会走增量下载':
    'Téléchargez le nouvel installateur ; la version installée sur le système utilise le téléchargement incrémentiel',
  'GitHub 这次没返回 release 的资产列表（刚发版时偶尔会这样）。过一会儿再点一次「检查更新」就有了，或者点「在 GitHub 上看」手动下载。':
    'GitHub n’a pas renvoyé la liste des fichiers de la release cette fois (cela arrive parfois juste après une publication). Réessayez « Rechercher une mise à jour » un peu plus tard ou cliquez sur « Voir sur GitHub » pour télécharger manuellement.',
  '下载中…': 'Téléchargement…',
  '下载更新': 'Télécharger la mise à jour',
  '没读到安装包': 'Aucun installateur trouvé',
  '打开下载位置': 'Ouvrir l’emplacement du téléchargement',
  '重启并安装': 'Redémarrer et installer',
  '在 GitHub 上看': 'Voir sur GitHub',
  '这次没读到 release 的安装包列表（刚发版时偶尔会这样）。过一会儿再点「检查更新」，或者点「在 GitHub 上看」手动下载。':
    'La liste des installateurs de la release n’a pas pu être lue cette fois (cela arrive parfois juste après une publication). Réessayez « Rechercher une mise à jour » plus tard ou cliquez sur « Voir sur GitHub » pour télécharger manuellement.',
  '便携版没有安装目录，也覆盖不了正在运行的自己。':
    'La version portable n’a pas de dossier d’installation et ne peut pas s’écraser pendant qu’elle s’exécute.',
  '点「打开下载位置」，关掉工具，用新版替换掉你那个 exe 就行。':
    'Cliquez sur « Ouvrir l’emplacement du téléchargement », fermez l’outil et remplacez votre exe par la nouvelle version.',
  '增量包已经下好了（只下了改动的部分）。':
    'Le paquet incrémentiel est téléchargé (seules les parties modifiées ont été récupérées).',
  '安装包已经下好了。': 'L’installateur est téléchargé.',
  '点「重启并安装」会关掉工具、起安装程序。':
    'Cliquez sur « Redémarrer et installer » : l’outil se ferme et l’installateur démarre.',
  'SteamPipe 文档': 'Documentation SteamPipe',
  'Steamworks 构建页': 'Page des builds Steamworks',
  'GitHub 仓库': 'Dépôt GitHub',
  '开发者信息': 'Informations sur les développeurs',
  '开源协议': 'Licence open source',

  // —— 构建历史 ——
  '构建历史': 'Historique des builds',
  '下的所有构建日志': '— tous les journaux de build qu’il contient',
  '最近': 'Récents',
  '筛选文件名': 'Filtrer par nom de fichier',
  '在资源管理器里打开构建文件夹': 'Ouvrir le dossier de build dans l’Explorateur de fichiers',
  '构建文件夹': 'Dossier de build',
  '刷新': 'Actualiser',
  '全部': 'Tous',
  '还没有构建日志': 'Aucun journal de build pour le moment',
  '跑一次「检查配置」或「预览上传」，日志会落在 output 目录并出现在这里。':
    'Lancez « Vérifier la configuration » ou « Aperçu de l’envoi » ; les journaux arrivent dans le dossier output et s’affichent ici.',
  '选一个日志': 'Sélectionnez un journal',
  '读取失败：{error}': 'Échec de la lecture : {error}',
  '读取中…': 'Chargement…',
  '选一个日志看内容': 'Sélectionnez un journal pour afficher son contenu',
  '左边列表里点一下文件名；这里会显示明文，可以全选复制。':
    'Cliquez sur un nom de fichier dans la liste de gauche ; son texte s’affiche ici et peut être sélectionné et copié.',

  // —— Steam 登录控制台 ——
  'Steam 登录控制台': 'Console de connexion Steam',
  '跑的就是 SDK 里的 steamcmd。已保存账号时会自动发 login 命令，密码 / 验证码在下面输入框回车发送。':
    'Exécute le steamcmd du SDK. Si un compte est enregistré, la commande login est envoyée automatiquement ; saisissez le mot de passe ou le code dans le champ ci-dessous et appuyez sur Entrée.',
  '关闭控制台': 'Fermer la console',
  '未连接': 'Non connecté',
  '等待输入': 'En attente de saisie',
  '等待手机确认': 'En attente de confirmation mobile',
  '已结束': 'Terminé',
  'Steam 正在等你手机上点确认': 'Steam attend votre confirmation sur téléphone',
  '—— 拿出手机打开 Steam App，点右下角盾牌图标里的「确认登录」。':
    '— Ouvrez l’app Steam sur votre téléphone et appuyez sur « Confirmer la connexion » sous l’icône de bouclier en bas à droite.',
  '不用在下面输任何东西，确认完它自己会继续。':
    'Rien à saisir ci-dessous : la procédure reprend automatiquement après confirmation.',
  '正在启动 steamcmd…': 'Démarrage de steamcmd…',
  '输入密码 / 验证码 / steamcmd 命令，回车发送':
    'Saisissez mot de passe, code ou commande steamcmd, puis Entrée',
  '发送': 'Envoyer',
  '发送 Ctrl+C 中断当前命令': 'Envoyer Ctrl+C pour interrompre la commande en cours',
  '内置控制台启动失败': 'Échec du démarrage de la console intégrée',
  '[无法启动内置控制台]': '[Impossible de démarrer la console intégrée]',
  '未知错误': 'Erreur inconnue',
  '可以退回设置页点「打开 steamcmd」登录。':
    'Vous pouvez revenir aux paramètres et cliquer sur « Ouvrir steamcmd » pour vous connecter.',
  '[steamcmd 已退出，退出码 {code}]': '[steamcmd terminé, code de sortie {code}]',
  '控制台已经结束了': 'La console est déjà terminée',

  // —— 更新下载/安装按钮 ——
  '取消下载': 'Annuler le téléchargement',
  '正在安装…': 'Installation…',
  '已取消下载': 'Téléchargement annulé',
  'steamcmd 登录成功，账号已保存（本次没有校验密码，未保存密码）':
    'Connexion steamcmd réussie, compte enregistré (mot de passe non vérifié ni enregistré cette fois)'
}
