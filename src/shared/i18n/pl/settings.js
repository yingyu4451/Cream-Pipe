/**
 * Ustawienia i logi: SettingsView.vue / HistoryView.vue / LoginConsole.vue
 */
export default {
  // —— język interfejsu ——
  '界面语言': 'Język interfejsu',
  '跟随系统': 'Zgodnie z systemem',
  '跟随系统 → {name}': 'Zgodnie z systemem → {name}',

  // —— ustawienia: szkielet strony ——
  'SDK 路径': 'Ścieżka SDK',
  '项目文件夹默认创建位置': 'Domyślna lokalizacja folderu projektu',
  '默认项目文件夹不能为空': 'Domyślny folder projektu nie może być pusty',
  '默认项目文件夹已保存': 'Zapisano domyślny folder projektu',
  '选择…': 'Wybierz…',
  '保存': 'Zapisz',

  // —— ustawienia: ścieżka SDK ——
  '打开 Steamworks 官方下载页。要登录有该 App 权限的 Steamworks 账号，没有匿名直链':
    'Otwiera oficjalną stronę pobierania Steamworks. Musisz zalogować się na konto Steamworks z uprawnieniami do tej aplikacji; nie ma anonimowego bezpośredniego linku',
  '下载 Steamworks SDK': 'Pobierz Steamworks SDK',
  '在资源管理器里打开构建目录：{path}': 'Otwórz folder builda w Eksploratorze plików: {path}',
  '还没检测到构建目录，先把上面的 SDK 路径指到解压后的 SteamSDK':
    'Nie wykryto jeszcze folderu builda — najpierw wskaż powyższą ścieżkę SDK na rozpakowany folder SteamSDK',
  '构建目录': 'Folder builda',
  '还没装 SDK —— 下完解压到任意目录，再把上面的路径指过去':
    'SDK nie jest jeszcze zainstalowane — pobierz je, rozpakuj w dowolnym miejscu, a potem wskaż powyższą ścieżkę',
  'SDK 根目录': 'Katalog główny SDK',
  'scripts 目录': 'Folder scripts',
  'output 目录': 'Folder output',
  '把工具自带的 build.ps1 / check.ps1 写进 SDK 的 tools\\ContentBuilder（内容一样的不重写）':
    'Zapisuje dołączone build.ps1 / check.ps1 do tools\\ContentBuilder w SDK (pliki o identycznej zawartości nie są nadpisywane)',
  '写入中…': 'Zapisywanie…',
  '安装/修复脚本': 'Zainstaluj/napraw skrypty',
  '这个安装包不完整（缺自带的 {files}）—— 重新装一次工具':
    'Ten instalator jest niekompletny (brakuje dołączonych plików {files}) — zainstaluj narzędzie ponownie',
  '{files} 没写进去': 'Nie zapisano {files}',
  '脚本和工具自带的版本不一致': 'Skrypty różnią się od wersji dołączonej do narzędzia',
  '写入失败': 'Nie udało się zapisać',
  '已写入 {n} 个脚本': {
    one: 'Zapisano {n} skrypt',
    few: 'Zapisano {n} skrypty',
    many: 'Zapisano {n} skryptów',
    other: 'Zapisano {n} skryptu'
  },
  '脚本已是最新': 'Skrypty są aktualne',
  '路径已保存，检查已刷新': 'Zapisano ścieżkę i odświeżono sprawdzanie',
  '打不开构建目录': 'Nie udało się otworzyć folderu builda',

  // —— ustawienia: dane logowania ——
  '登录凭据': 'Dane logowania',
  '已保存': 'Zapisano',
  '未保存': 'Nie zapisano',
  '系统不支持加密存储': 'Ten system nie obsługuje szyfrowanego przechowywania',
  'Steam 账号名（不是邮箱）': 'Nazwa konta Steam (nie e-mail)',
  'Steam 密码': 'Hasło Steam',
  'Steam Guard 验证码': 'Kod Steam Guard',
  '例如 K4F2B': 'np. K4F2B',
  '等你在手机上点确认 —— 打开 Steam App，点「确认登录」':
    'Czekam na potwierdzenie w telefonie — otwórz aplikację Steam i dotknij „Potwierdź logowanie”',
  '正在用 steamcmd 登录，第一次要十几秒…': 'Logowanie przez steamcmd — pierwsza próba zajmuje kilkanaście sekund…',
  '登录验证通过，账号和密码已保存': 'Weryfikacja logowania przeszła — konto i hasło zostały zapisane',
  'Steam 说密码不对（Invalid Password）——账号名不是邮箱，检查一下大小写':
    'Steam odrzucił hasło (Invalid Password) — nazwa konta to nie adres e-mail; sprawdź wielkość liter',
  'Steam 要一个 Steam Guard 验证码，填到上面后再点一次「登录 Steam」':
    'Steam wymaga kodu Steam Guard — wpisz go powyżej i kliknij ponownie „Zaloguj się do Steam”',
  '等手机确认超时了 —— 在 Steam App 右下角盾牌里点「确认登录」后再试':
    'Minął czas oczekiwania na potwierdzenie w telefonie — dotknij „Potwierdź logowanie” pod ikoną tarczy w prawym dolnym rogu aplikacji Steam i spróbuj ponownie',
  'Steam 暂时限制了登录尝试（Rate Limit），等几分钟再试':
    'Steam tymczasowo ogranicza próby logowania (Rate Limit) — odczekaj kilka minut i spróbuj ponownie',
  '找不到 steamcmd.exe —— 先在上面把 SDK 路径配对':
    'Nie znaleziono steamcmd.exe — najpierw ustaw poprawną ścieżkę SDK powyżej',
  '先填 Steam 账号名': 'Najpierw wpisz nazwę konta Steam',
  '先填 Steam 密码': 'Najpierw wpisz hasło Steam',
  '密码没存上': 'Nie udało się zapisać hasła',
  '登录没成功，也没认出具体原因': 'Logowanie nie powiodło się i nie udało się rozpoznać przyczyny',
  '打开系统命令行窗口，自己用 steamcmd 登录（内置窗口打不开时用这个）':
    'Otwórz systemowe okno wiersza poleceń i zaloguj się samodzielnie przez steamcmd (użyj, gdy nie można otworzyć wbudowanego okna)',
  '打开 steamcmd': 'Otwórz steamcmd',
  '删除登录凭证': 'Usuń dane logowania',
  '正在登录…': 'Logowanie…',
  '登录 Steam': "Zaloguj się",

  // —— ustawienia: klucz Web API ——
  'Steamworks Web API 密钥': 'Klucz Steamworks Web API',
  '已保存 ····{tail}': 'Zapisano ····{tail}',
  '32 位十六进制 Publisher 密钥': '32-znakowy szesnastkowy klucz Publisher',
  '加密保存': 'Zapisz zaszyfrowany',
  '清除': 'Wyczyść',
  '测试中…': 'Testowanie…',
  '测试密钥': 'Przetestuj klucz',
  '获取密钥': 'Pozyskaj klucz',
  '密钥已用 DPAPI 加密保存': 'Klucz zaszyfrowano przez DPAPI i zapisano',
  '已清除密钥': 'Wyczyszczono klucz',
  '密钥无效或权限不够（需要 Publisher 级别）':
    'Klucz jest nieprawidłowy lub brakuje mu uprawnień (wymagany poziom Publisher)',
  "本地密钥": "Klucz lokalny",
  "服务器中转": "Serwer przekazujący",
  "服务器地址": "Adres serwera",
  "服务器访问密钥": "Klucz dostępu do serwera",
  "已保存，留空则不修改": "Zapisano — pozostaw puste, aby nie zmieniać",
  "测试连接": "Testuj połączenie",
  "打开服务器管理页": "Otwórz stronę administracji serwera",
  "服务器配置已保存": "Zapisano ustawienia serwera",
  "已清除服务器配置": "Wyczyszczono ustawienia serwera",
  "服务器地址格式不正确": "Nieprawidłowy adres serwera",
  "请输入服务器访问密钥": "Wpisz klucz dostępu do serwera",
  "还没有配置 Web API 中转服务器": "Serwer przekazujący Web API nie jest skonfigurowany",
  "连接 Web API 中转服务器失败：{message}": "Nie można połączyć się z serwerem przekazującym Web API: {message}",
  "中转服务器拒绝访问：服务器访问密钥无效或已失效": "Serwer przekazujący odmówił dostępu: klucz dostępu jest nieprawidłowy lub wygasł",
  "中转服务器还没有配置 Steamworks Web API 密钥": "Na serwerze przekazującym nie skonfigurowano klucza Steamworks Web API",
  '密钥可用，能看到 {n} 个 App': {
    one: 'Klucz działa — widoczna {n} aplikacja',
    few: 'Klucz działa — widoczne {n} aplikacje',
    many: 'Klucz działa — widocznych {n} aplikacji',
    other: 'Klucz działa — widoczne {n} aplikacji'
  },

  // —— ustawienia: skalowanie interfejsu ——
  '界面缩放': 'Skalowanie interfejsu',
  '缩小 5%': 'Pomniejsz o 5%',
  '界面缩放百分比': 'Procent skalowania interfejsu',
  '放大 5%': 'Powiększ o 5%',

  // —— ustawienia: o programie i aktualizacje ——
  '关于': 'O programie',
  '读取版本中…': 'Odczytywanie wersji…',
  '有新版本 v{version}': 'Dostępna nowa wersja v{version}',
  '已是最新': 'Aktualna wersja',
  '检查中…': 'Sprawdzanie…',
  '检查更新': 'Sprawdź aktualizacje',
  '新版本': 'Nowa wersja',
  '（当前 v{current}）': ' (obecnie v{current})',
  '增量下载': 'Pobieranie przyrostowe',
  '（全量 {size}）': ' (pełne {size})',
  '未知大小': 'Nieznany rozmiar',
  '下载新版安装包；装在系统里的版本会走增量下载':
    'Pobiera nowy instalator; wersje zainstalowane w systemie korzystają z pobierania przyrostowego',
  'GitHub 这次没返回 release 的资产列表（刚发版时偶尔会这样）。过一会儿再点一次「检查更新」就有了，或者点「在 GitHub 上看」手动下载。':
    'GitHub tym razem nie zwrócił listy plików wydania (czasem zdarza się to zaraz po publikacji). Odczekaj chwilę i kliknij ponownie „Sprawdź aktualizacje” albo kliknij „Zobacz na GitHubie”, aby pobrać ręcznie.',
  '下载中…': 'Pobieranie…',
  '下载更新': 'Pobierz aktualizację',
  '没读到安装包': 'Nie znaleziono instalatora',
  '打开下载位置': 'Otwórz folder pobierania',
  '重启并安装': 'Uruchom ponownie i zainstaluj',
  '在 GitHub 上看': 'Zobacz na GitHubie',
  '这次没读到 release 的安装包列表（刚发版时偶尔会这样）。过一会儿再点「检查更新」，或者点「在 GitHub 上看」手动下载。':
    'Tym razem nie udało się odczytać listy instalatorów wydania (czasem zdarza się to zaraz po publikacji). Odczekaj chwilę i kliknij „Sprawdź aktualizacje” albo kliknij „Zobacz na GitHubie”, aby pobrać ręcznie.',
  '便携版没有安装目录，也覆盖不了正在运行的自己。':
    'Wersja przenośna nie ma katalogu instalacji i nie może nadpisać samej siebie, gdy działa.',
  '点「打开下载位置」，关掉工具，用新版替换掉你那个 exe 就行。':
    'Kliknij „Otwórz folder pobierania”, zamknij narzędzie i zastąp swój plik exe nową wersją.',
  '增量包已经下好了（只下了改动的部分）。':
    'Paczka przyrostowa została pobrana (tylko zmienione części).',
  '安装包已经下好了。': 'Instalator został pobrany.',
  '点「重启并安装」会关掉工具、起安装程序。':
    'Kliknięcie „Uruchom ponownie i zainstaluj” zamknie narzędzie i uruchomi instalator.',
  'SteamPipe 文档': 'Dokumentacja SteamPipe',
  'Steamworks 构建页': 'Strona buildów Steamworks',
  'GitHub 仓库': 'Repozytorium GitHub',
  '开发者信息': 'Informacje o twórcach',
  '开源协议': 'Licencja open source',

  // —— historia buildów ——
  '构建历史': 'Historia buildów',
  '下的所有构建日志': '— wszystkie logi buildów w nim',
  '最近': 'Najnowsze',
  '筛选文件名': 'Filtruj po nazwie pliku',
  '在资源管理器里打开构建文件夹': 'Otwórz folder builda w Eksploratorze plików',
  '构建文件夹': 'Folder builda',
  '刷新': 'Odśwież',
  '全部': 'Wszystkie',
  '还没有构建日志': 'Brak logów buildów',
  '跑一次「检查配置」或「预览上传」，日志会落在 output 目录并出现在这里。':
    'Uruchom „Sprawdź konfigurację” lub „Podgląd przesyłania”, a logi trafią do folderu output i pojawią się tutaj.',
  '选一个日志': 'Wybierz log',
  '读取失败：{error}': 'Nie udało się odczytać: {error}',
  '读取中…': 'Odczytywanie…',
  '选一个日志看内容': 'Wybierz log, aby zobaczyć jego zawartość',
  '左边列表里点一下文件名；这里会显示明文，可以全选复制。':
    'Kliknij nazwę pliku na liście po lewej; tutaj pojawi się czysty tekst, który możesz zaznaczyć i skopiować.',

  // —— konsola logowania Steam ——
  'Steam 登录控制台': 'Konsola logowania Steam',
  '跑的就是 SDK 里的 steamcmd。已保存账号时会自动发 login 命令，密码 / 验证码在下面输入框回车发送。':
    'Uruchamia steamcmd z SDK. Gdy konto jest zapisane, polecenie login zostanie wysłane automatycznie; hasło / kod wpisz w polu poniżej i naciśnij Enter.',
  '关闭控制台': 'Zamknij konsolę',
  '未连接': 'Nie połączono',
  '等待输入': 'Oczekiwanie na dane',
  '等待手机确认': 'Oczekiwanie na potwierdzenie w telefonie',
  '已结束': 'Zakończono',
  'Steam 正在等你手机上点确认': 'Steam czeka na potwierdzenie w telefonie',
  '—— 拿出手机打开 Steam App，点右下角盾牌图标里的「确认登录」。':
    '— wyjmij telefon, otwórz aplikację Steam i dotknij „Potwierdź logowanie” pod ikoną tarczy w prawym dolnym rogu.',
  '不用在下面输任何东西，确认完它自己会继续。':
    'Nic nie musisz wpisywać poniżej — po potwierdzeniu proces sam będzie kontynuowany.',
  '正在启动 steamcmd…': 'Uruchamianie steamcmd…',
  '输入密码 / 验证码 / steamcmd 命令，回车发送':
    'Wpisz hasło / kod / polecenie steamcmd i naciśnij Enter, aby wysłać',
  '发送': 'Wyślij',
  '发送 Ctrl+C 中断当前命令': 'Wyślij Ctrl+C, aby przerwać bieżące polecenie',
  '内置控制台启动失败': 'Nie udało się uruchomić wbudowanej konsoli',
  '[无法启动内置控制台]': '[Nie udało się uruchomić wbudowanej konsoli]',
  '未知错误': 'Nieznany błąd',
  '可以退回设置页点「打开 steamcmd」登录。':
    'Możesz wrócić do Ustawień i kliknąć „Otwórz steamcmd”, aby się zalogować.',
  '[steamcmd 已退出，退出码 {code}]': '[steamcmd zakończył działanie z kodem {code}]',
  '控制台已经结束了': 'Konsola już się zakończyła',

  // —— przyciski pobierania/instalacji aktualizacji ——
  '取消下载': 'Anuluj pobieranie',
  '正在安装…': 'Instalowanie…',
  '已取消下载': 'Anulowano pobieranie',
  'steamcmd 登录成功，账号已保存（本次没有校验密码，未保存密码）':
    'steamcmd zalogowano — konto zostało zapisane (hasło nie zostało tym razem zweryfikowane ani zapisane)'
}
