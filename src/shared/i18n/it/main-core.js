/** Processo main: src/main/index.js, src/main/sdk.js, src/main/store.js */
export default {
  // —— Lettura dei depot dal backend ——
  '还没有配置 Steam 账号名（设置 → 账号）': 'Nome account Steam non ancora configurato (Impostazioni → Account)',
  '需要 Steam 账号 {account} 的密码才能用 steamcmd 查后台 Depot（设置里没存密码）':
    "Serve la password dell'account Steam {account} per interrogare i depot del backend con steamcmd (nessuna password salvata nelle Impostazioni)",
  'steamcmd 查询失败：{message}': 'Interrogazione steamcmd non riuscita: {message}',
  '想在向导里直接读后台 Depot，二选一：\n  • 在「设置」里保存 Steam 账号密码（用上传构建的那个账号），或者\n  • 找管理员要一个 Steamworks Web API 密钥，填在「设置」里。':
    "Per leggere i depot del backend direttamente dalla procedura guidata, scegli una delle due strade:\n  • salva nelle «Impostazioni» la password dell'account Steam (quello usato per caricare le build), oppure\n  • chiedi a un amministratore una chiave Web API di Steamworks e inseriscila nelle «Impostazioni».",
  '这个 App 没有 AppID，没法查后台': 'Questa app non ha un AppID: impossibile interrogare il backend',
  '还没有配置 Web API 密钥': 'Nessuna chiave Web API configurata',

  // —— Percorso SDK e script di build ——
  '还没设置 SDK 路径': 'Percorso SDK non ancora impostato',
  'SDK 路径里没有 tools\\ContentBuilder': 'Il percorso SDK non contiene tools\\ContentBuilder',
  '找不到 {label} —— SDK 路径没指向带 tools\\ContentBuilder 的目录：{path}':
    '{label} non trovato: il percorso SDK non punta a una cartella con tools\\ContentBuilder: {path}',
  '缺少 {label}，工具自带的也没能写进去（{dir}）。到设置里点「安装/修复脚本」重试。':
    '{label} mancante e non è stato possibile scrivere nemmeno la versione inclusa nel tool ({dir}). Fai clic su «Installa/ripara script» nelle Impostazioni per riprovare.',
  '拒绝访问 ContentBuilder 之外的路径：{path}': 'Accesso negato a un percorso fuori da ContentBuilder: {path}',
  '选择 SteamSDK 根目录': 'Seleziona la cartella radice di SteamSDK',
  '找不到 {path}': '{path} non trovato',
  'build.ps1 未找到，请在设置里检查 SDK 路径': 'build.ps1 non trovato: controlla il percorso SDK nelle Impostazioni',

  // —— Server locale / notifiche / obiettivi ——
  '服务器没在跑，先点「启动」。': 'Il server non è in esecuzione. Fai clic prima su «Avvia».',
  'http://127.0.0.1:{port}/ 没有应答 —— 端口上可能挂着别的东西。先「停止」再「启动」一次。':
    "http://127.0.0.1:{port}/ non risponde: sulla porta potrebbe esserci qualcos'altro. Fai clic su «Arresta» e poi di nuovo su «Avvia».",
  '系统不支持通知': 'Le notifiche di sistema non sono supportate',
  '没选中 App。': 'Nessuna app selezionata.',
  '这个 App 的构建脚本里没有 AppID，清不了成就。':
    'Lo script di build di questa app non ha un AppID: impossibile azzerare gli obiettivi.',
  '清空成就目前只支持 Windows。': "L'azzeramento degli obiettivi è supportato solo su Windows.",

  // —— Esecuzione e accesso ——
  '查询超时': 'Timeout della richiesta',
  '参数不对': 'Parametri non validi',
  '检查 {app}': 'Verifica {app}',
  '检查全部': 'Verifica tutte',
  'check.ps1 启动失败': 'Avvio di check.ps1 non riuscito',
  '还没填 Steam 账号名（设置 → 登录凭据）—— 上传要用它登录 steamcmd。':
    "Nome account Steam non ancora inserito (Impostazioni → Credenziali di accesso): serve per accedere a steamcmd durante il caricamento.",
  '需要 Steam 账号密码：steamcmd 没有缓存凭据。请在下方输入，或先点「登录一次」。':
    "Serve la password dell'account Steam: steamcmd non ha credenziali in cache. Inseriscila qui sotto oppure fai clic prima su «Accedi una volta».",
  '本地服务器': 'Server locale',
  '正式上传': 'Carica',
  '找不到可用的终端程序，请使用内置登录控制台。':
    'Nessun terminale disponibile: usa la console di accesso integrata.',

  // —— Percorsi e link esterni ——
  '路径为空': 'Percorso vuoto',
  '路径不存在：{path}': 'Il percorso non esiste: {path}',
  '只允许打开 http/https': 'Sono consentiti solo http/https',

  // —— Conferma chiusura / installazione aggiornamento ——
  '停止任务并退出': 'Interrompi i task ed esci',
  '还有任务在运行': 'Ci sono ancora task in esecuzione',
  '还有构建或检查任务在运行': 'È ancora in corso una build o una verifica',
  '现在退出会中止正在运行的任务。': 'Uscendo ora il task in esecuzione verrà interrotto.',
  '还有任务在运行，等它结束或中止后再安装更新':
    "C'è ancora un task in esecuzione: aspetta che finisca o interrompilo prima di installare l'aggiornamento"
}
