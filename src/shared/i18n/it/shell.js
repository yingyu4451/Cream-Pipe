/**
 * Shell: TitleBar.vue / Sidebar.vue / App.vue / EmptyState.vue / PathLink.vue e componenti comuni
 */
export default {
  // —— TitleBar: stato di esecuzione ——
  '检查配置中': 'Verifica configurazione…',
  '预览中': 'Anteprima in corso…',
  '上传中': 'Caricamento in corso…',

  // —— TitleBar: script di build / nuova versione ——
  '构建脚本需更新': 'Script di build da aggiornare',
  'SDK 里的构建脚本和工具自带的版本不一致（{files}）。点这里同步成工具自带版本 —— 不更新的话，上传时「关掉某个 Depot」之类的开关可能不生效。':
    "Gli script di build nell'SDK sono diversi da quelli inclusi nel tool ({files}). Fai clic qui per sincronizzarli con la versione inclusa. Se non li aggiorni, durante il caricamento opzioni come «disattiva un depot» potrebbero non avere effetto.",
  '有新版本，点开去设置里更新': "C'è una nuova versione: vai nelle Impostazioni per aggiornare",
  'v{version} 可更新': 'v{version} disponibile',

  // —— TitleBar: pulsanti finestra ——
  '最小化': 'Riduci a icona',
  '最大化': 'Ingrandisci',
  '向下还原': 'Ripristina',
  '关闭': 'Chiudi',

  // —— Sidebar: navigazione ——
  '工作台': 'Area di lavoro',
  '构建历史': 'Cronologia build',
  '设置': 'Impostazioni',

  // —— Sidebar: intestazione elenco app / stato vuoto ——
  '新建文件夹（把 App 拖进去分类）': 'Nuova cartella (trascina qui le app per raggrupparle)',
  '新建文件夹': 'Nuova cartella',
  '重新扫描 scripts 目录': 'Riscansiona la cartella scripts',
  '新建 App（Demo / 正式版 / 新平台）': 'Nuova app (demo / versione finale / nuova piattaforma)',
  '新建 App': 'Nuova app',
  '文件夹名称': 'Nome cartella',
  '创建': 'Crea',
  '还没有 App': 'Nessuna app',
  '点右上角 + 新建一个，或把游戏文件夹拖进窗口。':
    'Fai clic su + in alto a destra per crearne una, oppure trascina una cartella di gioco nella finestra.',
  '未分类': 'Non categorizzate',
  '拖到这里移出文件夹': 'Trascina qui per spostarla fuori dalla cartella',

  // —— Sidebar: riga intestazione cartella / azioni ——
  '展开': 'Espandi',
  '折叠': 'Comprimi',
  '{action}「{name}」；拖动标题行可排序；把 App 拖到这里分类':
    '{action} «{name}»; trascina l\'intestazione per riordinare; trascina qui le app per raggrupparle',
  '取消': 'Annulla',
  '删除': 'Elimina',
  '删除文件夹（里面的 App 回到未分类，App 本身不受影响）':
    'Elimina cartella (le app tornano in Non categorizzate, le app non vengono toccate)',
  '删除文件夹（会先确认；里面的 App 回到未分类）':
    'Elimina cartella (chiede conferma; le app tornano in Non categorizzate)',
  '重命名文件夹': 'Rinomina cartella',
  '调色：颜色与边框亮度': 'Colore: tinta e luminosità del bordo',

  // —— Sidebar: finestra colore ——
  '色相': 'Tinta',
  '透明度': 'Opacità',
  '透明度（文件夹边框不透明度）': 'Opacità (opacità del bordo della cartella)',
  '恢复默认': 'Ripristina predefiniti',

  // —— App: avvio non riuscito / lettura / trascinamento ——
  '启动失败': 'Avvio non riuscito',
  '正在读取 SDK…': "Lettura dell'SDK…",
  '松手就分析': 'Rilascia per analizzare',
  '文件夹或压缩包': 'Una cartella o un archivio',

  // —— PathLink: tooltip del percorso ——
  '在资源管理器里打开：{path}': 'Apri in Esplora file: {path}',
  '路径不存在，点一下试试：{path}': 'Percorso inesistente, fai clic per provare comunque: {path}',

  // —— Versione web (web-api.js) ——
  '选择文件夹路径（输入服务器上的绝对路径）':
    'Percorso della cartella (inserisci un percorso assoluto sul server)',
  '网页版无法直接打开服务器上的文件路径，请复制路径后手动访问。':
    'La versione web non può aprire direttamente i percorsi di file sul server: copia il percorso e aprilo manualmente.',
  '网页版无法打开服务器上的浏览器，请手动访问上面的地址。':
    "La versione web non può aprire un browser sul server: apri manualmente l'indirizzo qui sopra.",
  '网页版无法打开服务器上的终端窗口，请使用内置登录控制台。':
    'La versione web non può aprire una finestra di terminale sul server: usa la console di accesso integrata.',
  '网页版不支持自动更新，请更新服务器上的程序。':
    'La versione web non supporta gli aggiornamenti automatici: aggiorna il programma sul server.',
  '连接服务器失败：{message}': 'Connessione al server non riuscita: {message}',
  '未授权：请刷新页面重新登录': 'Non autorizzato: aggiorna la pagina e accedi di nuovo',
  '请求失败（HTTP {status}）': 'Richiesta non riuscita (HTTP {status})',
  '上传压缩包失败：{message}': "Caricamento dell'archivio non riuscito: {message}",
  '正在上传压缩包…': "Caricamento dell'archivio…",
  "选择服务器上的文件夹": "Scegli una cartella sul server",
  "上一级": "Cartella superiore",
  "选择当前文件夹": "Seleziona questa cartella",
  "没有子文件夹": "Nessuna sottocartella",
  "正在上传文件夹…": "Caricamento cartella…",
  "上传文件夹失败：{message}": "Impossibile caricare la cartella: {message}",
  '网页版不支持直接拖入文件夹，请压缩成支持的压缩包后再拖入。':
    'La versione web non accetta cartelle direttamente: comprimi la cartella in un archivio supportato e poi trascinalo qui.'
}
