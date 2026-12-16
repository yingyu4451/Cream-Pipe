export default {
  '…还有 {n} 个': '… und {n} weitere',
  '这个 Depot 没有内容目录': 'Dieses Depot hat keinen Inhaltsordner',
  '配置里写的内容目录不存在：{path}': 'Der in der Konfiguration angegebene Inhaltsordner existiert nicht: {path}',
  '(空)': '(leer)',
  '把游戏构建输出到这个目录，或者在「编辑」里改成现有目录。没有内容目录就没法检查文件，也没法上传。':
    'Baue das Spiel in diesen Ordner oder ändere den Pfad in „Bearbeiten“ auf einen vorhandenen Ordner. Ohne Inhaltsordner lassen sich weder Dateien prüfen noch hochladen.',
  '文件名里有 Windows 不允许的字符': 'Dateinamen enthalten unter Windows unzulässige Zeichen',
  '文件名不能带 < > : " | ? *，Steam 打包会直接失败。改名后重新检查；不想改名就把这些文件加到 Depot 的排除规则里。':
    'Dateinamen dürfen keine der Zeichen < > : " | ? * enthalten – sonst schlägt das Packen bei Steam direkt fehl. Benenne die Dateien um und prüfe erneut, oder nimm sie in die Ausschlussregeln des Depots auf.',
  '文件路径太长（超过 {max} 个字符）': 'Dateipfad zu lang (mehr als {max} Zeichen)',
  '{n} 字符：{path}': '{n} Zeichen: {path}',
  '超过 {max} 个字符，玩家在 Windows 上解压会失败。把目录层级缩短一层，或者换个更浅的目录。':
    'Mehr als {max} Zeichen – Spieler können es unter Windows nicht entpacken. Verringere die Ordnertiefe um eine Ebene oder verschiebe es in einen flacheren Ordner.',
  '单个文件/文件夹名太长（超过 {max} 个字符）': 'Datei- oder Ordnername zu lang (mehr als {max} Zeichen)',
  '改短这个名字后重新检查。': 'Kürze diesen Namen und prüfe erneut.',
  '有文件只是大小写不同': 'Einige Dateien unterscheiden sich nur in der Groß-/Kleinschreibung',
  'Steam 区分大小写，但玩家在 Windows 上下载会撞成同一个文件，只剩一个。删掉或改名其中一个。':
    'Steam unterscheidet Groß-/Kleinschreibung, unter Windows landen sie aber auf derselben Datei und nur eine überlebt. Lösche eine davon oder benenne sie um.',
  '有快捷方式式的文件（符号链接）': 'Einige Dateien sind Verknüpfungen (symbolische Links)',
  'Steam 上传时不保留符号链接，玩家下载到的可能是坏的或空文件。建议删掉或换成真实文件（macOS .app 里的符号链接属正常结构，已自动忽略）。':
    'Steam behält symbolische Links beim Upload nicht bei – Spieler erhalten womöglich defekte oder leere Dateien. Lösche sie oder ersetze sie durch echte Dateien (symbolische Links in macOS-.app-Paketen sind normale Struktur und werden bereits ignoriert).',
  '有 macOS 自动生成的垃圾文件': 'macOS hat Junk-Dateien hinterlassen',
  '{n} 个，例如：{list}': '{n} gefunden, z. B. {list}',
  '像 .DS_Store、._xxx、__MACOSX 这些是 macOS 顺手生成的，不属于游戏文件。在 Depot 的排除规则里加上 .DS_Store / ._* / __MACOSX 就能挡掉。':
    '.DS_Store, ._xxx, __MACOSX und Ähnliches legt macOS nebenbei an und gehören nicht zum Spiel. Ergänze .DS_Store / ._* / __MACOSX in den Ausschlussregeln des Depots, um sie fernzuhalten.',
  'macOS 程序包不完整（找不到可执行文件）': 'macOS-App-Paket unvollständig (keine ausführbare Datei gefunden)',
  '{path}（{n} 个文件，没有 Contents/MacOS 可执行文件）':
    '{path} ({n} Datei, keine ausführbare Datei unter Contents/MacOS)|{path} ({n} Dateien, keine ausführbare Datei unter Contents/MacOS)',
  '确认这两个 .app 是完整的 macOS 程序，或者从 Depot 里去把它们排除掉。':
    'Stelle sicher, dass diese beiden .app-Pakete vollständige macOS-Programme sind, oder schließe sie vom Depot aus.',
  'macOS 程序包会按目录结构上传': 'macOS-App-Pakete werden mit ihrer Ordnerstruktur hochgeladen',
  '{name}（{n} 个文件{sym}）': '{name} ({n} Datei{sym})|{name} ({n} Dateien{sym})',
  '，含 {n} 个符号链接': ', mit {n} symbolischem Link|, mit {n} symbolischen Links',
  'App 的启动方式在 Steamworks 后台的「安装 → 启动选项」里指定（可写 Game.app/Contents/MacOS/Game）；现在的 SteamPipe 直接认 .app 目录，不需要再用 ContentPrep（Valve 已标记为废弃）。':
    'Die Startart der App wird im Steamworks-Backend unter „Installation → Startoptionen“ festgelegt (du kannst dort Game.app/Contents/MacOS/Game angeben). SteamPipe erkennt .app-Ordner inzwischen direkt, ContentPrep (von Valve als veraltet markiert) ist nicht mehr nötig.',
  '有不会被上传的空目录': 'Einige leere Ordner werden nicht hochgeladen',
  '{n} 个：{list}': '{n} gefunden: {list}',
  'Steam 只上传文件，空目录不会出现在玩家那边。这条只是说明，不影响上传，可以忽略。':
    'Steam lädt nur Dateien hoch – leere Ordner kommen bei Spielern nie an. Das ist nur ein Hinweis, er blockiert den Upload nicht und kann ignoriert werden.',
  '这个 Depot 的脚本文件不存在': 'Die Skriptdatei dieses Depots fehlt',
  'app 的 vdf 里引用了这个 depot 脚本，但 scripts 目录里没有它。补上脚本，或者从 app vdf 里删掉这一行。':
    'Die App-vdf referenziert dieses Depot-Skript, aber im scripts-Ordner fehlt es. Ergänze das Skript oder entferne die Zeile aus der App-vdf.',
  '找不到 Depot {id}': 'Depot {id} nicht gefunden',
  '、': ', ',

  '根下有 .app bundle': '.app-Bundle im Stammverzeichnis',
  '有 UnityPlayer 的 .dylib': 'UnityPlayer-.dylib vorhanden',
  '有 UnityPlayer.so': 'UnityPlayer.so vorhanden',
  '有可执行的 {name}': 'Ausführbare Datei {name} vorhanden',
  '有 UnityPlayer.dll': 'UnityPlayer.dll vorhanden',
  '有 {name}': '{name} vorhanden',
  '有 *_Data 目录': '*_Data-Ordner vorhanden',
  'Unity 构建（*_Data 目录）': 'Unity-Build (*_Data-Ordner)',
  '{n} 个 .app bundle': '{n} .app-Bundle|{n} .app-Bundles',
  '文件夹名里有「{name}」': 'Ordnername enthält „{name}“',
  '不支持的压缩格式：{ext}': 'Nicht unterstütztes Archivformat: {ext}',
  'RAR 解压组件不可用': 'RAR-Entpackkomponente nicht verfügbar',
  '压缩包里的文件太多，无法导入': 'Das Archiv enthält zu viele Dateien zum Importieren',
  '解压超时': 'Zeitüberschreitung beim Entpacken',
  '正在解压…': 'Wird entpackt…',
  '解压失败': 'Entpacken fehlgeschlagen',
  '没拿到路径': 'Kein Pfad erhalten',
  '找不到：{path}': 'Nicht gefunden: {path}',
  '读不了：{message}': 'Kann nicht gelesen werden: {message}',
  '正在统计文件…': 'Dateien werden gezählt…',
  '只能拖文件夹或者压缩包': 'Ziehe nur Ordner oder komprimierte Archive hinein',
  '{name} 不是压缩包。拖文件夹，或者支持的压缩包。':
    '{name} ist kein Archiv. Ziehe einen Ordner oder ein unterstütztes Archiv hinein.',
  '解压失败：{message}': 'Entpacken fehlgeschlagen: {message}',
  '没拿到要放进去的项目平台目录 —— 先在界面上选一个项目文件夹':
    'Kein Ziel-Plattformordner – wähle zuerst in der Oberfläche einen Projektordner aus',
  '系统 + 架构组合出来是 {os}，和选的 {platform} 不一致':
    'Betriebssystem + Architektur ergeben {os}, was nicht zur gewählten {platform} passt',
  '找不到要导入的文件夹：{path}': 'Zu importierender Ordner nicht gefunden: {path}',
  '新建 Depot 失败': 'Depot konnte nicht erstellt werden',
  '更新 Depot 内容目录失败': 'Inhaltsordner des Depots konnte nicht aktualisiert werden',
  '这个 App 还没有项目文件夹，先在「编辑」里设置再导入':
    'Diese App hat noch keinen Projektordner – lege ihn zuerst in „Bearbeiten“ fest, dann importieren',
  '项目文件夹是整个磁盘的根目录，拒绝清空：{path}':
    'Der Projektordner ist ein Laufwerksstamm – Leeren abgelehnt: {path}',
  '只能导入到项目文件夹下的平台子目录，拒绝清空：{path}':
    'Importe sind nur in Plattform-Unterordner innerhalb des Projektordners erlaubt – Leeren abgelehnt: {path}',
  '不能清空整个磁盘：{path}': 'Ein ganzes Laufwerk wird nicht geleert: {path}',
  '不能清空构建根目录：{path}': 'Das Stammverzeichnis der Builds wird nicht geleert: {path}',
  '源文件夹包含了目标内容目录，不能先清空再导入：{src} → {dest}':
    'Der Quellordner enthält den Ziel-Inhaltsordner – er kann nicht zuerst geleert werden: {src} → {dest}',
  '要导入的文件夹是空的，没有清空目标目录':
    'Der zu importierende Ordner ist leer; der Zielordner wurde nicht geleert',
  '读不了要导入的文件夹：{message}': 'Zu importierender Ordner kann nicht gelesen werden: {message}',
  '目标内容目录不可用：{message}': 'Der Ziel-Inhaltsordner ist nicht verwendbar: {message}',
  '准备导入暂存目录失败：{message}': 'Staging-Ordner für den Import konnte nicht vorbereitet werden: {message}',
  '清空内容目录失败：{message}（可能有文件被占用，关掉占用它的程序再试）':
    'Inhaltsordner konnte nicht geleert werden: {message} (möglicherweise ist eine Datei in Benutzung – schließe das Programm, das sie verwendet, und versuche es erneut)',
  '复制失败：{message}（旧文件已清空，重新导入一次即可）':
    'Kopieren fehlgeschlagen: {message} (alte Dateien wurden geleert; importiere einfach erneut)',

  '所有语言': 'Alle Sprachen',

  '64 位': '64-Bit',
  '32 位': '32-Bit'
}
