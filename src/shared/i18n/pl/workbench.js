/**
 * Główny widok obszaru roboczego: WorkbenchView / ActionBar / DepotMatrix / AppCard
 */
export default {
  // --- WorkbenchView：luźne vdf / stan pusty ---
  'scripts 根目录下有 {n} 个 vdf 没有被任何 App 管着': {
    one: 'W katalogu głównym scripts jest {n} plik vdf, którym nie zarządza żadna aplikacja',
    few: 'W katalogu głównym scripts są {n} pliki vdf, którymi nie zarządza żadna aplikacja',
    many: 'W katalogu głównym scripts jest {n} plików vdf, którymi nie zarządza żadna aplikacja',
    other: 'W katalogu głównym scripts jest {n} pliku vdf, którym nie zarządza żadna aplikacja'
  },
  'app，AppID {id}': 'aplikacja, AppID {id}',
  '收进一个 App 文件夹': 'Przenieś do folderu aplikacji',
  '左侧选一个 App': 'Wybierz aplikację po lewej',
  '还没有 App 就点左栏的「＋」加一个；已有的点一下，就能开始检查、空跑或正式上传。':
    'Jeśli nie masz jeszcze aplikacji, kliknij „＋” na lewym pasku, aby ją dodać. Kliknij istniejącą aplikację, aby sprawdzić konfigurację, uruchomić przebieg testowy lub przesłać naprawdę.',
  '正在读取 {dir}…': 'Odczytywanie {dir}…',

  // --- WorkbenchView：liczby ---
  '个文件': {
    one: 'plik',
    few: 'pliki',
    many: 'plików',
    other: 'pliku'
  },
  '待处理': 'Wymaga uwagi',

  // --- ActionBar：przyciski i podpowiedzi ---
  'steamcmd + 已保存的 Steam 账号': 'steamcmd + zapisane konto Steam',
  '检查配置': 'Sprawdź konfigurację',
  '检查配置：跑 check.ps1，核对 vdf 里的 AppID / DepotID / 内容目录 / 排除规则，以及 depot 脚本之间对不对得上。不看实际文件。':
    'Sprawdź konfigurację: uruchamia check.ps1 i weryfikuje AppID / DepotID / folder zawartości / reguły wykluczeń w vdf oraz zgodność skryptów depotów między sobą. Nie sprawdza rzeczywistych plików.',
  '检查文件': 'Sprawdź pliki',
  '检查文件：只检查当前选中的这个 Depot，扫一遍它真正会被上传的文件，找非法字符、超长路径、大小写冲突、符号链接、macOS 的 .app 包。每个 Depot 单独检查、单独记状态。':
    'Sprawdź pliki: sprawdza tylko aktualnie wybrany depot, skanując pliki, które faktycznie zostaną przesłane, pod kątem niedozwolonych znaków, zbyt długich ścieżek, kolizji wielkości liter, dowiązań symbolicznych i pakietów .app z macOS. Każdy depot jest sprawdzany osobno i jego stan jest zapisywany osobno.',
  '预览上传': 'Podgląd przesyłania',
  '正式上传': 'Prześlij',
  '再点一次确认上传': 'Kliknij ponownie, aby potwierdzić przesyłanie',
  '在 Steamworks 后台打开这个 App 的生成版本页面':
    'Otwórz stronę buildów tej aplikacji w backendzie Steamworks',
  '查看生成版本': 'Zobacz buildy',
  '同步后台已经配好的 Depot 列表': 'Synchronizuj listę depotów skonfigurowaną w backendzie',
  '清空本机 Steam 账号在这个 App 下的全部成就（Steam 控制台执行，不联网、不需要密钥）':
    'Wyczyść wszystkie osiągnięcia lokalnego konta Steam dla tej aplikacji (wykonywane w konsoli Steam; bez sieci i bez klucza)',
  'Steam 账号密码': 'Hasło konta Steam',
  '用这个密码空跑': 'Uruchom przebieg testowy z tym hasłem',
  '用这个密码上传': 'Prześlij z tym hasłem',
  '同步 Depot': 'Synchronizuj depoty',
  '同步失败': 'Nie udało się zsynchronizować',
  '改用 steamcmd': 'Użyj steamcmd',
  '去设置里填账号密码': 'Dodaj dane logowania w Ustawieniach',
  '正在读取后台 Depot…（走 steamcmd 时要 10–30 秒）':
    'Odczytywanie depotów z backendu… (przez steamcmd zajmuje 10–30 sekund)',
  '后台 {n} 个 Depot': {
    one: 'W backendzie {n} depot',
    few: 'W backendzie {n} depoty',
    many: 'W backendzie {n} depotów',
    other: 'W backendzie {n} depotu'
  },
  '勾选要加进本地的': 'Zaznacz te, które chcesz dodać lokalnie',
  '全选': 'Zaznacz wszystko',
  '全不选': 'Odznacz wszystko',
  '平台未知': 'Nieznana platforma',
  '手动加': 'Dodaj ręcznie',
  '添加中…': 'Dodawanie…',
  '添加选中的 {n} 个': {
    one: 'Dodaj {n} wybrany depot',
    few: 'Dodaj {n} wybrane depoty',
    many: 'Dodaj {n} wybranych depotów',
    other: 'Dodaj {n} wybranego depotu'
  },
  '后台还没有 Depot': 'W backendzie nie ma jeszcze depotów',
  '这个 App 在 Steamworks 后台一个 Depot 都没有，先在后台建一个再回来同步。':
    'Ta aplikacja nie ma jeszcze żadnego depotu w backendzie Steamworks. Utwórz go tam najpierw, a potem wróć i zsynchronizuj.',

  // --- ActionBar：wyniki sprawdzania plików ---
  '检查文件结果': 'Wyniki sprawdzania plików',
  '{n} 个会拦住上传': {
    one: '{n} blokada przesyłania',
    few: '{n} blokady przesyłania',
    many: '{n} blokad przesyłania',
    other: '{n} blokady przesyłania'
  },
  '{n} 个警告': {
    one: '{n} ostrzeżenie',
    few: '{n} ostrzeżenia',
    many: '{n} ostrzeżeń',
    other: '{n} ostrzeżenia'
  },
  '{n} 条提示': {
    one: '{n} wskazówka',
    few: '{n} wskazówki',
    many: '{n} wskazówek',
    other: '{n} wskazówki'
  },
  '正在扫这个 Depot 的文件…': 'Skanowanie plików tego depotu…',
  '先跑「检查配置」确认 vdf 和内容目录没问题；脚本的完整报错在底部「构建输出」里。':
    'Najpierw uruchom „Sprawdź konfigurację”, aby upewnić się, że vdf i folder zawartości są w porządku; pełny błąd skryptu znajduje się w „Danych wyjściowych builda” na dole.',
  '没有发现问题。': 'Nie znaleziono problemów.',
  '拦住': 'Blokuje',
  '警告': 'Ostrzeżenie',
  '提示': 'Wskazówka',

  // --- DepotMatrix：etykiety stanu i podpowiedzi ---
  '脚本缺失': 'Brak skryptu',
  'DepotID 不一致': 'Niezgodny DepotID',
  '内容目录不存在': 'Brak folderu zawartości',
  '{n} 个可疑文件': {
    one: '{n} podejrzany plik',
    few: '{n} podejrzane pliki',
    many: '{n} podejrzanych plików',
    other: '{n} podejrzanego pliku'
  },
  '配置通过': 'Konfiguracja poprawna',
  'app vdf 引用的 depot 脚本不存在':
    'Skrypt depotu wskazany w app vdf nie istnieje',
  '脚本里的 DepotID 与 app vdf 里写的不一致':
    'DepotID w skrypcie różni się od wpisanego w app vdf',
  'vdf 里的内容目录不存在：点「创建目录」，或在编辑抽屉里改':
    'Folder zawartości z vdf nie istnieje. Kliknij „Utwórz folder” lub zmień go w panelu edycji.',
  '内容目录里有 {n} 个可疑文件；跑一次「检查文件」看详情': {
    one: 'W folderze zawartości jest {n} podejrzany plik; uruchom „Sprawdź pliki”, aby zobaczyć szczegóły',
    few: 'W folderze zawartości są {n} podejrzane pliki; uruchom „Sprawdź pliki”, aby zobaczyć szczegóły',
    many: 'W folderze zawartości jest {n} podejrzanych plików; uruchom „Sprawdź pliki”, aby zobaczyć szczegóły',
    other: 'W folderze zawartości jest {n} podejrzanego pliku; uruchom „Sprawdź pliki”, aby zobaczyć szczegóły'
  },
  '配置检查通过：脚本存在、DepotID 与文件名一致、内容目录存在、没有可疑文件（来自「检查配置」；实际文件另看「检查文件」）':
    'Sprawdzenie konfiguracji przeszło: skrypt istnieje, DepotID zgadza się z nazwą pliku, folder zawartości istnieje i nie ma podejrzanych plików (z „Sprawdź konfigurację”; rzeczywiste pliki sprawdza „Sprawdź pliki”)',
  '文件未检查': 'Pliki nie zostały sprawdzone',
  '点上方「检查文件」只扫这一个 Depot（{id}）真正会被上传的文件':
    'Kliknij „Sprawdź pliki” powyżej, aby przeskanować tylko pliki, które faktycznie zostaną przesłane z depotu {id}',
  '文件 {n} 个问题': {
    one: '{n} problem z plikami',
    few: '{n} problemy z plikami',
    many: '{n} problemów z plikami',
    other: '{n} problemu z plikami'
  },
  '这个 Depot 扫出 {n} 个会拦住上传的文件问题（非法字符/超长路径/大小写冲突等）；点「检查文件」看详情': {
    one: 'W tym depocie wykryto {n} problem z plikami blokujący przesyłanie (niedozwolone znaki / zbyt długie ścieżki / kolizje wielkości liter itp.); kliknij „Sprawdź pliki”, aby zobaczyć szczegóły',
    few: 'W tym depocie wykryto {n} problemy z plikami blokujące przesyłanie (niedozwolone znaki / zbyt długie ścieżki / kolizje wielkości liter itp.); kliknij „Sprawdź pliki”, aby zobaczyć szczegóły',
    many: 'W tym depocie wykryto {n} problemów z plikami blokujących przesyłanie (niedozwolone znaki / zbyt długie ścieżki / kolizje wielkości liter itp.); kliknij „Sprawdź pliki”, aby zobaczyć szczegóły',
    other: 'W tym depocie wykryto {n} problemu z plikami blokującego przesyłanie (niedozwolone znaki / zbyt długie ścieżki / kolizje wielkości liter itp.); kliknij „Sprawdź pliki”, aby zobaczyć szczegóły'
  },
  '文件 {n} 个警告': {
    one: '{n} ostrzeżenie plikowe',
    few: '{n} ostrzeżenia plikowe',
    many: '{n} ostrzeżeń plikowych',
    other: '{n} ostrzeżenia plikowego'
  },
  '这个 Depot 扫出 {n} 个警告（符号链接 / macOS 元数据 / .app 包等），点「检查文件」看详情': {
    one: 'W tym depocie wykryto {n} ostrzeżenie (dowiązania symboliczne / metadane macOS / pakiety .app itp.); kliknij „Sprawdź pliki”, aby zobaczyć szczegóły',
    few: 'W tym depocie wykryto {n} ostrzeżenia (dowiązania symboliczne / metadane macOS / pakiety .app itp.); kliknij „Sprawdź pliki”, aby zobaczyć szczegóły',
    many: 'W tym depocie wykryto {n} ostrzeżeń (dowiązania symboliczne / metadane macOS / pakiety .app itp.); kliknij „Sprawdź pliki”, aby zobaczyć szczegóły',
    other: 'W tym depocie wykryto {n} ostrzeżenia (dowiązania symboliczne / metadane macOS / pakiety .app itp.); kliknij „Sprawdź pliki”, aby zobaczyć szczegóły'
  },
  '文件通过': 'Pliki w porządku',
  '最近一次对这个 Depot 的「检查文件」没有发现会拦住上传的问题':
    'Ostatnie „Sprawdź pliki” dla tego depotu nie wykazało problemów blokujących przesyłanie',

  // --- DepotMatrix：karty / rozmiar / ścieżki ---
  '＋ 新建 Depot': '+ Nowy depot',
  '不上传': 'Nie przesyłany',
  '这个 Depot 会随构建上传；点击改为不上传':
    'Ten depot jest dołączany do builda; kliknij, aby wykluczyć go z przesyłania',
  '这个 Depot 不会上传；点击改为上传':
    'Ten depot jest wykluczony z przesyłania; kliknij, aby go dołączyć',
  '切换 {platform} Depot 上传': 'Przełącz przesyłanie depotu {platform}',
  '创建目录': 'Utwórz folder',
  '用「导入文件」导入这个 Depot 时记录的时间':
    'Czas zapisany przy imporcie tego depotu przez „Importuj pliki”',
  '这个 Depot 没有导入记录；显示的是内容目录里最新文件的修改时间':
    'Ten depot nie ma zapisu importu; wyświetlany jest czas modyfikacji najnowszego pliku w folderze zawartości',
  '导入时间': 'Czas importu',
  '存档保护': 'Ochrona zapisów',
  '没标任何玩家数据文件': 'Nie oznaczono żadnych plików danych gracza',

  // --- DepotMatrix：podejrzane / wykluczone pliki / stan pusty ---
  '会被上传的可疑文件': 'Podejrzane pliki, które zostaną przesłane',
  '这些应该加进 FileExclusion': 'Te należy dodać do FileExclusion',
  '被 FileExclusion 挡下的文件': 'Pliki wykluczone przez FileExclusion',
  '… 还有 {n} 个': {
    one: '… i jeszcze {n} element',
    few: '… i jeszcze {n} elementy',
    many: '… i jeszcze {n} elementów',
    other: '… i jeszcze {n} elementu'
  },
  '没有文件被排除。': 'Nie wykluczono żadnych plików.',
  '点击右上角「新建 Depot」': 'Kliknij „Nowy depot” w prawym górnym rogu',
  '也可以将游戏文件夹或游戏压缩包拖进窗口，直接导入 Depot':
    'Możesz też przeciągnąć do okna folder gry lub archiwum gry, aby zaimportować depot',

  // --- DepotMatrix：powiadomienia ---
  '创建失败': 'Nie udało się utworzyć',
  '已创建 {path}': 'Utworzono {path}',
  '{path} 早就存在': '{path} już istnieje',

  // --- AppCard ---
  '拖动调整顺序/分类；点击切换到 {name}':
    'Przeciągnij, aby zmienić kolejność lub grupę; kliknij, aby przełączyć na {name}'
}
