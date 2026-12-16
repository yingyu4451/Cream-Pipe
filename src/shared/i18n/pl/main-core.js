/** Rdzeń procesu głównego: src/main/index.js, src/main/sdk.js, src/main/store.js */
export default {
  // —— odczyt depotów z backendu ——
  '还没有配置 Steam 账号名（设置 → 账号）': 'Nie skonfigurowano jeszcze nazwy konta Steam (Ustawienia → Konto)',
  '需要 Steam 账号 {account} 的密码才能用 steamcmd 查后台 Depot（设置里没存密码）':
    'Do odczytu depotów z backendu przez steamcmd potrzebne jest hasło konta Steam {account} (w Ustawieniach nie zapisano hasła)',
  'steamcmd 查询失败：{message}': 'Zapytanie steamcmd nie powiodło się: {message}',
  '想在向导里直接读后台 Depot，二选一：\n  • 在「设置」里保存 Steam 账号密码（用上传构建的那个账号），或者\n  • 找管理员要一个 Steamworks Web API 密钥，填在「设置」里。':
    'Aby odczytać depoty z backendu bezpośrednio w kreatorze, zrób jedno z dwóch:\n  • zapisz hasło konta Steam (tego używanego do przesyłania buildów) w Ustawieniach lub\n  • poproś administratora o klucz Steamworks Web API i wpisz go w Ustawieniach.',
  '这个 App 没有 AppID，没法查后台': 'Ta aplikacja nie ma AppID, więc nie można odczytać backendu',
  '还没有配置 Web API 密钥': 'Nie skonfigurowano jeszcze klucza Web API',

  // —— ścieżka SDK i skrypty builda ——
  '还没设置 SDK 路径': 'Nie ustawiono jeszcze ścieżki SDK',
  'SDK 路径里没有 tools\\ContentBuilder': 'Ścieżka SDK nie zawiera tools\\ContentBuilder',
  '找不到 {label} —— SDK 路径没指向带 tools\\ContentBuilder 的目录：{path}':
    'Nie znaleziono {label} — ścieżka SDK nie wskazuje folderu z tools\\ContentBuilder: {path}',
  '缺少 {label}，工具自带的也没能写进去（{dir}）。到设置里点「安装/修复脚本」重试。':
    'Brakuje {label}, a dołączonej kopii też nie udało się zapisać ({dir}). W Ustawieniach kliknij „Zainstaluj/napraw skrypty”, aby spróbować ponownie.',
  '拒绝访问 ContentBuilder 之外的路径：{path}': 'Odmowa dostępu do ścieżki poza ContentBuilder: {path}',
  '选择 SteamSDK 根目录': 'Wybierz katalog główny SteamSDK',
  '找不到 {path}': 'Nie znaleziono {path}',
  'build.ps1 未找到，请在设置里检查 SDK 路径': 'Nie znaleziono build.ps1 — sprawdź ścieżkę SDK w Ustawieniach',

  // —— serwer lokalny / powiadomienia / osiągnięcia ——
  '服务器没在跑，先点「启动」。': 'Serwer nie działa. Najpierw kliknij „Uruchom”.',
  'http://127.0.0.1:{port}/ 没有应答 —— 端口上可能挂着别的东西。先「停止」再「启动」一次。':
    'http://127.0.0.1:{port}/ nie odpowiada — port może być zajęty przez coś innego. Kliknij „Zatrzymaj”, a potem ponownie „Uruchom”.',
  '系统不支持通知': 'System nie obsługuje powiadomień',
  '没选中 App。': 'Nie wybrano aplikacji.',
  '这个 App 的构建脚本里没有 AppID，清不了成就。':
    'Skrypt builda tej aplikacji nie ma AppID, więc nie można wyczyścić osiągnięć.',
  '清空成就目前只支持 Windows。': 'Czyszczenie osiągnięć jest obecnie obsługiwane tylko w systemie Windows.',

  // —— uruchamianie i logowanie ——
  '查询超时': 'Przekroczono limit czasu zapytania',
  '参数不对': 'Nieprawidłowe parametry',
  '检查 {app}': 'Sprawdź {app}',
  '检查全部': 'Sprawdź wszystko',
  'check.ps1 启动失败': 'Nie udało się uruchomić check.ps1',
  '还没填 Steam 账号名（设置 → 登录凭据）—— 上传要用它登录 steamcmd。':
    'Nie podano jeszcze nazwy konta Steam (Ustawienia → Dane logowania) — jest potrzebna do zalogowania steamcmd przy przesyłaniu.',
  '需要 Steam 账号密码：steamcmd 没有缓存凭据。请在下方输入，或先点「登录一次」。':
    'Wymagane hasło konta Steam: steamcmd nie ma zapisanych poświadczeń. Wpisz je poniżej lub najpierw kliknij „Zaloguj raz”.',
  '本地服务器': 'Lokalny serwer',
  '正式上传': 'Prześlij',
  '找不到可用的终端程序，请使用内置登录控制台。':
    'Nie znaleziono dostępnego programu terminala — użyj wbudowanej konsoli logowania.',

  // —— ścieżki i linki zewnętrzne ——
  '路径为空': 'Ścieżka jest pusta',
  '路径不存在：{path}': 'Ścieżka nie istnieje: {path}',
  '只允许打开 http/https': 'Można otwierać tylko adresy http/https',

  // —— potwierdzenie zamknięcia / instalacja aktualizacji ——
  '停止任务并退出': 'Zatrzymaj zadania i zakończ',
  '还有任务在运行': 'Zadania wciąż działają',
  '还有构建或检查任务在运行': 'Trwa jeszcze build lub sprawdzanie',
  '现在退出会中止正在运行的任务。': 'Zakończenie teraz przerwie działające zadanie.',
  '还有任务在运行，等它结束或中止后再安装更新':
    'Trwa jeszcze zadanie — poczekaj na jego zakończenie lub przerwij je przed instalacją aktualizacji'
}
