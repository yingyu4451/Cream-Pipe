/**
 * 渲染层 store：src/renderer/src/store.js 里的提示、状态标签、步骤名
 * 键一律加引号；带 {n} 的用 '|' 分单复数。
 */
export default {
  // —— 顶部引导 / SteamSDK 目录 ——
  '常见位置没找到 SteamSDK —— 手动选一下它所在的文件夹': 'SteamSDK introuvable dans les emplacements habituels — sélectionnez le dossier qui le contient',
  '先选一个 SteamSDK 目录': 'Sélectionnez d’abord un dossier SteamSDK',
  '这个目录里没有 tools\\ContentBuilder —— {dir}': 'Pas de tools\\ContentBuilder dans ce dossier — {dir}',

  // —— 自更新 ——
  '没读到安装包地址，过一会儿再点「检查更新」': 'Impossible de lire l’adresse de l’installateur — réessayez « Rechercher une mise à jour » dans un instant',
  '检查失败': 'Échec de la vérification',
  '刚才那份已经是最新的了': 'La version récupérée à l’instant est déjà la dernière',
  '增量包下好了（v{version}），点「重启并安装」': 'Paquet incrémentiel téléchargé (v{version}) — cliquez sur « Redémarrer et installer »',
  '下载好了，点「重启并安装」': 'Téléchargé — cliquez sur « Redémarrer et installer »',
  '下载失败': 'Échec du téléchargement',
  '先点「下载更新」': 'Cliquez d’abord sur « Télécharger la mise à jour »',
  '安装失败': 'Échec de l’installation',
  '已经把新版所在的位置打开了 —— 关掉工具，替换掉你那个 exe':
    'Le dossier de la nouvelle version est ouvert — fermez l’outil et remplacez votre exe',
  '登录凭证已删除': 'Identifiants de connexion supprimés',

  // —— 构建脚本同步 ——
  '先等这次任务跑完再更新脚本': 'Attendez la fin de la tâche en cours avant de mettre à jour les scripts',
  '构建脚本写入失败': 'Impossible d’écrire les scripts de build',
  '已更新 {n} 个构建脚本': '{n} script de build mis à jour|{n} scripts de build mis à jour',
  '构建脚本已是最新': 'Les scripts de build sont à jour',

  // —— 提示 / 忽略 ——
  '没记下来': 'Impossible d’enregistrer',
  '永久忽略了，重开也不会再提示': 'Ignoré définitivement — ne réapparaîtra plus après redémarrage',
  '这次先不提示了（重开应用会回来）': 'Ignoré pour cette fois (reviendra à la réouverture de l’app)',
  '恢复提示': 'Restaurer',

  // —— Depot 上传开关 ——
  '切换失败': 'Échec du basculement',
  '这个 Depot 会随构建上传': 'Ce dépôt sera envoyé avec le build',
  '已关闭这个 Depot 的上传，构建时跳过': 'Envoi désactivé pour ce dépôt — il sera ignoré lors du build',

  // —— 平台表 / 读后台 ——
  '先把 AppID 填成数字': 'Saisissez d’abord un AppID numérique',
  '后台还有 {n} 个 Depot 没有平台行可放：先在平台表里加一行，再读一次。':
    '{n} dépôt du backend n’a pas encore de ligne de plateforme : ajoutez-en une dans le tableau des plateformes, puis relisez.|{n} dépôts du backend n’ont pas encore de ligne de plateforme : ajoutez-en une dans le tableau des plateformes, puis relisez.',
  '已从后台填入 {n} 个 Depot（{app}）': '{n} dépôt rempli depuis le backend ({app})|{n} dépôts remplis depuis le backend ({app})',
  '已从后台填入 {n} 个 Depot': '{n} dépôt rempli depuis le backend|{n} dépôts remplis depuis le backend',
  '后台这个 App 下还没有 Depot': 'Cette app n’a encore aucun dépôt dans le backend',
  '平台行不够用了：先去平台表里加一行，再勾这个后台 Depot。':
    'Plus de ligne de plateforme disponible : ajoutez-en une dans le tableau des plateformes, puis cochez ce dépôt du backend.',
  '至少要选一个平台': 'Sélectionnez au moins une plateforme',
  '每个平台的 DepotID 都必须是数字': 'Chaque DepotID de plateforme doit être un nombre',
  'DepotID 有重复': 'DepotID en double',
  'DepotID 必须是数字': 'Le DepotID doit être un nombre',
  '{platform} 的内容目录不能为空': 'Le dossier de contenu de {platform} ne peut pas être vide',
  '内容目录不能为空': 'Le dossier de contenu ne peut pas être vide',
  '平台未知': 'Plateforme inconnue',
  '64 位': '64 bits',

  // —— 文件夹 / App ——
  '已创建 {name}（{n} 个 Depot），并建好 {made} 个内容目录':
    'Créé {name} ({n} dépôt) avec {made} dossier de contenu|Créé {name} ({n} dépôts) avec {made} dossiers de contenu',
  '已创建 {name}': 'Création de {name}',
  '已创建 {name}（{n} 个 Depot）': 'Créé {name} ({n} dépôt)|Créé {name} ({n} dépôts)',
  '已改名为 {name}': 'Renommé en {name}',
  '已删除 {name}{dirs}{skip}': 'Suppression de {name}{dirs}{skip}',
  '，连同 {n} 个内容目录': ', avec {n} dossier de contenu|, avec {n} dossiers de contenu',
  '（{n} 个目录不在 buildsRoot 内，已跳过）': ' ({n} dossier hors buildsRoot ignoré)| ({n} dossiers hors buildsRoot ignorés)',

  // —— 上传 / 构建结果 ——
  '这次日志里没有 BuildID —— 无法确认正式上传结果，请到 Steamworks 后台确认':
    'Aucun BuildID dans ce journal — impossible de confirmer le résultat de l’envoi ; vérifiez-le dans le backend Steamworks',
  '上传结束，但没读到 BuildID，请到 Steamworks 后台确认。':
    'L’envoi est terminé, mais aucun BuildID n’a été trouvé — vérifiez le backend Steamworks.',
  '上传结果未确认': 'Résultat de l’envoi non confirmé',
  '✔ 已上传：BuildID {id}': '✔ Envoyé : BuildID {id}',
  '构建脚本不是最新（{files}），已中止预览上传：点右上角「构建脚本需更新」同步后再试':
    'Scripts de build obsolètes ({files}) — aperçu de l’envoi interrompu : cliquez sur « Scripts de build à mettre à jour » en haut à droite pour synchroniser, puis réessayez',
  '构建脚本不是最新（{files}），已中止上传：点右上角「构建脚本需更新」同步后再试':
    'Scripts de build obsolètes ({files}) — envoi interrompu : cliquez sur « Scripts de build à mettre à jour » en haut à droite pour synchroniser, puis réessayez',
  '— 进程结束，退出码 {code} —': '— processus terminé, code de sortie {code} —',
  '构建失败，退出码 {code}': 'Échec du build, code {code}',
  '构建没能启动': 'Impossible de démarrer le build',
  '内容已经进本地服务器了 —— 重启 Steam 就能下到': 'Le contenu est sur le serveur local — redémarrez Steam pour le télécharger',
  '构建成功，但 htdocs 里还是空的': 'Build réussi, mais htdocs reste vide',

  // —— 系统通知 ——
  '出错了': 'Une erreur est survenue',
  '检查配置通过': 'Vérification de la configuration réussie',
  '内容已送进本地服务器': 'Contenu envoyé au serveur local',
  '预览完成': 'Aperçu terminé',
  '上传完成': 'Envoi terminé',
  '全部 App': 'Toutes les apps',
  '{who} · 退出码 {code}': '{who} · code de sortie {code}',
  '{who} · 结构与排除规则都没问题': '{who} · structure et règles d’exclusion conformes',
  '{who} · 重启 Steam 后就能从本机下到': '{who} · redémarrez Steam pour le télécharger depuis cette machine',
  '{who} · 空跑成功，没有上传任何东西': '{who} · exécution à blanc réussie, rien n’a été envoyé',
  '> check.ps1（所有 App）': '> check.ps1 (toutes les apps)',
  '(全部)': '(toutes)',

  // —— Depot 增删 / 拖放 / 导入 ——
  '一个都没勾': 'Aucune sélection',
  '加了 {n} 个，失败：{list}': '{n} ajouté, échec : {list}|{n} ajoutés, échec : {list}',
  '；': ' ; ',
  '已加入 {n} 个 Depot': '{n} dépôt ajouté|{n} dépôts ajoutés',
  '这个 App 还没有 AppID，读不了后台': 'Cette app n’a pas encore d’AppID, impossible de lire le backend',
  '需要先在设置里保存 Steam 账号密码': 'Enregistrez d’abord le compte et le mot de passe Steam dans les paramètres',
  '读不到后台': 'Impossible de lire le backend',
  '本地已经有 Depot {id}（{platform}）了': 'Le dépôt {id} ({platform}) existe déjà en local',
  '本地还没有这个 DepotID。点右上角「读后台」能核对后台有没有。':
    'Ce DepotID n’existe pas encore en local. Cliquez sur « Lire le backend » en haut à droite pour vérifier s’il existe côté backend.',
  '后台有：{platform} · 最近构建 {id}': 'Présent dans le backend : {platform} · dernier build {id}',
  '后台有：{platform} · 还没有构建': 'Présent dans le backend : {platform} · aucun build',
  '后台这个 App 下没有这个 DepotID —— 要么打错了，要么后台还没建':
    'Ce DepotID n’existe pas sous cette app dans le backend — soit une erreur de saisie, soit il n’a pas encore été créé',
  '已新建 Depot {file}': 'Dépôt {file} créé',
  '已把 {n} 个 vdf 收进 scripts\\{dir}': '{n} vdf déplacé dans scripts\\{dir}|{n} vdf déplacés dans scripts\\{dir}',
  '已保存（文件重命名为 {file}）': 'Enregistré (fichier renommé en {file})',
  '添加失败': 'Échec de l’ajout',
  '已添加 Depot {id}，并建好目录 {path}': 'Dépôt {id} ajouté et dossier {path} créé',
  '已添加 Depot {id}': 'Dépôt {id} ajouté',
  '删除失败': 'Échec de la suppression',
  '已删除该 Depot': 'Dépôt supprimé',
  '已打开登录窗口：在里面的 steamcmd 提示符下执行 login {account}':
    'Fenêtre de connexion ouverte : exécutez login {account} dans l’invite de commandes de steamcmd',
  '<账号>': '<compte>',
  '正在中止…': 'Arrêt…',
  '已提交验证码': 'Code soumis',
  '读不出来': 'Lecture impossible',
  '没什么可同步的': 'Rien à synchroniser',
  '补不进来': 'Impossible de l’ajouter',
  '已把 Depot {id} 补进本地': 'Dépôt {id} ajouté en local',
  '读不了这个路径': 'Impossible de lire ce chemin',
  '先选一个 App': 'Sélectionnez d’abord une app',
  '放不进去': 'Impossible de le déposer ici',
  '已复制进 {path}': 'Copié dans {path}',
  '先选一个有 AppID 的 App': 'Sélectionnez d’abord une app avec un AppID',
  '清空失败': 'Échec de la réinitialisation',
  '已清空 {app} 的 Steam 成就': 'Succès Steam de {app} réinitialisés',
  '检查文件失败': 'Échec de la vérification des fichiers',
  'Depot {id}：发现 {n} 个会挡住上传的问题': 'Dépôt {id} : {n} problème bloque l’envoi|Dépôt {id} : {n} problèmes bloquent l’envoi',
  'Depot {id}：通过，有 {n} 个警告可以看一眼': 'Dépôt {id} : validé, avec {n} avertissement à examiner|Dépôt {id} : validé, avec {n} avertissements à examiner',
  'Depot {id}：检查通过，没有发现问题': 'Dépôt {id} : vérification réussie, aucun problème détecté',

  // —— 本地内容服务器 / 存档标记 ——
  '改不了': 'Modification impossible',
  '这个 App 的构建会传进本地内容服务器': 'Les builds de cette app seront envoyés au serveur de contenu local',
  '已改回正常上传 Steam': 'Retour à l’envoi normal vers Steam',
  '已更新玩家存档标记': 'Indicateur de sauvegarde joueur mis à jour',
  '本地内容服务器已启动：{url}': 'Serveur de contenu local démarré : {url}',
  '本地内容服务器已停': 'Serveur de contenu local arrêté',
  '写不了 steam_dev.cfg': 'Impossible d’écrire steam_dev.cfg',
  '已写入 {file}{backup}': '{file} écrit{backup}',
  '（原文件备份成 .bak）': ' (original sauvegardé en .bak)',
  '内容服务器起不来': 'Impossible de démarrer le serveur de contenu',
  '写不进 vdf': 'Impossible d’écrire dans le vdf',
  '打不开': 'Impossible d’ouvrir',
  '密码没存上': 'Impossible d’enregistrer le mot de passe',
  '保存失败': 'Échec de l’enregistrement',
  '已保存': 'Enregistré',
  '读取失败': 'Échec du chargement',
  '启动失败': 'Échec du démarrage',
  '还在处理上一个导入，稍等一下': 'L’import précédent est encore en cours, patientez un instant',

  // —— 后台 Depot：Web API 先返回，平台信息由 steamcmd 后台补 ——
  '部分 Depot 的平台还在识别…': 'Identification de la plateforme de certains dépôts en cours…',
  '有 Depot 的平台没认出来': 'La plateforme de certains dépôts n’a pas pu être identifiée',
  '后台列表读到了，正在补平台信息…': 'Liste du backend reçue — récupération des informations de plateforme…',
  '已读到 {n} 个 Depot，正在补平台信息…': '{n} dépôt lu — récupération des informations de plateforme…|{n} dépôts lus — récupération des informations de plateforme…',
  '后台读到了 {n} 个 Depot，但补平台信息失败：{error}':
    '{n} dépôt lu dans le backend, mais échec de la récupération des informations de plateforme : {error}|{n} dépôts lus dans le backend, mais échec de la récupération des informations de plateforme : {error}'
}
