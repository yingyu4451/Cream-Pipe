/**
 * 主进程其它工具模块：localserver / steamapi / steam-console / steamcmdinfo /
 * forget / scripts / runner / ptyconsole
 */
export default {
  /* ---------------- steam-console.js：本机 Steam 控制台 / 清空成就 ---------------- */
  'Steam 没在运行。先打开 Steam 客户端再试。': 'Steam n’est pas en cours d’exécution. Ouvrez le client Steam puis réessayez.',
  '找不到 Steam 的安装路径（注册表里没有）。': 'Chemin d’installation de Steam introuvable (absent du registre).',
  '没找到 Steam 主窗口。先把 Steam 主界面打开，再试一次。':
    'Fenêtre principale de Steam introuvable. Ouvrez l’interface principale de Steam puis réessayez.',
  '切不到 Steam 窗口（可能被别的窗口挡住了）。再试一次。':
    'Impossible de passer sur la fenêtre Steam (elle est peut-être masquée par une autre fenêtre). Réessayez.',
  '打不开 Steam 控制台页面。': 'Impossible d’ouvrir la page de la console Steam.',
  '读不到 Steam 窗口的位置。再试一次。': 'Impossible de lire la position de la fenêtre Steam. Réessayez.',
  '点不到 Steam 控制台的输入框（窗口可能在屏幕外）。把 Steam 窗口拖回屏幕里再试。':
    'Impossible de cliquer dans le champ de saisie de la console Steam (la fenêtre est peut-être hors écran). Ramenez la fenêtre Steam à l’écran puis réessayez.',
  '切到 Steam 后焦点又被别的窗口抢走了。等别的程序安静下来再试一次。':
    'Le focus a été repris par une autre fenêtre après le passage à Steam. Attendez que les autres programmes se calment puis réessayez.',
  '模拟键盘输入失败。': 'Échec de la simulation de la saisie clavier.',
  '没等到 Steam 控制台的返回。确认 Steam 已登录，然后重试。':
    'La console Steam n’a pas répondu. Vérifiez que Steam est connecté puis réessayez.',
  '清空失败，Steam 返回了未知错误。': 'Échec de la réinitialisation : Steam a renvoyé une erreur inconnue.',
  '这个 App 的构建脚本里没有可用的 AppID。': 'Le script de build de cette app ne contient aucun AppID utilisable.',
  '写临时脚本失败：{error}': 'Échec de l’écriture du script temporaire : {error}',
  '清空失败：没拿到 Steam 的返回（{error}）。': 'Échec de la réinitialisation : aucune réponse de Steam ({error}).',
  '清空失败：没拿到 Steam 的返回。': 'Échec de la réinitialisation : aucune réponse de Steam.',
  '{msg}（当前前台窗口是「{window}」）': '{msg} (la fenêtre au premier plan est « {window} »)',
  'Steam 返回「清空失败」。确认这个账号拥有该 App，并且已经登录 Steam。':
    'Steam a renvoyé « échec de la réinitialisation ». Vérifiez que ce compte possède cette app et qu’il est connecté à Steam.',

  /* ---------------- steamapi.js：partner Web API 报错与回退提示 ---------------- */
  '还没有配置 Web API 密钥': 'Aucune clé Web API configurée pour le moment',
  '请求超时（{seconds}s）：{endpoint}': 'Délai d’attente dépassé ({seconds} s) : {endpoint}',
  '网络错误：{error}': 'Erreur réseau : {error}',
  '密钥被拒绝（{status}）。三种常见原因：① 密钥打错或已作废；② 这个密钥不是从 Steamworks 后台「用户与权限 → API 密钥」签发的；③ 密钥没有这个 App 的权限。':
    'Clé refusée ({status}). Trois causes fréquentes : ① la clé est mal saisie ou révoquée ; ② elle n’a pas été créée depuis « Utilisateurs et permissions → Clés d’API » du backend Steamworks ; ③ la clé n’a pas de permission pour cette app.',
  'HTTP {status}：{body}': 'HTTP {status} : {body}',
  '返回的不是 JSON：{body}': 'La réponse n’est pas du JSON : {body}',
  'depot {id} 后台没有': 'Dépôt {id} absent du backend',
  '本地脚本 {file} 写的是 depot {id}（{platform}），但后台 AppID {appId} 下不存在这个 Depot。要么 DepotID 写错了，要么这个 Depot 还没在后台建。':
    'Le script local {file} déclare le dépôt {id} ({platform}), mais l’app {appId} n’a pas de tel dépôt dans le backend. Soit le DepotID est erroné, soit le dépôt n’a pas encore été créé dans le backend.',
  'depot {id} 后台还没有任何 Manifest': 'Le dépôt {id} n’a encore aucun manifeste dans le backend',
  '后台存在这个 Depot（{name}），但从来没传过内容。':
    'Ce dépôt existe dans le backend ({name}), mais aucun contenu n’a jamais été envoyé.',
  '后台存在这个 Depot，但从来没传过内容。':
    'Ce dépôt existe dans le backend, mais aucun contenu n’a jamais été envoyé.',
  'depot {id} 匹配': 'Dépôt {id} correspondant',
  '本地：{local}　后台：{remote}{os}{branch}{build}':
    'Local : {local} · Backend : {remote}{os}{branch}{build}',
  '分支 {branch}': 'branche {branch}',
  '未命名': 'Sans nom',
  '注意：后台这个 Depot 的 Manifest 标的是 {remote}，本地脚本写的是 {local}。平台对不上通常意味着 DepotID 串了。':
    'Remarque : le manifeste de ce dépôt dans le backend est marqué {remote}, tandis que le script local indique {local}. Un décalage de plateforme signifie généralement que les DepotID ont été confondus.',
  '后台多了 depot {id}': 'Dépôt {id} présent uniquement dans le backend',
  '后台 AppID {appId} 下有 depot {id}（{name}），本地脚本里没有 —— 这次构建不会更新它。要一起传就在 Depot 矩阵里加上。':
    'L’app {appId} possède le dépôt {id} ({name}) dans le backend, mais le script local ne le contient pas — ce build ne le mettra pas à jour. Ajoutez-le à la matrice des dépôts pour l’envoyer aussi.',
  '后台 AppID {appId} 下有 depot {id}，本地脚本里没有 —— 这次构建不会更新它。要一起传就在 Depot 矩阵里加上。':
    'L’app {appId} possède le dépôt {id} dans le backend, mais le script local ne le contient pas — ce build ne le mettra pas à jour. Ajoutez-le à la matrice des dépôts pour l’envoyer aussi.',
  '分支 {branch} 后台不存在': 'La branche {branch} n’existe pas dans le backend',
  '本地历史里有这个分支名，但后台读不到。SetLive 写错分支名会静默失败，先确认后台建过它。':
    'L’historique local contient ce nom de branche, mais le backend ne le renvoie pas. SetLive échoue silencieusement avec un mauvais nom de branche : vérifiez d’abord qu’elle a été créée dans le backend.',
  '分支 {branch} 存在': 'La branche {branch} existe',
  'Steamworks 后台的 beta 分支': 'Branche bêta du backend Steamworks',

  /* ---------------- steamcmdinfo.js：steamcmd 读 appinfo ---------------- */
  '无法启动 steamcmd：{error}': 'Impossible de démarrer steamcmd : {error}',
  'steamcmd 超时（{seconds} 秒）。可能是登录卡住了 —— 密码不对、或者账号开了两步验证需要验证码。':
    'steamcmd a dépassé le délai d’attente ({seconds} s). La connexion est peut-être bloquée — mot de passe incorrect ou compte protégé par une double authentification demandant un code.',
  'steamcmd 启动失败：{error}': 'Échec du démarrage de steamcmd : {error}',
  '找不到 steamcmd：{path}': 'steamcmd introuvable : {path}',
  'AppID 必须是数字': 'L’AppID doit être un nombre',
  'steamcmd 登录失败。检查账号密码；如果账号开了 Steam Guard，这个功能用不了（steamcmd 拿不到验证码）—— 可以改从 Web API 密钥读。':
    'Échec de la connexion steamcmd. Vérifiez le nom du compte et le mot de passe ; si Steam Guard est activé sur le compte, cette fonction est inutilisable (steamcmd ne reçoit pas le code) — utilisez plutôt une clé Web API.',
  'steamcmd 没有返回 AppID {id} 的任何内容。\n{output}': 'steamcmd n’a rien renvoyé pour l’AppID {id}.\n{output}',
  'steamcmd 读不到 AppID {id} 的信息（返回了空块）。两种可能：\n  ① 这个 AppID 不存在或写错了；\n  ② 当前 steamcmd 账号没有这个 App 的权限 —— 用上传构建的那个账号登录才行。':
    'steamcmd n’a pas pu lire les informations de l’AppID {id} (bloc vide renvoyé). Deux possibilités :\n  ① cet AppID n’existe pas ou est mal saisi ;\n  ② le compte steamcmd actuel n’a pas de permission pour cette app — connectez-vous avec le compte utilisé pour les envois de builds.',
  'steamcmd 读不到 AppID {id} 的信息（返回了空块）。两种可能：\n  ① 这个 AppID 不存在或写错了；\n  ② 当前 steamcmd 账号没有这个 App 的权限 —— 用上传构建的那个账号登录才行（现在用的是 anonymous，只能看已公开的 App）。':
    'steamcmd n’a pas pu lire les informations de l’AppID {id} (bloc vide renvoyé). Deux possibilités :\n  ① cet AppID n’existe pas ou est mal saisi ;\n  ② le compte steamcmd actuel n’a pas de permission pour cette app — connectez-vous avec le compte utilisé pour les envois de builds (le compte actuel est anonymous, qui ne voit que les apps publiques).',

  /* ---------------- ptyconsole.js：内置登录控制台 ---------------- */
  'node-pty 没有加载成功（预编译产物缺失），只能用外置登录窗口':
    'node-pty n’a pas pu se charger (binaire précompilé manquant) : seule la fenêtre de connexion externe est disponible',
  '没有找到 steamcmd.exe': 'steamcmd.exe introuvable',
  '启动伪终端失败：{error}': 'Échec du démarrage du pseudo-terminal : {error}',
  '会话已结束': 'La session est terminée'
}
