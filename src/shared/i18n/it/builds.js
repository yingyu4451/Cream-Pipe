/**
 * Pannello build del backend e SetAppBuildLive (BuildsDialog.vue / steamapi.js / index.js / store.js)
 */
export default {
  // —— Processo main: SetAppBuildLive ——
  'BuildID 必须是数字': 'Il BuildID deve essere un numero',
  '分支名不能为空': 'Il nome del branch non può essere vuoto',
  '上线需要 Steamworks Web API 密钥（发布商密钥）。请先到「设置」里填写。':
    'Per pubblicare serve una chiave Web API di Steamworks (chiave Publisher). Inseriscila prima nelle «Impostazioni».',
  'Steam 要确认账号的 SteamID，但这台机器上没有读到登录过的 Steam 账号。请先在「设置」里登录一次 Steam。':
    "A Steam serve lo SteamID dell'account che conferma, ma su questa macchina non è stato trovato alcun account Steam connesso. Accedi una volta a Steam nelle «Impostazioni».",

  // —— store.js ——
  '这个 App 没有可用的 AppID': 'Questa app non ha un AppID utilizzabile',
  '上线失败': 'Pubblicazione non riuscita',
  'Build {id} 已上线到 {branch}': 'Build {id} pubblicata su {branch}',

  // —— BuildsDialog.vue ——
  '生成版本上线': 'Pubblica build',
  '从后台刷新构建和分支': 'Aggiorna build e branch dal backend',
  '需要 Steamworks Web API 密钥': 'Serve una chiave Web API di Steamworks',
  '查看生成版本并上线需要 Publisher 级别的 Web API 密钥；先到设置里填上。':
    'Per vedere le build e pubblicarle serve una chiave Web API di livello Publisher: inseriscila prima nelle Impostazioni.',
  '正在读取生成版本…': 'Lettura delle build…',
  '当前密钥读不到构建历史': 'La chiave attuale non può leggere la cronologia build',
  '检查密钥权限，或在后台网页查看构建。':
    'Controlla i permessi della chiave o guarda le build sul sito di Steamworks.',
  '后台还没有构建记录': 'Nessuna build nel backend',
  '这个 build 当前已上线到该分支': 'Questa build è attualmente pubblicata su questo branch',
  '上线': 'Pubblica',
  '去设置': 'Vai alle Impostazioni',
  '最新': 'Più recente',
  '确认后这里会自动更新；也可以先关掉，稍后再看':
    'Dopo la conferma questa schermata si aggiorna da sola; puoi anche chiuderla e controllare più tardi',
  '把 Build {id} 上线到': 'Pubblica la build {id} su',
  '已上线': 'Già pubblicata',
  '这个 build 已经上线到该分支': 'Questa build è già pubblicata su quel branch',
  '提交中…': 'Invio…',
  '共 {n} 条构建记录': '{n} record di build in totale',
  '等了很久还没确认 —— 手机确认后点「刷新」':
    'Nessuna conferma ancora: dopo aver confermato sul telefono fai clic su «Aggiorna»',
  '已发送手机确认，请用 {account} 的 Steam 手机 App 确认':
    "Conferma inviata: confermala nell'app Steam mobile dell'account {account}",
  '已发送手机确认，请在 Steam 手机 App 里确认':
    "Conferma inviata: confermala nell'app Steam mobile",

  // —— Ingresso (BranchPanel) ——
  '查看生成版本并上线 / 回滚': 'Vedi build: pubblica o esegui il rollback'
}
