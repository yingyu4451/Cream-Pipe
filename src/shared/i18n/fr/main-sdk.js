/**
 * 主进程 SDK 层：src/main/sdk.js、src/main/store.js
 *
 * 待处理问题的 key 也在这里：sdk.js 用 problem('中文模板', params) 报，
 * 界面显示走 problemLabel()；「忽略」记的是中文渲染结果，和这里无关。
 */
export default {
  // --- 待处理问题（sdk.js collectProblems）---
  'app vdf 里没有 AppID': 'Aucun AppID dans le vdf de l’app',
  'app vdf 和 depot 脚本里都没有 ContentRoot':
    'Aucun ContentRoot dans le vdf de l’app ni dans les scripts de dépôt',
  '项目文件夹不存在：{path}': 'Le dossier du projet n’existe pas : {path}',
  'Depot {a} 和 {b} 的内容目录是同一个：{root}':
    'Les dépôts {a} et {b} partagent le même dossier de contenu : {root}',
  'Depot {outer} 的内容目录 {outerRoot} 套着 Depot {inner} 的 {innerRoot} —— 构建时会把对方的文件一起传上去':
    'Le dossier de contenu {outerRoot} du dépôt {outer} contient celui du dépôt {inner} ({innerRoot}) — un build enverrait les fichiers des deux',
  'Depot {id} 上传的是 {root}，不在项目文件夹 {base} 里':
    'Le dépôt {id} envoie {root}, qui se trouve hors du dossier du projet {base}',
  'app vdf 花括号不配对：{open} 个 { / {close} 个 }':
    'Accolades non appariées dans le vdf de l’app : {open} ouvrantes / {close} fermantes',
  'Depot {id} 引用的脚本不存在：{file}': 'Le script référencé par le dépôt {id} est introuvable : {file}',
  'DepotID 不一致：app 写 {app}，{file} 写 {depot}':
    'DepotID incohérent : le vdf de l’app indique {app}, {file} indique {depot}',
  '{file} 缺少 FileMapping 块': '{file} ne contient pas de bloc FileMapping',
  '{file}：还有 {n} 个疑似调试文件会被上传':
    '{file} : {n} fichier de débogage suspect sera envoyé|{file} : {n} fichiers de débogage suspects seront envoyés',

  // --- sdk.js：扫描 / 收拢 / 读取 ---
  '未知': 'Inconnu',
  '找不到目录 {dir}': 'Dossier introuvable : {dir}',
  '目录 {dir} 里没有 app_*.vdf': 'Aucun app_*.vdf dans le dossier {dir}',
  '读取失败 {path}': 'Échec de la lecture de {path}',
  'scripts 目录不存在：{path}': 'Le dossier scripts n’existe pas : {path}',
  'scripts 根目录下没有游离的 vdf 文件': 'Aucun vdf orphelin à la racine de scripts',
  '已经存在同名的 App：{name}': 'Une app portant ce nom existe déjà : {name}',
  '根目录下有 {n} 个 app_*.vdf，一次只能收一个（先手动挑一个）':
    'La racine contient {n} fichier app_*.vdf — rattachez-en un à la fois (choisissez-en un manuellement d’abord)|La racine contient {n} fichiers app_*.vdf — rattachez-en un à la fois (choisissez-en un manuellement d’abord)',
  '没有可收拢的文件': 'Aucun fichier à rattacher',
  '建目录失败：{message}': 'Impossible de créer le dossier : {message}',
  '搬文件失败：{message}': 'Impossible de déplacer les fichiers : {message}',
  '文件已搬好，但 app vdf 里的引用没改成功：{message}':
    'Fichiers déplacés, mais les références dans le vdf de l’app n’ont pas pu être mises à jour : {message}',
  '拒绝访问 scripts 之外的路径：{path}': 'Accès refusé à un chemin hors de scripts : {path}',
  '项目文件夹是空的': 'Le dossier du projet est vide',

  // --- sdk.js：depot 增删改 ---
  '找不到 depot 脚本 {file}': 'Script de dépôt introuvable : {file}',
  '{file} 不存在': '{file} n’existe pas',
  'DepotID 必须是数字': 'Le DepotID doit être un nombre',
  'app 脚本里找不到 depot 映射行，文件已改名但引用没更新':
    'Aucune ligne de mappage de dépôt dans le script de l’app — le fichier a été renommé mais la référence n’a pas été mise à jour',
  'Depot {id} 已经在这个 App 里了': 'Le dépôt {id} fait déjà partie de cette app',
  '这个 App 已经有 {platform} 的 Depot 了': 'Cette app a déjà un dépôt {platform}',
  '文件已存在：{file}': 'Le fichier existe déjà : {file}',
  'app 脚本里找不到 Depots 块，已回滚': 'Aucun bloc Depots dans le script de l’app — modifications annulées',
  '找不到 depot {file}': 'Dépôt introuvable : {file}',
  'app 脚本里找不到这行 depot 映射': 'Cette ligne de mappage de dépôt est introuvable dans le script de l’app',

  // --- sdk.js：App 名校验 / 新建 / 改名 / 删除 ---
  '名字不能为空': 'Le nom ne peut pas être vide',
  '名字不能以下划线开头（_ 开头的目录会被扫描跳过）':
    'Le nom ne peut pas commencer par un tiret bas (les dossiers commençant par _ sont ignorés lors de l’analyse)',
  '名字里不能有 \\ / : * ? " < > | 这几个字符':
    'Le nom ne peut pas contenir les caractères \\ / : * ? " < > |',
  '名字里不能有控制字符': 'Le nom ne peut pas contenir de caractères de contrôle',
  '名字里只能用字母、数字、下划线、点、横线、空格、括号或中文':
    'Le nom ne peut contenir que des lettres, chiffres, tirets bas, points, tirets, espaces, parenthèses ou caractères chinois',
  '名字不合法': 'Nom invalide',
  '名字太长了（最多 64 字）': 'Nom trop long (64 caractères maximum)',
  '找不到 {name}': 'Introuvable : {name}',
  '重命名失败：{message}': 'Échec du renommage : {message}',
  'AppID 必须是数字': 'L’AppID doit être un nombre',
  'DepotID 重复：{id}': 'DepotID en double : {id}',
  '同一个 App 里 {platform} 只能有一个 Depot': 'Une app ne peut avoir qu’un seul dépôt {platform}',
  '创建失败：{message}': 'Échec de la création : {message}',
  '这个 depot 没有设置内容目录': 'Ce dépôt n’a pas de dossier de contenu défini',
  '删除脚本目录失败：{message}': 'Échec de la suppression du dossier des scripts : {message}',

  // --- sdk.js：构建历史 / 日志 ---
  '…（仅显示最后 {kb} KB）…': '… (seuls les {kb} derniers Ko sont affichés) …',
  '读取日志失败：{message}': 'Échec de la lecture du journal : {message}',

  // --- store.js ---
  'DepotID 不能为空': 'Le DepotID ne peut pas être vide',
  '缺少 App 名或问题内容': 'Nom d’app ou contenu du problème manquant',
  '系统不支持安全存储（safeStorage 不可用），密码不会被保存':
    'Le stockage sécurisé n’est pas pris en charge par le système (safeStorage indisponible) : le mot de passe ne sera pas enregistré',
  '系统不支持安全存储（safeStorage 不可用），密钥不会被保存':
    'Le stockage sécurisé n’est pas pris en charge par le système (safeStorage indisponible) : la clé ne sera pas enregistrée',
  'Web API 密钥应该是 32 位十六进制字符': 'La clé Web API doit comporter 32 caractères hexadécimaux'
}
