/**
 * 小的确认/管理弹窗：BranchManageDialog / DeleteAppDialog / ClearAchievementsDialog /
 * ForgetDialog / AdoptOrphansDialog
 *
 * 「再点一次确认」的文案保留警示语气，别写成普通确认。
 */
export default {
  // —— BranchManageDialog：后台 / 本机分支状态 ——
  '管理分支': 'Gérer les branches',
  '当前分支': 'Branche actuelle',
  '后台': 'Backend',
  '仅本机': 'Local uniquement',
  '本机记录': 'Enregistrement local',
  '后台 BuildID {id}': 'BuildID backend {id}',

  // —— BranchManageDialog：增删与报错 ——
  '新分支名': 'Nom de la nouvelle branche',
  'default 不能作为分支': 'default ne peut pas être utilisé comme nom de branche',
  '分支名，例如 qa / internal': 'Nom de branche, par ex. qa / internal',
  '添加': 'Ajouter',
  '删除': 'Supprimer',
  '先切走当前分支，再删这条本机记录': 'Changez d’abord de branche, puis supprimez cet enregistrement local',
  '只删本机记录，不影响后台': 'Supprime seulement l’enregistrement local, sans toucher au backend',
  '这个分支已经在列表里了': 'Cette branche est déjà dans la liste',
  '还没有记录过分支': 'Aucune branche enregistrée pour le moment',
  '设置还没加载好，稍后再试': 'Les paramètres ne sont pas encore chargés — réessayez dans un instant',
  '保存失败': 'Échec de l’enregistrement',
  '保存失败：{error}': 'Échec de l’enregistrement : {error}',
  '只管理本机记录；后台分支由 Steamworks 决定':
    'Gère uniquement les enregistrements locaux ; les branches du backend dépendent de Steamworks',

  // —— DeleteAppDialog ——
  '删除 App「{name}」': 'Supprimer l’app « {name} »',
  '不可撤销。Steam 上已传的构建不受影响。':
    'Action irréversible. Les builds déjà envoyés sur Steam ne sont pas affectés.',
  '正在统计要删的东西…': 'Calcul de ce qui sera supprimé…',
  '一定会删': 'Toujours supprimé',
  '构建脚本目录': 'Dossier des scripts de build',
  '{n} 个文件 · {size}': '{n} fichier · {size}|{n} fichiers · {size}',
  '{n} 个 · {size}': '{n} élément · {size}|{n} éléments · {size}',
  '包含 app_{id}.vdf 和所有 depot 脚本。以后再想要这个版本，得重新建一遍。':
    'Contient app_{id}.vdf et tous les scripts de dépôt. Si vous voulez recréer cette version plus tard, il faudra tout refaire.',
  '可选': 'Facultatif',
  '内容目录': 'Dossier de contenu',
  '同时删除内容目录和项目文件夹': 'Supprimer aussi les dossiers de contenu et le dossier du projet',
  '（游戏构建产物，删了要重新打包，确认不需要了再勾）':
    '(sortie de build du jeu : la supprimer oblige à tout reconstruire, ne cochez que si vous êtes sûr)',
  '不存在': 'Absent',
  '不在设置里的 buildsRoot 之内，为安全起见不会删':
    'Hors du buildsRoot défini dans les paramètres — ne sera pas supprimé, par sécurité',
  '跳过（不在 buildsRoot 内）': 'Ignoré (hors buildsRoot)',
  '没有可删的内容目录，所以这次只会删脚本。':
    'Aucun dossier de contenu supprimable — seuls les scripts seront supprimés.',
  'Steam 后台的 App / Depot 不受影响': 'Les apps et dépôts du backend Steamworks ne sont pas affectés',
  '取消': 'Annuler',
  '删除中…': 'Suppression…',
  '确认删除（{n}）': 'Confirmer la suppression ({n})',

  // —— ClearAchievementsDialog ——
  '清空成就': 'Réinitialiser les succès',
  '让本机 Steam 客户端执行 reset_all_stats，把当前登录账号在这个 App 下的成就和统计一起重置。':
    'Demande au client Steam local d’exécuter reset_all_stats pour remettre à zéro les succès et statistiques du compte connecté dans cette app.',
  '不联网，也不需要 Web API 密钥。': 'Fonctionne hors ligne et ne nécessite aucune clé Web API.',
  '已清空 {name} 的 Steam 成就': 'Succès Steam réinitialisés pour {name}',
  '清的是本机 Steam 客户端当前登录的账号。Steam 里的显示可能慢一步 —— 重启游戏或等一会儿再看。':
    'Seul le compte actuellement connecté au client Steam local est concerné. L’affichage dans Steam peut tarder — relancez le jeu ou vérifiez un peu plus tard.',
  /* 这句中间夹着 <strong>，拆成三段翻：中文原文拼起来和原来一字不差 */
  '清的是': 'Réinitialise les succès du ',
  '本机 Steam 客户端当前登录的账号': 'compte actuellement connecté au client Steam local',
  '的成就。': '.',
  '工具不需要密码，也不会上传任何东西。': 'L’outil ne demande aucun mot de passe et n’envoie rien.',
  '再点一次下面那个红色按钮才会真的清空。关掉窗口就取消。':
    'Cliquez à nouveau sur le bouton rouge ci-dessous pour réinitialiser réellement. Fermer la fenêtre annule l’opération.',
  '正在调用 Steam 控制台… 期间会短暂把 Steam 切到前台，清完自动切回来。':
    'Appel de la console Steam… Steam passe brièvement au premier plan, puis revient automatiquement une fois terminé.',
  '如果 Steam 弹出了别的窗口，可能会失败，重试一次即可。':
    'Si Steam ouvre une autre fenêtre, l’opération peut échouer — réessayez simplement.',
  '重试': 'Réessayer',
  '确认清空（{n}）': 'Confirmer la réinitialisation ({n})',
  '清空全部成就': 'Réinitialiser tous les succès',

  // —— ForgetDialog ——
  '删除登录凭证': "Effacer les identifiants",
  '删除这台机器上保存的 Steam 登录凭证，之后构建需要重新登录。':
    'Supprime les identifiants Steam enregistrés sur cette machine ; les prochains builds nécessiteront une nouvelle connexion.',
  '会处理这些：': 'Éléments concernés :',
  '正在检查…': 'Vérification…',
  '再点一次下面那个红色按钮才会真的删除。关掉窗口就取消。':
    'Cliquez à nouveau sur le bouton rouge ci-dessous pour supprimer réellement. Fermer la fenêtre annule l’opération.',
  '已删除 {n} 项登录信息': '{n} élément d’identification supprimé|{n} éléments d’identification supprimés',

  // —— AdoptOrphansDialog ——
  '把游离的 vdf 收进一个 App': 'Rattacher les vdf orphelins à une app',
  'App 名字（新文件夹的名字）': 'Nom de l’app (nom du nouveau dossier)',
  '例如 MyGame': 'Par exemple MyGame',
  '会被搬走的文件': 'Fichiers qui seront déplacés',
  '只搬文件，不动磁盘上的游戏内容': 'Déplace seulement les fichiers, sans toucher au contenu du jeu sur le disque',
  '搬运中…': 'Déplacement…',
  '收拢': 'Rattacher',

  // —— 通用：空白处双击关闭 ——
  '再点一次空白处关闭窗口': 'Cliquez à nouveau sur une zone vide pour fermer la fenêtre'
}
