/**
 * Pozostałe moduły narzędziowe procesu głównego: localserver / steamapi / steam-console / steamcmdinfo /
 * forget / scripts / runner / ptyconsole
 */
export default {
  /* ---------------- steam-console.js: konsola Steam / czyszczenie osiągnięć ---------------- */
  'Steam 没在运行。先打开 Steam 客户端再试。': 'Steam nie jest uruchomiony. Otwórz klienta Steam i spróbuj ponownie.',
  '找不到 Steam 的安装路径（注册表里没有）。': 'Nie znaleziono ścieżki instalacji Steam (brak wpisu w rejestrze).',
  '没找到 Steam 主窗口。先把 Steam 主界面打开，再试一次。':
    'Nie znaleziono głównego okna Steam. Otwórz główny interfejs Steam i spróbuj ponownie.',
  '切不到 Steam 窗口（可能被别的窗口挡住了）。再试一次。':
    'Nie udało się przełączyć do okna Steam (może zasłaniać je inne okno). Spróbuj ponownie.',
  '打不开 Steam 控制台页面。': 'Nie udało się otworzyć strony konsoli Steam.',
  '读不到 Steam 窗口的位置。再试一次。': 'Nie udało się odczytać położenia okna Steam. Spróbuj ponownie.',
  '点不到 Steam 控制台的输入框（窗口可能在屏幕外）。把 Steam 窗口拖回屏幕里再试。':
    'Nie udało się kliknąć pola wejściowego konsoli Steam (okno może być poza ekranem). Przeciągnij okno Steam na ekran i spróbuj ponownie.',
  '切到 Steam 后焦点又被别的窗口抢走了。等别的程序安静下来再试一次。':
    'Po przełączeniu do Steam fokus znów przejęło inne okno. Poczekaj, aż inne programy przestaną przeszkadzać, i spróbuj ponownie.',
  '模拟键盘输入失败。': 'Nie udało się zasymulować wpisywania z klawiatury.',
  '没等到 Steam 控制台的返回。确认 Steam 已登录，然后重试。':
    'Nie doczekano odpowiedzi konsoli Steam. Upewnij się, że Steam jest zalogowany, i spróbuj ponownie.',
  '清空失败，Steam 返回了未知错误。': 'Czyszczenie nie powiodło się — Steam zwrócił nieznany błąd.',
  '这个 App 的构建脚本里没有可用的 AppID。': 'Skrypt builda tej aplikacji nie ma prawidłowego AppID.',
  '写临时脚本失败：{error}': 'Nie udało się zapisać skryptu tymczasowego: {error}',
  '清空失败：没拿到 Steam 的返回（{error}）。': 'Czyszczenie nie powiodło się: brak odpowiedzi od Steam ({error}).',
  '清空失败：没拿到 Steam 的返回。': 'Czyszczenie nie powiodło się: brak odpowiedzi od Steam.',
  '{msg}（当前前台窗口是「{window}」）': '{msg} (bieżące okno na pierwszym planie to „{window}”)',
  'Steam 返回「清空失败」。确认这个账号拥有该 App，并且已经登录 Steam。':
    'Steam zwrócił „czyszczenie nie powiodło się”. Upewnij się, że to konto posiada aplikację i jest zalogowane do Steam.',

  /* ---------------- steamapi.js: błędy partner Web API i komunikat o fallbacku ---------------- */
  '还没有配置 Web API 密钥': 'Nie skonfigurowano jeszcze klucza Web API',
  '请求超时（{seconds}s）：{endpoint}': 'Przekroczono limit czasu żądania ({seconds}s): {endpoint}',
  '网络错误：{error}': 'Błąd sieci: {error}',
  '密钥被拒绝（{status}）。三种常见原因：① 密钥打错或已作废；② 这个密钥不是从 Steamworks 后台「用户与权限 → API 密钥」签发的；③ 密钥没有这个 App 的权限。':
    'Klucz został odrzucony ({status}). Trzy typowe przyczyny: ① klucz jest błędny lub unieważniony; ② klucz nie został wystawiony w backendzie Steamworks w „Użytkownicy i uprawnienia → Klucze API”; ③ klucz nie ma uprawnień do tej aplikacji.',
  'HTTP {status}：{body}': 'HTTP {status}: {body}',
  '返回的不是 JSON：{body}': 'Odpowiedź nie jest JSON-em: {body}',
  'depot {id} 后台没有': 'depot {id} nie istnieje w backendzie',
  '本地脚本 {file} 写的是 depot {id}（{platform}），但后台 AppID {appId} 下不存在这个 Depot。要么 DepotID 写错了，要么这个 Depot 还没在后台建。':
    'Lokalny skrypt {file} deklaruje depot {id} ({platform}), ale aplikacja {appId} w backendzie nie ma takiego depotu. Albo DepotID jest błędny, albo depotu nie utworzono jeszcze w backendzie.',
  'depot {id} 后台还没有任何 Manifest': 'depot {id} nie ma jeszcze żadnych manifestów w backendzie',
  '后台存在这个 Depot（{name}），但从来没传过内容。':
    'Ten depot istnieje w backendzie ({name}), ale nigdy nie przesłano do niego zawartości.',
  '后台存在这个 Depot，但从来没传过内容。':
    'Ten depot istnieje w backendzie, ale nigdy nie przesłano do niego zawartości.',
  'depot {id} 匹配': 'depot {id} pasuje',
  '本地：{local}　后台：{remote}{os}{branch}{build}':
    'Lokalnie: {local} · Backend: {remote}{os}{branch}{build}',
  '分支 {branch}': 'gałąź {branch}',
  '未命名': 'Bez nazwy',
  '注意：后台这个 Depot 的 Manifest 标的是 {remote}，本地脚本写的是 {local}。平台对不上通常意味着 DepotID 串了。':
    'Uwaga: manifest tego depotu w backendzie jest oznaczony jako {remote}, a lokalny skrypt podaje {local}. Niezgodność platform zwykle oznacza pomylony DepotID.',
  '后台多了 depot {id}': 'depot {id} istnieje tylko w backendzie',
  '后台 AppID {appId} 下有 depot {id}（{name}），本地脚本里没有 —— 这次构建不会更新它。要一起传就在 Depot 矩阵里加上。':
    'Aplikacja {appId} ma w backendzie depot {id} ({name}), ale nie ma go w lokalnych skryptach — ten build go nie zaktualizuje. Aby przesłać go razem, dodaj go do macierzy depotów.',
  '后台 AppID {appId} 下有 depot {id}，本地脚本里没有 —— 这次构建不会更新它。要一起传就在 Depot 矩阵里加上。':
    'Aplikacja {appId} ma w backendzie depot {id}, ale nie ma go w lokalnych skryptach — ten build go nie zaktualizuje. Aby przesłać go razem, dodaj go do macierzy depotów.',
  '分支 {branch} 后台不存在': 'gałąź {branch} nie istnieje w backendzie',
  '本地历史里有这个分支名，但后台读不到。SetLive 写错分支名会静默失败，先确认后台建过它。':
    'Lokalna historia zna tę nazwę gałęzi, ale backend jej nie zwraca. SetLive przy błędnej nazwie gałęzi kończy się cicho — najpierw upewnij się, że gałąź istnieje w backendzie.',
  '分支 {branch} 存在': 'gałąź {branch} istnieje',
  'Steamworks 后台的 beta 分支': 'Gałąź beta w backendzie Steamworks',

  /* ---------------- steamcmdinfo.js: odczyt appinfo przez steamcmd ---------------- */
  '无法启动 steamcmd：{error}': 'Nie udało się uruchomić steamcmd: {error}',
  'steamcmd 超时（{seconds} 秒）。可能是登录卡住了 —— 密码不对、或者账号开了两步验证需要验证码。':
    'steamcmd przekroczył limit czasu ({seconds} s). Logowanie mogło się zawiesić — błędne hasło lub włączone uwierzytelnianie dwuetapowe wymagające kodu.',
  'steamcmd 启动失败：{error}': 'Nie udało się uruchomić steamcmd: {error}',
  '找不到 steamcmd：{path}': 'Nie znaleziono steamcmd: {path}',
  'AppID 必须是数字': 'AppID musi być liczbą',
  'steamcmd 登录失败。检查账号密码；如果账号开了 Steam Guard，这个功能用不了（steamcmd 拿不到验证码）—— 可以改从 Web API 密钥读。':
    'Logowanie steamcmd nie powiodło się. Sprawdź konto i hasło; jeśli konto ma włączony Steam Guard, ta funkcja nie zadziała (steamcmd nie może odebrać kodu) — odczytaj dane kluczem Web API.',
  'steamcmd 没有返回 AppID {id} 的任何内容。\n{output}': 'steamcmd nie zwrócił nic dla AppID {id}.\n{output}',
  'steamcmd 读不到 AppID {id} 的信息（返回了空块）。两种可能：\n  ① 这个 AppID 不存在或写错了；\n  ② 当前 steamcmd 账号没有这个 App 的权限 —— 用上传构建的那个账号登录才行。':
    'steamcmd nie może odczytać informacji o AppID {id} (zwrócił pusty blok). Dwie możliwości:\n  ① ten AppID nie istnieje lub jest błędny;\n  ② bieżące konto steamcmd nie ma uprawnień do tej aplikacji — zaloguj się kontem używanym do przesyłania buildów.',
  'steamcmd 读不到 AppID {id} 的信息（返回了空块）。两种可能：\n  ① 这个 AppID 不存在或写错了；\n  ② 当前 steamcmd 账号没有这个 App 的权限 —— 用上传构建的那个账号登录才行（现在用的是 anonymous，只能看已公开的 App）。':
    'steamcmd nie może odczytać informacji o AppID {id} (zwrócił pusty blok). Dwie możliwości:\n  ① ten AppID nie istnieje lub jest błędny;\n  ② bieżące konto steamcmd nie ma uprawnień do tej aplikacji — zaloguj się kontem używanym do przesyłania buildów (teraz używane jest anonymous, które widzi tylko publiczne aplikacje).',

  /* ---------------- ptyconsole.js: wbudowana konsola logowania ---------------- */
  'node-pty 没有加载成功（预编译产物缺失），只能用外置登录窗口':
    'Nie udało się załadować node-pty (brak gotowego pliku binarnego) — dostępne jest tylko zewnętrzne okno logowania',
  '没有找到 steamcmd.exe': 'Nie znaleziono steamcmd.exe',
  '启动伪终端失败：{error}': 'Nie udało się uruchomić pseudoterminala: {error}',
  '会话已结束': 'Sesja zakończona'
}
