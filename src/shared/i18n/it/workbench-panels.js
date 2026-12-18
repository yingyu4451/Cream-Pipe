/**
 * Pannelli dell'area di lavoro: BranchPanel / ConsoleLog / NewDepotSlideover / AppHeader
 */
export default {
  // —— BranchPanel: titolo / pillola del branch ——
  '从后台刷新分支（Web API GetAppBetas）': 'Aggiorna i branch dal backend (Web API GetAppBetas)',
  'default 无效，Steam 会改为空': 'default non è valido: Steam lo trasforma in vuoto',
  '分支设为 default 无效：Steam 会把它当作空，不自动发布到任何分支':
    "Impostare il branch su default non è valido: Steam lo considera vuoto e non pubblica automaticamente su alcun branch",

  // —— BranchPanel: pulsanti branch / nuovo / gestione ——
  '分支': 'Branch',
  '后台 BuildID {id}{desc}': 'BuildID del backend {id}{desc}',
  '后台分支（Web API）': 'Branch del backend (Web API)',
  '本机记下的分支': 'Branch salvato in locale',
  '清空分支：构建只生成，不自动设到任何分支（上传后可在「生成版本上线」面板上线）':
    "Nessun branch: la build viene solo generata e non impostata automaticamente su alcun branch (dopo il caricamento puoi pubblicarla dal pannello «Pubblica build»)",
  '不设分支': 'Nessun branch',
  '管理本机记录的分支；后台分支只读': 'Gestisci i branch salvati in locale; i branch del backend sono in sola lettura',
  '管理分支': 'Gestisci branch',
  '分支已切换到 "{branch}"': 'Branch impostato su «{branch}»',
  '已清空分支：构建只生成，不自动设到任何分支':
    'Branch rimosso: la build viene solo generata e non assegnata a nessun branch',

  // —— ConsoleLog: barra del titolo ——
  '构建输出': 'Output della build',
  '退出码 {code}': 'Codice di uscita {code}',
  '{n} 行': '{n} riga|{n} righe',
  '打开后 steamcmd 会逐个文件打印，日志会长很多 —— 排查「到底传了哪些文件」时才需要':
    "Se attivo, steamcmd stampa ogni file e il log diventa molto più lungo: serve solo quando devi capire quali file sono stati caricati davvero",
  '详细日志': 'Log dettagliato',
  '自动滚动': 'Scorrimento automatico',
  '复制': 'Copia',
  '清空': 'Svuota',
  '中止': 'Interrompi',

  // —— ConsoleLog: input richiesto / caricamento riuscito ——
  '等你在手机上点确认…（盾牌图标 → 确认登录）':
    'In attesa della tua conferma sul telefono… (icona scudo → Conferma accesso)',
  '输入后回车': 'Scrivi e premi Invio',
  '提交': 'Invia',
  'Steam 要 Steam Guard 验证码 —— 手机 Steam App 的「Steam 令牌」页或邮件里的那串码':
    "Steam chiede un codice Steam Guard: quello nella pagina «Steam Guard» dell'app Steam mobile o nella mail",
  '验证码': 'Codice',
  '带验证码重试': 'Riprova con il codice',
  '上传成功，已自动上线到「{branch}」分支（BuildID {id}）。':
    'Caricamento riuscito: la build è stata pubblicata automaticamente sul branch “{branch}” (BuildID {id}).',
  '上传成功，但未设置上线分支（BuildID {id}）。':
    'Caricamento riuscito, ma non è stato impostato alcun branch di pubblicazione (BuildID {id}).',
  '上传成功，但「{branch}」分支尚未指向这次构建（BuildID {id}）。':
    'Caricamento riuscito, ma il branch “{branch}” non punta ancora a questa build (BuildID {id}).',
  '知道了': 'Ho capito',

  // —— NewDepotSlideover: intestazione / lettura dal backend ——
  '新建 Depot': 'Nuovo depot',
  '只在本地记录，不会写进 vdf': 'Salvato solo in locale, non viene scritto nel vdf',
  '用 steamcmd + 已保存的 Steam 账号读后台这个 App 的 Depot 列表':
    "Leggi dal backend l'elenco dei depot di questa app con steamcmd e l'account Steam salvato",
  '读后台': 'Leggi dal backend',

  // —— NewDepotSlideover: campi ——
  'Depot 名称': 'Nome del depot',
  '例如 MyGame Content': 'Esempio: MyGame Content',
  '例如 1234561': 'Esempio: 1234561',
  '后台新建时如果留空，Steam 会自动分配一个':
    'Se lo lasci vuoto alla creazione nel backend, Steam ne assegna uno automaticamente',
  '操作系统': 'Sistema operativo',
  '架构': 'Architettura',
  '本地 · SteamPipe': 'Locale · SteamPipe',
  'vdf 里真正生效的部分': 'La parte che ha effetto davvero nel vdf',
  '这个 App 已经有 {platform} 的 Depot（{id}）。':
    'Questa app ha già un depot per {platform} ({id}).',
  '确实要再加一个同平台的': 'Sì, aggiungi un altro depot per la stessa piattaforma',

  // —— NewDepotSlideover: cosa verrà scritto / pulsanti in basso ——
  '会写出什么': 'Cosa verrà scritto',
  '＋ 脚本': '+ Script',
  '＋ 目录': '+ Cartella',
  '（未填）': '(non impostato)',
  '创建 Depot': 'Crea depot',

  // —— AppHeader: pillole di stato / informazioni di base ——
  '读取失败': 'Lettura non riuscita',
  'AppID 冲突': 'Conflitto AppID',
  '{n} 项待处理': '{n} voce richiede attenzione|{n} voci richiedono attenzione',
  '改 AppID / 描述 / 项目文件夹 / 构建缓存目录':
    'Modifica AppID / descrizione / cartella del progetto / cartella cache della build',
  '编辑': 'Modifica',
  '{n} 个 Depot': '{n} depot',
  '构建脚本': 'Script di build',

  // —— AppHeader: blocco conflitto AppID ——
  '同时被这些本地 App 使用：': 'è usato anche da queste app locali:',
  '。': '.',
  '给其中一个跑构建，内容会传到': 'Avviando una build per una di loro, i contenuti vengono caricati sulla ',
  '同一个 Steam App': 'stessa app Steam',
  ' 上。请到 Steamworks 后台核对各自的 AppID —— 本地读不到，只有后台有。':
    ". Controlla l'AppID di ciascuna app nel backend di Steamworks: in locale non si può leggere, solo il backend ce l'ha.",

  // —— AppHeader: elenco da sistemare ——
  '待处理': 'Richiede attenzione',
  '{n} 项': '{n} voce|{n} voci',
  '另有 {n} 项已忽略（在「编辑」里恢复）':
    '{n} altra voce ignorata (ripristina in «Modifica»)|{n} altre voci ignorate (ripristina in «Modifica»)',
  '只这一次不提示 —— 重开应用会回来': "Salta solo questa volta: ricomparirà quando riapri l'app",
  '写进设置，以后都不再提示（原文完全一样才算同一条，路径变了会重新报）。想恢复去「编辑」里':
    "Salvato nelle Impostazioni e non verrà più mostrato (conta come la stessa voce solo se il testo originale è identico; se cambia il percorso viene segnalato di nuovo). Per ripristinarlo vai in «Modifica»",
  '读取 App 失败': "Lettura dell'app non riuscita"
}
