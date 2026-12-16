/** Pozostała warstwa narzędzi procesu głównego: src/main/{forget,localserver,runner,scripts}.js */
export default {
  // —— separator listy ——
  '、': ', ',

  // --- forget.js: lista (describeLogin) ---
  'steamcmd 缓存的登录令牌': 'Token logowania zapisany przez steamcmd',
  '有（下次构建可以免密）': 'Jest (następny build bez hasła)',
  '没有': 'Brak',
  'steamcmd 记住的账号名': 'Nazwa konta zapamiętana przez steamcmd',
  'steamcmd 的用户档案': 'Profile użytkownika steamcmd',
  '本机保存的密码': 'Hasło zapisane na tym komputerze',
  '已加密存盘': 'Zapisane zaszyfrowane',
  '构建日志里的账号名': 'Nazwa konta w logu builda',

  // --- forget.js: wyniki czyszczenia ---
  '花括号不配平，没敢写回去': 'Niezrównoważone nawiasy klamrowe — nie zapisano pliku',
  'steamcmd 的登录令牌和账号名': 'Token logowania i nazwa konta steamcmd',
  'config.vdf 没清掉：{message}': 'Nie udało się wyczyścić config.vdf: {message}',
  '用户档案没删掉：{message}': 'Nie udało się usunąć profili użytkownika: {message}',
  '设置里记住的账号名': 'Nazwa konta zapamiętana w Ustawieniach',
  '本地凭据没清掉：{message}': 'Nie udało się usunąć lokalnych poświadczeń: {message}',
  '构建日志里的账号名没清掉 —— steamcmd 正占着这个日志文件。把它的控制台窗口关掉再点一次「删除登录凭证」就行。（{reason}）':
    'Nie udało się usunąć nazwy konta z logu builda — steamcmd trzyma ten plik logu. Zamknij jego okno konsoli i kliknij ponownie „Usuń dane logowania”. ({reason})',

  // --- localserver.js: stan i błędy lokalnego serwera zawartości ---
  '进程': 'Proces',
  '找不到 {path} —— 先在「构建目录」里跑一次带本地服务器的构建。':
    'Nie znaleziono {path} — najpierw uruchom build z lokalnym serwerem z „Folderu builda”.',
  '端口 {port} 已经被占用：{holder}。': 'Port {port} jest już zajęty: {holder}.',
  '端口 {port} 已经被占用。': 'Port {port} jest już zajęty.',
  'Steam 客户端默认只连 80 端口，所以要么把占用它的程序关掉，要么换个端口（换端口后客户端那边多半连不上）。':
    'Klient Steam domyślnie łączy się tylko na porcie 80, więc albo zamknij program zajmujący port, albo wybierz inny port (po zmianie portu klient najpewniej się nie połączy).',
  '换一个端口再试。': 'Spróbuj z innym portem.',
  '没有权限监听 {port} 端口 —— 1024 以下的端口要管理员身份运行。':
    'Brak uprawnień do nasłuchiwania na porcie {port} — porty poniżej 1024 wymagają uruchomienia jako administrator.',
  '监听 {port} 端口失败：{message}': 'Nie udało się nasłuchiwać na porcie {port}: {message}',
  '服务器起来了但 http://127.0.0.1:{port}/ 没有应答，已经停掉。':
    'Serwer się uruchomił, ale http://127.0.0.1:{port}/ nie odpowiada — został zatrzymany.',
  '找不到 Steam 安装目录（注册表里没有）': 'Nie znaleziono folderu instalacji Steam (brak w rejestrze)',
  '写入失败：{message}': 'Nie udało się zapisać: {message}',

  // --- runner.js: uruchamianie skryptów / interaktywne monity ---
  '该任务没有可写入的 stdin': 'To zadanie nie ma zapisywalnego stdin',
  '任务不存在或已结束': 'Zadanie nie istnieje lub już się zakończyło',
  '脚本不存在：{path}': 'Skrypt nie istnieje: {path}',
  'Steam 要你在手机上确认 —— 打开 Steam App，点「确认登录」。这边会自己继续':
    'Steam wymaga potwierdzenia w telefonie — otwórz aplikację Steam i dotknij „Potwierdź logowanie”. Dalej wszystko potoczy się samo',
  '无法启动 {exe}：{message}': 'Nie udało się uruchomić {exe}: {message}',

  // --- scripts.js: instalacja / naprawa dołączonych skryptów builda ---
  '没有 ContentBuilder 目录 —— 先在设置里选对 SDK 路径':
    'Brak folderu ContentBuilder — najpierw ustaw poprawną ścieżkę SDK w Ustawieniach',
  'ContentBuilder 目录不存在：{path}': 'Folder ContentBuilder nie istnieje: {path}',
  '这个安装包里没找到自带的构建脚本（resources\\scripts），装包不完整':
    'W tym instalatorze nie znaleziono dołączonych skryptów builda (resources\\scripts) — instalator jest niekompletny',
  '自带脚本缺失：{path}': 'Brak dołączonego skryptu: {path}',
  '写不进 {dir}（{files}）：{reason} —— 这个目录可能被占用或没有写权限':
    'Nie można zapisać w {dir} ({files}): {reason} — folder może być używany lub tylko do odczytu',
  '安装包里没找到自带的构建脚本': 'W instalatorze nie znaleziono dołączonych skryptów builda',

  // —— powiadomienie Steam Guard podczas builda / parsowanie steamcmd ——
  'Steam 要 Steam Guard 验证码 —— 构建过程中没法中途补码，本次会失败；结束后在下面输入验证码重试':
    'Steam wymaga kodu Steam Guard — kodu nie da się podać w trakcie builda, więc ta próba się nie uda; po zakończeniu wpisz kod poniżej, aby ponowić',
  'steamcmd 读到了 AppID {id} 的信息，但输出里没有 depots 数据（可能输出不完整）。':
    'steamcmd odczytał informacje o AppID {id}, ale dane wyjściowe nie zawierają danych depots (dane wyjściowe mogą być niekompletne).',
  'steamcmd 没读到平台信息': 'steamcmd nie zwrócił informacji o platformie'
}
