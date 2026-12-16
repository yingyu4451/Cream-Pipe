/**
 * Warstwa SDK procesu głównego: src/main/sdk.js, src/main/store.js
 */
export default {
  // --- problemy wymagające uwagi (sdk.js collectProblems) ---
  'app vdf 里没有 AppID': 'Brak AppID w app vdf',
  'app vdf 和 depot 脚本里都没有 ContentRoot': 'Brak ContentRoot w app vdf i w skryptach depotów',
  '项目文件夹不存在：{path}': 'Folder projektu nie istnieje: {path}',
  'Depot {a} 和 {b} 的内容目录是同一个：{root}':
    'Depoty {a} i {b} mają ten sam folder zawartości: {root}',
  'Depot {outer} 的内容目录 {outerRoot} 套着 Depot {inner} 的 {innerRoot} —— 构建时会把对方的文件一起传上去':
    'Folder zawartości depotu {outer} ({outerRoot}) zawiera folder depotu {inner} ({innerRoot}) — build przesłałby pliki obu',
  'Depot {id} 上传的是 {root}，不在项目文件夹 {base} 里':
    'Depot {id} przesyła {root}, co wykracza poza folder projektu {base}',
  'app vdf 花括号不配对：{open} 个 { / {close} 个 }':
    'Niezrównoważone nawiasy klamrowe w app vdf: {open} otwierających / {close} zamykających',
  'Depot {id} 引用的脚本不存在：{file}': 'Skrypt wskazany przez depot {id} nie istnieje: {file}',
  'DepotID 不一致：app 写 {app}，{file} 写 {depot}':
    'Niezgodny DepotID: app vdf podaje {app}, {file} podaje {depot}',
  '{file} 缺少 FileMapping 块': '{file} nie ma bloku FileMapping',
  '{file}：还有 {n} 个疑似调试文件会被上传': {
    one: '{file}: zostanie przesłany {n} podejrzany plik debugowania',
    few: '{file}: zostaną przesłane {n} podejrzane pliki debugowania',
    many: '{file}: zostanie przesłanych {n} podejrzanych plików debugowania',
    other: '{file}: zostanie przesłane {n} podejrzanego pliku debugowania'
  },

  // --- sdk.js: skanowanie / przenoszenie / odczyt ---
  '未知': 'Nieznane',
  '找不到目录 {dir}': 'Nie znaleziono folderu {dir}',
  '目录 {dir} 里没有 app_*.vdf': 'W folderze {dir} nie ma app_*.vdf',
  '读取失败 {path}': 'Nie udało się odczytać {path}',
  'scripts 目录不存在：{path}': 'Folder scripts nie istnieje: {path}',
  'scripts 根目录下没有游离的 vdf 文件': 'W katalogu głównym scripts nie ma luźnych plików vdf',
  '已经存在同名的 App：{name}': 'Aplikacja o tej nazwie już istnieje: {name}',
  '根目录下有 {n} 个 app_*.vdf，一次只能收一个（先手动挑一个）': {
    one: 'W katalogu głównym znajduje się {n} plik app_*.vdf — naraz można przyjąć tylko jeden (najpierw wybierz go ręcznie)',
    few: 'W katalogu głównym znajdują się {n} pliki app_*.vdf — naraz można przyjąć tylko jeden (najpierw wybierz go ręcznie)',
    many: 'W katalogu głównym znajduje się {n} plików app_*.vdf — naraz można przyjąć tylko jeden (najpierw wybierz go ręcznie)',
    other: 'W katalogu głównym znajduje się {n} pliku app_*.vdf — naraz można przyjąć tylko jeden (najpierw wybierz go ręcznie)'
  },
  '没有可收拢的文件': 'Brak plików do przeniesienia',
  '建目录失败：{message}': 'Nie udało się utworzyć folderu: {message}',
  '搬文件失败：{message}': 'Nie udało się przenieść plików: {message}',
  '文件已搬好，但 app vdf 里的引用没改成功：{message}':
    'Pliki przeniesiono, ale nie udało się zaktualizować odwołań w app vdf: {message}',
  '拒绝访问 scripts 之外的路径：{path}': 'Odmowa dostępu do ścieżki poza scripts: {path}',
  '项目文件夹是空的': 'Folder projektu jest pusty',

  // --- sdk.js: dodawanie, usuwanie i edycja depotów ---
  '找不到 depot 脚本 {file}': 'Nie znaleziono skryptu depotu {file}',
  '{file} 不存在': '{file} nie istnieje',
  'DepotID 必须是数字': 'DepotID musi być liczbą',
  'app 脚本里找不到 depot 映射行，文件已改名但引用没更新':
    'W skrypcie aplikacji nie znaleziono wiersza mapowania depotu — plik zmienił nazwę, ale odwołanie nie zostało zaktualizowane',
  'Depot {id} 已经在这个 App 里了': 'Depot {id} już jest w tej aplikacji',
  '这个 App 已经有 {platform} 的 Depot 了': 'Ta aplikacja ma już depot dla platformy {platform}',
  '文件已存在：{file}': 'Plik już istnieje: {file}',
  'app 脚本里找不到 Depots 块，已回滚': 'W skrypcie aplikacji nie znaleziono bloku Depots — wycofano zmiany',
  '找不到 depot {file}': 'Nie znaleziono depotu {file}',
  'app 脚本里找不到这行 depot 映射': 'W skrypcie aplikacji nie znaleziono tego wiersza mapowania depotu',

  // --- sdk.js: walidacja nazwy / tworzenie / zmiana nazwy / usuwanie ---
  '名字不能为空': 'Nazwa nie może być pusta',
  '名字不能以下划线开头（_ 开头的目录会被扫描跳过）':
    'Nazwa nie może zaczynać się od podkreślenia (foldery zaczynające się od _ są pomijane przy skanowaniu)',
  '名字里不能有 \\ / : * ? " < > | 这几个字符':
    'Nazwa nie może zawierać znaków zabronionych w nazwach plików Windows (ukośnik odwrotny, ukośnik, dwukropek, gwiazdka, znak zapytania, cudzysłów, nawiasy kątowe ani pionowa kreska)',
  '名字里不能有控制字符': 'Nazwa nie może zawierać znaków kontrolnych',
  '名字里只能用字母、数字、下划线、点、横线、空格、括号或中文':
    'Dozwolone są tylko litery, cyfry, podkreślenia, kropki, myślniki, spacje, nawiasy lub znaki chińskie',
  '名字不合法': 'Nieprawidłowa nazwa',
  '名字太长了（最多 64 字）': 'Nazwa jest zbyt długa (maksymalnie 64 znaki)',
  '找不到 {name}': 'Nie znaleziono {name}',
  '重命名失败：{message}': 'Nie udało się zmienić nazwy: {message}',
  'AppID 必须是数字': 'AppID musi być liczbą',
  'DepotID 重复：{id}': 'Zduplikowany DepotID: {id}',
  '同一个 App 里 {platform} 只能有一个 Depot':
    'W jednej aplikacji może być tylko jeden depot dla platformy {platform}',
  '创建失败：{message}': 'Nie udało się utworzyć: {message}',
  '这个 depot 没有设置内容目录': 'Ten depot nie ma ustawionego folderu zawartości',
  '删除脚本目录失败：{message}': 'Nie udało się usunąć folderu skryptów: {message}',

  // --- sdk.js: historia buildów / logi ---
  '…（仅显示最后 {kb} KB）…': '… (wyświetlono tylko ostatnie {kb} KB) …',
  '读取日志失败：{message}': 'Nie udało się odczytać logu: {message}',

  // --- store.js ---
  'DepotID 不能为空': 'DepotID nie może być pusty',
  '缺少 App 名或问题内容': 'Brak nazwy aplikacji lub treści problemu',
  '系统不支持安全存储（safeStorage 不可用），密码不会被保存':
    'Ten system nie obsługuje bezpiecznego przechowywania (safeStorage niedostępne) — hasło nie zostanie zapisane',
  '系统不支持安全存储（safeStorage 不可用），密钥不会被保存':
    'Ten system nie obsługuje bezpiecznego przechowywania (safeStorage niedostępne) — klucz nie zostanie zapisany',
  'Web API 密钥应该是 32 位十六进制字符': 'Klucz Web API powinien składać się z 32 znaków szesnastkowych'
}
