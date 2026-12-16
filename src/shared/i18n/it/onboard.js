/**
 * Guida iniziale: OnboardGuide.vue (benvenuto → percorso SDK → accesso account Steam)
 */
export default {
  // —— Nomi dei passaggi e pulsanti comuni ——
  '欢迎': 'Benvenuto',
  'SDK 路径': 'Percorso SDK',
  'SteamSDK 路径': 'Percorso SteamSDK',
  '登录 Steam 账号': "Accedi all'account Steam",
  '下一步': 'Avanti',
  '正在验证…': 'Verifica in corso…',
  '验证通过': 'Verifica superata',
  '完成': 'Fine',
  '上一步': 'Indietro',
  '跳过': 'Salta',
  '跳过教程': 'Salta il tutorial',
  '新手教程': 'Avvio rapido',

  // —— Pagina di benvenuto ——
  '一份 SDK 管所有 App / Depot / 版本，不用给每个版本复制一份 SDK。':
    "Un solo SDK per tutte le app, i depot e le build: non serve copiare l'SDK per ogni versione.",
  '告诉它你的': 'Indica il tuo',
  'SteamSDK 在哪': 'percorso di SteamSDK',
  '，它就能读到你配好的 App 和 Depot': ', e potrà leggere le app e i depot che hai già configurato',
  '填一次': 'Inserisci una volta',
  'Steam 账号': "l'account Steam",
  '，之后检查配置、空跑、正式上传都在界面里点':
    ", poi la verifica della configurazione, l'esecuzione di prova e il caricamento reale si avviano con un clic dall'interfaccia",
  '一个 App 一个项目文件夹，下面按平台挂 Depot ——':
    "Un'app, una cartella del progetto, con sotto i depot per piattaforma —",
  '一次构建全平台一起传': 'una build carica tutte le piattaforme insieme',

  // —— Passaggio 1: percorso SDK ——
  '重新扫一遍常见位置': 'Riscansiona le posizioni comuni',
  '正在找…': 'Ricerca…',
  '重新识别': 'Riscansiona',
  '自动找到的': 'Trovato automaticamente',
  '✓ 用的是这个': '✓ In uso',
  '有 steamcmd': 'steamcmd presente',
  '缺 steamcmd': 'steamcmd mancante',
  '手动指定': 'Indica manualmente',
  '选择…': 'Scegli…',
  '打开 Steamworks 官方下载页。要登录有该 App 权限的 Steamworks 账号，没有匿名直链':
    'Apre la pagina di download ufficiale di Steamworks. Serve accedere con un account Steamworks che abbia accesso a questa app; non esiste un link diretto anonimo',
  '下载 Steamworks SDK': 'Scarica Steamworks SDK',

  // —— Passaggio 2: accesso all'account Steam ——
  '已完成登录': 'Accesso già effettuato',
  'steamcmd 里存着这个账号的登录令牌，构建不用再输密码。直接点「完成」就行。':
    "steamcmd ha già un token di accesso per questo account, quindi le build non chiederanno più la password. Fai clic direttamente su «Fine».",
  '正在看这台机器登录过没有…': "Controllo se questa macchina ha già effettuato l'accesso…",
  'steamcmd 要用它上传构建，也用来读你后台配好的 Depot 列表。':
    "steamcmd lo usa per caricare le build e anche per leggere l'elenco dei depot configurati nel backend.",
  '不需要 Steamworks 管理员。': 'Non serve un amministratore Steamworks.',
  '账号名（不是邮箱）': "Nome account (non l'email)",
  '例如 my_steam_login': 'Esempio: my_steam_login',
  '密码': 'Password',
  '留空就先不存': 'Lascia vuoto per non salvarla ora',
  '密码用 Windows DPAPI 加密后存在本机，只有当前 Windows 用户能解 —— 不进命令行参数、不写进任何日志。不存也行，每次构建会问你要。':
    "La password viene cifrata con Windows DPAPI e salvata su questa macchina; solo l'utente Windows attuale può decifrarla: non finisce negli argomenti della riga di comando né in alcun log. Puoi anche non salvarla: ogni build te la chiederà.",

  // —— Righe di stato dell'accesso ——
  '检查失败：{error}': 'Controllo non riuscito: {error}',
  '已登录{who} —— steamcmd 记住了，以后构建不用再输密码':
    'Accesso effettuato{who}: steamcmd tiene il ricordo e le prossime build non chiederanno più la password',
  '已保存密码，构建时会自动填': 'Password salvata: verrà inserita automaticamente durante le build',
  '还没检测到登录凭据': 'Nessuna credenziale di accesso rilevata',
  '等你在手机上点确认 —— 打开 Steam App，点「确认登录」':
    "In attesa della tua conferma sul telefono: apri l'app Steam e tocca «Conferma accesso»",
  '正在用你填的账号登录 steamcmd，第一次要十几秒…':
    "Accesso a steamcmd con l'account che hai inserito: la prima volta ci vogliono una quindicina di secondi…",
  '正在验证登录状态…': 'Verifica dello stato di accesso…',
  '等太久了 —— 网络慢，或者手机那边一直没确认。可以点「跳过」，构建时再试':
    'Ci sta mettendo troppo: la rete è lenta oppure la conferma sul telefono non è mai arrivata. Puoi fare clic su «Salta» e riprovare al momento della build',
  '账号密码没问题 —— steamcmd 已经登录并记住了（{account}）':
    "Account e password corretti: steamcmd ha effettuato l'accesso e lo ricorda ({account})",
  'steamcmd 用它以前缓存的令牌登录成功了（{account}）。你这次填的密码没被校验 —— 想真的验一次，先去设置里「删除登录凭证」':
    "steamcmd ha effettuato l'accesso con un token memorizzato in precedenza ({account}). La password che hai inserito non è stata verificata: per provarla davvero, vai prima nelle Impostazioni e fai clic su «Elimina credenziali di accesso»",
  'Steam 说密码不对（Invalid Password）。检查一下大小写，账号名不是邮箱':
    "Steam dice che la password non è corretta (Invalid Password). Controlla maiuscole e minuscole: il nome account non è l'email",
  '一直在等你手机上确认，没等到。手机上打开 Steam App → 右下角盾牌图标里那条「确认登录」，点了它这就能过':
    "La conferma sul telefono non è mai arrivata. Apri l'app Steam sul telefono → tocca la richiesta «Conferma accesso» sotto l'icona a scudo in basso a destra: il processo andrà avanti da solo",
  'Steam 要一个 Steam Guard 验证码（不是手机确认那种）—— 填到下面再点一次「完成」':
    'Steam chiede un codice Steam Guard (del tipo da digitare, non la conferma sul telefono): inseriscilo qui sotto e fai clic di nuovo su «Fine»',
  'Steam 暂时限制了登录尝试（Rate Limit）。等几分钟再点一次':
    'Steam ha temporaneamente limitato i tentativi di accesso (Rate Limit). Aspetta qualche minuto e fai clic di nuovo',
  '找不到 steamcmd.exe —— 回上一步把 SDK 路径配对':
    'steamcmd.exe non trovato: torna al passaggio precedente e correggi il percorso SDK',
  '账号名是空的': 'Il nome account è vuoto',
  '登录没成功，也没认出具体原因。点「跳过」先继续，构建时能看到 steamcmd 的原始输出':
    "Accesso non riuscito e causa non riconosciuta. Fai clic su «Salta» per continuare: durante la build vedrai l'output originale di steamcmd",

  // —— Conferma sul telefono (steamcmd in attesa del token) ——
  'Steam 正在等你手机上点确认': 'Steam è in attesa della tua conferma sul telefono',
  '拿出手机，打开': 'Prendi il telefono e apri',
  '点右下角的': "In basso a destra tocca l'",
  '盾牌图标': 'icona a scudo',
  '，里面有一条「确认登录」': ', dove trovi la richiesta «Conferma accesso»',
  '点它。这边会自己继续，': 'Toccala. Il processo prosegue da solo, ',
  '不用在这个窗口里做任何操作': 'non devi fare nulla in questa finestra',

  // —— Codice Steam Guard ——
  'Steam Guard 验证码': 'Codice Steam Guard',
  '例如 K4F2B': 'Esempio: K4F2B',
  '在手机 Steam App 的「Steam 令牌」页，或者 Steam 发来的邮件里。填好点下面的「完成」。':
    "Nella pagina «Steam Guard» dell'app Steam mobile oppure nella mail inviata da Steam. Inseriscilo e fai clic su «Fine» qui sotto."
}
