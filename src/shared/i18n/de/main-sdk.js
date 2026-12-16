export default {
  'app vdf 里没有 AppID': 'Keine AppID in der App-vdf',
  'app vdf 和 depot 脚本里都没有 ContentRoot':
    'Weder in der App-vdf noch in einem Depot-Skript ist ein ContentRoot vorhanden',
  '项目文件夹不存在：{path}': 'Projektordner existiert nicht: {path}',
  'Depot {a} 和 {b} 的内容目录是同一个：{root}':
    'Depot {a} und Depot {b} nutzen denselben Inhaltsordner: {root}',
  'Depot {outer} 的内容目录 {outerRoot} 套着 Depot {inner} 的 {innerRoot} —— 构建时会把对方的文件一起传上去':
    'Der Inhaltsordner {outerRoot} von Depot {outer} enthält {innerRoot} von Depot {inner} – ein Build würde die Dateien des anderen mit hochladen',
  'Depot {id} 上传的是 {root}，不在项目文件夹 {base} 里':
    'Depot {id} lädt {root} hoch, was außerhalb des Projektordners {base} liegt',
  'app vdf 花括号不配对：{open} 个 { / {close} 个 }':
    'Unausgeglichene Klammern in der App-vdf: {open} öffnende { / {close} schließende }',
  'Depot {id} 引用的脚本不存在：{file}': 'Das von Depot {id} referenzierte Skript fehlt: {file}',
  'DepotID 不一致：app 写 {app}，{file} 写 {depot}':
    'DepotID stimmt nicht überein: App-vdf nennt {app}, {file} nennt {depot}',
  '{file} 缺少 FileMapping 块': '{file} hat keinen FileMapping-Block',
  '{file}：还有 {n} 个疑似调试文件会被上传':
    '{file}: {n} vermutliche Debug-Datei wird hochgeladen|{file}: {n} vermutliche Debug-Dateien werden hochgeladen',

  '未知': 'Unbekannt',
  '找不到目录 {dir}': 'Ordner nicht gefunden: {dir}',
  '目录 {dir} 里没有 app_*.vdf': 'Keine app_*.vdf in {dir}',
  '读取失败 {path}': 'Lesen fehlgeschlagen: {path}',
  'scripts 目录不存在：{path}': 'Der scripts-Ordner existiert nicht: {path}',
  'scripts 根目录下没有游离的 vdf 文件': 'Im scripts-Stammverzeichnis liegen keine verwaisten vdf-Dateien',
  '已经存在同名的 App：{name}': 'Eine App mit diesem Namen existiert bereits: {name}',
  '根目录下有 {n} 个 app_*.vdf，一次只能收一个（先手动挑一个）':
    'Im Stammverzeichnis liegt {n} app_*.vdf-Datei – übernimm immer nur eine (wähle zuerst manuell eine aus)|Im Stammverzeichnis liegen {n} app_*.vdf-Dateien – übernimm immer nur eine (wähle zuerst manuell eine aus)',
  '没有可收拢的文件': 'Keine Dateien zum Übernehmen',
  '建目录失败：{message}': 'Ordner konnte nicht erstellt werden: {message}',
  '搬文件失败：{message}': 'Dateien konnten nicht verschoben werden: {message}',
  '文件已搬好，但 app vdf 里的引用没改成功：{message}':
    'Dateien verschoben, aber die Verweise in der App-vdf konnten nicht aktualisiert werden: {message}',
  '拒绝访问 scripts 之外的路径：{path}': 'Zugriff auf einen Pfad außerhalb von scripts abgelehnt: {path}',
  '项目文件夹是空的': 'Der Projektordner ist leer',

  '找不到 depot 脚本 {file}': 'Depot-Skript nicht gefunden: {file}',
  '{file} 不存在': '{file} existiert nicht',
  'DepotID 必须是数字': 'DepotID muss eine Zahl sein',
  'app 脚本里找不到 depot 映射行，文件已改名但引用没更新':
    'Keine Depot-Zuordnungszeile im App-Skript – die Datei wurde umbenannt, der Verweis aber nicht aktualisiert',
  'Depot {id} 已经在这个 App 里了': 'Depot {id} ist bereits in dieser App',
  '这个 App 已经有 {platform} 的 Depot 了': 'Diese App hat bereits ein {platform}-Depot',
  '文件已存在：{file}': 'Datei existiert bereits: {file}',
  'app 脚本里找不到 Depots 块，已回滚': 'Kein Depots-Block im App-Skript – Änderung zurückgerollt',
  '找不到 depot {file}': 'Depot nicht gefunden: {file}',
  'app 脚本里找不到这行 depot 映射': 'Diese Depot-Zuordnungszeile im App-Skript nicht gefunden',

  '名字不能为空': 'Name darf nicht leer sein',
  '名字不能以下划线开头（_ 开头的目录会被扫描跳过）':
    'Name darf nicht mit einem Unterstrich beginnen (Ordner mit _ werden beim Scan übersprungen)',
  '名字里不能有 \\ / : * ? " < > | 这几个字符':
    'Der Name darf keine der Zeichen \\ / : * ? " < > | enthalten',
  '名字里不能有控制字符': 'Name darf keine Steuerzeichen enthalten',
  '名字里只能用字母、数字、下划线、点、横线、空格、括号或中文':
    'Nur Buchstaben, Ziffern, Unterstriche, Punkte, Bindestriche, Leerzeichen, Klammern oder chinesische Zeichen verwenden',
  '名字不合法': 'Ungültiger Name',
  '名字太长了（最多 64 字）': 'Name ist zu lang (maximal 64 Zeichen)',
  '找不到 {name}': '{name} nicht gefunden',
  '重命名失败：{message}': 'Umbenennen fehlgeschlagen: {message}',
  'AppID 必须是数字': 'AppID muss eine Zahl sein',
  'DepotID 重复：{id}': 'DepotID doppelt: {id}',
  '同一个 App 里 {platform} 只能有一个 Depot': 'Pro App ist nur ein {platform}-Depot erlaubt',
  '创建失败：{message}': 'Erstellen fehlgeschlagen: {message}',
  '这个 depot 没有设置内容目录': 'Für dieses Depot ist kein Inhaltsordner festgelegt',
  '删除脚本目录失败：{message}': 'Skriptordner konnte nicht gelöscht werden: {message}',

  '…（仅显示最后 {kb} KB）…': '…(es werden nur die letzten {kb} KB angezeigt)…',
  '读取日志失败：{message}': 'Protokoll konnte nicht gelesen werden: {message}',

  'DepotID 不能为空': 'DepotID darf nicht leer sein',
  '缺少 App 名或问题内容': 'App-Name oder Problemtext fehlt',
  '系统不支持安全存储（safeStorage 不可用），密码不会被保存':
    'Dieses System unterstützt keine sichere Speicherung (safeStorage nicht verfügbar) – das Passwort wird nicht gespeichert',
  '系统不支持安全存储（safeStorage 不可用），密钥不会被保存':
    'Dieses System unterstützt keine sichere Speicherung (safeStorage nicht verfügbar) – der Schlüssel wird nicht gespeichert',
  'Web API 密钥应该是 32 位十六进制字符': 'Der Web-API-Schlüssel muss aus 32 Hexadezimalzeichen bestehen'
}
