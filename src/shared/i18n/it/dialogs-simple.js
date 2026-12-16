/**
 * Finestre piccole di conferma/gestione: BranchManageDialog / DeleteAppDialog /
 * ClearAchievementsDialog / ForgetDialog / AdoptOrphansDialog
 */
export default {
  // —— BranchManageDialog: stato del backend / branch locali ——
  '管理分支': 'Gestisci branch',
  '当前分支': 'Branch attuale',
  '后台': 'Backend',
  '仅本机': 'Solo locale',
  '本机记录': 'Record locale',
  '后台 BuildID {id}': 'BuildID del backend {id}',

  // —— BranchManageDialog: aggiunta/rimozione ed errori ——
  '新分支名': 'Nuovo nome branch',
  'default 不能作为分支': 'default non può essere usato come branch',
  '分支名，例如 qa / internal': 'Nome del branch, ad esempio qa / internal',
  '添加': 'Aggiungi',
  '删除': 'Elimina',
  '先切走当前分支，再删这条本机记录': 'Passa a un altro branch prima di eliminare questo record locale',
  '只删本机记录，不影响后台': 'Elimina solo il record locale, il backend non viene toccato',
  '这个分支已经在列表里了': "Questo branch è già nell'elenco",
  '还没有记录过分支': 'Nessun branch registrato',
  '设置还没加载好，稍后再试': 'Le Impostazioni non sono ancora caricate: riprova tra poco',
  '保存失败': 'Salvataggio non riuscito',
  '保存失败：{error}': 'Salvataggio non riuscito: {error}',
  '只管理本机记录；后台分支由 Steamworks 决定':
    'Gestisce solo i record locali; i branch del backend sono decisi da Steamworks',

  // —— DeleteAppDialog ——
  '删除 App「{name}」': "Elimina l'app «{name}»",
  '不可撤销。Steam 上已传的构建不受影响。':
    'Operazione irreversibile. Le build già caricate su Steam non vengono toccate.',
  '正在统计要删的东西…': 'Calcolo di ciò che verrà eliminato…',
  '一定会删': 'Verrà eliminata di sicuro',
  '构建脚本目录': 'Cartella degli script di build',
  '{n} 个文件 · {size}': '{n} file · {size}',
  '{n} 个 · {size}': '{n} file · {size}',
  '包含 app_{id}.vdf 和所有 depot 脚本。以后再想要这个版本，得重新建一遍。':
    'Contiene app_{id}.vdf e tutti gli script dei depot. Se in futuro ti serve di nuovo questa versione, dovrai ricrearla da zero.',
  '可选': 'Facoltativo',
  '内容目录': 'Cartella dei contenuti',
  '同时删除内容目录和项目文件夹': 'Elimina anche le cartelle dei contenuti e la cartella del progetto',
  '（游戏构建产物，删了要重新打包，确认不需要了再勾）':
    '(output della build del gioco: se lo elimini dovrai ripacchettizzare, selezionalo solo se sei sicuro di non averne più bisogno)',
  '不存在': 'Non esiste',
  '不在设置里的 buildsRoot 之内，为安全起见不会删':
    'Fuori dal buildsRoot delle Impostazioni: per sicurezza non verrà eliminata',
  '跳过（不在 buildsRoot 内）': 'Saltata (fuori da buildsRoot)',
  '没有可删的内容目录，所以这次只会删脚本。':
    'Nessuna cartella dei contenuti eliminabile: questa volta verranno eliminati solo gli script.',
  'Steam 后台的 App / Depot 不受影响': 'Le app e i depot del backend di Steam non vengono toccati',
  '取消': 'Annulla',
  '删除中…': 'Eliminazione…',
  '确认删除（{n}）': 'Conferma eliminazione ({n})',

  // —— ClearAchievementsDialog ——
  '清空成就': 'Azzera obiettivi',
  '让本机 Steam 客户端执行 reset_all_stats，把当前登录账号在这个 App 下的成就和统计一起重置。':
    "Fa eseguire reset_all_stats al client Steam locale per azzerare insieme obiettivi e statistiche dell'account attualmente connesso per questa app.",
  '不联网，也不需要 Web API 密钥。': 'Non richiede rete né chiave Web API.',
  '已清空 {name} 的 Steam 成就': 'Obiettivi Steam azzerati per {name}',
  '清的是本机 Steam 客户端当前登录的账号。Steam 里的显示可能慢一步 —— 重启游戏或等一会儿再看。':
    "Vengono azzerati gli obiettivi dell'account attualmente connesso al client Steam locale. Steam potrebbe mostrare la modifica con un po' di ritardo: riavvia il gioco o controlla tra qualche momento.",
  /* Il testo originale contiene <strong>: si spezza in tre parti */
  '清的是': 'Azzera gli obiettivi ',
  '本机 Steam 客户端当前登录的账号': "dell'account attualmente connesso al client Steam locale",
  '的成就。': '.',
  '工具不需要密码，也不会上传任何东西。': 'Il tool non richiede password e non carica nulla.',
  '再点一次下面那个红色按钮才会真的清空。关掉窗口就取消。':
    'Fai clic di nuovo sul pulsante rosso qui sotto per azzerare davvero. Chiudendo la finestra si annulla.',
  '正在调用 Steam 控制台… 期间会短暂把 Steam 切到前台，清完自动切回来。':
    'Chiamata alla console di Steam… Steam passa brevemente in primo piano e torna indietro appena finito.',
  '如果 Steam 弹出了别的窗口，可能会失败，重试一次即可。':
    "Se Steam apre un'altra finestra potrebbe non riuscire: basta riprovare una volta.",
  '重试': 'Riprova',
  '确认清空（{n}）': 'Conferma azzeramento ({n})',
  '清空全部成就': 'Azzera tutti gli obiettivi',

  // —— ForgetDialog ——
  '删除登录凭证': "Elimina credenziali",
  '删除这台机器上保存的 Steam 登录凭证，之后构建需要重新登录。':
    'Elimina le credenziali di accesso a Steam salvate su questa macchina; la prossima build richiederà di accedere di nuovo.',
  '会处理这些：': 'Verranno rimossi i seguenti elementi:',
  '正在检查…': 'Controllo…',
  '再点一次下面那个红色按钮才会真的删除。关掉窗口就取消。':
    'Fai clic di nuovo sul pulsante rosso qui sotto per eliminare davvero. Chiudendo la finestra si annulla.',
  '已删除 {n} 项登录信息': 'Eliminato {n} dato di accesso|Eliminati {n} dati di accesso',

  // —— AdoptOrphansDialog ——
  '把游离的 vdf 收进一个 App': "Raccogli i vdf orfani in un'app",
  'App 名字（新文件夹的名字）': "Nome dell'app (nome della nuova cartella)",
  '例如 MyGame': 'Esempio: MyGame',
  '会被搬走的文件': 'File che verranno spostati',
  '只搬文件，不动磁盘上的游戏内容': 'Sposta solo i file, senza toccare il contenuto di gioco su disco',
  '搬运中…': 'Spostamento…',
  '收拢': 'Raccogli',

  // —— Comune: chiudi con doppio clic sullo spazio vuoto ——
  '再点一次空白处关闭窗口': 'Fai clic di nuovo sullo spazio vuoto per chiudere la finestra'
}
