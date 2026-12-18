/**
 * Panele obszaru roboczego: BranchPanel / ConsoleLog / NewDepotSlideover / AppHeader
 */
export default {
  // —— BranchPanel：nagłówek / etykieta gałęzi ——
  '从后台刷新分支（Web API GetAppBetas）': 'Odśwież gałęzie z backendu (Web API GetAppBetas)',
  'default 无效，Steam 会改为空': 'default jest nieprawidłowe — Steam zamieni je na puste',
  '分支设为 default 无效：Steam 会把它当作空，不自动发布到任何分支':
    'Ustawienie gałęzi na default jest nieprawidłowe: Steam potraktuje ją jako pustą i nie opublikuje automatycznie na żadnej gałęzi',

  // —— BranchPanel：przyciski gałęzi / nowa / zarządzanie ——
  '分支': 'Gałęzie',
  '后台 BuildID {id}{desc}': 'BuildID w backendzie {id}{desc}',
  '后台分支（Web API）': 'Gałąź w backendzie (Web API)',
  '本机记下的分支': 'Gałąź zapisana lokalnie',
  '清空分支：构建只生成，不自动设到任何分支（上传后可在「生成版本上线」面板上线）':
    'Wyczyść gałąź: build zostanie tylko wygenerowany i nie zostanie automatycznie przypisany do żadnej gałęzi (po przesłaniu możesz go opublikować w panelu „Publikuj buildy”)',
  '不设分支': 'Bez gałęzi',
  '管理本机记录的分支；后台分支只读': 'Zarządzaj lokalnie zapisanymi gałęziami; gałęzie w backendzie są tylko do odczytu',
  '管理分支': 'Zarządzaj gałęziami',
  '分支已切换到 "{branch}"': 'Przełączono gałąź na „{branch}”',
  '已清空分支：构建只生成，不自动设到任何分支':
    'Wyczyszczono gałąź: build zostanie tylko wygenerowany i nie zostanie automatycznie przypisany do żadnej gałęzi',

  // —— ConsoleLog：pasek tytułu ——
  '构建输出': 'Dane wyjściowe builda',
  '退出码 {code}': 'Kod wyjścia {code}',
  '{n} 行': {
    one: '{n} wiersz',
    few: '{n} wiersze',
    many: '{n} wierszy',
    other: '{n} wiersza'
  },
  '打开后 steamcmd 会逐个文件打印，日志会长很多 —— 排查「到底传了哪些文件」时才需要':
    'Po włączeniu steamcmd wypisze każdy plik, przez co log będzie znacznie dłuższy — przydatne tylko przy sprawdzaniu, które pliki faktycznie zostały przesłane',
  '详细日志': 'Szczegółowy log',
  '自动滚动': 'Automatyczne przewijanie',
  '复制': 'Kopiuj',
  '清空': 'Wyczyść',
  '中止': 'Przerwij',

  // —— ConsoleLog：potrzebne dane wejściowe / przesyłanie udane ——
  '等你在手机上点确认…（盾牌图标 → 确认登录）':
    'Czekam na potwierdzenie w telefonie… (ikona tarczy → potwierdź logowanie)',
  '输入后回车': 'Wpisz i naciśnij Enter',
  '提交': 'Wyślij',
  'Steam 要 Steam Guard 验证码 —— 手机 Steam App 的「Steam 令牌」页或邮件里的那串码':
    'Steam wymaga kodu Steam Guard — tego z zakładki „Steam Guard” w mobilnej aplikacji Steam lub z wiadomości e-mail',
  '验证码': 'Kod',
  '带验证码重试': 'Ponów z kodem',
  '上传成功，已自动上线到「{branch}」分支（BuildID {id}）。':
    'Przesłano i automatycznie opublikowano na gałęzi „{branch}” (BuildID {id}).',
  '上传成功，但未设置上线分支（BuildID {id}）。':
    'Przesłano, ale nie ustawiono gałęzi publikacji (BuildID {id}).',
  '上传成功，但「{branch}」分支尚未指向这次构建（BuildID {id}）。':
    'Przesłano, ale gałąź „{branch}” nie wskazuje jeszcze na ten build (BuildID {id}).',
  '知道了': 'Rozumiem',

  // —— NewDepotSlideover：nagłówek / odczyt backendu ——
  '新建 Depot': 'Nowy depot',
  '只在本地记录，不会写进 vdf': 'Zapisywane tylko lokalnie, nie jest wpisywane do vdf',
  '用 steamcmd + 已保存的 Steam 账号读后台这个 App 的 Depot 列表':
    'Odczytaj listę depotów tej aplikacji z backendu za pomocą steamcmd i zapisanego konta Steam',
  '读后台': 'Odczytaj backend',

  // —— NewDepotSlideover：pola ——
  'Depot 名称': 'Nazwa depotu',
  '例如 MyGame Content': 'np. MyGame Content',
  '例如 1234561': 'np. 1234561',
  '后台新建时如果留空，Steam 会自动分配一个':
    'Jeśli przy tworzeniu w backendzie pozostawisz puste, Steam przydzieli numer automatycznie',
  '操作系统': 'System operacyjny',
  '架构': 'Architektura',
  '本地 · SteamPipe': 'Lokalnie · SteamPipe',
  'vdf 里真正生效的部分': 'Część, która faktycznie działa w vdf',
  '这个 App 已经有 {platform} 的 Depot（{id}）。':
    'Ta aplikacja ma już depot dla platformy {platform} ({id}).',
  '确实要再加一个同平台的': 'Tak, dodaj kolejny depot dla tej samej platformy',

  // —— NewDepotSlideover：co zostanie zapisane / przyciski ——
  '会写出什么': 'Co zostanie zapisane',
  '＋ 脚本': '+ Skrypt',
  '＋ 目录': '+ Folder',
  '（未填）': '(nie podano)',
  '创建 Depot': 'Utwórz depot',

  // —— AppHeader：etykieta stanu / podstawowe informacje ——
  '读取失败': 'Nie udało się odczytać',
  'AppID 冲突': 'Konflikt AppID',
  '{n} 项待处理': {
    one: '{n} element wymaga uwagi',
    few: '{n} elementy wymagają uwagi',
    many: '{n} elementów wymaga uwagi',
    other: '{n} elementu wymaga uwagi'
  },
  '改 AppID / 描述 / 项目文件夹 / 构建缓存目录':
    'Zmień AppID / opis / folder projektu / folder pamięci podręcznej builda',
  '编辑': 'Edytuj',
  '{n} 个 Depot': {
    one: '{n} depot',
    few: '{n} depoty',
    many: '{n} depotów',
    other: '{n} depotu'
  },
  '构建脚本': 'Skrypt builda',

  // —— AppHeader：blok konfliktu AppID ——
  '同时被这些本地 App 使用：': 'jest również używane przez te lokalne aplikacje:',
  '。': '.',
  '给其中一个跑构建，内容会传到': 'Uruchomienie builda dla jednej z nich prześle zawartość do ',
  '同一个 Steam App': 'tej samej aplikacji Steam',
  ' 上。请到 Steamworks 后台核对各自的 AppID —— 本地读不到，只有后台有。':
    '. Sprawdź AppID każdej z tych aplikacji w backendzie Steamworks — lokalnie nie da się ich odczytać, dostępne są tylko w backendzie.',

  // —— AppHeader：lista wymagających uwagi ——
  '待处理': 'Wymaga uwagi',
  '{n} 项': {
    one: '{n} element',
    few: '{n} elementy',
    many: '{n} elementów',
    other: '{n} elementu'
  },
  '另有 {n} 项已忽略（在「编辑」里恢复）': {
    one: 'Dodatkowo {n} element zignorowany (przywróć w „Edytuj”)',
    few: 'Dodatkowo {n} elementy zignorowane (przywróć w „Edytuj”)',
    many: 'Dodatkowo {n} elementów zignorowanych (przywróć w „Edytuj”)',
    other: 'Dodatkowo {n} elementu zignorowanego (przywróć w „Edytuj”)'
  },
  '只这一次不提示 —— 重开应用会回来': 'Pomiń tylko tym razem — po ponownym otwarciu aplikacji wróci',
  '写进设置，以后都不再提示（原文完全一样才算同一条，路径变了会重新报）。想恢复去「编辑」里':
    'Zapisane w ustawieniach i nigdy więcej nie będzie wyświetlane (za ten sam element uznaje się tylko identyczny tekst źródłowy; zmiana ścieżki spowoduje ponowne zgłoszenie). Przywróć w „Edytuj”.',
  '读取 App 失败': 'Nie udało się odczytać aplikacji'
}
