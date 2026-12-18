/**
 * 大弹窗：EditDrawer.vue / NewAppWizard.vue / DropDialog.vue
 */
export default {
  // —— EditDrawer / NewAppWizard：App 一行一条、名字与描述 ——
  'App 名字': 'Nom de l’app',
  '描述': 'Description',
  '项目文件夹': 'Dossier du projet',
  '构建输出目录': 'Dossier de sortie de build',
  '未设置': 'Non défini',
  '空': 'Vide',
  '默认': 'Par défaut',
  '修改': 'Modifier',
  '改名': 'Renommer',
  '改名中…': 'Renommage…',
  '确定': 'Confirmer',
  '名字没变': 'Nom inchangé',
  'AppID 不能空': 'L’AppID ne peut pas être vide',
  '构建输出目录不能为空 —— 日志和构建缓存都放这儿':
    'Le dossier de sortie de build ne peut pas être vide — les journaux et le cache de build y sont stockés',
  'Steamworks 给这个 App 的唯一数字 ID；上传和读取后台都靠它':
    'L’identifiant numérique unique attribué par Steamworks à cette app ; il sert aux envois et aux lectures du backend',
  '构建描述，写在 app vdf 的 Desc 字段里，用来区分不同构建':
    'Description du build, inscrite dans le champ Desc du vdf de l’app pour distinguer les builds',
  '项目文件夹：这个 App 各平台内容目录的父目录，Depot 默认放在它的平台子目录下':
    'Dossier du projet : dossier parent des dossiers de contenu par plateforme de cette app ; chaque dépôt est placé par défaut dans son sous-dossier de plateforme',
  '构建输出目录：存放构建日志和分块缓存；每个 App 独立目录':
    'Dossier de sortie de build : contient les journaux de build et le cache des blocs ; un dossier distinct par app',
  'App 名字：scripts 下的文件夹名，改名会连同文件夹一起重命名':
    'Nom de l’app : nom du dossier sous scripts ; le renommer renomme aussi le dossier',

  // 改名说明：路径外面套着 font-mono，只能拆成几段翻；拼起来是
  // 「This renames the whole scripts\X folder to scripts\Y, and the script files
  //  are renamed with it. The content folder stays the same.」
  '会把': 'Renomme tout le dossier',
  '整个文件夹改成': 'en',
  '，脚本文件跟着重命名。内容目录': ', et les fichiers de script sont renommés avec lui. Le dossier de contenu',
  '不动': ' reste inchangé',
  '。': '.',

  // —— EditDrawer：已忽略的提示 ——
  '已忽略的提示': 'Remarques ignorées',
  '{n} 条': '{n} remarque|{n} remarques',
  '永久忽略': 'Ignoré définitivement',
  '本次忽略': 'Ignoré pour cette session',
  '恢复之后会重新出现在 App 头上的待处理里':
    'Après restauration, elle réapparaît dans « À traiter » en tête de l’app',
  '恢复提示': 'Restaurer',

  // —— EditDrawer：脚本 / 删除 ——
  '用系统编辑器打开': "Ouvrir dans l’éditeur",
  '删除APP': 'Supprimer l’app',
  '编辑 App': 'Modifier l’app',
  '编辑 Depot {id}': 'Modifier le dépôt {id}',

  // —— EditDrawer：Depot 表单 ——
  '平台': 'Plateforme',
  '内容目录': 'Dossier de contenu',
  '改 DepotID 或平台会自动重命名脚本文件，并同步 app 脚本里的引用。':
    'Modifier le DepotID ou la plateforme renomme automatiquement les fichiers de script et met à jour les références dans le script de l’app.',
  'FileExclusion（{n} 条）': 'FileExclusion ({n} règle)|FileExclusion ({n} règles)',
  '没有任何排除规则 —— 内容目录里的日志、符号文件都会被传上去。':
    'Aucune règle d’exclusion — les journaux et fichiers de symboles du dossier de contenu seront aussi envoyés.',
  '加一条，例如 *.pdb 或 logs\\*': 'Ajouter une règle, par ex. *.pdb ou logs\\*',
  '这条规则已经有了': 'Cette règle existe déjà',
  '这条已经有了': 'Cette entrée existe déjà',
  '添加': 'Ajouter',
  'FileProperties / userconfig（{n} 条）':
    'FileProperties / userconfig ({n} entrée)|FileProperties / userconfig ({n} entrées)',
  '玩家运行时会改的文件：Steam 首次安装时放一份，之后升级不再覆盖':
    'Fichiers que les joueurs modifient pendant le jeu : Steam en place une copie à la première installation et ne les écrase plus lors des mises à jour',
  '保护存档': 'Protège les sauvegardes',
  '没有标记为玩家数据的文件 —— 玩家存档在升级时会被覆盖掉。':
    'Aucun fichier marqué comme donnée joueur — les sauvegardes des joueurs seront écrasées lors des mises à jour.',
  '相对内容目录，例如 MyGame_Data/Progress': 'Relatif au dossier de contenu, par ex. MyGame_Data/Progress',
  '确认删除 Depot（{n}）': 'Confirmer la suppression du dépôt ({n})',
  '删除depot': 'Supprimer le dépôt',
  '会删掉文件 {file}，并从 app 脚本里移除引用。':
    'Supprime le fichier {file} et retire sa référence du script de l’app.',
  'Steam 上已经传过的 depot 不受影响。5 秒内再点一次才真删。':
    'Les dépôts déjà envoyés sur Steam ne sont pas affectés. Cliquez une seconde fois dans les 5 secondes pour supprimer réellement.',

  // —— DropDialog：读文件 / 分析结果 ——
  '文件导入': 'Importer des fichiers',
  '已等 {n} 秒': '{n} seconde écoulée|{n} secondes écoulées',
  '正在读 {name}…': 'Lecture de {name}…',
  '正在读…': 'Lecture…',
  '{n} 个文件': '{n} fichier|{n} fichiers',
  '解压后的内容': 'le contenu extrait',
  '这个文件夹': 'ce dossier',
  '（项目文件夹还没设置）': '(dossier du projet non défini)',
  '把{what}复制进 {dest}，并把后台 Depot {id} 的内容目录指到这里':
    'Copier {what} dans {dest} et pointer le dossier de contenu du dépôt backend {id} vers cet emplacement',
  '把{what}复制进 {dest}，并作为新 Depot {id} 的内容目录':
    'Copier {what} dans {dest} et l’utiliser comme dossier de contenu du nouveau dépôt {id}',
  '把{what}复制进 {dest}，并把 {platform} Depot {id} 的内容目录指到这里':
    'Copier {what} dans {dest} et pointer le dossier de contenu du dépôt {platform} {id} vers cet emplacement',
  '压缩包会先在这里解开再数一遍。包大的话要等几分钟 —— 别关窗口，也别再拖一次。':
    'L’archive est d’abord extraite et comptée ici. Si elle est volumineuse, comptez quelques minutes — ne fermez pas la fenêtre et ne la déposez pas une seconde fois.',
  '同时在读取后台 Depot…': 'Lecture simultanée des dépôts du backend…',
  '平台没认出来': 'Plateforme non reconnue',
  '压缩包': 'Archive',
  '名字里的 AppID {id}': 'AppID {id} dans le nom',
  '判断依据：{why}': 'Détecté par : {why}',
  '特征：{list}': 'Indices : {list}',
  '文件太多，只统计了前 3 万个。': 'Trop de fichiers — seuls les 30 000 premiers ont été comptés.',

  // —— DropDialog：选 Depot ——
  '文件已经读完，后台 Depot 还在读取…列表稍后会自动补全。':
    'Fichiers lus ; les dépôts du backend sont encore en cours de chargement… la liste se complétera automatiquement.',
  '导入哪个 Depot': 'Dépôt de destination',
  '平台一致': 'Plateforme correspondante',
  '（没有内容目录）': '(aucun dossier de contenu)',
  '未在本地配置': 'Non configuré en local',
  '新建一个 Depot': 'Créer un dépôt',
  '（这个 App 还没有 Depot）': '(cette app n’a encore aucun dépôt)',
  '没读到后台：{error}': 'Lecture du backend impossible : {error}',
  '重试': 'Réessayer',
  '后台的 Depot 本地都配齐了{app}。': 'Tous les dépôts du backend sont déjà configurés en local{app}.',
  '（{name}）': ' ({name})',
  '·已占用': '· Utilisé',
  'Depot 名称': 'Nom du dépôt',
  '内容会复制到': 'Le contenu sera copié dans',
  '导入前会先清空这个目录里的旧文件。': 'Les anciens fichiers de ce dossier sont effacés avant la copie du nouveau contenu.',
  '＋ 脚本 {file}': '+ Script {file}',
  '处理中…': 'Traitement…',
  '同步并导入': 'Synchroniser et importer',
  '复制并导入': 'Copier et importer',
  '新建并导入': 'Créer et importer',

  // —— NewAppWizard：顶部字段与已知 App ——
  '<App名>': '<Nom de l’app>',
  '（未填）': '(non défini)',
  '↑↓ 选择，Enter 填入': '↑↓ pour choisir, Entrée pour valider',
  '（没有名字）': '(sans nom)',
  '本地已有': 'Déjà en local',
  '本地已有，不能再创建': 'Déjà en local — impossible d’en créer une autre',
  '读后台 Depot': 'Lire les dépôts du backend',
  '新建 App': 'Nouvelle app',
  '例如 MyGame': 'Par exemple MyGame',
  '例如 1234560；输入可搜索已知 App': 'Par exemple 1234560 ; saisissez pour rechercher parmi les apps connues',
  '展开已知 App 列表': 'Afficher la liste des apps connues',
  '已知 App': 'Apps connues',
  '没有匹配的 App —— 可以继续手填 AppID': 'Aucune app correspondante — vous pouvez saisir l’AppID manuellement',
  'AppID {id} 已经被本地 App「{names}」用了 —— 再建一个就是两个本地 App 指着同一个 Steam App，构建会传到同一处。':
    'L’AppID {id} est déjà utilisé par l’app locale « {names} » — en créer une autre ferait pointer deux apps locales vers la même app Steam, et leurs builds arriveraient au même endroit.',
  '改用它': 'Utiliser celle-ci',
  '去设置里配': 'Configurer dans les paramètres',
  '用 steamcmd 再试一次': 'Réessayer avec steamcmd',

  // —— NewAppWizard：平台表 ——
  '平台 ↑↓': 'Plateforme ↑↓',
  '拖动排序：从上到下就是 DepotID +1、+2… 的顺序':
    'Faites glisser pour réordonner : de haut en bas, l’ordre correspond à DepotID +1, +2…',
  '例如 MyGame 正式版': 'Par exemple MyGame release',

  // —— NewAppWizard：描述 / 会创建 ——
  '脚本': 'Scripts',
  '展开': 'Développer',
  '收起': 'Réduire',
  'DepotID 有重复 —— 同一个 App 下每个 DepotID 必须不一样。':
    'DepotID en double — chaque dépôt d’une même app doit avoir un DepotID différent.',
  '创建中…': 'Création…',
  '创建（{n} 个 Depot）': 'Créer ({n} dépôt)|Créer ({n} dépôts)',

  // —— 通用按钮 ——
  '取消': 'Annuler',
  '保存': 'Enregistrer',
  '保存中…': 'Enregistrement…',
  '添加 FileExclusion 阻挡示例': 'Ajouter des exemples de règles FileExclusion',
  '示例规则': 'Exemples de règles'
}
