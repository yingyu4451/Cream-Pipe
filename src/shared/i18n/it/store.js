/**
 * Store del renderer: avvisi, etichette di stato, nomi dei passaggi
 */
export default {
  // —— Guida in alto / cartella SteamSDK ——
  '常见位置没找到 SteamSDK —— 手动选一下它所在的文件夹':
    'SteamSDK non trovato nelle posizioni comuni: seleziona manualmente la cartella in cui si trova',
  '先选一个 SteamSDK 目录': 'Seleziona prima una cartella SteamSDK',
  '这个目录里没有 tools\\ContentBuilder —— {dir}': 'Nessun tools\\ContentBuilder in questa cartella: {dir}',

  // —— Auto-aggiornamento ——
  '没读到安装包地址，过一会儿再点「检查更新」':
    "Impossibile leggere l'indirizzo del pacchetto: riprova tra un po' con «Controlla aggiornamenti»",
  '检查失败': 'Controllo non riuscito',
  '刚才那份已经是最新的了': "Quella appena scaricata è già l'ultima versione",
  '增量包下好了（v{version}），点「重启并安装」':
    'Pacchetto incrementale scaricato (v{version}): fai clic su «Riavvia e installa»',
  '下载好了，点「重启并安装」': 'Download completato: fai clic su «Riavvia e installa»',
  '下载失败': 'Download non riuscito',
  '先点「下载更新」': 'Fai clic prima su «Scarica aggiornamento»',
  '安装失败': 'Installazione non riuscita',
  '已经把新版所在的位置打开了 —— 关掉工具，替换掉你那个 exe':
    'La cartella con la nuova versione è stata aperta: chiudi il tool e sostituisci il tuo exe',
  '登录凭证已删除': 'Credenziali di accesso eliminate',

  // —— Sincronizzazione script di build ——
  '先等这次任务跑完再更新脚本': 'Aspetta che questo task finisca prima di aggiornare gli script',
  '构建脚本写入失败': 'Scrittura degli script di build non riuscita',
  '已更新 {n} 个构建脚本': 'Aggiornato {n} script di build|Aggiornati {n} script di build',
  '构建脚本已是最新': 'Gli script di build sono già aggiornati',

  // —— Avvisi / ignora ——
  '没记下来': 'Non salvato',
  '永久忽略了，重开也不会再提示': 'Ignorato per sempre: non verrà più mostrato nemmeno dopo un riavvio',
  '这次先不提示了（重开应用会回来）': "Saltato per ora (ricomparirà riaprendo l'app)",
  '恢复提示': 'Ripristina',

  // —— Interruttore caricamento depot ——
  '切换失败': 'Cambio non riuscito',
  '这个 Depot 会随构建上传': 'Questo depot viene caricato con la build',
  '已关闭这个 Depot 的上传，构建时跳过': 'Caricamento disattivato per questo depot: verrà saltato durante la build',

  // —— Tabella piattaforme / lettura del backend ——
  '先把 AppID 填成数字': "Inserisci prima l'AppID come numero",
  '后台还有 {n} 个 Depot 没有平台行可放：先在平台表里加一行，再读一次。':
    '{n} depot del backend non ha ancora una riga di piattaforma: aggiungi una riga alla tabella delle piattaforme e rileggi.|{n} depot del backend non hanno ancora una riga di piattaforma: aggiungi una riga alla tabella delle piattaforme e rileggi.',
  '已从后台填入 {n} 个 Depot（{app}）': 'Compilato {n} depot dal backend ({app})|Compilati {n} depot dal backend ({app})',
  '已从后台填入 {n} 个 Depot': 'Compilato {n} depot dal backend|Compilati {n} depot dal backend',
  '后台这个 App 下还没有 Depot': 'Questa app non ha ancora depot nel backend',
  '平台行不够用了：先去平台表里加一行，再勾这个后台 Depot。':
    'Le righe di piattaforma non bastano: aggiungi prima una riga alla tabella delle piattaforme, poi seleziona questo depot del backend.',
  '至少要选一个平台': 'Seleziona almeno una piattaforma',
  '每个平台的 DepotID 都必须是数字': 'Il DepotID di ogni piattaforma deve essere un numero',
  'DepotID 有重复': 'DepotID duplicato',
  'DepotID 必须是数字': 'Il DepotID deve essere un numero',
  '{platform} 的内容目录不能为空': 'La cartella dei contenuti per {platform} non può essere vuota',
  '内容目录不能为空': 'La cartella dei contenuti non può essere vuota',
  '平台未知': 'Piattaforma sconosciuta',
  '64 位': '64 bit',

  // —— Cartelle / app ——
  '已创建 {name}（{n} 个 Depot），并建好 {made} 个内容目录':
    'Creazione di {name} completata ({n} depot), cartelle dei contenuti create: {made}',
  '已创建 {name}': '{name} creato',
  '已创建 {name}（{n} 个 Depot）': 'Creazione di {name} completata ({n} depot)',
  '已改名为 {name}': 'Rinominato in {name}',
  '已删除 {name}{dirs}{skip}': 'Eliminato {name}{dirs}{skip}',
  '，连同 {n} 个内容目录': ', insieme a {n} cartella dei contenuti|, insieme a {n} cartelle dei contenuti',
  '（{n} 个目录不在 buildsRoot 内，已跳过）':
    ' ({n} cartella fuori da buildsRoot, saltata)| ({n} cartelle fuori da buildsRoot, saltate)',

  // —— Caricamento / risultato della build ——
  '这次日志里没有 BuildID —— 无法确认正式上传结果，请到 Steamworks 后台确认':
    'Nessun BuildID in questo log: impossibile confermare il risultato del caricamento; verificalo nel backend di Steamworks',
  '上传结束，但没读到 BuildID，请到 Steamworks 后台确认。':
    'Il caricamento è terminato, ma non è stato trovato alcun BuildID: verifica il backend di Steamworks.',
  '上传结果未确认': 'Risultato del caricamento non confermato',
  '✔ 已上传：BuildID {id}': '✔ Caricato: BuildID {id}',
  '构建脚本不是最新（{files}），已中止预览上传：点右上角「构建脚本需更新」同步后再试':
    'Gli script di build non sono aggiornati ({files}): anteprima del caricamento interrotta. Fai clic su «Script di build da aggiornare» in alto a destra per sincronizzare e riprova',
  '构建脚本不是最新（{files}），已中止上传：点右上角「构建脚本需更新」同步后再试':
    'Gli script di build non sono aggiornati ({files}): caricamento interrotto. Fai clic su «Script di build da aggiornare» in alto a destra per sincronizzare e riprova',
  '— 进程结束，退出码 {code} —': '— processo terminato, codice di uscita {code} —',
  '构建失败，退出码 {code}': 'Build non riuscita, codice di uscita {code}',
  '构建没能启动': 'La build non è partita',
  '内容已经进本地服务器了 —— 重启 Steam 就能下到': 'I contenuti sono sul server locale: riavvia Steam per scaricarli',
  '构建成功，但 htdocs 里还是空的': 'Build riuscita, ma htdocs è ancora vuota',

  // —— Notifiche di sistema ——
  '出错了': 'Si è verificato un errore',
  '检查配置通过': 'Verifica configurazione superata',
  '内容已送进本地服务器': 'Contenuti inviati al server locale',
  '预览完成': 'Anteprima completata',
  '上传完成': 'Caricamento completato',
  '全部 App': 'Tutte le app',
  '{who} · 退出码 {code}': '{who} · codice di uscita {code}',
  '{who} · 结构与排除规则都没问题': '{who} · struttura e regole di esclusione a posto',
  '{who} · 重启 Steam 后就能从本机下到': '{who} · dopo il riavvio di Steam potrai scaricarli da questa macchina',
  '{who} · 空跑成功，没有上传任何东西': '{who} · esecuzione di prova riuscita, nulla è stato caricato',
  '> check.ps1（所有 App）': '> check.ps1 (tutte le app)',
  '(全部)': '(tutte)',

  // —— Aggiunta/rimozione depot / trascinamento / importazione ——
  '一个都没勾': 'Nessuno selezionato',
  '加了 {n} 个，失败：{list}': 'Aggiunto {n}, errori: {list}|Aggiunti {n}, errori: {list}',
  '；': '; ',
  '已加入 {n} 个 Depot': 'Aggiunto {n} depot|Aggiunti {n} depot',
  '这个 App 还没有 AppID，读不了后台': "Questa app non ha ancora un AppID: impossibile leggere il backend",
  '需要先在设置里保存 Steam 账号密码': 'Salva prima account e password Steam nelle Impostazioni',
  '读不到后台': 'Impossibile leggere il backend',
  '本地已经有 Depot {id}（{platform}）了': 'Il depot {id} ({platform}) è già presente in locale',
  '本地还没有这个 DepotID。点右上角「读后台」能核对后台有没有。':
    'Questo DepotID non è ancora in locale. Fai clic su «Leggi dal backend» in alto a destra per controllare se esiste nel backend.',
  '后台有：{platform} · 最近构建 {id}': 'Nel backend: {platform} · ultima build {id}',
  '后台有：{platform} · 还没有构建': 'Nel backend: {platform} · nessuna build',
  '后台这个 App 下没有这个 DepotID —— 要么打错了，要么后台还没建':
    'Questo DepotID non esiste per questa app nel backend: o è un errore di battitura, o non è ancora stato creato',
  '已新建 Depot {file}': 'Creato il depot {file}',
  '已把 {n} 个 vdf 收进 scripts\\{dir}': 'Spostato {n} vdf in scripts\\{dir}|Spostati {n} vdf in scripts\\{dir}',
  '已保存（文件重命名为 {file}）': 'Salvato (file rinominato in {file})',
  '添加失败': 'Aggiunta non riuscita',
  '已添加 Depot {id}，并建好目录 {path}': 'Aggiunto il depot {id} e creata la cartella {path}',
  '已添加 Depot {id}': 'Aggiunto il depot {id}',
  '删除失败': 'Eliminazione non riuscita',
  '已删除该 Depot': 'Depot eliminato',
  '已打开登录窗口：在里面的 steamcmd 提示符下执行 login {account}':
    'Aperta la finestra di accesso: esegui login {account} al prompt di steamcmd al suo interno',
  '<账号>': '<account>',
  '正在中止…': 'Interruzione…',
  '已提交验证码': 'Codice inviato',
  '读不出来': 'Impossibile leggerlo',
  '没什么可同步的': 'Nulla da sincronizzare',
  '补不进来': 'Impossibile aggiungerlo',
  '已把 Depot {id} 补进本地': 'Depot {id} aggiunto in locale',
  '读不了这个路径': 'Impossibile leggere questo percorso',
  '先选一个 App': "Seleziona prima un'app",
  '放不进去': 'Impossibile trascinarlo lì',
  '已复制进 {path}': 'Copiato in {path}',
  '先选一个有 AppID 的 App': "Seleziona prima un'app con AppID",
  '清空失败': 'Azzeramento non riuscito',
  '已清空 {app} 的 Steam 成就': 'Obiettivi Steam azzerati per {app}',
  '检查文件失败': 'Verifica file non riuscita',
  'Depot {id}：发现 {n} 个会挡住上传的问题':
    'Depot {id}: trovato {n} problema che blocca il caricamento|Depot {id}: trovati {n} problemi che bloccano il caricamento',
  'Depot {id}：通过，有 {n} 个警告可以看一眼':
    "Depot {id}: superato, con {n} avviso da dare un'occhiata|Depot {id}: superato, con {n} avvisi da dare un'occhiata",
  'Depot {id}：检查通过，没有发现问题': 'Depot {id}: verifica superata, nessun problema trovato',

  // —— Server di contenuti locale / contrassegno salvataggi ——
  '改不了': 'Impossibile cambiarlo',
  '这个 App 的构建会传进本地内容服务器': 'Le build di questa app vanno al server di contenuti locale',
  '已改回正常上传 Steam': 'Tornato al caricamento normale su Steam',
  '已更新玩家存档标记': 'Contrassegno dei salvataggi aggiornato',
  '本地内容服务器已启动：{url}': 'Server di contenuti locale avviato: {url}',
  '本地内容服务器已停': 'Server di contenuti locale arrestato',
  '写不了 steam_dev.cfg': 'Impossibile scrivere steam_dev.cfg',
  '已写入 {file}{backup}': 'Scritto {file}{backup}',
  '（原文件备份成 .bak）': ' (file originale salvato come .bak)',
  '内容服务器起不来': 'Il server di contenuti non si avvia',
  '写不进 vdf': 'Impossibile scrivere nel vdf',
  '打不开': 'Impossibile aprirlo',
  '密码没存上': 'Password non salvata',
  '保存失败': 'Salvataggio non riuscito',
  '已保存': 'Salvato',
  '读取失败': 'Lettura non riuscita',
  '启动失败': 'Avvio non riuscito',
  '还在处理上一个导入，稍等一下': "È ancora in corso l'importazione precedente: aspetta un momento",

  // —— Depot del backend: la Web API risponde prima, steamcmd completa le piattaforme ——
  '部分 Depot 的平台还在识别…': 'Identificazione della piattaforma in corso per alcuni depot…',
  '有 Depot 的平台没认出来': 'Impossibile identificare la piattaforma di alcuni depot',
  '后台列表读到了，正在补平台信息…': 'Elenco del backend letto: recupero delle informazioni sulla piattaforma…',
  '已读到 {n} 个 Depot，正在补平台信息…':
    'Letto {n} depot: recupero delle informazioni sulla piattaforma…|Letti {n} depot: recupero delle informazioni sulla piattaforma…',
  '后台读到了 {n} 个 Depot，但补平台信息失败：{error}':
    'Letto {n} depot dal backend, ma recupero delle informazioni sulla piattaforma non riuscito: {error}|Letti {n} depot dal backend, ma recupero delle informazioni sulla piattaforma non riuscito: {error}'
}
