/**
 * Duże okna dialogowe: EditDrawer.vue / NewAppWizard.vue / DropDialog.vue
 */
export default {
  // —— EditDrawer / NewAppWizard：aplikacja w wierszach, nazwa i opis ——
  'App 名字': 'Nazwa aplikacji',
  '描述': 'Opis',
  '项目文件夹': 'Folder projektu',
  '构建输出目录': 'Folder danych wyjściowych builda',
  '未设置': 'Nie ustawiono',
  '空': 'Puste',
  '默认': 'Domyślne',
  '修改': 'Zmień',
  '改名': 'Zmień nazwę',
  '改名中…': 'Zmienianie nazwy…',
  '确定': 'Potwierdź',
  '名字没变': 'Nazwa się nie zmieniła',
  'AppID 不能空': 'AppID nie może być puste',
  '构建输出目录不能为空 —— 日志和构建缓存都放这儿':
    'Folder danych wyjściowych builda nie może być pusty — trafiają tu logi i pamięć podręczna builda',
  'Steamworks 给这个 App 的唯一数字 ID；上传和读取后台都靠它':
    'Unikalny numeryczny identyfikator Steamworks tej aplikacji; używany do przesyłania i odczytu backendu',
  '构建描述，写在 app vdf 的 Desc 字段里，用来区分不同构建':
    'Opis builda zapisywany w polu Desc w app vdf, służący do rozróżniania buildów',
  '项目文件夹：这个 App 各平台内容目录的父目录，Depot 默认放在它的平台子目录下':
    'Folder projektu: katalog nadrzędny folderów zawartości tej aplikacji dla poszczególnych platform; każdy depot domyślnie trafia do podfolderu swojej platformy',
  '构建输出目录：存放构建日志和分块缓存；每个 App 独立目录':
    'Folder danych wyjściowych builda: przechowuje logi buildów i pamięć podręczną fragmentów; każda aplikacja ma własny folder',
  'App 名字：scripts 下的文件夹名，改名会连同文件夹一起重命名':
    'Nazwa aplikacji: nazwa folderu w scripts; zmiana nazwy zmienia też nazwę samego folderu',

  // Opis zmiany nazwy: ścieżki są w font-mono, więc tekst jest pocięty na segmenty.
  '会把': 'Zmieni to nazwę całego folderu',
  '整个文件夹改成': 'na',
  '，脚本文件跟着重命名。内容目录': ', a pliki skryptów zostaną przemianowane razem z nim. Folder zawartości',
  '不动': ' pozostaje bez zmian',
  '。': '.',

  // —— EditDrawer：zignorowane powiadomienia ——
  '已忽略的提示': 'Zignorowane powiadomienia',
  '{n} 条': {
    one: '{n} powiadomienie',
    few: '{n} powiadomienia',
    many: '{n} powiadomień',
    other: '{n} powiadomienia'
  },
  '永久忽略': 'Zignorowane na zawsze',
  '本次忽略': 'Zignorowane w tej sesji',
  '恢复之后会重新出现在 App 头上的待处理里':
    'Po przywróceniu pojawi się ponownie w sekcji „Wymaga uwagi” u góry aplikacji',
  '恢复提示': 'Przywróć',

  // —— EditDrawer：skrypty / usuwanie ——
  '用系统编辑器打开': 'Otwórz w edytorze systemowym',
  '删除APP': 'Usuń aplikację',
  '编辑 App': 'Edytuj aplikację',
  '编辑 Depot {id}': 'Edytuj depot {id}',

  // —— EditDrawer：formularz depotu ——
  '平台': 'Platforma',
  '内容目录': 'Folder zawartości',
  '改 DepotID 或平台会自动重命名脚本文件，并同步 app 脚本里的引用。':
    'Zmiana DepotID lub platformy automatycznie zmieni nazwę pliku skryptu i zsynchronizuje odwołania w skrypcie aplikacji.',
  'FileExclusion（{n} 条）': {
    one: 'FileExclusion ({n} reguła)',
    few: 'FileExclusion ({n} reguły)',
    many: 'FileExclusion ({n} reguł)',
    other: 'FileExclusion ({n} reguły)'
  },
  '没有任何排除规则 —— 内容目录里的日志、符号文件都会被传上去。':
    'Brak reguł wykluczeń — logi i pliki symboli z folderu zawartości też zostaną przesłane.',
  '加一条，例如 *.pdb 或 logs\\*': 'Dodaj regułę, np. *.pdb lub logs\\*',
  '这条规则已经有了': 'Ta reguła już istnieje',
  '这条已经有了': 'Ten wpis już istnieje',
  '添加': 'Dodaj',
  'FileProperties / userconfig（{n} 条）': {
    one: 'FileProperties / userconfig ({n} wpis)',
    few: 'FileProperties / userconfig ({n} wpisy)',
    many: 'FileProperties / userconfig ({n} wpisów)',
    other: 'FileProperties / userconfig ({n} wpisu)'
  },
  '玩家运行时会改的文件：Steam 首次安装时放一份，之后升级不再覆盖':
    'Pliki modyfikowane przez grę w trakcie działania: Steam zapisuje je przy pierwszej instalacji i nie nadpisuje przy późniejszych aktualizacjach',
  '保护存档': 'Ochrona zapisów',
  '没有标记为玩家数据的文件 —— 玩家存档在升级时会被覆盖掉。':
    'Nie oznaczono żadnych plików jako dane gracza — zapisy graczy zostaną nadpisane przy aktualizacji.',
  '相对内容目录，例如 MyGame_Data/Progress': 'Względem folderu zawartości, np. MyGame_Data/Progress',
  '确认删除 Depot（{n}）': {
    one: 'Potwierdź usunięcie depotu ({n})',
    few: 'Potwierdź usunięcie depotu ({n})',
    many: 'Potwierdź usunięcie depotu ({n})',
    other: 'Potwierdź usunięcie depotu ({n})'
  },
  '删除depot': 'Usuń depot',
  '会删掉文件 {file}，并从 app 脚本里移除引用。':
    'Usunie plik {file} i odwołanie do niego ze skryptu aplikacji.',
  'Steam 上已经传过的 depot 不受影响。5 秒内再点一次才真删。':
    'Depoty już przesłane do Steam pozostaną bez zmian. Kliknij ponownie w ciągu 5 sekund, aby naprawdę usunąć.',

  // —— DropDialog：odczyt plików / wyniki analizy ——
  '文件导入': 'Importuj pliki',
  '已等 {n} 秒': {
    one: 'Upłynęła {n} sekunda',
    few: 'Upłynęły {n} sekundy',
    many: 'Upłynęło {n} sekund',
    other: 'Upłynęło {n} sekundy'
  },
  '正在读 {name}…': 'Odczytywanie {name}…',
  '正在读…': 'Odczytywanie…',
  '{n} 个文件': {
    one: '{n} plik',
    few: '{n} pliki',
    many: '{n} plików',
    other: '{n} pliku'
  },
  '解压后的内容': 'rozpakowaną zawartość',
  '这个文件夹': 'ten folder',
  '（项目文件夹还没设置）': '(folder projektu nie jest jeszcze ustawiony)',
  '把{what}复制进 {dest}，并把后台 Depot {id} 的内容目录指到这里':
    'Skopiuj {what} do {dest} i ustaw tam folder zawartości depotu {id} z backendu',
  '把{what}复制进 {dest}，并作为新 Depot {id} 的内容目录':
    'Skopiuj {what} do {dest} i użyj go jako folderu zawartości nowego depotu {id}',
  '把{what}复制进 {dest}，并把 {platform} Depot {id} 的内容目录指到这里':
    'Skopiuj {what} do {dest} i ustaw tam folder zawartości depotu {platform} {id}',
  '压缩包会先在这里解开再数一遍。包大的话要等几分钟 —— 别关窗口，也别再拖一次。':
    'Archiwum zostanie tutaj najpierw rozpakowane i przeliczone. Przy dużych paczkach może to zająć kilka minut — nie zamykaj okna i nie przeciągaj ponownie.',
  '同时在读取后台 Depot…': 'Równocześnie odczytywanie depotów z backendu…',
  '平台没认出来': 'Nie rozpoznano platformy',
  '压缩包': 'Archiwum',
  '名字里的 AppID {id}': 'AppID {id} w nazwie',
  '判断依据：{why}': 'Wykryto na podstawie: {why}',
  '特征：{list}': 'Wskaźniki: {list}',
  '文件太多，只统计了前 3 万个。': 'Zbyt wiele plików — policzono tylko pierwsze 30 000.',

  // —— DropDialog：wybór depotu ——
  '文件已经读完，后台 Depot 还在读取…列表稍后会自动补全。':
    'Pliki odczytane, ale depoty z backendu wciąż się ładują… lista uzupełni się automatycznie.',
  '导入哪个 Depot': 'Do którego depotu zaimportować',
  '平台一致': 'Zgodna platforma',
  '（没有内容目录）': '(brak folderu zawartości)',
  '未在本地配置': 'Nie skonfigurowano lokalnie',
  '新建一个 Depot': 'Utwórz nowy depot',
  '（这个 App 还没有 Depot）': '(ta aplikacja nie ma jeszcze depotów)',
  '没读到后台：{error}': 'Nie udało się odczytać backendu: {error}',
  '重试': 'Ponów',
  '后台的 Depot 本地都配齐了{app}。': 'Wszystkie depoty z backendu są już skonfigurowane lokalnie{app}.',
  '（{name}）': ' ({name})',
  '·已占用': '· Zajęta',
  'Depot 名称': 'Nazwa depotu',
  '内容会复制到': 'Zawartość zostanie skopiowana do',
  '导入前会先清空这个目录里的旧文件。': 'Przed importem stare pliki w tym folderze zostaną usunięte.',
  '＋ 脚本 {file}': '+ Skrypt {file}',
  '处理中…': 'Przetwarzanie…',
  '同步并导入': 'Synchronizuj i importuj',
  '复制并导入': 'Skopiuj i importuj',
  '新建并导入': 'Utwórz i importuj',

  // —— NewAppWizard：pola górne i znane aplikacje ——
  '<App名>': '<Nazwa aplikacji>',
  '（未填）': '(nie podano)',
  '↑↓ 选择，Enter 填入': '↑↓ wybór, Enter wstawia',
  '（没有名字）': '(brak nazwy)',
  '本地已有': 'Już lokalnie',
  '本地已有，不能再创建': 'Już istnieje lokalnie — nie można utworzyć kolejnej',
  '读后台 Depot': 'Odczytaj depoty z backendu',
  '新建 App': 'Nowa aplikacja',
  '例如 MyGame': 'np. MyGame',
  '例如 1234560；输入可搜索已知 App': 'np. 1234560; wpisz, aby wyszukać znane aplikacje',
  '展开已知 App 列表': 'Rozwiń listę znanych aplikacji',
  '已知 App': 'Znane aplikacje',
  '没有匹配的 App —— 可以继续手填 AppID': 'Brak pasującej aplikacji — nadal możesz wpisać AppID ręcznie',
  'AppID {id} 已经被本地 App「{names}」用了 —— 再建一个就是两个本地 App 指着同一个 Steam App，构建会传到同一处。':
    'AppID {id} jest już używane przez lokalną aplikację „{names}” — utworzenie kolejnej sprawi, że dwie lokalne aplikacje będą wskazywać tę samą aplikację Steam, a buildy trafią w to samo miejsce.',
  '改用它': 'Użyj tamtej aplikacji',
  '去设置里配': 'Skonfiguruj w Ustawieniach',
  '用 steamcmd 再试一次': 'Spróbuj ponownie przez steamcmd',

  // —— NewAppWizard：tabela platform ——
  '平台 ↑↓': 'Platforma ↑↓',
  '拖动排序：从上到下就是 DepotID +1、+2… 的顺序':
    'Przeciągnij, aby zmienić kolejność: od góry do dołu wyznacza kolejność DepotID +1, +2…',
  '例如 MyGame 正式版': 'np. MyGame wydanie',

  // —— NewAppWizard：opis / co zostanie utworzone ——
  '脚本': 'Skrypty',
  '展开': 'Rozwiń',
  '收起': 'Zwiń',
  'DepotID 有重复 —— 同一个 App 下每个 DepotID 必须不一样。':
    'Zduplikowane DepotID — każdy depot w tej samej aplikacji musi mieć inne DepotID.',
  '创建中…': 'Tworzenie…',
  '创建（{n} 个 Depot）': {
    one: 'Utwórz ({n} depot)',
    few: 'Utwórz ({n} depoty)',
    many: 'Utwórz ({n} depotów)',
    other: 'Utwórz ({n} depotu)'
  },

  // —— przyciski wspólne ——
  '取消': 'Anuluj',
  '保存': 'Zapisz',
  '保存中…': 'Zapisywanie…',
  '添加 FileExclusion 阻挡示例': 'Dodawaj przykładowe reguły FileExclusion',
  '示例规则': 'Przykładowe reguły'
}
