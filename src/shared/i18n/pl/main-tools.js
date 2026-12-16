/**
 * Sprawdzanie / logowanie / zapis w procesie głównym: preflight.js / login.js / dropzone.js / vdf-edit.js / vdf.js
 */
export default {
  // --- preflight.js: tytuły / treść / wskazówki problemów z plikami ---
  '…还有 {n} 个': {
    one: '… i jeszcze {n} element',
    few: '… i jeszcze {n} elementy',
    many: '… i jeszcze {n} elementów',
    other: '… i jeszcze {n} elementu'
  },
  '这个 Depot 没有内容目录': 'Ten depot nie ma folderu zawartości',
  '配置里写的内容目录不存在：{path}': 'Folder zawartości z konfiguracji nie istnieje: {path}',
  '(空)': '(puste)',
  '把游戏构建输出到这个目录，或者在「编辑」里改成现有目录。没有内容目录就没法检查文件，也没法上传。':
    'Zbuduj grę do tego folderu lub wskaż istniejący folder w „Edytuj”. Bez folderu zawartości nie można sprawdzić plików ani przesłać zawartości.',
  '文件名里有 Windows 不允许的字符': 'Nazwy plików zawierają znaki niedozwolone w Windows',
  '文件名不能带 < > : " | ? *，Steam 打包会直接失败。改名后重新检查；不想改名就把这些文件加到 Depot 的排除规则里。':
    'Nazwy plików nie mogą zawierać znaków < > : " | ? * — pakowanie Steam zakończy się błędem. Zmień nazwy i sprawdź ponownie; jeśli nie chcesz zmieniać nazw, dodaj te pliki do reguł wykluczeń depotu.',
  '文件路径太长（超过 {max} 个字符）': 'Ścieżka pliku jest zbyt długa (ponad {max} znaków)',
  '{n} 字符：{path}': {
    one: '{n} znak: {path}',
    few: '{n} znaki: {path}',
    many: '{n} znaków: {path}',
    other: '{n} znaku: {path}'
  },
  '超过 {max} 个字符，玩家在 Windows 上解压会失败。把目录层级缩短一层，或者换个更浅的目录。':
    'Ponad {max} znaków — gracze w Windows nie zdołają tego rozpakować. Skróć zagnieżdżenie folderów o jeden poziom lub przenieś pliki do płytszego folderu.',
  '单个文件/文件夹名太长（超过 {max} 个字符）':
    'Nazwa pliku lub folderu jest zbyt długa (ponad {max} znaków)',
  '改短这个名字后重新检查。': 'Skróć tę nazwę i sprawdź ponownie.',
  '有文件只是大小写不同': 'Niektóre pliki różnią się tylko wielkością liter',
  'Steam 区分大小写，但玩家在 Windows 上下载会撞成同一个文件，只剩一个。删掉或改名其中一个。':
    'Steam rozróżnia wielkość liter, ale w Windows te pliki trafią pod tę samą nazwę i zostanie tylko jeden. Usuń lub zmień nazwę jednego z nich.',
  '有快捷方式式的文件（符号链接）': 'Niektóre pliki to skróty (dowiązania symboliczne)',
  'Steam 上传时不保留符号链接，玩家下载到的可能是坏的或空文件。建议删掉或换成真实文件（macOS .app 里的符号链接属正常结构，已自动忽略）。':
    'Steam nie zachowuje dowiązań symbolicznych przy przesyłaniu, więc gracze mogą pobrać uszkodzone lub puste pliki. Usuń je lub zastąp prawdziwymi plikami (dowiązania symboliczne w pakiecie .app z macOS są normalną strukturą i zostały automatycznie pominięte).',
  '有 macOS 自动生成的垃圾文件': 'macOS zostawił pliki śmieciowe w buildzie',
  '{n} 个，例如：{list}': {
    one: '{n} plik, np.: {list}',
    few: '{n} pliki, np.: {list}',
    many: '{n} plików, np.: {list}',
    other: '{n} pliku, np.: {list}'
  },
  '像 .DS_Store、._xxx、__MACOSX 这些是 macOS 顺手生成的，不属于游戏文件。在 Depot 的排除规则里加上 .DS_Store / ._* / __MACOSX 就能挡掉。':
    'Pliki takie jak .DS_Store, ._xxx, __MACOSX tworzy macOS i nie są częścią gry. Dodaj .DS_Store / ._* / __MACOSX do reguł wykluczeń depotu, aby je odfiltrować.',
  'macOS 程序包不完整（找不到可执行文件）':
    'Pakiet aplikacji macOS jest niekompletny (nie znaleziono pliku wykonywalnego)',
  '{path}（{n} 个文件，没有 Contents/MacOS 可执行文件）': {
    one: '{path} ({n} plik, brak pliku wykonywalnego Contents/MacOS)',
    few: '{path} ({n} pliki, brak pliku wykonywalnego Contents/MacOS)',
    many: '{path} ({n} plików, brak pliku wykonywalnego Contents/MacOS)',
    other: '{path} ({n} pliku, brak pliku wykonywalnego Contents/MacOS)'
  },
  '确认这两个 .app 是完整的 macOS 程序，或者从 Depot 里去把它们排除掉。':
    'Upewnij się, że te pakiety .app są kompletnymi aplikacjami macOS, albo wyklucz je z depotu.',
  'macOS 程序包会按目录结构上传': 'Pakiety aplikacji macOS są przesyłane z zachowaniem struktury folderów',
  '{name}（{n} 个文件{sym}）': {
    one: '{name} ({n} plik{sym})',
    few: '{name} ({n} pliki{sym})',
    many: '{name} ({n} plików{sym})',
    other: '{name} ({n} pliku{sym})'
  },
  '，含 {n} 个符号链接': {
    one: ', w tym {n} dowiązanie symboliczne',
    few: ', w tym {n} dowiązania symboliczne',
    many: ', w tym {n} dowiązań symbolicznych',
    other: ', w tym {n} dowiązania symbolicznego'
  },
  'App 的启动方式在 Steamworks 后台的「安装 → 启动选项」里指定（可写 Game.app/Contents/MacOS/Game）；现在的 SteamPipe 直接认 .app 目录，不需要再用 ContentPrep（Valve 已标记为废弃）。':
    'Sposób uruchamiania aplikacji określa się w backendzie Steamworks w „Instalacja → Opcje uruchamiania” (można wpisać Game.app/Contents/MacOS/Game); obecny SteamPipe rozpoznaje katalogi .app bezpośrednio, więc ContentPrep (oznaczony przez Valve jako przestarzały) nie jest już potrzebny.',
  '有不会被上传的空目录': 'Niektóre puste foldery nie zostaną przesłane',
  '{n} 个：{list}': {
    one: '{n} folder: {list}',
    few: '{n} foldery: {list}',
    many: '{n} folderów: {list}',
    other: '{n} folderu: {list}'
  },
  'Steam 只上传文件，空目录不会出现在玩家那边。这条只是说明，不影响上传，可以忽略。':
    'Steam przesyła tylko pliki, więc puste foldery nie trafią do graczy. To tylko informacja — nie wpływa na przesyłanie i można ją zignorować.',
  '这个 Depot 的脚本文件不存在': 'Plik skryptu tego depotu nie istnieje',
  'app 的 vdf 里引用了这个 depot 脚本，但 scripts 目录里没有它。补上脚本，或者从 app vdf 里删掉这一行。':
    'app vdf odwołuje się do tego skryptu depotu, ale nie ma go w folderze scripts. Przywróć skrypt lub usuń ten wiersz z app vdf.',
  '找不到 Depot {id}': 'Nie znaleziono depotu {id}',
  // separator listy
  '、': ', ',

  // --- dropzone.js: przeciąganie zip / folderu ---
  '根下有 .app bundle': 'Pakiet .app w katalogu głównym',
  '有 UnityPlayer 的 .dylib': 'Znaleziono .dylib UnityPlayer',
  '有 UnityPlayer.so': 'Znaleziono UnityPlayer.so',
  '有可执行的 {name}': 'Znaleziono plik wykonywalny {name}',
  '有 UnityPlayer.dll': 'Znaleziono UnityPlayer.dll',
  '有 {name}': 'Znaleziono {name}',
  '有 *_Data 目录': 'Znaleziono folder *_Data',
  'Unity 构建（*_Data 目录）': 'Build Unity (folder *_Data)',
  '{n} 个 .app bundle': {
    one: '{n} pakiet .app',
    few: '{n} pakiety .app',
    many: '{n} pakietów .app',
    other: '{n} pakietu .app'
  },
  '文件夹名里有「{name}」': 'Nazwa folderu zawiera „{name}”',
  '不支持的压缩格式：{ext}': 'Nieobsługiwany format archiwum: {ext}',
  'RAR 解压组件不可用': 'Komponent do rozpakowywania RAR jest niedostępny',
  '压缩包里的文件太多，无法导入': 'Archiwum zawiera zbyt wiele plików, aby je zaimportować',
  '解压超时': 'Przekroczono limit czasu rozpakowywania',
  '正在解压…': 'Rozpakowywanie…',
  '解压失败': 'Nie udało się rozpakować',
  '没拿到路径': 'Nie otrzymano ścieżki',
  '找不到：{path}': 'Nie znaleziono: {path}',
  '读不了：{message}': 'Nie można odczytać: {message}',
  '正在统计文件…': 'Liczenie plików…',
  '只能拖文件夹或者压缩包': 'Przeciągnij folder lub archiwum',
  '{name} 不是压缩包。拖文件夹，或者支持的压缩包。':
    '{name} nie jest archiwum. Przeciągnij folder lub obsługiwane archiwum.',
  '解压失败：{message}': 'Nie udało się rozpakować: {message}',
  '没拿到要放进去的项目平台目录 —— 先在界面上选一个项目文件夹':
    'Nie otrzymano folderu platformy projektu — najpierw wybierz folder projektu w interfejsie',
  '系统 + 架构组合出来是 {os}，和选的 {platform} 不一致':
    'System + architektura dają {os}, co nie zgadza się z wybraną platformą {platform}',
  '找不到要导入的文件夹：{path}': 'Nie znaleziono folderu do importu: {path}',
  '新建 Depot 失败': 'Nie udało się utworzyć depotu',
  '更新 Depot 内容目录失败': 'Nie udało się zaktualizować folderu zawartości depotu',
  '这个 App 还没有项目文件夹，先在「编辑」里设置再导入':
    'Ta aplikacja nie ma jeszcze folderu projektu — ustaw go w „Edytuj” przed importem',
  '项目文件夹是整个磁盘的根目录，拒绝清空：{path}':
    'Folder projektu jest katalogiem głównym dysku — odmowa wyczyszczenia: {path}',
  '只能导入到项目文件夹下的平台子目录，拒绝清空：{path}':
    'Import jest możliwy tylko do podfolderu platformy w folderze projektu — odmowa wyczyszczenia: {path}',
  '不能清空整个磁盘：{path}': 'Nie można wyczyścić całego dysku: {path}',
  '不能清空构建根目录：{path}': 'Nie można wyczyścić katalogu głównego buildów: {path}',
  '源文件夹包含了目标内容目录，不能先清空再导入：{src} → {dest}':
    'Folder źródłowy zawiera docelowy folder zawartości, więc nie można go najpierw wyczyścić: {src} → {dest}',
  '要导入的文件夹是空的，没有清空目标目录':
    'Folder do importu jest pusty — docelowy folder zawartości nie został wyczyszczony',
  '读不了要导入的文件夹：{message}': 'Nie można odczytać folderu do importu: {message}',
  '目标内容目录不可用：{message}': 'Docelowy folder zawartości jest niedostępny: {message}',
  '准备导入暂存目录失败：{message}': 'Nie udało się przygotować folderu tymczasowego importu: {message}',
  '清空内容目录失败：{message}（可能有文件被占用，关掉占用它的程序再试）':
    'Nie udało się wyczyścić folderu zawartości: {message} (plik może być używany — zamknij program, który go trzyma, i spróbuj ponownie)',
  '复制失败：{message}（旧文件已清空，重新导入一次即可）':
    'Nie udało się skopiować: {message} (stare pliki zostały usunięte; aby dokończyć, zaimportuj ponownie)',

  // --- vdf-edit.js: wartości zastępcze języka depotu ---
  '所有语言': 'Wszystkie języki',

  // --- vdf-edit.js: etykiety architektury ---
  '64 位': '64-bit',
  '32 位': '32-bit'
}
