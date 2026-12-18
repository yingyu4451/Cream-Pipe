/**
 * Finestre grandi: EditDrawer.vue / NewAppWizard.vue / DropDialog.vue
 */
export default {
  // —— EditDrawer / NewAppWizard: righe app, nome e descrizione ——
  'App 名字': "Nome dell'app",
  '描述': 'Descrizione',
  '项目文件夹': 'Cartella del progetto',
  '构建输出目录': 'Cartella di output della build',
  '未设置': 'Non impostato',
  '空': 'Vuoto',
  '默认': 'Predefinito',
  '修改': 'Cambia',
  '改名': 'Rinomina',
  '改名中…': 'Rinomina in corso…',
  '确定': 'Conferma',
  '名字没变': 'Il nome non è cambiato',
  'AppID 不能空': "L'AppID non può essere vuoto",
  '构建输出目录不能为空 —— 日志和构建缓存都放这儿':
    'La cartella di output della build non può essere vuota: log e cache della build stanno qui',
  'Steamworks 给这个 App 的唯一数字 ID；上传和读取后台都靠它':
    "ID numerico univoco assegnato da Steamworks a questa app; serve per il caricamento e per leggere il backend",
  '构建描述，写在 app vdf 的 Desc 字段里，用来区分不同构建':
    "Descrizione della build, scritta nel campo Desc dell'app vdf per distinguere le diverse build",
  '项目文件夹：这个 App 各平台内容目录的父目录，Depot 默认放在它的平台子目录下':
    'Cartella del progetto: la cartella padre delle cartelle dei contenuti per piattaforma di questa app; ogni depot finisce di default nella sottocartella della sua piattaforma',
  '构建输出目录：存放构建日志和分块缓存；每个 App 独立目录':
    'Cartella di output della build: contiene i log di build e la cache dei blocchi; ogni app ha la sua cartella',
  'App 名字：scripts 下的文件夹名，改名会连同文件夹一起重命名':
    "Nome dell'app: il nome della cartella in scripts; rinominarlo rinomina anche la cartella",

  // Nota rinomina: il percorso è in font-mono, quindi il testo è spezzato in più pezzi
  '会把': 'Questo rinomina',
  '整个文件夹改成': "e trasforma l'intera cartella in",
  '，脚本文件跟着重命名。内容目录': ', e anche i file di script vengono rinominati. La cartella dei contenuti',
  '不动': " resta invariata",
  '。': '.',

  // —— EditDrawer: avvisi ignorati ——
  '已忽略的提示': 'Avvisi ignorati',
  '{n} 条': '{n} avviso|{n} avvisi',
  '永久忽略': 'Ignorato per sempre',
  '本次忽略': 'Ignorato in questa sessione',
  '恢复之后会重新出现在 App 头上的待处理里':
    "Dopo il ripristino ricompare in «Richiede attenzione» in cima all'app",
  '恢复提示': 'Ripristina',

  // —— EditDrawer: script / eliminazione ——
  '用系统编辑器打开': "Apri con l'editor di sistema",
  '删除APP': 'Elimina app',
  '编辑 App': 'Modifica app',
  '编辑 Depot {id}': 'Modifica depot {id}',

  // —— EditDrawer: modulo depot ——
  '平台': 'Piattaforma',
  '内容目录': 'Cartella dei contenuti',
  '改 DepotID 或平台会自动重命名脚本文件，并同步 app 脚本里的引用。':
    "Cambiando il DepotID o la piattaforma, i file di script vengono rinominati automaticamente e i riferimenti nello script dell'app vengono aggiornati.",
  'FileExclusion（{n} 条）': 'FileExclusion ({n} regola)|FileExclusion ({n} regole)',
  '没有任何排除规则 —— 内容目录里的日志、符号文件都会被传上去。':
    'Nessuna regola di esclusione: i log e i file dei simboli nella cartella dei contenuti verranno caricati anche loro.',
  '加一条，例如 *.pdb 或 logs\\*': 'Aggiungine una, ad esempio *.pdb o logs\\*',
  '这条规则已经有了': 'Questa regola esiste già',
  '这条已经有了': 'Questa voce esiste già',
  '添加': 'Aggiungi',
  'FileProperties / userconfig（{n} 条）':
    'FileProperties / userconfig ({n} voce)|FileProperties / userconfig ({n} voci)',
  '玩家运行时会改的文件：Steam 首次安装时放一份，之后升级不再覆盖':
    "File che il gioco modifica durante l'esecuzione: Steam ne mette una copia alla prima installazione e non li sovrascrive più negli aggiornamenti",
  '保护存档': 'Protegge i salvataggi',
  '没有标记为玩家数据的文件 —— 玩家存档在升级时会被覆盖掉。':
    'Nessun file contrassegnato come dati utente: i salvataggi dei giocatori verranno sovrascritti dagli aggiornamenti.',
  '相对内容目录，例如 MyGame_Data/Progress': 'Relativo alla cartella dei contenuti, ad esempio MyGame_Data/Progress',
  '确认删除 Depot（{n}）': 'Conferma eliminazione del depot ({n})',
  '删除depot': 'Elimina depot',
  '会删掉文件 {file}，并从 app 脚本里移除引用。':
    "Eliminerà il file {file} e rimuoverà il riferimento dallo script dell'app.",
  'Steam 上已经传过的 depot 不受影响。5 秒内再点一次才真删。':
    'I depot già caricati su Steam non vengono toccati. Fai clic di nuovo entro 5 secondi per eliminare davvero.',

  // —— DropDialog: lettura file / risultato analisi ——
  '文件导入': 'Importa file',
  '已等 {n} 秒': '{n} secondo trascorso|{n} secondi trascorsi',
  '正在读 {name}…': 'Lettura di {name}…',
  '正在读…': 'Lettura…',
  '{n} 个文件': '{n} file',
  '解压后的内容': 'il contenuto estratto',
  '这个文件夹': 'questa cartella',
  '（项目文件夹还没设置）': '(cartella del progetto non impostata)',
  '把{what}复制进 {dest}，并把后台 Depot {id} 的内容目录指到这里':
    'Copia {what} in {dest} e imposta qui la cartella dei contenuti del depot {id} del backend',
  '把{what}复制进 {dest}，并作为新 Depot {id} 的内容目录':
    'Copia {what} in {dest} come cartella dei contenuti del nuovo depot {id}',
  '把{what}复制进 {dest}，并把 {platform} Depot {id} 的内容目录指到这里':
    'Copia {what} in {dest} e imposta qui la cartella dei contenuti del depot {platform} {id}',
  '压缩包会先在这里解开再数一遍。包大的话要等几分钟 —— 别关窗口，也别再拖一次。':
    "L'archivio viene prima estratto qui e poi contato. Se è grande può volerci qualche minuto: non chiudere la finestra e non trascinarlo di nuovo.",
  '同时在读取后台 Depot…': 'Lettura dei depot del backend in parallelo…',
  '平台没认出来': 'Piattaforma non riconosciuta',
  '压缩包': 'Archivio',
  '名字里的 AppID {id}': 'AppID {id} nel nome',
  '判断依据：{why}': 'Rilevato da: {why}',
  '特征：{list}': 'Indizi: {list}',
  '文件太多，只统计了前 3 万个。': 'Troppi file: sono stati contati solo i primi 30.000.',

  // —— DropDialog: scelta del depot ——
  '文件已经读完，后台 Depot 还在读取…列表稍后会自动补全。':
    "File letti; i depot del backend sono ancora in caricamento… l'elenco si completerà automaticamente.",
  '导入哪个 Depot': 'In quale depot importare',
  '平台一致': 'Piattaforma corrispondente',
  '（没有内容目录）': '(nessuna cartella dei contenuti)',
  '未在本地配置': 'Non configurato in locale',
  '新建一个 Depot': 'Crea un nuovo depot',
  '（这个 App 还没有 Depot）': '(questa app non ha ancora depot)',
  '没读到后台：{error}': 'Lettura del backend non riuscita: {error}',
  '重试': 'Riprova',
  '后台的 Depot 本地都配齐了{app}。': 'Tutti i depot del backend sono già configurati in locale{app}.',
  '（{name}）': ' ({name})',
  '·已占用': '· In uso',
  'Depot 名称': 'Nome del depot',
  '内容会复制到': 'I contenuti verranno copiati in',
  '导入前会先清空这个目录里的旧文件。':
    "Prima dell'importazione i vecchi file in questa cartella verranno rimossi.",
  '＋ 脚本 {file}': '+ Script {file}',
  '处理中…': 'Elaborazione…',
  '同步并导入': 'Sincronizza e importa',
  '复制并导入': 'Copia e importa',
  '新建并导入': 'Crea e importa',

  // —— NewAppWizard: campi in alto e app conosciute ——
  '<App名>': '<Nome app>',
  '（未填）': '(non impostato)',
  '↑↓ 选择，Enter 填入': '↑↓ per scegliere, Invio per inserire',
  '（没有名字）': '(senza nome)',
  '本地已有': 'Già presente in locale',
  '本地已有，不能再创建': 'Già presente in locale, non è possibile crearla di nuovo',
  '读后台 Depot': 'Leggi i depot dal backend',
  '新建 App': 'Nuova app',
  '例如 MyGame': 'Esempio: MyGame',
  '例如 1234560；输入可搜索已知 App': 'Esempio: 1234560; digita per cercare tra le app conosciute',
  '展开已知 App 列表': "Mostra l'elenco delle app conosciute",
  '已知 App': 'App conosciute',
  '没有匹配的 App —— 可以继续手填 AppID': "Nessuna app corrispondente: puoi comunque inserire l'AppID a mano",
  'AppID {id} 已经被本地 App「{names}」用了 —— 再建一个就是两个本地 App 指着同一个 Steam App，构建会传到同一处。':
    "L'AppID {id} è già usato dall'app locale «{names}»: crearne un'altra significherebbe due app locali che puntano alla stessa app Steam e le build finirebbero nello stesso posto.",
  '改用它': 'Usa quella',
  '去设置里配': 'Configura nelle Impostazioni',
  '用 steamcmd 再试一次': 'Riprova con steamcmd',

  // —— NewAppWizard: tabella piattaforme ——
  '平台 ↑↓': 'Piattaforma ↑↓',
  '拖动排序：从上到下就是 DepotID +1、+2… 的顺序':
    "Trascina per riordinare: dall'alto in basso si assegna l'ordine DepotID +1, +2…",
  '例如 MyGame 正式版': 'Esempio: MyGame versione finale',

  // —— NewAppWizard: descrizione / cosa verrà creato ——
  '脚本': 'Script',
  '展开': 'Espandi',
  '收起': 'Comprimi',
  'DepotID 有重复 —— 同一个 App 下每个 DepotID 必须不一样。':
    'DepotID duplicati: nella stessa app ogni depot deve avere un DepotID diverso.',
  '创建中…': 'Creazione…',
  '创建（{n} 个 Depot）': 'Crea ({n} depot)',

  // —— Pulsanti comuni ——
  '取消': 'Annulla',
  '保存': 'Salva',
  '保存中…': 'Salvataggio…',
  '添加 FileExclusion 阻挡示例': 'Aggiungi regole di esempio di FileExclusion',
  '示例规则': 'Regole di esempio'
}
