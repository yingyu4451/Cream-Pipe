/**
 * Impostazioni e log: SettingsView.vue / HistoryView.vue / LoginConsole.vue
 */
export default {
  // —— Lingua dell'interfaccia ——
  '界面语言': "Lingua dell'interfaccia",
  '跟随系统': 'Segui il sistema',
  '跟随系统 → {name}': 'Segue il sistema → {name}',

  // —— Impostazioni: struttura della pagina ——
  'SDK 路径': 'Percorso SDK',
  '项目文件夹默认创建位置': 'Posizione predefinita per la cartella del progetto',
  '默认项目文件夹不能为空': 'La cartella del progetto predefinita non può essere vuota',
  '默认项目文件夹已保存': 'Cartella del progetto predefinita salvata',
  '选择…': 'Scegli…',
  '保存': 'Salva',

  // —— Impostazioni: percorso SDK ——
  '打开 Steamworks 官方下载页。要登录有该 App 权限的 Steamworks 账号，没有匿名直链':
    'Apre la pagina di download ufficiale di Steamworks. Serve accedere con un account Steamworks che abbia accesso a questa app; non esiste un link diretto anonimo',
  '下载 Steamworks SDK': 'Scarica Steamworks SDK',
  '在资源管理器里打开构建目录：{path}': 'Apri la cartella di build in Esplora file: {path}',
  '还没检测到构建目录，先把上面的 SDK 路径指到解压后的 SteamSDK':
    'Nessuna cartella di build rilevata: indica prima nel campo Percorso SDK qui sopra la cartella SteamSDK estratta',
  '构建目录': 'Cartella di build',
  '还没装 SDK —— 下完解压到任意目录，再把上面的路径指过去':
    "SDK non ancora installato: scaricalo, estrailo in una cartella qualsiasi e indica poi quel percorso qui sopra",
  'SDK 根目录': 'Radice SDK',
  'scripts 目录': 'Cartella scripts',
  'output 目录': 'Cartella output',
  '把工具自带的 build.ps1 / check.ps1 写进 SDK 的 tools\\ContentBuilder（内容一样的不重写）':
    "Scrive build.ps1 / check.ps1 inclusi nel tool in tools\\ContentBuilder dell'SDK (i file con lo stesso contenuto non vengono riscritti)",
  '写入中…': 'Scrittura…',
  '安装/修复脚本': 'Installa/ripara script',
  '这个安装包不完整（缺自带的 {files}）—— 重新装一次工具':
    'Questo pacchetto di installazione è incompleto (mancano i file inclusi {files}): reinstalla il tool',
  '{files} 没写进去': '{files}: scrittura non riuscita',
  '脚本和工具自带的版本不一致': 'Gli script non corrispondono alla versione inclusa nel tool',
  '写入失败': 'Scrittura non riuscita',
  '已写入 {n} 个脚本': 'Scritto {n} script|Scritti {n} script',
  '脚本已是最新': 'Gli script sono già aggiornati',
  '路径已保存，检查已刷新': 'Percorso salvato, controlli aggiornati',
  '打不开构建目录': 'Impossibile aprire la cartella di build',

  // —— Impostazioni: credenziali di accesso ——
  '登录凭据': 'Credenziali di accesso',
  '已保存': 'Salvato',
  '未保存': 'Non salvato',
  '系统不支持加密存储': "Il sistema non supporta l'archiviazione cifrata",
  'Steam 账号名（不是邮箱）': "Nome account Steam (non l'email)",
  'Steam 密码': 'Password Steam',
  'Steam Guard 验证码': 'Codice Steam Guard',
  '例如 K4F2B': 'Esempio: K4F2B',
  '等你在手机上点确认 —— 打开 Steam App，点「确认登录」':
    "In attesa della tua conferma sul telefono: apri l'app Steam e tocca «Conferma accesso»",
  '正在用 steamcmd 登录，第一次要十几秒…':
    'Accesso con steamcmd in corso, la prima volta ci vogliono una decina di secondi…',
  '登录验证通过，账号和密码已保存': 'Accesso verificato: account e password salvati',
  'Steam 说密码不对（Invalid Password）——账号名不是邮箱，检查一下大小写':
    "Steam dice che la password non è corretta (Invalid Password): il nome account non è l'email, controlla maiuscole e minuscole",
  'Steam 要一个 Steam Guard 验证码，填到上面后再点一次「登录 Steam」':
    "Steam chiede un codice Steam Guard: inseriscilo qui sopra e fai clic di nuovo su «Accedi a Steam»",
  '等手机确认超时了 —— 在 Steam App 右下角盾牌里点「确认登录」后再试':
    "Timeout in attesa della conferma sul telefono: apri l'icona a scudo in basso a destra nell'app Steam, tocca «Conferma accesso» e riprova",
  'Steam 暂时限制了登录尝试（Rate Limit），等几分钟再试':
    'Steam ha temporaneamente limitato i tentativi di accesso (Rate Limit): aspetta qualche minuto e riprova',
  '找不到 steamcmd.exe —— 先在上面把 SDK 路径配对':
    'steamcmd.exe non trovato: imposta prima il percorso SDK corretto qui sopra',
  '先填 Steam 账号名': 'Inserisci prima il nome account Steam',
  '先填 Steam 密码': 'Inserisci prima la password Steam',
  '密码没存上': 'Password non salvata',
  '登录没成功，也没认出具体原因': 'Accesso non riuscito e causa non riconosciuta',
  '打开系统命令行窗口，自己用 steamcmd 登录（内置窗口打不开时用这个）':
    'Apri una finestra di prompt di sistema e accedi con steamcmd a mano (usalo se la finestra integrata non si apre)',
  '打开 steamcmd': 'Apri steamcmd',
  '删除登录凭证': "Elimina credenziali",
  '正在登录…': 'Accesso in corso…',
  '登录 Steam': "Accedi",

  // —— Impostazioni: chiave Web API ——
  'Steamworks Web API 密钥': 'Chiave Web API di Steamworks',
  '已保存 ····{tail}': 'Salvata ····{tail}',
  '32 位十六进制 Publisher 密钥': 'Chiave Publisher esadecimale a 32 caratteri',
  '加密保存': 'Salva cifrata',
  '清除': 'Rimuovi',
  '测试中…': 'Test in corso…',
  '测试密钥': 'Testa chiave',
  '获取密钥': 'Ottieni chiave',
  '密钥已用 DPAPI 加密保存': 'Chiave cifrata con DPAPI e salvata',
  '已清除密钥': 'Chiave rimossa',
  '密钥无效或权限不够（需要 Publisher 级别）':
    'Chiave non valida o permessi insufficienti (serve il livello Publisher)',
  "本地密钥": "Chiave locale",
  "服务器中转": "Relay server",
  "服务器地址": "Indirizzo del server",
  "服务器访问密钥": "Chiave di accesso al server",
  "已保存，留空则不修改": "Salvato — lascia vuoto per non modificare",
  "测试连接": "Testa connessione",
  "打开服务器管理页": "Apri la pagina di amministrazione del server",
  "服务器配置已保存": "Impostazioni del server salvate",
  "已清除服务器配置": "Impostazioni del server cancellate",
  "服务器地址格式不正确": "Indirizzo del server non valido",
  "请输入服务器访问密钥": "Inserisci la chiave di accesso al server",
  "还没有配置 Web API 中转服务器": "Nessun server relay Web API configurato",
  "连接 Web API 中转服务器失败：{message}": "Impossibile connettersi al server relay Web API: {message}",
  "中转服务器拒绝访问：服务器访问密钥无效或已失效": "Il server relay ha negato l’accesso: la chiave di accesso non è valida o è scaduta",
  "中转服务器还没有配置 Steamworks Web API 密钥": "Il server relay non ha una chiave Steamworks Web API configurata",
  '密钥可用，能看到 {n} 个 App': 'Chiave valida: {n} app visibile|Chiave valida: {n} app visibili',

  // —— Impostazioni: zoom dell'interfaccia ——
  '界面缩放': "Zoom dell'interfaccia",
  '缩小 5%': 'Riduci del 5%',
  '界面缩放百分比': "Percentuale di zoom dell'interfaccia",
  '放大 5%': 'Ingrandisci del 5%',

  // —— Impostazioni: informazioni e aggiornamenti ——
  '关于': 'Informazioni',
  '读取版本中…': 'Lettura della versione…',
  '有新版本 v{version}': 'Nuova versione v{version} disponibile',
  '已是最新': 'Già aggiornato',
  '检查中…': 'Controllo…',
  '检查更新': 'Controlla aggiornamenti',
  '新版本': 'Nuova versione',
  '（当前 v{current}）': ' (attuale v{current})',
  '增量下载': 'Download incrementale',
  '（全量 {size}）': ' (completo {size})',
  '未知大小': 'Dimensione sconosciuta',
  '下载新版安装包；装在系统里的版本会走增量下载':
    'Scarica il nuovo pacchetto di installazione; la versione installata nel sistema usa il download incrementale',
  'GitHub 这次没返回 release 的资产列表（刚发版时偶尔会这样）。过一会儿再点一次「检查更新」就有了，或者点「在 GitHub 上看」手动下载。':
    "Stavolta GitHub non ha restituito l'elenco degli asset della release (succede ogni tanto subito dopo un rilascio). Aspetta un po' e fai clic di nuovo su «Controlla aggiornamenti», oppure fai clic su «Vedi su GitHub» per scaricare a mano.",
  '下载中…': 'Download in corso…',
  '下载更新': 'Scarica aggiornamento',
  '没读到安装包': 'Pacchetto di installazione non trovato',
  '打开下载位置': 'Apri la cartella di download',
  '重启并安装': 'Riavvia e installa',
  '在 GitHub 上看': 'Vedi su GitHub',
  '这次没读到 release 的安装包列表（刚发版时偶尔会这样）。过一会儿再点「检查更新」，或者点「在 GitHub 上看」手动下载。':
    "Stavolta non è stato possibile leggere l'elenco dei pacchetti della release (succede ogni tanto subito dopo un rilascio). Aspetta un po' e fai clic su «Controlla aggiornamenti», oppure fai clic su «Vedi su GitHub» per scaricare a mano.",
  '便携版没有安装目录，也覆盖不了正在运行的自己。':
    'La versione portabile non ha una cartella di installazione e non può sovrascrivere se stessa mentre è in esecuzione.',
  '点「打开下载位置」，关掉工具，用新版替换掉你那个 exe 就行。':
    "Fai clic su «Apri la cartella di download», chiudi il tool e sostituisci il tuo exe con la nuova versione.",
  '增量包已经下好了（只下了改动的部分）。':
    'Il pacchetto incrementale è stato scaricato (solo le parti modificate).',
  '安装包已经下好了。': 'Il pacchetto di installazione è stato scaricato.',
  '点「重启并安装」会关掉工具、起安装程序。':
    "Facendo clic su «Riavvia e installa» il tool si chiude e parte il programma di installazione.",
  'SteamPipe 文档': 'Documentazione SteamPipe',
  'Steamworks 构建页': 'Pagina build di Steamworks',
  'GitHub 仓库': 'Repository GitHub',
  '开发者信息': 'Informazioni sugli sviluppatori',
  '开源协议': 'Licenza open source',

  // —— Cronologia build ——
  '构建历史': 'Cronologia build',
  '下的所有构建日志': '— tutti i log di build in questa cartella',
  '最近': 'Recenti',
  '筛选文件名': 'Filtra per nome file',
  '在资源管理器里打开构建文件夹': 'Apri la cartella di build in Esplora file',
  '构建文件夹': 'Cartella di build',
  '刷新': 'Aggiorna',
  '全部': 'Tutti',
  '还没有构建日志': 'Nessun log di build',
  '跑一次「检查配置」或「预览上传」，日志会落在 output 目录并出现在这里。':
    'Esegui «Verifica configurazione» o «Anteprima caricamento»: i log finiscono nella cartella output e compaiono qui.',
  '选一个日志': 'Seleziona un log',
  '读取失败：{error}': 'Lettura non riuscita: {error}',
  '读取中…': 'Lettura…',
  '选一个日志看内容': 'Seleziona un log per vederne il contenuto',
  '左边列表里点一下文件名；这里会显示明文，可以全选复制。':
    'Fai clic su un nome file nella lista a sinistra: qui compare il testo semplice, che puoi selezionare e copiare.',

  // —— Console di accesso Steam ——
  'Steam 登录控制台': 'Console di accesso Steam',
  '跑的就是 SDK 里的 steamcmd。已保存账号时会自动发 login 命令，密码 / 验证码在下面输入框回车发送。':
    "Esegue lo steamcmd dell'SDK. Se l'account è salvato, il comando login viene inviato automaticamente; password / codice si scrivono nel campo qui sotto e si inviano con Invio.",
  '关闭控制台': 'Chiudi console',
  '未连接': 'Non connesso',
  '等待输入': 'In attesa di input',
  '等待手机确认': 'In attesa della conferma dal telefono',
  '已结束': 'Terminato',
  'Steam 正在等你手机上点确认': 'Steam è in attesa della tua conferma sul telefono',
  '—— 拿出手机打开 Steam App，点右下角盾牌图标里的「确认登录」。':
    "— Prendi il telefono, apri l'app Steam e tocca «Conferma accesso» nell'icona a scudo in basso a destra.",
  '不用在下面输任何东西，确认完它自己会继续。':
    'Non serve inserire nulla qui sotto: appena confermi continua da solo.',
  '正在启动 steamcmd…': 'Avvio di steamcmd…',
  '输入密码 / 验证码 / steamcmd 命令，回车发送':
    'Inserisci password / codice / comando steamcmd e premi Invio',
  '发送': 'Invia',
  '发送 Ctrl+C 中断当前命令': 'Invia Ctrl+C per interrompere il comando attuale',
  '内置控制台启动失败': 'Avvio della console integrata non riuscito',
  '[无法启动内置控制台]': '[Console integrata non avviata]',
  '未知错误': 'Errore sconosciuto',
  '可以退回设置页点「打开 steamcmd」登录。':
    'Puoi tornare nelle Impostazioni e fare clic su «Apri steamcmd» per accedere.',
  '[steamcmd 已退出，退出码 {code}]': '[steamcmd terminato, codice di uscita {code}]',
  '控制台已经结束了': 'La console è già terminata',

  // —— Pulsanti download/installazione aggiornamenti ——
  '取消下载': 'Annulla download',
  '正在安装…': 'Installazione…',
  '已取消下载': 'Download annullato',
  'steamcmd 登录成功，账号已保存（本次没有校验密码，未保存密码）':
    'Accesso con steamcmd riuscito: account salvato (stavolta la password non è stata verificata e non è stata salvata)'
}
