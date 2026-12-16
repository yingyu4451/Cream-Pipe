/**
 * 工作台主界面：WorkbenchView / ActionBar / DepotMatrix / AppCard
 */
export default {
  // --- WorkbenchView：游离 vdf 提示 / 空状态 ---
  'scripts 根目录下有 {n} 个 vdf 没有被任何 App 管着':
    '{n} fichier vdf à la racine de scripts n’est géré par aucune app|{n} fichiers vdf à la racine de scripts ne sont gérés par aucune app',
  'app，AppID {id}': 'app, AppID {id}',
  '收进一个 App 文件夹': 'Déplacer dans un dossier d’app',
  '左侧选一个 App': 'Sélectionnez une app à gauche',
  '还没有 App 就点左栏的「＋」加一个；已有的点一下，就能开始检查、空跑或正式上传。':
    'Si vous n’avez pas encore d’app, cliquez sur « ＋ » dans la colonne de gauche pour en ajouter une ; cliquez sur une app existante pour lancer la vérification, l’exécution à blanc ou l’envoi réel.',
  '正在读取 {dir}…': 'Lecture de {dir}…',

  // --- WorkbenchView：数字 ---
  '个文件': 'fichier|fichiers',
  '待处理': 'À traiter',

  // --- ActionBar：按钮与提示 ---
  'steamcmd + 已保存的 Steam 账号': 'steamcmd + compte Steam enregistré',
  '检查配置': 'Vérifier la configuration',
  '检查配置：跑 check.ps1，核对 vdf 里的 AppID / DepotID / 内容目录 / 排除规则，以及 depot 脚本之间对不对得上。不看实际文件。':
    'Vérifier la configuration : exécute check.ps1 pour contrôler l’AppID, le DepotID, le dossier de contenu et les règles d’exclusion dans le vdf, ainsi que la cohérence entre les scripts de dépôt. Ne regarde pas les fichiers réels.',
  '检查文件': 'Vérifier les fichiers',
  '检查文件：只检查当前选中的这个 Depot，扫一遍它真正会被上传的文件，找非法字符、超长路径、大小写冲突、符号链接、macOS 的 .app 包。每个 Depot 单独检查、单独记状态。':
    'Vérifier les fichiers : contrôle uniquement le dépôt sélectionné et analyse les fichiers qui seront réellement envoyés pour repérer les caractères interdits, les chemins trop longs, les collisions de casse, les liens symboliques et les paquets .app de macOS. Chaque dépôt est vérifié et suivi séparément.',
  '预览上传': 'Aperçu de l’envoi',
  '正式上传': 'Envoyer',
  '再点一次确认上传': 'Cliquez à nouveau pour confirmer l’envoi',
  '在 Steamworks 后台打开这个 App 的生成版本页面':
    'Ouvrir la page des builds de cette app dans le backend Steamworks',
  '查看生成版本': 'Voir les builds',
  '同步后台已经配好的 Depot 列表': 'Synchroniser la liste des dépôts déjà configurés dans le backend',
  '清空本机 Steam 账号在这个 App 下的全部成就（Steam 控制台执行，不联网、不需要密钥）':
    'Réinitialiser tous les succès du compte Steam local pour cette app (exécuté dans la console Steam, sans réseau ni clé)',
  'Steam 账号密码': 'Mot de passe du compte Steam',
  '用这个密码空跑': 'Exécution à blanc avec ce mot de passe',
  '用这个密码上传': 'Envoyer avec ce mot de passe',
  '同步 Depot': 'Synchroniser les dépôts',
  '同步失败': 'Échec de la synchronisation',
  '改用 steamcmd': 'Utiliser steamcmd',
  '去设置里填账号密码': 'Ajouter les identifiants dans les paramètres',
  '正在读取后台 Depot…（走 steamcmd 时要 10–30 秒）':
    'Lecture des dépôts du backend… (10 à 30 secondes via steamcmd)',
  '后台 {n} 个 Depot': '{n} dépôt dans le backend|{n} dépôts dans le backend',
  '勾选要加进本地的': 'Sélectionnez ceux à ajouter en local',
  '全选': 'Tout sélectionner',
  '全不选': 'Tout désélectionner',
  '平台未知': 'Plateforme inconnue',
  '手动加': 'Ajouter manuellement',
  '添加中…': 'Ajout…',
  '添加选中的 {n} 个': 'Ajouter {n} dépôt sélectionné|Ajouter {n} dépôts sélectionnés',
  '后台还没有 Depot': 'Aucun dépôt dans le backend pour le moment',
  '这个 App 在 Steamworks 后台一个 Depot 都没有，先在后台建一个再回来同步。':
    'Cette app n’a aucun dépôt dans le backend Steamworks. Créez-en un dans le backend, puis revenez synchroniser.',

  // --- ActionBar：检查文件结果 ---
  '检查文件结果': 'Résultats de la vérification des fichiers',
  '{n} 个会拦住上传': '{n} bloquant pour l’envoi|{n} bloquants pour l’envoi',
  '{n} 个警告': '{n} avertissement|{n} avertissements',
  '{n} 条提示': '{n} remarque|{n} remarques',
  '正在扫这个 Depot 的文件…': 'Analyse des fichiers de ce dépôt…',
  '先跑「检查配置」确认 vdf 和内容目录没问题；脚本的完整报错在底部「构建输出」里。':
    'Lancez d’abord « Vérifier la configuration » pour confirmer que le vdf et le dossier de contenu sont corrects ; l’erreur complète du script se trouve dans « Sortie de build » en bas.',
  '没有发现问题。': 'Aucun problème détecté.',
  '拦住': 'Bloquant',
  '警告': 'Avertissement',
  '提示': 'Remarque',

  // --- DepotMatrix：状态标签与悬停说明 ---
  '脚本缺失': 'Script manquant',
  'DepotID 不一致': 'DepotID incohérent',
  '内容目录不存在': 'Dossier de contenu introuvable',
  '{n} 个可疑文件': '{n} fichier suspect|{n} fichiers suspects',
  '配置通过': 'Configuration validée',
  'app vdf 引用的 depot 脚本不存在':
    'Le script de dépôt référencé par le vdf de l’app n’existe pas',
  '脚本里的 DepotID 与 app vdf 里写的不一致':
    'Le DepotID du script ne correspond pas à celui du vdf de l’app',
  'vdf 里的内容目录不存在：点「创建目录」，或在编辑抽屉里改':
    'Le dossier de contenu indiqué dans le vdf n’existe pas. Cliquez sur « Créer le dossier » ou modifiez-le dans le panneau d’édition.',
  '内容目录里有 {n} 个可疑文件；跑一次「检查文件」看详情':
    '{n} fichier suspect dans le dossier de contenu ; lancez « Vérifier les fichiers » pour les détails|{n} fichiers suspects dans le dossier de contenu ; lancez « Vérifier les fichiers » pour les détails',
  '配置检查通过：脚本存在、DepotID 与文件名一致、内容目录存在、没有可疑文件（来自「检查配置」；实际文件另看「检查文件」）':
    'Vérification de la configuration réussie : le script existe, le DepotID correspond au nom du fichier, le dossier de contenu existe et aucun fichier suspect n’est signalé (d’après « Vérifier la configuration » ; les fichiers réels relèvent de « Vérifier les fichiers »)',
  '文件未检查': 'Fichiers non vérifiés',
  '点上方「检查文件」只扫这一个 Depot（{id}）真正会被上传的文件':
    'Cliquez sur « Vérifier les fichiers » ci-dessus pour analyser uniquement les fichiers réellement envoyés par ce dépôt ({id})',
  '文件 {n} 个问题': '{n} problème de fichier|{n} problèmes de fichiers',
  '这个 Depot 扫出 {n} 个会拦住上传的文件问题（非法字符/超长路径/大小写冲突等）；点「检查文件」看详情':
    '{n} problème de fichier bloquant l’envoi a été relevé dans ce dépôt (caractères interdits, chemins trop longs, collisions de casse, etc.) ; cliquez sur « Vérifier les fichiers » pour les détails|{n} problèmes de fichiers bloquants l’envoi ont été relevés dans ce dépôt (caractères interdits, chemins trop longs, collisions de casse, etc.) ; cliquez sur « Vérifier les fichiers » pour les détails',
  '文件 {n} 个警告': '{n} avertissement de fichier|{n} avertissements de fichier',
  '这个 Depot 扫出 {n} 个警告（符号链接 / macOS 元数据 / .app 包等），点「检查文件」看详情':
    '{n} avertissement relevé dans ce dépôt (liens symboliques, métadonnées macOS, paquets .app, etc.) ; cliquez sur « Vérifier les fichiers » pour les détails|{n} avertissements relevés dans ce dépôt (liens symboliques, métadonnées macOS, paquets .app, etc.) ; cliquez sur « Vérifier les fichiers » pour les détails',
  '文件通过': 'Fichiers conformes',
  '最近一次对这个 Depot 的「检查文件」没有发现会拦住上传的问题':
    'La dernière vérification des fichiers de ce dépôt n’a rien trouvé qui bloque l’envoi',

  // --- DepotMatrix：卡片 / 体积 / 路径 ---
  '＋ 新建 Depot': '+ Nouveau dépôt',
  '不上传': 'Non envoyé',
  '这个 Depot 会随构建上传；点击改为不上传':
    'Ce dépôt sera inclus dans l’envoi ; cliquez pour l’exclure',
  '这个 Depot 不会上传；点击改为上传':
    'Ce dépôt est exclu de l’envoi ; cliquez pour l’inclure',
  '切换 {platform} Depot 上传': 'Activer ou désactiver l’envoi du dépôt {platform}',
  '创建目录': 'Créer le dossier',
  '用「导入文件」导入这个 Depot 时记录的时间':
    'Date enregistrée lors de l’import de ce dépôt via « Importer des fichiers »',
  '这个 Depot 没有导入记录；显示的是内容目录里最新文件的修改时间':
    'Ce dépôt n’a pas de date d’import ; la date affichée correspond à la dernière modification dans le dossier de contenu',
  '导入时间': 'Importé le',
  '存档保护': 'Protection des sauvegardes',
  '没标任何玩家数据文件': 'Aucun fichier de données joueur marqué',

  // --- DepotMatrix：可疑文件 / 被排除的文件 / 空状态 ---
  '会被上传的可疑文件': 'Fichiers suspects qui seront envoyés',
  '这些应该加进 FileExclusion': 'À ajouter à FileExclusion',
  '被 FileExclusion 挡下的文件': 'Fichiers exclus par FileExclusion',
  '… 还有 {n} 个': '… et {n} de plus',
  '没有文件被排除。': 'Aucun fichier exclu.',
  '点击右上角「新建 Depot」': 'Cliquez sur « Nouveau dépôt » en haut à droite',
  '也可以将游戏文件夹或游戏压缩包拖进窗口，直接导入 Depot':
    'Vous pouvez aussi glisser un dossier ou une archive de jeu dans la fenêtre pour importer un dépôt',

  // --- DepotMatrix：toast ---
  '创建失败': 'Échec de la création',
  '已创建 {path}': 'Créé : {path}',
  '{path} 早就存在': '{path} existe déjà',

  // --- AppCard ---
  '拖动调整顺序/分类；点击切换到 {name}':
    'Faites glisser pour réordonner ou classer ; cliquez pour passer à {name}'
}
