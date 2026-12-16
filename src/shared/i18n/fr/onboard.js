/**
 * 新手引导：OnboardGuide.vue（欢迎 → SDK 路径 → 登录 Steam 账号）
 * 三步引导的标题、状态行、手机确认提示和底部按钮。代码里的 steamcmd / DPAPI / 路径不翻。
 */
export default {
  // —— 步骤名与通用按钮 ——
  '欢迎': 'Bienvenue',
  'SDK 路径': 'Chemin du SDK',
  'SteamSDK 路径': 'Chemin du SteamSDK',
  '登录 Steam 账号': 'Se connecter au compte Steam',
  '下一步': 'Suivant',
  '正在验证…': 'Vérification…',
  '验证通过': 'Vérifié',
  '完成': 'Terminer',
  '上一步': 'Précédent',
  '跳过': 'Passer',
  '跳过教程': 'Passer le tutoriel',
  '新手教程': 'Démarrage rapide',

  // —— 欢迎页 ——
  '一份 SDK 管所有 App / Depot / 版本，不用给每个版本复制一份 SDK。':
    'Un seul SDK gère toutes les apps, dépôts et versions — inutile d’en copier un pour chaque version.',
  '告诉它你的': 'Indiquez-lui où se trouve votre',
  'SteamSDK 在哪': 'SteamSDK',
  '，它就能读到你配好的 App 和 Depot': ', et il lira les apps et dépôts que vous avez configurés',
  '填一次': 'Saisissez une fois votre',
  'Steam 账号': 'compte Steam',
  '，之后检查配置、空跑、正式上传都在界面里点': ', puis lancez la vérification de la configuration, l’exécution à blanc et l’envoi réel directement depuis l’interface',
  '一个 App 一个项目文件夹，下面按平台挂 Depot ——': 'Une app, un dossier du projet, avec un dépôt par plateforme —',
  '一次构建全平台一起传': 'un seul build envoie toutes les plateformes',

  // —— 第 1 步：SDK 路径 ——
  '重新扫一遍常见位置': 'Analyser à nouveau les emplacements habituels',
  '正在找…': 'Recherche…',
  '重新识别': 'Relancer la détection',
  '自动找到的': 'Trouvé automatiquement',
  '✓ 用的是这个': '✓ Celui-ci est utilisé',
  '有 steamcmd': 'steamcmd présent',
  '缺 steamcmd': 'steamcmd manquant',
  '手动指定': 'Indiquer manuellement',
  '选择…': 'Choisir…',
  '打开 Steamworks 官方下载页。要登录有该 App 权限的 Steamworks 账号，没有匿名直链':
    'Ouvre la page de téléchargement officielle Steamworks. Connexion requise avec un compte Steamworks ayant accès à cette app ; aucun lien direct anonyme',
  '下载 Steamworks SDK': 'Télécharger le SDK Steamworks',

  // —— 第 2 步：登录 Steam 账号 ——
  '已完成登录': 'Déjà connecté',
  'steamcmd 里存着这个账号的登录令牌，构建不用再输密码。直接点「完成」就行。':
    'steamcmd contient déjà un jeton de connexion pour ce compte : les builds ne redemanderont pas le mot de passe. Cliquez simplement sur « Terminer ».',
  '正在看这台机器登录过没有…': 'Vérification de la connexion existante sur cette machine…',
  'steamcmd 要用它上传构建，也用来读你后台配好的 Depot 列表。':
    'steamcmd s’en sert pour envoyer les builds et lire la liste des dépôts configurés dans votre backend.',
  '不需要 Steamworks 管理员。': 'Aucun compte administrateur Steamworks n’est nécessaire.',
  '账号名（不是邮箱）': 'Nom du compte (pas l’e-mail)',
  '例如 my_steam_login': 'Par exemple my_steam_login',
  '密码': 'Mot de passe',
  '留空就先不存': 'Laisser vide pour ne pas l’enregistrer',
  '密码用 Windows DPAPI 加密后存在本机，只有当前 Windows 用户能解 —— 不进命令行参数、不写进任何日志。不存也行，每次构建会问你要。':
    'Le mot de passe est chiffré avec Windows DPAPI et stocké sur cette machine ; seul l’utilisateur Windows actuel peut le déchiffrer. Il n’apparaît pas dans les arguments de ligne de commande et n’est écrit dans aucun journal. L’enregistrer est facultatif : chaque build vous le demandera sinon.',

  // —— 登录状态行 ——
  '检查失败：{error}': 'Échec de la vérification : {error}',
  '已登录{who} —— steamcmd 记住了，以后构建不用再输密码':
    'Connecté{who} — steamcmd s’en souvient, les prochains builds ne redemanderont pas le mot de passe',
  '已保存密码，构建时会自动填': 'Mot de passe enregistré — il sera rempli automatiquement lors des builds',
  '还没检测到登录凭据': 'Aucun identifiant de connexion détecté pour le moment',
  '等你在手机上点确认 —— 打开 Steam App，点「确认登录」':
    'En attente de votre confirmation sur téléphone — ouvrez l’app Steam et appuyez sur « Confirmer la connexion »',
  '正在用你填的账号登录 steamcmd，第一次要十几秒…':
    'Connexion à steamcmd avec le compte saisi — la première fois prend une quinzaine de secondes…',
  '正在验证登录状态…': 'Vérification de l’état de connexion…',
  '等太久了 —— 网络慢，或者手机那边一直没确认。可以点「跳过」，构建时再试':
    'Délai dépassé — réseau lent ou confirmation jamais reçue. Vous pouvez cliquer sur « Passer » et réessayer au moment du build',
  '账号密码没问题 —— steamcmd 已经登录并记住了（{account}）':
    'Compte et mot de passe valides — steamcmd est connecté et a mémorisé le compte ({account})',
  'steamcmd 用它以前缓存的令牌登录成功了（{account}）。你这次填的密码没被校验 —— 想真的验一次，先去设置里「删除登录凭证」':
    'steamcmd s’est connecté avec un jeton mis en cache auparavant ({account}). Le mot de passe saisi n’a pas été vérifié — pour le tester réellement, utilisez d’abord « Supprimer les identifiants de connexion » dans les paramètres',
  'Steam 说密码不对（Invalid Password）。检查一下大小写，账号名不是邮箱':
    'Steam indique un mot de passe incorrect (Invalid Password). Vérifiez les majuscules ; le nom du compte n’est pas une adresse e-mail',
  '一直在等你手机上确认，没等到。手机上打开 Steam App → 右下角盾牌图标里那条「确认登录」，点了它这就能过':
    'La confirmation sur téléphone n’est jamais arrivée. Ouvrez l’app Steam → appuyez sur la demande « Confirmer la connexion » sous le bouclier en bas à droite, et la procédure se débloquera',
  'Steam 要一个 Steam Guard 验证码（不是手机确认那种）—— 填到下面再点一次「完成」':
    'Steam demande un code Steam Guard (à saisir, pas une confirmation mobile) — saisissez-le ci-dessous puis cliquez à nouveau sur « Terminer »',
  'Steam 暂时限制了登录尝试（Rate Limit）。等几分钟再点一次':
    'Steam limite temporairement les tentatives de connexion (Rate Limit). Réessayez dans quelques minutes',
  '找不到 steamcmd.exe —— 回上一步把 SDK 路径配对':
    'steamcmd.exe introuvable — revenez à l’étape précédente pour corriger le chemin du SDK',
  '账号名是空的': 'Le nom du compte est vide',
  '登录没成功，也没认出具体原因。点「跳过」先继续，构建时能看到 steamcmd 的原始输出':
    'Échec de la connexion, cause non reconnue. Cliquez sur « Passer » pour continuer ; la sortie brute de steamcmd s’affichera pendant le build',

  // —— 手机确认（steamcmd 停在等令牌）——
  'Steam 正在等你手机上点确认': 'Steam attend votre confirmation sur téléphone',
  '拿出手机，打开': 'Prenez votre téléphone et ouvrez',
  '点右下角的': 'En bas à droite, appuyez sur ',
  '盾牌图标': 'l’icône de bouclier',
  '，里面有一条「确认登录」': ', qui contient une demande « Confirmer la connexion »',
  '点它。这边会自己继续，': 'Appuyez dessus. La procédure reprendra automatiquement ici, ',
  '不用在这个窗口里做任何操作': 'aucune action dans cette fenêtre n’est nécessaire',

  // —— Steam Guard 验证码 ——
  'Steam Guard 验证码': 'Code Steam Guard',
  '例如 K4F2B': 'Par exemple K4F2B',
  '在手机 Steam App 的「Steam 令牌」页，或者 Steam 发来的邮件里。填好点下面的「完成」。':
    'Dans la page « Steam Guard » de l’app mobile Steam ou dans l’e-mail envoyé par Steam. Saisissez-le puis cliquez sur « Terminer » ci-dessous.'
}
