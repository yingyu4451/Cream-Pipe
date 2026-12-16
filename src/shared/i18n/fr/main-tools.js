/**
 * 主进程检查/登录/落盘相关：preflight.js / login.js / dropzone.js / vdf-edit.js / vdf.js
 */
export default {
  // --- preflight.js：检查文件的问题标题 / 正文 / 建议 ---
  '…还有 {n} 个': '… et {n} de plus',
  '这个 Depot 没有内容目录': 'Ce dépôt n’a pas de dossier de contenu',
  '配置里写的内容目录不存在：{path}': 'Le dossier de contenu indiqué dans la configuration n’existe pas : {path}',
  '(空)': '(vide)',
  '把游戏构建输出到这个目录，或者在「编辑」里改成现有目录。没有内容目录就没法检查文件，也没法上传。':
    'Générez le build du jeu dans ce dossier, ou indiquez un dossier existant via « Modifier ». Sans dossier de contenu, impossible de vérifier les fichiers ni d’envoyer.',
  '文件名里有 Windows 不允许的字符': 'Des noms de fichier contiennent des caractères interdits par Windows',
  '文件名不能带 < > : " | ? *，Steam 打包会直接失败。改名后重新检查；不想改名就把这些文件加到 Depot 的排除规则里。':
    'Les noms de fichier ne peuvent pas contenir < > : " | ? * — l’empaquetage Steam échoue directement. Renommez-les et relancez la vérification, ou ajoutez-les aux règles d’exclusion du dépôt.',
  '文件路径太长（超过 {max} 个字符）': 'Chemin de fichier trop long (plus de {max} caractères)',
  '{n} 字符：{path}': '{n} caractère : {path}|{n} caractères : {path}',
  '超过 {max} 个字符，玩家在 Windows 上解压会失败。把目录层级缩短一层，或者换个更浅的目录。':
    'Plus de {max} caractères : l’extraction échouera chez les joueurs sous Windows. Réduisez l’imbrication d’un niveau ou déplacez les fichiers dans un dossier moins profond.',
  '单个文件/文件夹名太长（超过 {max} 个字符）': 'Nom de fichier ou de dossier trop long (plus de {max} caractères)',
  '改短这个名字后重新检查。': 'Raccourcissez ce nom puis relancez la vérification.',
  '有文件只是大小写不同': 'Des fichiers ne diffèrent que par la casse',
  'Steam 区分大小写，但玩家在 Windows 上下载会撞成同一个文件，只剩一个。删掉或改名其中一个。':
    'Steam distingue la casse, mais sous Windows ces fichiers aboutissent au même emplacement et un seul subsiste. Supprimez-en un ou renommez-le.',
  '有快捷方式式的文件（符号链接）': 'Des fichiers sont des raccourcis (liens symboliques)',
  'Steam 上传时不保留符号链接，玩家下载到的可能是坏的或空文件。建议删掉或换成真实文件（macOS .app 里的符号链接属正常结构，已自动忽略）。':
    'Steam ne conserve pas les liens symboliques lors de l’envoi : les joueurs risquent de recevoir des fichiers cassés ou vides. Supprimez-les ou remplacez-les par de vrais fichiers (les liens symboliques dans un .app macOS font partie de la structure normale et sont déjà ignorés).',
  '有 macOS 自动生成的垃圾文件': 'macOS a laissé des fichiers parasites dans le build',
  '{n} 个，例如：{list}': '{n} trouvé, par ex. : {list}|{n} trouvés, par ex. : {list}',
  '像 .DS_Store、._xxx、__MACOSX 这些是 macOS 顺手生成的，不属于游戏文件。在 Depot 的排除规则里加上 .DS_Store / ._* / __MACOSX 就能挡掉。':
    'Des fichiers comme .DS_Store, ._xxx et __MACOSX sont générés par macOS et ne font pas partie du jeu. Ajoutez .DS_Store / ._* / __MACOSX aux règles d’exclusion du dépôt pour les écarter.',
  'macOS 程序包不完整（找不到可执行文件）': 'Paquet d’application macOS incomplet (aucun exécutable trouvé)',
  '{path}（{n} 个文件，没有 Contents/MacOS 可执行文件）':
    '{path} ({n} fichier, aucun exécutable Contents/MacOS)|{path} ({n} fichiers, aucun exécutable Contents/MacOS)',
  '确认这两个 .app 是完整的 macOS 程序，或者从 Depot 里去把它们排除掉。':
    'Vérifiez que ces .app sont des applications macOS complètes, ou excluez-les du dépôt.',
  'macOS 程序包会按目录结构上传': 'Les paquets d’application macOS sont envoyés avec leur structure de dossiers',
  '{name}（{n} 个文件{sym}）': '{name} ({n} fichier{sym})|{name} ({n} fichiers{sym})',
  '，含 {n} 个符号链接': ', dont {n} lien symbolique|, dont {n} liens symboliques',
  'App 的启动方式在 Steamworks 后台的「安装 → 启动选项」里指定（可写 Game.app/Contents/MacOS/Game）；现在的 SteamPipe 直接认 .app 目录，不需要再用 ContentPrep（Valve 已标记为废弃）。':
    'Le mode de lancement de l’app se définit dans le backend Steamworks sous « Installation → Options de lancement » (vous pouvez indiquer Game.app/Contents/MacOS/Game) ; SteamPipe reconnaît désormais directement les dossiers .app, ContentPrep (marqué obsolète par Valve) n’est plus nécessaire.',
  '有不会被上传的空目录': 'Certains dossiers vides ne seront pas envoyés',
  '{n} 个：{list}': '{n} trouvé : {list}|{n} trouvés : {list}',
  'Steam 只上传文件，空目录不会出现在玩家那边。这条只是说明，不影响上传，可以忽略。':
    'Steam n’envoie que des fichiers : les dossiers vides n’apparaissent jamais chez les joueurs. Cette remarque est informative et sans effet sur l’envoi.',
  '这个 Depot 的脚本文件不存在': 'Le fichier de script de ce dépôt est introuvable',
  'app 的 vdf 里引用了这个 depot 脚本，但 scripts 目录里没有它。补上脚本，或者从 app vdf 里删掉这一行。':
    'Le vdf de l’app référence ce script de dépôt, mais il est absent du dossier scripts. Ajoutez le script ou retirez cette ligne du vdf de l’app.',
  '找不到 Depot {id}': 'Dépôt {id} introuvable',
  // 列表分隔符：中文用「、」，英文用逗号
  '、': ', ',

  // --- dropzone.js：拖入 zip / 文件夹 ---
  '根下有 .app bundle': 'Paquet .app à la racine',
  '有 UnityPlayer 的 .dylib': 'Présence d’un fichier .dylib UnityPlayer',
  '有 UnityPlayer.so': 'Présence de UnityPlayer.so',
  '有可执行的 {name}': 'Exécutable {name} présent',
  '有 UnityPlayer.dll': 'Présence de UnityPlayer.dll',
  '有 {name}': 'Présence de {name}',
  '有 *_Data 目录': 'Présence d’un dossier *_Data',
  'Unity 构建（*_Data 目录）': 'Build Unity (dossier *_Data)',
  '{n} 个 .app bundle': '{n} paquet .app|{n} paquets .app',
  '文件夹名里有「{name}」': 'Le nom du dossier contient « {name} »',
  '不支持的压缩格式：{ext}': 'Format d’archive non pris en charge : {ext}',
  'RAR 解压组件不可用': 'Composant d’extraction RAR indisponible',
  '压缩包里的文件太多，无法导入': 'L’archive contient trop de fichiers pour être importée',
  '解压超时': 'Délai d’extraction dépassé',
  '正在解压…': 'Extraction…',
  '解压失败': 'Échec de l’extraction',
  '没拿到路径': 'Aucun chemin reçu',
  '找不到：{path}': 'Introuvable : {path}',
  '读不了：{message}': 'Lecture impossible : {message}',
  '正在统计文件…': 'Comptage des fichiers…',
  '只能拖文件夹或者压缩包': 'Glissez uniquement un dossier ou une archive',
  '{name} 不是压缩包。拖文件夹，或者支持的压缩包。':
    '{name} n’est pas une archive. Glissez un dossier ou une archive prise en charge.',
  '解压失败：{message}': 'Échec de l’extraction : {message}',
  '没拿到要放进去的项目平台目录 —— 先在界面上选一个项目文件夹':
    'Dossier de plateforme cible introuvable — sélectionnez d’abord un dossier du projet dans l’interface',
  '系统 + 架构组合出来是 {os}，和选的 {platform} 不一致':
    'La combinaison système + architecture donne {os}, ce qui ne correspond pas à la plateforme sélectionnée {platform}',
  '找不到要导入的文件夹：{path}': 'Dossier à importer introuvable : {path}',
  '新建 Depot 失败': 'Impossible de créer le dépôt',
  '更新 Depot 内容目录失败': 'Impossible de mettre à jour le dossier de contenu du dépôt',
  '这个 App 还没有项目文件夹，先在「编辑」里设置再导入':
    'Cette app n’a pas encore de dossier du projet — définissez-le dans « Modifier » avant d’importer',
  '项目文件夹是整个磁盘的根目录，拒绝清空：{path}':
    'Le dossier du projet est la racine d’un disque ; refus de le vider : {path}',
  '只能导入到项目文件夹下的平台子目录，拒绝清空：{path}':
    'L’import ne peut cibler qu’un sous-dossier de plateforme du dossier du projet ; refus de vider : {path}',
  '不能清空整个磁盘：{path}': 'Impossible de vider un disque entier : {path}',
  '不能清空构建根目录：{path}': 'Impossible de vider la racine des builds : {path}',
  '源文件夹包含了目标内容目录，不能先清空再导入：{src} → {dest}':
    'Le dossier source contient le dossier de contenu cible ; impossible de le vider avant l’import : {src} → {dest}',
  '要导入的文件夹是空的，没有清空目标目录':
    'Le dossier à importer est vide ; le dossier de contenu cible n’a pas été vidé',
  '读不了要导入的文件夹：{message}': 'Impossible de lire le dossier à importer : {message}',
  '目标内容目录不可用：{message}': 'Le dossier de contenu cible est inutilisable : {message}',
  '准备导入暂存目录失败：{message}': 'Impossible de préparer le dossier temporaire d’import : {message}',
  '清空内容目录失败：{message}（可能有文件被占用，关掉占用它的程序再试）':
    'Impossible de vider le dossier de contenu : {message} (un fichier est peut-être utilisé — fermez le programme concerné et réessayez)',
  '复制失败：{message}（旧文件已清空，重新导入一次即可）':
    'Échec de la copie : {message} (les anciens fichiers ont été supprimés ; relancez l’import)',

  // --- vdf-edit.js：Depot 语言回退值（语言表本身是模块加载时的常量，保持中文） ---
  '所有语言': 'Toutes les langues',

  // --- vdf-edit.js：架构标签（DEPOT_ARCH 是模块加载时的常量，渲染时 t(x.label) 现翻） ---
  '64 位': '64 bits',
  '32 位': '32 bits'
}
