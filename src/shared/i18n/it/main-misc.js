/**
 * Altri moduli del processo main: localserver / steamapi / steam-console / steamcmdinfo /
 * forget / scripts / runner / ptyconsole
 */
export default {
  /* ---------------- steam-console.js: console Steam locale / azzeramento obiettivi ---------------- */
  'Steam 没在运行。先打开 Steam 客户端再试。': 'Steam non è in esecuzione. Apri il client Steam e riprova.',
  '找不到 Steam 的安装路径（注册表里没有）。': 'Percorso di installazione di Steam non trovato (non è nel registro).',
  '没找到 Steam 主窗口。先把 Steam 主界面打开，再试一次。':
    'Finestra principale di Steam non trovata. Apri la schermata principale di Steam e riprova.',
  '切不到 Steam 窗口（可能被别的窗口挡住了）。再试一次。':
    "Impossibile portare in primo piano la finestra di Steam (forse è coperta da un'altra finestra). Riprova.",
  '打不开 Steam 控制台页面。': 'Impossibile aprire la pagina della console di Steam.',
  '读不到 Steam 窗口的位置。再试一次。': 'Impossibile leggere la posizione della finestra di Steam. Riprova.',
  '点不到 Steam 控制台的输入框（窗口可能在屏幕外）。把 Steam 窗口拖回屏幕里再试。':
    'Impossibile fare clic sul campo di input della console di Steam (forse la finestra è fuori schermo). Riporta la finestra di Steam sullo schermo e riprova.',
  '切到 Steam 后焦点又被别的窗口抢走了。等别的程序安静下来再试一次。':
    "Dopo essere passato a Steam il focus è stato di nuovo preso da un'altra finestra. Aspetta che gli altri programmi si calmino e riprova.",
  '模拟键盘输入失败。': "Simulazione dell'input da tastiera non riuscita.",
  '没等到 Steam 控制台的返回。确认 Steam 已登录，然后重试。':
    "Nessuna risposta dalla console di Steam. Assicurati che Steam abbia effettuato l'accesso e riprova.",
  '清空失败，Steam 返回了未知错误。': 'Azzeramento non riuscito: Steam ha restituito un errore sconosciuto.',
  '这个 App 的构建脚本里没有可用的 AppID。': 'Lo script di build di questa app non ha un AppID valido.',
  '写临时脚本失败：{error}': 'Scrittura dello script temporaneo non riuscita: {error}',
  '清空失败：没拿到 Steam 的返回（{error}）。': 'Azzeramento non riuscito: nessuna risposta da Steam ({error}).',
  '清空失败：没拿到 Steam 的返回。': 'Azzeramento non riuscito: nessuna risposta da Steam.',
  '{msg}（当前前台窗口是「{window}」）': '{msg} (la finestra in primo piano è «{window}»)',
  'Steam 返回「清空失败」。确认这个账号拥有该 App，并且已经登录 Steam。':
    "Steam ha restituito «azzeramento non riuscito». Verifica che questo account possieda l'app e che abbia effettuato l'accesso a Steam.",

  /* ---------------- steamapi.js: errori della Web API partner e suggerimenti di ripiego ---------------- */
  '还没有配置 Web API 密钥': 'Nessuna chiave Web API configurata',
  '请求超时（{seconds}s）：{endpoint}': 'Richiesta scaduta ({seconds}s): {endpoint}',
  '网络错误：{error}': 'Errore di rete: {error}',
  '密钥被拒绝（{status}）。三种常见原因：① 密钥打错或已作废；② 这个密钥不是从 Steamworks 后台「用户与权限 → API 密钥」签发的；③ 密钥没有这个 App 的权限。':
    'Chiave rifiutata ({status}). Tre cause comuni: ① la chiave è scritta male o revocata; ② la chiave non è stata rilasciata da «Utenti e autorizzazioni → Chiavi API» nel backend di Steamworks; ③ la chiave non ha i permessi per questa app.',
  'HTTP {status}：{body}': 'HTTP {status}: {body}',
  '返回的不是 JSON：{body}': 'La risposta non è JSON: {body}',
  'depot {id} 后台没有': 'Il depot {id} non esiste nel backend',
  '本地脚本 {file} 写的是 depot {id}（{platform}），但后台 AppID {appId} 下不存在这个 Depot。要么 DepotID 写错了，要么这个 Depot 还没在后台建。':
    "Lo script locale {file} dichiara il depot {id} ({platform}), ma l'AppID {appId} non ha questo depot nel backend. O il DepotID è sbagliato, o il depot non è ancora stato creato nel backend.",
  'depot {id} 后台还没有任何 Manifest': 'Il depot {id} non ha ancora manifest nel backend',
  '后台存在这个 Depot（{name}），但从来没传过内容。':
    'Questo depot esiste nel backend ({name}) ma non è mai stato caricato alcun contenuto.',
  '后台存在这个 Depot，但从来没传过内容。':
    'Questo depot esiste nel backend ma non è mai stato caricato alcun contenuto.',
  'depot {id} 匹配': 'Depot {id} corrispondente',
  '本地：{local}　后台：{remote}{os}{branch}{build}':
    'Locale: {local} · Backend: {remote}{os}{branch}{build}',
  '分支 {branch}': 'branch {branch}',
  '未命名': 'Senza nome',
  '注意：后台这个 Depot 的 Manifest 标的是 {remote}，本地脚本写的是 {local}。平台对不上通常意味着 DepotID 串了。':
    'Attenzione: il manifest di questo depot nel backend è contrassegnato come {remote}, mentre lo script locale indica {local}. Una piattaforma che non coincide di solito significa che il DepotID è stato scambiato.',
  '后台多了 depot {id}': 'Il depot {id} esiste solo nel backend',
  '后台 AppID {appId} 下有 depot {id}（{name}），本地脚本里没有 —— 这次构建不会更新它。要一起传就在 Depot 矩阵里加上。':
    "L'AppID {appId} ha nel backend il depot {id} ({name}), che manca nello script locale: questa build non lo aggiornerà. Per caricarlo insieme aggiungilo alla matrice dei depot.",
  '后台 AppID {appId} 下有 depot {id}，本地脚本里没有 —— 这次构建不会更新它。要一起传就在 Depot 矩阵里加上。':
    "L'AppID {appId} ha nel backend il depot {id}, che manca nello script locale: questa build non lo aggiornerà. Per caricarlo insieme aggiungilo alla matrice dei depot.",
  '分支 {branch} 后台不存在': 'Il branch {branch} non esiste nel backend',
  '本地历史里有这个分支名，但后台读不到。SetLive 写错分支名会静默失败，先确认后台建过它。':
    'La cronologia locale contiene questo nome di branch, ma il backend non lo trova. SetLive con un nome di branch sbagliato fallisce in silenzio: verifica prima che il branch sia stato creato nel backend.',
  '分支 {branch} 存在': 'Il branch {branch} esiste',
  'Steamworks 后台的 beta 分支': 'Branch beta del backend di Steamworks',

  /* ---------------- steamcmdinfo.js: steamcmd legge appinfo ---------------- */
  '无法启动 steamcmd：{error}': 'Impossibile avviare steamcmd: {error}',
  'steamcmd 超时（{seconds} 秒）。可能是登录卡住了 —— 密码不对、或者账号开了两步验证需要验证码。':
    "steamcmd è andato in timeout ({seconds} secondi). L'accesso potrebbe essere bloccato: password sbagliata o account con autenticazione a due fattori che richiede un codice.",
  'steamcmd 启动失败：{error}': 'Avvio di steamcmd non riuscito: {error}',
  '找不到 steamcmd：{path}': 'steamcmd non trovato: {path}',
  'AppID 必须是数字': "L'AppID deve essere un numero",
  'steamcmd 登录失败。检查账号密码；如果账号开了 Steam Guard，这个功能用不了（steamcmd 拿不到验证码）—— 可以改从 Web API 密钥读。':
    "Accesso a steamcmd non riuscito. Controlla account e password; se l'account ha Steam Guard attivo questa funzione non è utilizzabile (steamcmd non può ricevere il codice): puoi leggere tramite una chiave Web API.",
  'steamcmd 没有返回 AppID {id} 的任何内容。\n{output}': "steamcmd non ha restituito nulla per l'AppID {id}.\n{output}",
  'steamcmd 读不到 AppID {id} 的信息（返回了空块）。两种可能：\n  ① 这个 AppID 不存在或写错了；\n  ② 当前 steamcmd 账号没有这个 App 的权限 —— 用上传构建的那个账号登录才行。':
    "steamcmd non riesce a leggere le informazioni dell'AppID {id} (ha restituito un blocco vuoto). Due possibilità:\n  ① l'AppID non esiste o è sbagliato;\n  ② l'account steamcmd attuale non ha i permessi per questa app: accedi con l'account che usi per caricare le build.",
  'steamcmd 读不到 AppID {id} 的信息（返回了空块）。两种可能：\n  ① 这个 AppID 不存在或写错了；\n  ② 当前 steamcmd 账号没有这个 App 的权限 —— 用上传构建的那个账号登录才行（现在用的是 anonymous，只能看已公开的 App）。':
    "steamcmd non riesce a leggere le informazioni dell'AppID {id} (ha restituito un blocco vuoto). Due possibilità:\n  ① l'AppID non esiste o è sbagliato;\n  ② l'account steamcmd attuale non ha i permessi per questa app: accedi con l'account che usi per caricare le build (ora è in uso anonymous, che vede solo le app pubbliche).",

  /* ---------------- ptyconsole.js: console di accesso integrata ---------------- */
  'node-pty 没有加载成功（预编译产物缺失），只能用外置登录窗口':
    'node-pty non caricato (manca il binario precompilato): è disponibile solo la finestra di accesso esterna',
  '没有找到 steamcmd.exe': 'steamcmd.exe non trovato',
  '启动伪终端失败：{error}': 'Avvio dello pseudo-terminale non riuscito: {error}',
  '会话已结束': 'Sessione terminata'
}
