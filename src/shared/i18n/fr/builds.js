/**
 * 后台构建面板与 SetAppBuildLive（BuildsDialog.vue / steamapi.js / index.js / store.js）
 */
export default {
  // —— 主进程：SetAppBuildLive ——
  'BuildID 必须是数字': 'Le BuildID doit être un nombre',
  '分支名不能为空': 'Le nom de branche ne peut pas être vide',
  '上线需要 Steamworks Web API 密钥（发布商密钥）。请先到「设置」里填写。':
    'La mise en ligne nécessite une clé Web API Steamworks (clé Publisher). Renseignez-la d’abord dans « Paramètres ».',
  'Steam 要确认账号的 SteamID，但这台机器上没有读到登录过的 Steam 账号。请先在「设置」里登录一次 Steam。':
    'Steam exige le SteamID du compte pour confirmer, mais aucun compte Steam connecté n’a été détecté sur cette machine. Connectez-vous d’abord une fois à Steam dans « Paramètres ».',

  // —— store.js ——
  '这个 App 没有可用的 AppID': 'Cette app n’a pas d’AppID utilisable',
  '上线失败': 'Échec de la mise en ligne',
  'Build {id} 已上线到 {branch}': 'Le build {id} est en ligne sur {branch}',

  // —— BuildsDialog.vue ——
  '生成版本上线': 'Publier des builds',
  '从后台刷新构建和分支': 'Actualiser les builds et les branches depuis le backend',
  '需要 Steamworks Web API 密钥': 'Clé Web API Steamworks requise',
  '查看生成版本并上线需要 Publisher 级别的 Web API 密钥；先到设置里填上。':
    'Consulter les builds et les mettre en ligne nécessite une clé Web API de niveau Publisher ; renseignez-la d’abord dans les paramètres.',
  '正在读取生成版本…': 'Lecture des builds…',
  '当前密钥读不到构建历史': 'Cette clé ne peut pas lire l’historique des builds',
  '检查密钥权限，或在后台网页查看构建。':
    'Vérifiez les permissions de la clé ou consultez les builds sur le site Steamworks.',
  '后台还没有构建记录': 'Aucun build dans le backend pour le moment',
  '这个 build 当前已上线到该分支': 'Ce build est actuellement en ligne sur cette branche',
  '上线': 'Mettre en ligne',
  '去设置': 'Aller aux paramètres',
  '最新': 'Dernier',
  '确认后这里会自动更新；也可以先关掉，稍后再看':
    'Cette page se met à jour automatiquement après confirmation ; vous pouvez aussi fermer et revenir plus tard',
  '把 Build {id} 上线到': 'Mettre le build {id} en ligne sur',
  '已上线': 'déjà en ligne',
  '这个 build 已经上线到该分支': 'Ce build est déjà en ligne sur cette branche',
  '提交中…': 'Envoi…',
  '共 {n} 条构建记录': '{n} enregistrement de build|{n} enregistrements de build',
  '等了很久还没确认 —— 手机确认后点「刷新」':
    'Confirmation toujours en attente — approuvez sur votre téléphone puis cliquez sur « Actualiser »',
  '已发送手机确认，请用 {account} 的 Steam 手机 App 确认':
    'Confirmation mobile envoyée — validez-la dans l’app mobile Steam du compte {account}',
  '已发送手机确认，请在 Steam 手机 App 里确认':
    'Confirmation mobile envoyée — validez-la dans l’app mobile Steam',

  // —— 入口（BranchPanel） ——
  '查看生成版本并上线 / 回滚': 'Voir les builds, les mettre en ligne ou revenir en arrière'
}
