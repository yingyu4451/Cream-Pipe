/** Altri moduli del processo main: src/main/{forget,localserver,runner,scripts}.js */
export default {
  // —— Separatore di elenco ——
  '、': ', ',

  // --- forget.js: elenco (describeLogin) ---
  'steamcmd 缓存的登录令牌': 'Token di accesso in cache di steamcmd',
  '有（下次构建可以免密）': 'Presente (la prossima build può fare a meno della password)',
  '没有': 'Nessuno',
  'steamcmd 记住的账号名': 'Nome account memorizzato da steamcmd',
  'steamcmd 的用户档案': 'Profili utente di steamcmd',
  '本机保存的密码': 'Password salvata su questa macchina',
  '已加密存盘': 'Salvata su disco cifrata',
  '构建日志里的账号名': 'Nome account nei log di build',

  // --- forget.js: risultato della pulizia ---
  '花括号不配平，没敢写回去': 'Parentesi graffe non bilanciate: il file non è stato riscritto',
  'steamcmd 的登录令牌和账号名': 'Token di accesso e nome account di steamcmd',
  'config.vdf 没清掉：{message}': 'config.vdf non ripulito: {message}',
  '用户档案没删掉：{message}': 'Profili utente non eliminati: {message}',
  '设置里记住的账号名': 'Nome account memorizzato nelle Impostazioni',
  '本地凭据没清掉：{message}': 'Credenziali locali non rimosse: {message}',
  '构建日志里的账号名没清掉 —— steamcmd 正占着这个日志文件。把它的控制台窗口关掉再点一次「删除登录凭证」就行。（{reason}）':
    'Il nome account nel log di build non è stato rimosso: steamcmd sta occupando il file di log. Chiudi la sua finestra di console e fai clic di nuovo su «Elimina credenziali di accesso». ({reason})',

  // --- localserver.js: stato ed errori del server di contenuti locale ---
  '进程': 'Processo',
  '找不到 {path} —— 先在「构建目录」里跑一次带本地服务器的构建。':
    '{path} non trovato: esegui prima una build con il server locale dalla «Cartella di build».',
  '端口 {port} 已经被占用：{holder}。': 'La porta {port} è già in uso: {holder}.',
  '端口 {port} 已经被占用。': 'La porta {port} è già in uso.',
  'Steam 客户端默认只连 80 端口，所以要么把占用它的程序关掉，要么换个端口（换端口后客户端那边多半连不上）。':
    "Di default il client Steam si connette solo alla porta 80: chiudi il programma che la occupa oppure cambia porta (con un'altra porta il client quasi certamente non si connetterà).",
  '换一个端口再试。': "Prova con un'altra porta.",
  '没有权限监听 {port} 端口 —— 1024 以下的端口要管理员身份运行。':
    "Nessun permesso per ascoltare sulla porta {port}: le porte sotto 1024 richiedono l'esecuzione come amministratore.",
  '监听 {port} 端口失败：{message}': 'Ascolto sulla porta {port} non riuscito: {message}',
  '服务器起来了但 http://127.0.0.1:{port}/ 没有应答，已经停掉。':
    'Il server è partito ma http://127.0.0.1:{port}/ non risponde, quindi è stato arrestato.',
  '找不到 Steam 安装目录（注册表里没有）': 'Cartella di installazione di Steam non trovata (non è nel registro)',
  '写入失败：{message}': 'Scrittura non riuscita: {message}',

  // --- runner.js: esecuzione script / richieste interattive ---
  '该任务没有可写入的 stdin': 'Questo task non ha uno stdin scrivibile',
  '任务不存在或已结束': 'Il task non esiste o è già terminato',
  '脚本不存在：{path}': 'Script non trovato: {path}',
  'Steam 要你在手机上确认 —— 打开 Steam App，点「确认登录」。这边会自己继续':
    "Steam chiede una conferma sul telefono: apri l'app Steam e tocca «Conferma accesso». Dopo la conferma il processo prosegue da solo",
  '无法启动 {exe}：{message}': 'Impossibile avviare {exe}: {message}',

  // --- scripts.js: installazione / riparazione degli script di build inclusi ---
  '没有 ContentBuilder 目录 —— 先在设置里选对 SDK 路径':
    'Nessuna cartella ContentBuilder: seleziona prima il percorso SDK corretto nelle Impostazioni',
  'ContentBuilder 目录不存在：{path}': 'La cartella ContentBuilder non esiste: {path}',
  '这个安装包里没找到自带的构建脚本（resources\\scripts），装包不完整':
    'Gli script di build inclusi (resources\\scripts) non sono stati trovati in questo pacchetto: il pacchetto è incompleto',
  '自带脚本缺失：{path}': 'Script incluso mancante: {path}',
  '写不进 {dir}（{files}）：{reason} —— 这个目录可能被占用或没有写权限':
    'Impossibile scrivere in {dir} ({files}): {reason} — la cartella potrebbe essere in uso o non scrivibile',
  '安装包里没找到自带的构建脚本': 'Gli script di build inclusi non sono stati trovati nel pacchetto di installazione',

  // —— Notifica Steam Guard durante la build / analisi steamcmd ——
  'Steam 要 Steam Guard 验证码 —— 构建过程中没法中途补码，本次会失败；结束后在下面输入验证码重试':
    'Steam chiede un codice Steam Guard: durante la build non è possibile inserirlo a metà, quindi questa esecuzione fallirà; al termine inserisci il codice qui sotto per riprovare',
  'steamcmd 读到了 AppID {id} 的信息，但输出里没有 depots 数据（可能输出不完整）。':
    "steamcmd ha letto le informazioni dell'AppID {id}, ma nell'output mancano i dati dei depot (l'output potrebbe essere incompleto).",
  'steamcmd 没读到平台信息': 'steamcmd non ha letto le informazioni sulla piattaforma'
}
