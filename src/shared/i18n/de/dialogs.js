export default {
  'App 名字': 'App-Name',
  '描述': 'Beschreibung',
  '项目文件夹': 'Projektordner',
  '构建输出目录': 'Build-Ausgabeordner',
  '未设置': 'Nicht gesetzt',
  '空': 'Leer',
  '默认': 'Standard',
  '修改': 'Ändern',
  '改名': 'Umbenennen',
  '改名中…': 'Wird umbenannt…',
  '确定': 'Bestätigen',
  '名字没变': 'Name unverändert',
  'AppID 不能空': 'AppID darf nicht leer sein',
  '构建输出目录不能为空 —— 日志和构建缓存都放这儿':
    'Der Build-Ausgabeordner darf nicht leer sein – hier landen Protokolle und Build-Cache',
  'Steamworks 给这个 App 的唯一数字 ID；上传和读取后台都靠它':
    'Die eindeutige numerische ID, die Steamworks dieser App gibt; Upload und Backend-Abfragen nutzen sie',
  '构建描述，写在 app vdf 的 Desc 字段里，用来区分不同构建':
    'Build-Beschreibung im Feld Desc der App-vdf, um Builds zu unterscheiden',
  '项目文件夹：这个 App 各平台内容目录的父目录，Depot 默认放在它的平台子目录下':
    'Projektordner: Das übergeordnete Verzeichnis der plattformspezifischen Inhaltsordner dieser App; jedes Depot liegt standardmäßig in seinem Plattform-Unterordner',
  '构建输出目录：存放构建日志和分块缓存；每个 App 独立目录':
    'Build-Ausgabeordner: Speichert Build-Protokolle und Chunk-Cache; jede App hat ihr eigenes Verzeichnis',
  'App 名字：scripts 下的文件夹名，改名会连同文件夹一起重命名':
    'App-Name: der Ordnername unter scripts; beim Umbenennen wird der Ordner mit umbenannt',

  '会把': 'Benennt den ganzen Ordner',
  '整个文件夹改成': 'um in',
  '，脚本文件跟着重命名。内容目录': '; die Skriptdateien werden mit umbenannt. Der Inhaltsordner',
  '不动': ' bleibt unverändert',
  '。': '.',

  '已忽略的提示': 'Ignorierte Hinweise',
  '{n} 条': '{n} Eintrag|{n} Einträge',
  '永久忽略': 'Dauerhaft ignorieren',
  '本次忽略': 'Nur diesmal ignorieren',
  '恢复之后会重新出现在 App 头上的待处理里':
    'Nach dem Wiederherstellen erscheint es wieder unter „Handlungsbedarf“ am Kopf der App',
  '恢复提示': 'Wiederherstellen',

  '用系统编辑器打开': 'Im Systemeditor öffnen',
  '删除APP': 'App löschen',
  '编辑 App': 'App bearbeiten',
  '编辑 Depot {id}': 'Depot {id} bearbeiten',

  '平台': 'Plattform',
  '内容目录': 'Inhaltsordner',
  '改 DepotID 或平台会自动重命名脚本文件，并同步 app 脚本里的引用。':
    'Eine Änderung von DepotID oder Plattform benennt die Skriptdateien automatisch um und aktualisiert die Verweise im App-Skript.',
  'FileExclusion（{n} 条）': 'FileExclusion ({n} Regel)|FileExclusion ({n} Regeln)',
  '没有任何排除规则 —— 内容目录里的日志、符号文件都会被传上去。':
    'Keine Ausschlussregeln – Protokolle und Symboldateien im Inhaltsordner werden ebenfalls hochgeladen.',
  '加一条，例如 *.pdb 或 logs\\*': 'Regel hinzufügen, z. B. *.pdb oder logs\\*',
  '这条规则已经有了': 'Diese Regel existiert bereits',
  '这条已经有了': 'Dieser Eintrag existiert bereits',
  '添加': 'Hinzufügen',
  'FileProperties / userconfig（{n} 条）':
    'FileProperties / userconfig ({n} Eintrag)|FileProperties / userconfig ({n} Einträge)',
  '玩家运行时会改的文件：Steam 首次安装时放一份，之后升级不再覆盖':
    'Dateien, die Spieler beim Spielen ändern: Steam legt sie bei der Erstinstallation an und überschreibt sie bei Updates nicht mehr',
  '保护存档': 'Schützt Spielstände',
  '没有标记为玩家数据的文件 —— 玩家存档在升级时会被覆盖掉。':
    'Keine Dateien als Spielerdaten markiert – Spielstände werden bei Updates überschrieben.',
  '相对内容目录，例如 MyGame_Data/Progress': 'Relativ zum Inhaltsordner, z. B. MyGame_Data/Progress',
  '确认删除 Depot（{n}）': 'Depot löschen bestätigen ({n})',
  '删除depot': 'Depot löschen',
  '会删掉文件 {file}，并从 app 脚本里移除引用。':
    'Löscht die Datei {file} und entfernt den Verweis aus dem App-Skript.',
  'Steam 上已经传过的 depot 不受影响。5 秒内再点一次才真删。':
    'Bereits auf Steam hochgeladene Depots sind nicht betroffen. Erst ein weiterer Klick innerhalb von 5 Sekunden löscht wirklich.',

  '文件导入': 'Dateien importieren',
  '已等 {n} 秒': '{n} Sekunde gewartet|{n} Sekunden gewartet',
  '正在读 {name}…': 'Lese {name}…',
  '正在读…': 'Wird gelesen…',
  '{n} 个文件': '{n} Datei|{n} Dateien',
  '解压后的内容': 'Den entpackten Inhalt',
  '这个文件夹': 'Diesen Ordner',
  '（项目文件夹还没设置）': '(Projektordner noch nicht gesetzt)',
  '把{what}复制进 {dest}，并把后台 Depot {id} 的内容目录指到这里':
    '{what} nach {dest} kopieren und den Inhaltsordner des Backend-Depots {id} dorthin zeigen lassen',
  '把{what}复制进 {dest}，并作为新 Depot {id} 的内容目录':
    '{what} nach {dest} kopieren und als Inhaltsordner des neuen Depots {id} verwenden',
  '把{what}复制进 {dest}，并把 {platform} Depot {id} 的内容目录指到这里':
    '{what} nach {dest} kopieren und den Inhaltsordner des {platform}-Depots {id} dorthin zeigen lassen',
  '压缩包会先在这里解开再数一遍。包大的话要等几分钟 —— 别关窗口，也别再拖一次。':
    'Das Archiv wird zuerst hier entpackt und durchgezählt. Große Archive brauchen ein paar Minuten – schließe das Fenster nicht und ziehe es nicht erneut hinein.',
  '同时在读取后台 Depot…': 'Backend-Depots werden gleichzeitig gelesen…',
  '平台没认出来': 'Plattform nicht erkannt',
  '压缩包': 'Archiv',
  '名字里的 AppID {id}': 'AppID {id} im Namen',
  '判断依据：{why}': 'Erkannt an: {why}',
  '特征：{list}': 'Merkmale: {list}',
  '文件太多，只统计了前 3 万个。': 'Zu viele Dateien – nur die ersten 30.000 wurden gezählt.',

  '文件已经读完，后台 Depot 还在读取…列表稍后会自动补全。':
    'Dateien gelesen; Backend-Depots werden noch geladen… die Liste wird automatisch ergänzt.',
  '导入哪个 Depot': 'In welches Depot importieren',
  '平台一致': 'Plattform passt',
  '（没有内容目录）': '(kein Inhaltsordner)',
  '未在本地配置': 'Lokal nicht konfiguriert',
  '新建一个 Depot': 'Neues Depot anlegen',
  '（这个 App 还没有 Depot）': '(diese App hat noch keine Depots)',
  '没读到后台：{error}': 'Backend nicht gelesen: {error}',
  '重试': 'Erneut versuchen',
  '后台的 Depot 本地都配齐了{app}。': 'Alle Backend-Depots sind bereits lokal konfiguriert{app}.',
  '（{name}）': ' ({name})',
  '·已占用': '· Belegt',
  'Depot 名称': 'Depot-Name',
  '内容会复制到': 'Inhalte werden kopiert nach',
  '导入前会先清空这个目录里的旧文件。': 'Alte Dateien in diesem Ordner werden vor dem Import gelöscht.',
  '＋ 脚本 {file}': '+ Skript {file}',
  '处理中…': 'Wird verarbeitet…',
  '同步并导入': 'Synchronisieren und importieren',
  '复制并导入': 'Kopieren und importieren',
  '新建并导入': 'Erstellen und importieren',

  '<App名>': '<App-Name>',
  '（未填）': '(nicht gesetzt)',
  '↑↓ 选择，Enter 填入': '↑↓ zum Auswählen, Enter zum Übernehmen',
  '（没有名字）': '(kein Name)',
  '本地已有': 'Lokal vorhanden',
  '本地已有，不能再创建': 'Bereits lokal vorhanden – kann nicht erneut erstellt werden',
  '读后台 Depot': 'Depots vom Backend lesen',
  '新建 App': 'Neue App',
  '例如 MyGame': 'z. B. MyGame',
  '例如 1234560；输入可搜索已知 App': 'z. B. 1234560; Eingabe durchsucht bekannte Apps',
  '展开已知 App 列表': 'Liste bekannter Apps aufklappen',
  '已知 App': 'Bekannte Apps',
  '没有匹配的 App —— 可以继续手填 AppID': 'Keine passende App – du kannst die AppID weiter manuell eingeben',
  'AppID {id} 已经被本地 App「{names}」用了 —— 再建一个就是两个本地 App 指着同一个 Steam App，构建会传到同一处。':
    'Die AppID {id} wird bereits von der lokalen App „{names}“ verwendet – eine weitere App würde auf dieselbe Steam-App zeigen, und Builds landen am selben Ort.',
  '改用它': 'Diese App verwenden',
  '去设置里配': 'In den Einstellungen einrichten',
  '用 steamcmd 再试一次': 'Mit steamcmd erneut versuchen',

  '平台 ↑↓': 'Plattform ↑↓',
  '拖动排序：从上到下就是 DepotID +1、+2… 的顺序':
    'Zum Sortieren ziehen: Von oben nach unten ergibt die Reihenfolge DepotID +1, +2…',
  '例如 MyGame 正式版': 'z. B. MyGame Release',

  '脚本': 'Skripte',
  '展开': 'Aufklappen',
  '收起': 'Zuklappen',
  'DepotID 有重复 —— 同一个 App 下每个 DepotID 必须不一样。':
    'Doppelte DepotIDs – innerhalb einer App muss jede DepotID eindeutig sein.',
  '创建中…': 'Wird erstellt…',
  '创建（{n} 个 Depot）': 'Erstellen ({n} Depot)|Erstellen ({n} Depots)',

  '取消': 'Abbrechen',
  '保存': 'Speichern',
  '保存中…': 'Wird gespeichert…',
  '添加 FileExclusion 阻挡示例': 'Beispielregeln für FileExclusion hinzufügen',
  '示例规则': 'Beispielregeln'
}
