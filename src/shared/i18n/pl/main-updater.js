/**
 * Aktualizator procesu głównego: src/main/updater.js
 */
export default {
  // —— sprawdzanie aktualizacji (GitHub Releases) ——
  '请求超时': 'Przekroczono limit czasu żądania',
  '连不上 GitHub：{message}': 'Nie można połączyć się z GitHubem: {message}',
  '仓库里还没有发布过 release。': 'Repozytorium nie ma jeszcze żadnych wydań.',
  'GitHub 返回 {status}': 'GitHub zwrócił {status}',
  'feed 里没找到 release 地址。': 'W feedzie nie znaleziono adresu wydania.',
  '资产列表里没找到 .exe': 'Na liście plików wydania nie znaleziono pliku .exe',
  '没读到安装包地址（GitHub 的资产列表当时没返回）。过一会儿再点一次「检查更新」。':
    'Nie udało się odczytać adresu instalatora (GitHub nie zwrócił wtedy listy plików). Odczekaj chwilę i kliknij ponownie „Sprawdź aktualizacje”.',

  // —— pobieranie instalatora ——
  '下载失败：{message}': 'Nie udało się pobrać: {message}',
  '下载失败：GitHub 返回 {status}': 'Nie udało się pobrać: GitHub zwrócił {status}',
  '下载超时（20 秒内没连上）': 'Przekroczono limit czasu pobierania (brak połączenia w ciągu 20 sekund)',
  '下载不完整（{got}/{total} 字节）': 'Niekompletne pobieranie ({got}/{total} bajtów)',
  '写文件失败：{message}': 'Nie udało się zapisać pliku: {message}',
  '下载中断：{message}': 'Pobieranie przerwane: {message}',
  '下载超时（{seconds} 秒没有收到数据）': 'Przekroczono limit czasu pobierania (brak danych przez {seconds} s)',
  '当前没有在下载更新': 'Obecnie nie trwa pobieranie aktualizacji',

  // —— instalacja ——
  '安装包已经不在了，重新下载一次': 'Instalator zniknął — pobierz go ponownie',
  '起不来安装程序：{message}': 'Nie udało się uruchomić instalatora: {message}',

  // —— aktualizacja przyrostowa (electron-updater, tylko diagnostyka) ——
  '缓存里没有旧安装包': 'Brak poprzedniego instalatora w pamięci podręcznej',
  '旧块表 HTTP {status}': 'Stara mapa bloków HTTP {status}',
  '旧块表内容不像 blockmap': 'Zawartość starej mapy bloków nie wygląda na blockmap',
  '没读到 latest.yml 里的版本号': 'Nie udało się odczytać numeru wersji z latest.yml'
}
