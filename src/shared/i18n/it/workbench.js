/**
 * Area di lavoro: WorkbenchView / ActionBar / DepotMatrix / AppCard
 */
export default {
  // --- WorkbenchView: vdf orfani / stato vuoto ---
  'scripts 根目录下有 {n} 个 vdf 没有被任何 App 管着':
    '{n} file vdf nella radice di scripts non è gestito da nessuna app|{n} file vdf nella radice di scripts non sono gestiti da nessuna app',
  'app，AppID {id}': 'app, AppID {id}',
  '收进一个 App 文件夹': 'Raccogli in una cartella di app',
  '左侧选一个 App': "Seleziona un'app a sinistra",
  '还没有 App 就点左栏的「＋」加一个；已有的点一下，就能开始检查、空跑或正式上传。':
    "Se non hai ancora app, fai clic su «+» nella barra a sinistra per aggiungerne una; con una esistente basta un clic per iniziare a verificare, eseguire una prova o caricare davvero.",
  '正在读取 {dir}…': 'Lettura di {dir}…',

  // --- WorkbenchView: numeri ---
  '个文件': 'file',
  '待处理': 'Richiede attenzione',

  // --- ActionBar: pulsanti e suggerimenti ---
  'steamcmd + 已保存的 Steam 账号': 'steamcmd + account Steam salvato',
  '检查配置': 'Verifica configurazione',
  '检查配置：跑 check.ps1，核对 vdf 里的 AppID / DepotID / 内容目录 / 排除规则，以及 depot 脚本之间对不对得上。不看实际文件。':
    "Verifica configurazione: esegue check.ps1 e controlla AppID / DepotID / cartella dei contenuti / regole di esclusione nel vdf, nonché la coerenza tra gli script dei depot. Non guarda i file reali.",
  '检查文件': 'Verifica file',
  '检查文件：只检查当前选中的这个 Depot，扫一遍它真正会被上传的文件，找非法字符、超长路径、大小写冲突、符号链接、macOS 的 .app 包。每个 Depot 单独检查、单独记状态。':
    "Verifica file: controlla solo il depot attualmente selezionato e scansiona i file che verranno realmente caricati, cercando caratteri non validi, percorsi troppo lunghi, conflitti di maiuscole, collegamenti simbolici e bundle .app di macOS. Ogni depot viene verificato e tracciato separatamente.",
  '预览上传': 'Anteprima caricamento',
  '正式上传': 'Carica',
  '再点一次确认上传': 'Fai clic di nuovo per confermare il caricamento',
  '在 Steamworks 后台打开这个 App 的生成版本页面':
    'Apri la pagina delle build di questa app nel backend di Steamworks',
  '查看生成版本': 'Vedi build',
  '同步后台已经配好的 Depot 列表': "Sincronizza l'elenco dei depot già configurati nel backend",
  '清空本机 Steam 账号在这个 App 下的全部成就（Steam 控制台执行，不联网、不需要密钥）':
    "Azzera tutti gli obiettivi dell'account Steam locale per questa app (eseguito nella console di Steam; offline, nessuna chiave necessaria)",
  'Steam 账号密码': "Password dell'account Steam",
  '用这个密码空跑': 'Anteprima con questa password',
  '用这个密码上传': 'Carica con questa password',
  '同步 Depot': 'Sincronizza depot',
  '同步失败': 'Sincronizzazione non riuscita',
  '改用 steamcmd': 'Passa a steamcmd',
  '去设置里填账号密码': 'Inserisci account e password nelle Impostazioni',
  '正在读取后台 Depot…（走 steamcmd 时要 10–30 秒）':
    'Lettura dei depot del backend… (con steamcmd ci vogliono 10–30 secondi)',
  '后台 {n} 个 Depot': '{n} depot nel backend',
  '勾选要加进本地的': 'Seleziona quelli da aggiungere in locale',
  '全选': 'Seleziona tutti',
  '全不选': 'Deseleziona tutti',
  '平台未知': 'Piattaforma sconosciuta',
  '手动加': 'Aggiungi manualmente',
  '添加中…': 'Aggiunta in corso…',
  '添加选中的 {n} 个': 'Aggiungi {n} selezionato|Aggiungi {n} selezionati',
  '后台还没有 Depot': 'Nessun depot nel backend',
  '这个 App 在 Steamworks 后台一个 Depot 都没有，先在后台建一个再回来同步。':
    'Questa app non ha alcun depot nel backend di Steamworks: creane uno lì e poi torna a sincronizzare.',

  // --- ActionBar: risultato della verifica file ---
  '检查文件结果': 'Risultato della verifica file',
  '{n} 个会拦住上传': '{n} problema che blocca il caricamento|{n} problemi che bloccano il caricamento',
  '{n} 个警告': '{n} avviso|{n} avvisi',
  '{n} 条提示': '{n} nota|{n} note',
  '正在扫这个 Depot 的文件…': 'Scansione dei file di questo depot…',
  '先跑「检查配置」确认 vdf 和内容目录没问题；脚本的完整报错在底部「构建输出」里。':
    "Esegui prima «Verifica configurazione» per assicurarti che vdf e cartella dei contenuti siano a posto; l'errore completo dello script è in «Output della build» in fondo.",
  '没有发现问题。': 'Nessun problema trovato.',
  '拦住': 'Bloccante',
  '警告': 'Avviso',
  '提示': 'Nota',

  // --- DepotMatrix: etichette di stato e tooltip ---
  '脚本缺失': 'Script mancante',
  'DepotID 不一致': 'DepotID non corrispondente',
  '内容目录不存在': 'Cartella dei contenuti inesistente',
  '{n} 个可疑文件': '{n} file sospetto|{n} file sospetti',
  '配置通过': 'Configurazione verificata',
  'app vdf 引用的 depot 脚本不存在':
    "Lo script del depot a cui fa riferimento l'app vdf non esiste",
  '脚本里的 DepotID 与 app vdf 里写的不一致':
    "Il DepotID nello script non corrisponde a quello scritto nell'app vdf",
  'vdf 里的内容目录不存在：点「创建目录」，或在编辑抽屉里改':
    'La cartella dei contenuti nel vdf non esiste: fai clic su «Crea cartella» o modificala nel pannello di modifica',
  '内容目录里有 {n} 个可疑文件；跑一次「检查文件」看详情':
    "Nella cartella dei contenuti c'è {n} file sospetto; esegui «Verifica file» per i dettagli|Nella cartella dei contenuti ci sono {n} file sospetti; esegui «Verifica file» per i dettagli",
  '配置检查通过：脚本存在、DepotID 与文件名一致、内容目录存在、没有可疑文件（来自「检查配置」；实际文件另看「检查文件」）':
    "Verifica configurazione superata: lo script esiste, il DepotID corrisponde al nome del file, la cartella dei contenuti esiste e non ci sono file sospetti (da «Verifica configurazione»; per i file reali vedi «Verifica file»)",
  '文件未检查': 'File non verificati',
  '点上方「检查文件」只扫这一个 Depot（{id}）真正会被上传的文件':
    'Fai clic su «Verifica file» qui sopra per scansionare solo i file del depot {id} che verranno realmente caricati',
  '文件 {n} 个问题': '{n} problema nei file|{n} problemi nei file',
  '这个 Depot 扫出 {n} 个会拦住上传的文件问题（非法字符/超长路径/大小写冲突等）；点「检查文件」看详情':
    'Questo depot presenta {n} problema nei file che blocca il caricamento (caratteri non validi / percorsi troppo lunghi / conflitti di maiuscole, ecc.); fai clic su «Verifica file» per i dettagli|Questo depot presenta {n} problemi nei file che bloccano il caricamento (caratteri non validi / percorsi troppo lunghi / conflitti di maiuscole, ecc.); fai clic su «Verifica file» per i dettagli',
  '文件 {n} 个警告': '{n} avviso nei file|{n} avvisi nei file',
  '这个 Depot 扫出 {n} 个警告（符号链接 / macOS 元数据 / .app 包等），点「检查文件」看详情':
    'Questo depot presenta {n} avviso (collegamenti simbolici / metadati macOS / bundle .app, ecc.); fai clic su «Verifica file» per i dettagli|Questo depot presenta {n} avvisi (collegamenti simbolici / metadati macOS / bundle .app, ecc.); fai clic su «Verifica file» per i dettagli',
  '文件通过': 'File verificati',
  '最近一次对这个 Depot 的「检查文件」没有发现会拦住上传的问题':
    "L'ultima «Verifica file» su questo depot non ha trovato problemi che blocchino il caricamento",

  // --- DepotMatrix: schede / dimensioni / percorsi ---
  '＋ 新建 Depot': '+ Nuovo depot',
  '不上传': 'Non caricato',
  '这个 Depot 会随构建上传；点击改为不上传':
    'Questo depot viene incluso nel caricamento; fai clic per escluderlo',
  '这个 Depot 不会上传；点击改为上传':
    'Questo depot è escluso dal caricamento; fai clic per includerlo',
  '切换 {platform} Depot 上传': 'Attiva/disattiva il caricamento del depot {platform}',
  '创建目录': 'Crea cartella',
  '用「导入文件」导入这个 Depot 时记录的时间':
    "L'ora registrata quando questo depot è stato importato con «Importa file»",
  '这个 Depot 没有导入记录；显示的是内容目录里最新文件的修改时间':
    "Questo depot non ha una registrazione di importazione; viene mostrata la data di modifica del file più recente nella cartella dei contenuti",
  '导入时间': 'Importato',
  '存档保护': 'Protezione dei salvataggi',
  '没标任何玩家数据文件': 'Nessun file di dati utente contrassegnato',

  // --- DepotMatrix: file sospetti / file esclusi / stato vuoto ---
  '会被上传的可疑文件': 'File sospetti che verranno caricati',
  '这些应该加进 FileExclusion': 'Andrebbero aggiunti a FileExclusion',
  '被 FileExclusion 挡下的文件': 'File esclusi da FileExclusion',
  '… 还有 {n} 个': '… e {n} in più',
  '没有文件被排除。': 'Nessun file escluso.',
  '点击右上角「新建 Depot」': 'Fai clic su «Nuovo depot» in alto a destra',
  '也可以将游戏文件夹或游戏压缩包拖进窗口，直接导入 Depot':
    'Puoi anche trascinare nella finestra una cartella o un archivio di gioco per importare direttamente un depot',

  // --- DepotMatrix: toast ---
  '创建失败': 'Creazione non riuscita',
  '已创建 {path}': 'Creato {path}',
  '{path} 早就存在': '{path} esiste già',

  // --- AppCard ---
  '拖动调整顺序/分类；点击切换到 {name}':
    'Trascina per riordinare o ricategorizzare; fai clic per passare a {name}'
}
