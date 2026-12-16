/**
 * Livello SDK nel processo main: src/main/sdk.js, src/main/store.js
 */
export default {
  // --- Problemi da sistemare (sdk.js collectProblems) ---
  'app vdf 里没有 AppID': "Nessun AppID nell'app vdf",
  'app vdf 和 depot 脚本里都没有 ContentRoot': "Nessun ContentRoot nell'app vdf né negli script dei depot",
  '项目文件夹不存在：{path}': 'La cartella del progetto non esiste: {path}',
  'Depot {a} 和 {b} 的内容目录是同一个：{root}':
    'I depot {a} e {b} usano la stessa cartella dei contenuti: {root}',
  'Depot {outer} 的内容目录 {outerRoot} 套着 Depot {inner} 的 {innerRoot} —— 构建时会把对方的文件一起传上去':
    "La cartella dei contenuti {outerRoot} del depot {outer} contiene quella del depot {inner} ({innerRoot}): durante la build verrebbero caricati anche i file dell'altro",
  'Depot {id} 上传的是 {root}，不在项目文件夹 {base} 里':
    'Il depot {id} carica {root}, che non è nella cartella del progetto {base}',
  'app vdf 花括号不配对：{open} 个 { / {close} 个 }':
    "Parentesi graffe non bilanciate nell'app vdf: {open} { / {close} }",
  'Depot {id} 引用的脚本不存在：{file}': 'Lo script a cui fa riferimento il depot {id} non esiste: {file}',
  'DepotID 不一致：app 写 {app}，{file} 写 {depot}':
    "DepotID non corrispondente: l'app usa {app}, {file} usa {depot}",
  '{file} 缺少 FileMapping 块': '{file} non ha un blocco FileMapping',
  '{file}：还有 {n} 个疑似调试文件会被上传':
    '{file}: verrà caricato anche {n} file di debug sospetto|{file}: verranno caricati anche {n} file di debug sospetti',

  // --- sdk.js: scansione / raccolta / lettura ---
  '未知': 'Sconosciuto',
  '找不到目录 {dir}': 'Cartella non trovata: {dir}',
  '目录 {dir} 里没有 app_*.vdf': 'Nessun app_*.vdf nella cartella {dir}',
  '读取失败 {path}': 'Lettura non riuscita: {path}',
  'scripts 目录不存在：{path}': 'La cartella scripts non esiste: {path}',
  'scripts 根目录下没有游离的 vdf 文件': 'Nessun file vdf orfano nella radice di scripts',
  '已经存在同名的 App：{name}': "Esiste già un'app con lo stesso nome: {name}",
  '根目录下有 {n} 个 app_*.vdf，一次只能收一个（先手动挑一个）':
    "Nella radice c'è {n} file app_*.vdf: se ne può raccogliere uno alla volta (scegline prima uno a mano)|Nella radice ci sono {n} file app_*.vdf: se ne può raccogliere uno alla volta (scegline prima uno a mano)",
  '没有可收拢的文件': 'Nessun file da raccogliere',
  '建目录失败：{message}': 'Creazione della cartella non riuscita: {message}',
  '搬文件失败：{message}': 'Spostamento dei file non riuscito: {message}',
  '文件已搬好，但 app vdf 里的引用没改成功：{message}':
    "File spostati, ma i riferimenti nell'app vdf non sono stati aggiornati: {message}",
  '拒绝访问 scripts 之外的路径：{path}': 'Accesso negato a un percorso fuori da scripts: {path}',
  '项目文件夹是空的': 'La cartella del progetto è vuota',

  // --- sdk.js: aggiunta/modifica/rimozione depot ---
  '找不到 depot 脚本 {file}': 'Script del depot non trovato: {file}',
  '{file} 不存在': '{file} non esiste',
  'DepotID 必须是数字': 'Il DepotID deve essere un numero',
  'app 脚本里找不到 depot 映射行，文件已改名但引用没更新':
    "Riga di mappatura del depot non trovata nello script dell'app: il file è stato rinominato ma il riferimento non è stato aggiornato",
  'Depot {id} 已经在这个 App 里了': 'Il depot {id} è già in questa app',
  '这个 App 已经有 {platform} 的 Depot 了': 'Questa app ha già un depot {platform}',
  '文件已存在：{file}': 'Il file esiste già: {file}',
  'app 脚本里找不到 Depots 块，已回滚':
    "Blocco Depots non trovato nello script dell'app: operazione annullata",
  '找不到 depot {file}': 'Depot non trovato: {file}',
  'app 脚本里找不到这行 depot 映射': "Riga di mappatura del depot non trovata nello script dell'app",

  // --- sdk.js: validazione nome app / creazione / rinomina / eliminazione ---
  '名字不能为空': 'Il nome non può essere vuoto',
  '名字不能以下划线开头（_ 开头的目录会被扫描跳过）':
    'Il nome non può iniziare con un trattino basso (le cartelle che iniziano con _ vengono saltate dalla scansione)',
  '名字里不能有 \\ / : * ? " < > | 这几个字符':
    'Il nome non può contenere i caratteri \\ / : * ? " < > |',
  '名字里不能有控制字符': 'Il nome non può contenere caratteri di controllo',
  '名字里只能用字母、数字、下划线、点、横线、空格、括号或中文':
    'Nel nome sono ammessi solo lettere, cifre, trattini bassi, punti, trattini, spazi, parentesi o caratteri cinesi',
  '名字不合法': 'Nome non valido',
  '名字太长了（最多 64 字）': 'Nome troppo lungo (massimo 64 caratteri)',
  '找不到 {name}': '{name} non trovato',
  '重命名失败：{message}': 'Rinomina non riuscita: {message}',
  'AppID 必须是数字': "L'AppID deve essere un numero",
  'DepotID 重复：{id}': 'DepotID duplicato: {id}',
  '同一个 App 里 {platform} 只能有一个 Depot': 'In una stessa app può esserci un solo depot {platform}',
  '创建失败：{message}': 'Creazione non riuscita: {message}',
  '这个 depot 没有设置内容目录': 'Questo depot non ha una cartella dei contenuti impostata',
  '删除脚本目录失败：{message}': 'Eliminazione della cartella degli script non riuscita: {message}',

  // --- sdk.js: cronologia build / log ---
  '…（仅显示最后 {kb} KB）…': '…(vengono mostrati solo gli ultimi {kb} KB)…',
  '读取日志失败：{message}': 'Lettura del log non riuscita: {message}',

  // --- store.js ---
  'DepotID 不能为空': 'Il DepotID non può essere vuoto',
  '缺少 App 名或问题内容': "Manca il nome dell'app o il testo del problema",
  '系统不支持安全存储（safeStorage 不可用），密码不会被保存':
    "Il sistema non supporta l'archiviazione sicura (safeStorage non disponibile): la password non verrà salvata",
  '系统不支持安全存储（safeStorage 不可用），密钥不会被保存':
    "Il sistema non supporta l'archiviazione sicura (safeStorage non disponibile): la chiave non verrà salvata",
  'Web API 密钥应该是 32 位十六进制字符': 'La chiave Web API deve essere composta da 32 caratteri esadecimali'
}
