/**
 * 工作台面板：BranchPanel / ConsoleLog / NewDepotSlideover / AppHeader
 */
export default {
  // —— BranchPanel：标题 / 分支 pill ——
  '从后台刷新分支（Web API GetAppBetas）': 'Actualiser les branches depuis le backend (Web API GetAppBetas)',
  'default 无效，Steam 会改为空': 'default est invalide — Steam le transforme en vide',
  '分支设为 default 无效：Steam 会把它当作空，不自动发布到任何分支':
    'Définir la branche sur default est invalide : Steam la considère comme vide et ne publie automatiquement sur aucune branche',

  // —— BranchPanel：分支按钮 / 新建 / 管理 ——
  '分支': 'Branches',
  '后台 BuildID {id}{desc}': 'BuildID backend {id}{desc}',
  '后台分支（Web API）': 'Branche du backend (Web API)',
  '本机记下的分支': 'Branche enregistrée localement',
  '清空分支：构建只生成，不自动设到任何分支（上传后可在「生成版本上线」面板上线）':
    'Effacer la branche : le build est seulement généré, sans être affecté automatiquement à une branche (après l’envoi, publiez-le depuis le panneau « Publier des builds »)',
  '不设分支': 'Aucune branche',
  '管理本机记录的分支；后台分支只读': 'Gérez les branches enregistrées localement ; les branches du backend sont en lecture seule',
  '管理分支': 'Gérer les branches',
  '分支已切换到 "{branch}"': 'Branche passée à « {branch} »',
  '已清空分支：构建只生成，不自动设到任何分支':
    "Branche effacée : le build est seulement généré, sans affectation automatique à une branche",

  // —— ConsoleLog：标题栏 ——
  '构建输出': 'Sortie de build',
  '退出码 {code}': 'Code de sortie {code}',
  '{n} 行': '{n} ligne|{n} lignes',
  '打开后 steamcmd 会逐个文件打印，日志会长很多 —— 排查「到底传了哪些文件」时才需要':
    'Une fois activé, steamcmd imprime chaque fichier et le journal devient beaucoup plus long — utile seulement pour vérifier quels fichiers ont réellement été envoyés',
  '详细日志': 'Journal détaillé',
  '自动滚动': 'Défilement automatique',
  '复制': 'Copier',
  '清空': 'Effacer',
  '中止': 'Abandonner',

  // —— ConsoleLog：需要输入 / 上传成功 ——
  '等你在手机上点确认…（盾牌图标 → 确认登录）':
    'En attente de votre confirmation sur téléphone… (icône de bouclier → Confirmer la connexion)',
  '输入后回车': 'Saisissez puis appuyez sur Entrée',
  '提交': 'Envoyer',
  'Steam 要 Steam Guard 验证码 —— 手机 Steam App 的「Steam 令牌」页或邮件里的那串码':
    'Steam demande un code Steam Guard — celui de la page « Steam Guard » de l’app mobile Steam ou de votre e-mail',
  '验证码': 'Code',
  '带验证码重试': 'Réessayer avec le code',
  '上传成功，已自动上线到「{branch}」分支（BuildID {id}）。':
    'Envoi réussi : le build a été mis en ligne automatiquement sur la branche « {branch} » (BuildID {id}).',
  '上传成功，但未设置上线分支（BuildID {id}）。':
    'Envoi réussi, mais aucune branche de mise en ligne n’est définie (BuildID {id}).',
  '上传成功，但「{branch}」分支尚未指向这次构建（BuildID {id}）。':
    'Envoi réussi, mais la branche « {branch} » ne pointe pas encore sur ce build (BuildID {id}).',
  '知道了': 'Compris',

  // —— NewDepotSlideover：头部 / 后台读取 ——
  '新建 Depot': 'Nouveau dépôt',
  '只在本地记录，不会写进 vdf': 'Enregistré uniquement en local, pas écrit dans le vdf',
  '用 steamcmd + 已保存的 Steam 账号读后台这个 App 的 Depot 列表':
    'Lire la liste des dépôts de cette app dans le backend avec steamcmd et le compte Steam enregistré',
  '读后台': 'Lire le backend',

  // —— NewDepotSlideover：字段 ——
  'Depot 名称': 'Nom du dépôt',
  '例如 MyGame Content': 'Par exemple MyGame Content',
  '例如 1234561': 'Par exemple 1234561',
  '后台新建时如果留空，Steam 会自动分配一个':
    'Si vous le laissez vide lors de la création dans le backend, Steam en attribue un automatiquement',
  '操作系统': 'Système d’exploitation',
  '架构': 'Architecture',
  '本地 · SteamPipe': 'Local · SteamPipe',
  'vdf 里真正生效的部分': 'La partie réellement prise en compte dans le vdf',
  '这个 App 已经有 {platform} 的 Depot（{id}）。':
    'Cette app a déjà un dépôt {platform} ({id}).',
  '确实要再加一个同平台的': 'Oui, ajouter un autre dépôt pour la même plateforme',

  // —— NewDepotSlideover：会写出什么 / 底部按钮 ——
  '会写出什么': 'Ce qui sera écrit',
  '＋ 脚本': '+ Script',
  '＋ 目录': '+ Dossier',
  '（未填）': '(non défini)',
  '创建 Depot': 'Créer le dépôt',

  // —— AppHeader：状态 pill / 基本信息 ——
  '读取失败': 'Échec du chargement',
  'AppID 冲突': 'Conflit d’AppID',
  '{n} 项待处理': '{n} élément à traiter|{n} éléments à traiter',
  '改 AppID / 描述 / 项目文件夹 / 构建缓存目录':
    'Modifier l’AppID, la description, le dossier du projet ou le dossier de cache de build',
  '编辑': 'Modifier',
  '{n} 个 Depot': '{n} dépôt|{n} dépôts',
  '构建脚本': 'Script de build',

  // —— AppHeader：AppID 冲突块 ——
  '同时被这些本地 App 使用：': 'est aussi utilisé par ces apps locales :',
  '。': '.',
  '给其中一个跑构建，内容会传到': 'Lancer un build pour l’une d’elles enverra le contenu vers ',
  '同一个 Steam App': 'la même app Steam',
  ' 上。请到 Steamworks 后台核对各自的 AppID —— 本地读不到，只有后台有。':
    '. Vérifiez l’AppID de chacune dans le backend Steamworks — il n’est pas lisible en local, seul le backend le connaît.',

  // —— AppHeader：待处理清单 ——
  '待处理': 'À traiter',
  '{n} 项': '{n} élément|{n} éléments',
  '另有 {n} 项已忽略（在「编辑」里恢复）': '{n} autre élément ignoré (à restaurer dans « Modifier »)|{n} autres éléments ignorés (à restaurer dans « Modifier »)',
  '只这一次不提示 —— 重开应用会回来': 'Ne pas signaler cette fois seulement — reviendra à la réouverture de l’app',
  '写进设置，以后都不再提示（原文完全一样才算同一条，路径变了会重新报）。想恢复去「编辑」里':
    'Enregistré dans les paramètres pour ne plus jamais l’afficher (seul un texte strictement identique compte comme le même élément ; un chemin modifié sera signalé à nouveau). Pour le restaurer, allez dans « Modifier »',
  '读取 App 失败': 'Échec du chargement de l’app'
}
