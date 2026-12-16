/**
 * Updater del processo main: src/main/updater.js
 */
export default {
  // —— Controllo aggiornamenti (GitHub Releases) ——
  '请求超时': 'Timeout della richiesta',
  '连不上 GitHub：{message}': 'Impossibile connettersi a GitHub: {message}',
  '仓库里还没有发布过 release。': 'Il repository non ha ancora pubblicato release.',
  'GitHub 返回 {status}': 'GitHub ha restituito {status}',
  'feed 里没找到 release 地址。': 'Nessun indirizzo di release trovato nel feed.',
  '资产列表里没找到 .exe': "Nessun .exe trovato nell'elenco degli asset",
  '没读到安装包地址（GitHub 的资产列表当时没返回）。过一会儿再点一次「检查更新」。':
    "Indirizzo del pacchetto non letto (l'elenco degli asset di GitHub non ha risposto). Fai clic di nuovo su «Controlla aggiornamenti» tra un momento.",

  // —— Download del pacchetto di installazione ——
  '下载失败：{message}': 'Download non riuscito: {message}',
  '下载失败：GitHub 返回 {status}': 'Download non riuscito: GitHub ha restituito {status}',
  '下载超时（20 秒内没连上）': 'Download scaduto (nessuna connessione entro 20 secondi)',
  '下载不完整（{got}/{total} 字节）': 'Download incompleto ({got}/{total} byte)',
  '写文件失败：{message}': 'Scrittura del file non riuscita: {message}',
  '下载中断：{message}': 'Download interrotto: {message}',
  '下载超时（{seconds} 秒没有收到数据）': 'Download scaduto (nessun dato ricevuto per {seconds} secondi)',
  '当前没有在下载更新': 'Nessun aggiornamento in download',

  // —— Installazione ——
  '安装包已经不在了，重新下载一次': "Il pacchetto di installazione non c'è più: scaricalo di nuovo",
  '起不来安装程序：{message}': 'Impossibile avviare il programma di installazione: {message}',

  // —— Aggiornamento incrementale (electron-updater, solo diagnostica) ——
  '缓存里没有旧安装包': 'Nessun pacchetto precedente nella cache',
  '旧块表 HTTP {status}': 'Blockmap vecchio HTTP {status}',
  '旧块表内容不像 blockmap': 'Il contenuto del vecchio blockmap non sembra un blockmap',
  '没读到 latest.yml 里的版本号': 'Versione non letta da latest.yml'
}
