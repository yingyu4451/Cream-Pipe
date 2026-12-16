/**
 * Store warstwy renderowania: powiadomienia, etykiety stanu, nazwy kroków
 */
export default {
  // —— górny pasek / katalog SteamSDK ——
  '常见位置没找到 SteamSDK —— 手动选一下它所在的文件夹':
    'Nie znaleziono SteamSDK w typowych lokalizacjach — wybierz ręcznie folder, w którym się znajduje',
  '先选一个 SteamSDK 目录': 'Najpierw wybierz folder SteamSDK',
  '这个目录里没有 tools\\ContentBuilder —— {dir}': 'W tym folderze nie ma tools\\ContentBuilder — {dir}',

  // —— aktualizacja własna ——
  '没读到安装包地址，过一会儿再点「检查更新」':
    'Nie udało się odczytać adresu instalatora — spróbuj ponownie „Sprawdź aktualizacje” za chwilę',
  '检查失败': 'Sprawdzenie nie powiodło się',
  '刚才那份已经是最新的了': 'Ostatnio pobrana wersja jest już najnowsza',
  '增量包下好了（v{version}），点「重启并安装」':
    'Pobrano aktualizację (v{version}) — kliknij „Uruchom ponownie i zainstaluj”',
  '下载好了，点「重启并安装」': 'Pobrano — kliknij „Uruchom ponownie i zainstaluj”',
  '下载失败': 'Nie udało się pobrać',
  '先点「下载更新」': 'Najpierw kliknij „Pobierz aktualizację”',
  '安装失败': 'Nie udało się zainstalować',
  '已经把新版所在的位置打开了 —— 关掉工具，替换掉你那个 exe':
    'Otwarto folder z nową wersją — zamknij narzędzie i zastąp swój plik exe',
  '登录凭证已删除': 'Usunięto dane logowania',

  // —— synchronizacja skryptów builda ——
  '先等这次任务跑完再更新脚本':
    'Poczekaj, aż to zadanie się zakończy, zanim zaktualizujesz skrypty',
  '构建脚本写入失败': 'Nie udało się zapisać skryptów builda',
  '已更新 {n} 个构建脚本': {
    one: 'Zaktualizowano {n} skrypt builda',
    few: 'Zaktualizowano {n} skrypty builda',
    many: 'Zaktualizowano {n} skryptów builda',
    other: 'Zaktualizowano {n} skryptu builda'
  },
  '构建脚本已是最新': 'Skrypty builda są aktualne',

  // —— powiadomienia / ignorowanie ——
  '没记下来': 'Nie udało się zapisać',
  '永久忽略了，重开也不会再提示': 'Zignorowano na zawsze — po ponownym otwarciu nie pojawi się ponownie',
  '这次先不提示了（重开应用会回来）': 'Pominięto tym razem (po ponownym otwarciu aplikacji wróci)',
  '恢复提示': 'Przywróć',

  // —— przełącznik przesyłania depotu ——
  '切换失败': 'Nie udało się przełączyć',
  '这个 Depot 会随构建上传': 'Ten depot będzie przesyłany razem z buildem',
  '已关闭这个 Depot 的上传，构建时跳过': 'Wyłączono przesyłanie tego depotu — zostanie pominięty podczas builda',

  // —— tabela platform / odczyt backendu ——
  '先把 AppID 填成数字': 'Najpierw wpisz AppID jako liczbę',
  '后台还有 {n} 个 Depot 没有平台行可放：先在平台表里加一行，再读一次。': {
    one: 'W backendzie został {n} depot bez wiersza platformy: dodaj wiersz w tabeli platform i odczytaj ponownie.',
    few: 'W backendzie zostały {n} depoty bez wiersza platformy: dodaj wiersz w tabeli platform i odczytaj ponownie.',
    many: 'W backendzie zostało {n} depotów bez wiersza platformy: dodaj wiersz w tabeli platform i odczytaj ponownie.',
    other: 'W backendzie zostało {n} depotu bez wiersza platformy: dodaj wiersz w tabeli platform i odczytaj ponownie.'
  },
  '已从后台填入 {n} 个 Depot（{app}）': {
    one: 'Uzupełniono z backendu {n} depot ({app})',
    few: 'Uzupełniono z backendu {n} depoty ({app})',
    many: 'Uzupełniono z backendu {n} depotów ({app})',
    other: 'Uzupełniono z backendu {n} depotu ({app})'
  },
  '已从后台填入 {n} 个 Depot': {
    one: 'Uzupełniono z backendu {n} depot',
    few: 'Uzupełniono z backendu {n} depoty',
    many: 'Uzupełniono z backendu {n} depotów',
    other: 'Uzupełniono z backendu {n} depotu'
  },
  '后台这个 App 下还没有 Depot': 'Ta aplikacja nie ma jeszcze depotów w backendzie',
  '平台行不够用了：先去平台表里加一行，再勾这个后台 Depot。':
    'Brakuje wierszy platform: dodaj wiersz w tabeli platform, a potem zaznacz ten depot z backendu.',
  '至少要选一个平台': 'Wybierz co najmniej jedną platformę',
  '每个平台的 DepotID 都必须是数字': 'DepotID każdej platformy musi być liczbą',
  'DepotID 有重复': 'Zduplikowany DepotID',
  'DepotID 必须是数字': 'DepotID musi być liczbą',
  '{platform} 的内容目录不能为空': 'Folder zawartości dla platformy {platform} nie może być pusty',
  '内容目录不能为空': 'Folder zawartości nie może być pusty',
  '平台未知': 'Nieznana platforma',
  '64 位': '64-bit',

  // —— foldery / aplikacja ——
  '已创建 {name}（{n} 个 Depot），并建好 {made} 个内容目录': {
    one: 'Utworzono {name} ({n} depot); liczba utworzonych folderów zawartości: {made}',
    few: 'Utworzono {name} ({n} depoty); liczba utworzonych folderów zawartości: {made}',
    many: 'Utworzono {name} ({n} depotów); liczba utworzonych folderów zawartości: {made}',
    other: 'Utworzono {name} ({n} depotu); liczba utworzonych folderów zawartości: {made}'
  },
  '已创建 {name}': 'Utworzono {name}',
  '已创建 {name}（{n} 个 Depot）': {
    one: 'Utworzono {name} ({n} depot)',
    few: 'Utworzono {name} ({n} depoty)',
    many: 'Utworzono {name} ({n} depotów)',
    other: 'Utworzono {name} ({n} depotu)'
  },
  '已改名为 {name}': 'Zmieniono nazwę na {name}',
  '已删除 {name}{dirs}{skip}': 'Usunięto {name}{dirs}{skip}',
  '，连同 {n} 个内容目录': {
    one: ', wraz z {n} folderem zawartości',
    few: ', wraz z {n} folderami zawartości',
    many: ', wraz z {n} folderami zawartości',
    other: ', wraz z {n} folderu zawartości'
  },
  '（{n} 个目录不在 buildsRoot 内，已跳过）': {
    one: ' ({n} folder poza buildsRoot — pominięto)',
    few: ' ({n} foldery poza buildsRoot — pominięto)',
    many: ' ({n} folderów poza buildsRoot — pominięto)',
    other: ' ({n} folderu poza buildsRoot — pominięto)'
  },

  // —— przesyłanie / wyniki builda ——
  '这次日志里没有 BuildID —— 不是正式上传（Preview / 本地构建都不带 BuildID）':
    'W tym logu nie ma BuildID — to nie było prawdziwe przesyłanie (podgląd i buildy lokalne nie mają BuildID)',
  '✔ 已上传：BuildID {id}': '✔ Przesłano: BuildID {id}',
  '已上传 {app}（BuildID {id}）': 'Przesłano {app} (BuildID {id})',
  '已上传（BuildID {id}）': 'Przesłano (BuildID {id})',
  '构建脚本不是最新（{files}），已中止预览上传：点右上角「构建脚本需更新」同步后再试':
    'Skrypty builda nie są aktualne ({files}) — przerwano podgląd przesyłania: kliknij „Skrypty builda wymagają aktualizacji” w prawym górnym rogu, zsynchronizuj i spróbuj ponownie',
  '构建脚本不是最新（{files}），已中止上传：点右上角「构建脚本需更新」同步后再试':
    'Skrypty builda nie są aktualne ({files}) — przerwano przesyłanie: kliknij „Skrypty builda wymagają aktualizacji” w prawym górnym rogu, zsynchronizuj i spróbuj ponownie',
  '— 进程结束，退出码 {code} —': '— proces zakończony, kod wyjścia {code} —',
  '构建失败，退出码 {code}': 'Build nie powiódł się, kod wyjścia {code}',
  '构建没能启动': 'Nie udało się uruchomić builda',
  '内容已经进本地服务器了 —— 重启 Steam 就能下到':
    'Zawartość trafiła na lokalny serwer — uruchom ponownie Steam, aby ją pobrać',
  '构建成功，但 htdocs 里还是空的': 'Build powiódł się, ale htdocs jest wciąż pusty',

  // —— powiadomienia systemowe ——
  '出错了': 'Coś poszło nie tak',
  '检查配置通过': 'Konfiguracja sprawdzona pomyślnie',
  '内容已送进本地服务器': 'Zawartość wysłana na lokalny serwer',
  '预览完成': 'Podgląd zakończony',
  '上传完成': 'Przesyłanie zakończone',
  '全部 App': 'Wszystkie aplikacje',
  '{who} · 退出码 {code}': '{who} · kod wyjścia {code}',
  '{who} · 结构与排除规则都没问题': '{who} · struktura i reguły wykluczeń są w porządku',
  '{who} · 重启 Steam 后就能从本机下到': '{who} · po restarcie Steam będzie do pobrania z tego komputera',
  '{who} · 空跑成功，没有上传任何东西': '{who} · przebieg testowy zakończony — nic nie przesłano',
  '{who} · 去 Steamworks 把这次构建上线': '{who} · opublikuj ten build w Steamworks',
  '> check.ps1（所有 App）': '> check.ps1 (wszystkie aplikacje)',
  '(全部)': '(wszystkie)',

  // —— dodawanie/usuwanie depotów / przeciąganie / import ——
  '一个都没勾': 'Nic nie zaznaczono',
  '加了 {n} 个，失败：{list}': {
    one: 'Dodano {n}, nie udało się: {list}',
    few: 'Dodano {n}, nie udało się: {list}',
    many: 'Dodano {n}, nie udało się: {list}',
    other: 'Dodano {n}, nie udało się: {list}'
  },
  '；': '; ',
  '已加入 {n} 个 Depot': {
    one: 'Dodano {n} depot',
    few: 'Dodano {n} depoty',
    many: 'Dodano {n} depotów',
    other: 'Dodano {n} depotu'
  },
  '这个 App 还没有 AppID，读不了后台': 'Ta aplikacja nie ma jeszcze AppID — nie można odczytać backendu',
  '需要先在设置里保存 Steam 账号密码': 'Najpierw zapisz nazwę konta i hasło Steam w Ustawieniach',
  '读不到后台': 'Nie udało się odczytać backendu',
  '本地已经有 Depot {id}（{platform}）了': 'Lokalnie istnieje już depot {id} ({platform})',
  '本地还没有这个 DepotID。点右上角「读后台」能核对后台有没有。':
    'Tego DepotID nie ma jeszcze lokalnie. Kliknij „Odczytaj backend” w prawym górnym rogu, aby sprawdzić, czy istnieje w backendzie.',
  '后台有：{platform} · 最近构建 {id}': 'W backendzie: {platform} · ostatni build {id}',
  '后台有：{platform} · 还没有构建': 'W backendzie: {platform} · brak buildów',
  '后台这个 App 下没有这个 DepotID —— 要么打错了，要么后台还没建':
    'W backendzie ta aplikacja nie ma tego DepotID — albo jest błędny, albo depotu jeszcze nie utworzono',
  '已新建 Depot {file}': 'Utworzono depot {file}',
  '已把 {n} 个 vdf 收进 scripts\\{dir}': {
    one: 'Przeniesiono {n} plik vdf do scripts\\{dir}',
    few: 'Przeniesiono {n} pliki vdf do scripts\\{dir}',
    many: 'Przeniesiono {n} plików vdf do scripts\\{dir}',
    other: 'Przeniesiono {n} pliku vdf do scripts\\{dir}'
  },
  '已保存（文件重命名为 {file}）': 'Zapisano (plik zmienił nazwę na {file})',
  '添加失败': 'Nie udało się dodać',
  '已添加 Depot {id}，并建好目录 {path}': 'Dodano depot {id} i utworzono folder {path}',
  '已添加 Depot {id}': 'Dodano depot {id}',
  '删除失败': 'Nie udało się usunąć',
  '已删除该 Depot': 'Usunięto ten depot',
  '已打开登录窗口：在里面的 steamcmd 提示符下执行 login {account}':
    'Otwarto okno logowania: w wierszu steamcmd wpisz login {account}',
  '<账号>': '<konto>',
  '正在中止…': 'Przerywanie…',
  '已提交验证码': 'Wysłano kod',
  '读不出来': 'Nie udało się odczytać',
  '没什么可同步的': 'Nie ma czego synchronizować',
  '补不进来': 'Nie udało się dodać',
  '已把 Depot {id} 补进本地': 'Dodano depot {id} lokalnie',
  '读不了这个路径': 'Nie można odczytać tej ścieżki',
  '先选一个 App': 'Najpierw wybierz aplikację',
  '放不进去': 'Nie udało się tam umieścić',
  '已复制进 {path}': 'Skopiowano do {path}',
  '先选一个有 AppID 的 App': 'Najpierw wybierz aplikację z AppID',
  '清空失败': 'Nie udało się wyczyścić',
  '已清空 {app} 的 Steam 成就': 'Wyczyszczono osiągnięcia Steam dla {app}',
  '检查文件失败': 'Sprawdzanie plików nie powiodło się',
  'Depot {id}：发现 {n} 个会挡住上传的问题': {
    one: 'Depot {id}: znaleziono {n} problem blokujący przesyłanie',
    few: 'Depot {id}: znaleziono {n} problemy blokujące przesyłanie',
    many: 'Depot {id}: znaleziono {n} problemów blokujących przesyłanie',
    other: 'Depot {id}: znaleziono {n} problemu blokującego przesyłanie'
  },
  'Depot {id}：通过，有 {n} 个警告可以看一眼': {
    one: 'Depot {id}: zaliczony, jest {n} ostrzeżenie do sprawdzenia',
    few: 'Depot {id}: zaliczony, są {n} ostrzeżenia do sprawdzenia',
    many: 'Depot {id}: zaliczony, jest {n} ostrzeżeń do sprawdzenia',
    other: 'Depot {id}: zaliczony, jest {n} ostrzeżenia do sprawdzenia'
  },
  'Depot {id}：检查通过，没有发现问题': 'Depot {id}: sprawdzenie przeszło, nie znaleziono problemów',

  // —— lokalny serwer zawartości / znacznik zapisu ——
  '改不了': 'Nie udało się zmienić',
  '这个 App 的构建会传进本地内容服务器': 'Buildy tej aplikacji będą przesyłane na lokalny serwer zawartości',
  '已改回正常上传 Steam': 'Przywrócono normalne przesyłanie do Steam',
  '已更新玩家存档标记': 'Zaktualizowano znacznik zapisu gracza',
  '本地内容服务器已启动：{url}': 'Uruchomiono lokalny serwer zawartości: {url}',
  '本地内容服务器已停': 'Zatrzymano lokalny serwer zawartości',
  '写不了 steam_dev.cfg': 'Nie można zapisać steam_dev.cfg',
  '已写入 {file}{backup}': 'Zapisano {file}{backup}',
  '（原文件备份成 .bak）': ' (oryginał skopiowany jako .bak)',
  '内容服务器起不来': 'Nie udało się uruchomić serwera zawartości',
  '写不进 vdf': 'Nie można zapisać vdf',
  '打不开': 'Nie udało się otworzyć',
  '密码没存上': 'Nie udało się zapisać hasła',
  '保存失败': 'Nie udało się zapisać',
  '已保存': 'Zapisano',
  '读取失败': 'Nie udało się odczytać',
  '启动失败': 'Nie udało się uruchomić',
  '还在处理上一个导入，稍等一下': 'Trwa jeszcze przetwarzanie poprzedniego importu — chwileczkę',

  // —— depoty z backendu: Web API najpierw, platformy uzupełnia steamcmd ——
  '部分 Depot 的平台还在识别…': 'Trwa rozpoznawanie platformy niektórych depotów…',
  '有 Depot 的平台没认出来': 'Nie udało się rozpoznać platformy niektórych depotów',
  '后台列表读到了，正在补平台信息…': 'Odczytano listę z backendu — dopełnianie informacji o platformach…',
  '已读到 {n} 个 Depot，正在补平台信息…': {
    one: 'Odczytano {n} depot — dopełnianie informacji o platformach…',
    few: 'Odczytano {n} depoty — dopełnianie informacji o platformach…',
    many: 'Odczytano {n} depotów — dopełnianie informacji o platformach…',
    other: 'Odczytano {n} depotu — dopełnianie informacji o platformach…'
  },
  '后台读到了 {n} 个 Depot，但补平台信息失败：{error}': {
    one: 'Odczytano z backendu {n} depot, ale nie udało się dopełnić informacji o platformie: {error}',
    few: 'Odczytano z backendu {n} depoty, ale nie udało się dopełnić informacji o platformie: {error}',
    many: 'Odczytano z backendu {n} depotów, ale nie udało się dopełnić informacji o platformie: {error}',
    other: 'Odczytano z backendu {n} depotu, ale nie udało się dopełnić informacji o platformie: {error}'
  }
}
