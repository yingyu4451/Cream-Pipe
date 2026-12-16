/**
 * Processo main: verifiche / accesso / salvataggio su disco: preflight.js / login.js / dropzone.js / vdf-edit.js / vdf.js
 */
export default {
  // --- preflight.js: titoli / testi / suggerimenti della verifica file ---
  '…还有 {n} 个': '…e {n} in più',
  '这个 Depot 没有内容目录': 'Questo depot non ha una cartella dei contenuti',
  '配置里写的内容目录不存在：{path}': 'La cartella dei contenuti indicata nella configurazione non esiste: {path}',
  '(空)': '(vuoto)',
  '把游戏构建输出到这个目录，或者在「编辑」里改成现有目录。没有内容目录就没法检查文件，也没法上传。':
    'Compila il gioco in questa cartella oppure, in «Modifica», indica una cartella esistente. Senza una cartella dei contenuti non si possono verificare i file né caricarli.',
  '文件名里有 Windows 不允许的字符': 'I nomi dei file contengono caratteri non consentiti da Windows',
  '文件名不能带 < > : " | ? *，Steam 打包会直接失败。改名后重新检查；不想改名就把这些文件加到 Depot 的排除规则里。':
    "I nomi dei file non possono contenere < > : \" | ? *: l'impacchettamento per Steam fallirebbe subito. Rinominali e ripeti la verifica; se non vuoi rinominarli, aggiungili alle regole di esclusione del depot.",
  '文件路径太长（超过 {max} 个字符）': 'Percorso del file troppo lungo (oltre {max} caratteri)',
  '{n} 字符：{path}': '{n} carattere: {path}|{n} caratteri: {path}',
  '超过 {max} 个字符，玩家在 Windows 上解压会失败。把目录层级缩短一层，或者换个更浅的目录。':
    'Oltre {max} caratteri: i giocatori su Windows non riusciranno a estrarre i file. Riduci di un livello la profondità delle cartelle o spostali in una cartella meno profonda.',
  '单个文件/文件夹名太长（超过 {max} 个字符）': 'Nome di file o cartella troppo lungo (oltre {max} caratteri)',
  '改短这个名字后重新检查。': 'Accorcia questo nome e ripeti la verifica.',
  '有文件只是大小写不同': 'Alcuni file differiscono solo per maiuscole e minuscole',
  'Steam 区分大小写，但玩家在 Windows 上下载会撞成同一个文件，只剩一个。删掉或改名其中一个。':
    'Steam distingue maiuscole e minuscole, ma su Windows i file finiscono sullo stesso nome e ne resta solo uno. Elimina o rinomina uno dei due.',
  '有快捷方式式的文件（符号链接）': 'Alcuni file sono collegamenti simbolici',
  'Steam 上传时不保留符号链接，玩家下载到的可能是坏的或空文件。建议删掉或换成真实文件（macOS .app 里的符号链接属正常结构，已自动忽略）。':
    'Steam non conserva i collegamenti simbolici durante il caricamento: i giocatori potrebbero scaricare file vuoti o non funzionanti. Conviene eliminarli o sostituirli con file reali (i collegamenti simbolici dentro un .app di macOS sono struttura normale e vengono già ignorati).',
  '有 macOS 自动生成的垃圾文件': 'Ci sono file spazzatura generati da macOS',
  '{n} 个，例如：{list}': '{n} trovato, ad esempio: {list}|{n} trovati, ad esempio: {list}',
  '像 .DS_Store、._xxx、__MACOSX 这些是 macOS 顺手生成的，不属于游戏文件。在 Depot 的排除规则里加上 .DS_Store / ._* / __MACOSX 就能挡掉。':
    'File come .DS_Store, ._xxx e __MACOSX sono generati da macOS e non fanno parte del gioco. Aggiungi .DS_Store / ._* / __MACOSX alle regole di esclusione del depot per tenerli fuori.',
  'macOS 程序包不完整（找不到可执行文件）': 'Bundle macOS incompleto (eseguibile non trovato)',
  '{path}（{n} 个文件，没有 Contents/MacOS 可执行文件）':
    '{path} ({n} file, senza eseguibile Contents/MacOS)',
  '确认这两个 .app 是完整的 macOS 程序，或者从 Depot 里去把它们排除掉。':
    'Assicurati che questi due bundle .app siano applicazioni macOS complete, oppure escludili dal depot.',
  'macOS 程序包会按目录结构上传': 'I bundle macOS vengono caricati con la loro struttura di cartelle',
  '{name}（{n} 个文件{sym}）': '{name} ({n} file{sym})',
  '，含 {n} 个符号链接': ', incluso {n} collegamento simbolico|, inclusi {n} collegamenti simbolici',
  'App 的启动方式在 Steamworks 后台的「安装 → 启动选项」里指定（可写 Game.app/Contents/MacOS/Game）；现在的 SteamPipe 直接认 .app 目录，不需要再用 ContentPrep（Valve 已标记为废弃）。':
    "Il metodo di avvio dell'app si specifica nel backend di Steamworks in «Installazione → Opzioni di avvio» (puoi indicare Game.app/Contents/MacOS/Game); ormai SteamPipe riconosce direttamente le cartelle .app, quindi ContentPrep (deprecato da Valve) non serve più.",
  '有不会被上传的空目录': 'Ci sono cartelle vuote che non verranno caricate',
  '{n} 个：{list}': '{n} cartella: {list}|{n} cartelle: {list}',
  'Steam 只上传文件，空目录不会出现在玩家那边。这条只是说明，不影响上传，可以忽略。':
    "Steam carica solo file: le cartelle vuote non arrivano ai giocatori. Questa è solo un'informazione, non blocca il caricamento e puoi ignorarla.",
  '这个 Depot 的脚本文件不存在': 'Il file di script di questo depot non esiste',
  'app 的 vdf 里引用了这个 depot 脚本，但 scripts 目录里没有它。补上脚本，或者从 app vdf 里删掉这一行。':
    "L'app vdf fa riferimento a questo script di depot, ma nella cartella scripts non c'è. Rimetti lo script oppure elimina questa riga dall'app vdf.",
  '找不到 Depot {id}': 'Depot {id} non trovato',
  // Separatore di elenco: in italiano la virgola
  '、': ', ',

  // --- dropzone.js: trascinamento zip / cartelle ---
  '根下有 .app bundle': 'bundle .app nella radice',
  '有 UnityPlayer 的 .dylib': 'file .dylib di UnityPlayer',
  '有 UnityPlayer.so': 'UnityPlayer.so',
  '有可执行的 {name}': 'eseguibile {name}',
  '有 UnityPlayer.dll': 'UnityPlayer.dll',
  '有 {name}': '{name}',
  '有 *_Data 目录': 'cartella *_Data',
  'Unity 构建（*_Data 目录）': 'Build Unity (cartella *_Data)',
  '{n} 个 .app bundle': '{n} bundle .app',
  '文件夹名里有「{name}」': 'nome della cartella «{name}»',
  '不支持的压缩格式：{ext}': 'Formato di archivio non supportato: {ext}',
  'RAR 解压组件不可用': 'Componente di estrazione RAR non disponibile',
  '压缩包里的文件太多，无法导入': "L'archivio contiene troppi file e non può essere importato",
  '解压超时': "Timeout dell'estrazione",
  '正在解压…': 'Estrazione…',
  '解压失败': 'Estrazione non riuscita',
  '没拿到路径': 'Percorso non ricevuto',
  '找不到：{path}': 'Non trovato: {path}',
  '读不了：{message}': 'Impossibile leggere: {message}',
  '正在统计文件…': 'Conteggio dei file…',
  '只能拖文件夹或者压缩包': 'Puoi trascinare solo una cartella o un archivio',
  '{name} 不是压缩包。拖文件夹，或者支持的压缩包。':
    '{name} non è un archivio. Trascina una cartella o un archivio supportato.',
  '解压失败：{message}': 'Estrazione non riuscita: {message}',
  '没拿到要放进去的项目平台目录 —— 先在界面上选一个项目文件夹':
    "Cartella della piattaforma di destinazione mancante: seleziona prima una cartella del progetto nell'interfaccia",
  '系统 + 架构组合出来是 {os}，和选的 {platform} 不一致':
    'La combinazione sistema operativo + architettura dà {os}, che non coincide con la piattaforma selezionata {platform}',
  '找不到要导入的文件夹：{path}': 'Cartella da importare non trovata: {path}',
  '新建 Depot 失败': 'Creazione del depot non riuscita',
  '更新 Depot 内容目录失败': 'Aggiornamento della cartella dei contenuti del depot non riuscito',
  '这个 App 还没有项目文件夹，先在「编辑」里设置再导入':
    'Questa app non ha ancora una cartella del progetto: impostala in «Modifica» prima di importare',
  '项目文件夹是整个磁盘的根目录，拒绝清空：{path}':
    "La cartella del progetto è la radice di un'intera unità: svuotamento rifiutato: {path}",
  '只能导入到项目文件夹下的平台子目录，拒绝清空：{path}':
    'Si può importare solo in una sottocartella di piattaforma dentro la cartella del progetto: svuotamento rifiutato: {path}',
  '不能清空整个磁盘：{path}': "Impossibile svuotare un'intera unità: {path}",
  '不能清空构建根目录：{path}': 'Impossibile svuotare la radice delle build: {path}',
  '源文件夹包含了目标内容目录，不能先清空再导入：{src} → {dest}':
    'La cartella di origine contiene quella dei contenuti di destinazione: impossibile svuotarla prima di importare: {src} → {dest}',
  '要导入的文件夹是空的，没有清空目标目录':
    'La cartella da importare è vuota: la cartella di destinazione non è stata svuotata',
  '读不了要导入的文件夹：{message}': 'Impossibile leggere la cartella da importare: {message}',
  '目标内容目录不可用：{message}': 'La cartella dei contenuti di destinazione non è utilizzabile: {message}',
  '准备导入暂存目录失败：{message}': 'Preparazione della cartella temporanea di importazione non riuscita: {message}',
  '清空内容目录失败：{message}（可能有文件被占用，关掉占用它的程序再试）':
    'Svuotamento della cartella dei contenuti non riuscito: {message} (forse un file è in uso: chiudi il programma che lo occupa e riprova)',
  '复制失败：{message}（旧文件已清空，重新导入一次即可）':
    "Copia non riuscita: {message} (i vecchi file sono stati rimossi: basta ripetere l'importazione)",

  // --- vdf-edit.js: lingua di ripiego del depot ---
  '所有语言': 'Tutte le lingue',

  // --- vdf-edit.js: etichette architettura ---
  '64 位': '64 bit',
  '32 位': '32 bit'
}
