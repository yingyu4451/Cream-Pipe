export default {
  '从后台刷新分支（Web API GetAppBetas）': 'Branches vom Backend aktualisieren (Web API GetAppBetas)',
  'default 无效，Steam 会改为空': 'default ist ungültig – Steam behandelt es als leer',
  '分支设为 default 无效：Steam 会把它当作空，不自动发布到任何分支':
    'Branch „default“ ist ungültig: Steam behandelt ihn als leer und veröffentlicht nicht automatisch in einen Branch',

  '分支': 'Branches',
  '后台 BuildID {id}{desc}': 'Backend-BuildID {id}{desc}',
  '后台分支（Web API）': 'Backend-Branch (Web API)',
  '本机记下的分支': 'Lokal gespeicherter Branch',
  '清空分支：构建只生成，不自动设到任何分支（上传后可在「生成版本上线」面板上线）':
    'Branch leeren: Der Build wird nur erzeugt und keinem Branch automatisch zugewiesen (nach dem Upload im Panel „Builds veröffentlichen“ live schalten)',
  '不设分支': 'Kein Branch',
  '管理本机记录的分支；后台分支只读': 'Lokal gespeicherte Branches verwalten; Backend-Branches sind schreibgeschützt',
  '管理分支': 'Branches verwalten',
  '分支已切换到 "{branch}"': 'Branch auf „{branch}“ gewechselt',
  '已清空分支：构建只生成，不自动设到任何分支':
    'Branch geleert: Der Build wird nur erzeugt und keinem Branch automatisch zugewiesen',

  '构建输出': 'Build-Ausgabe',
  '退出码 {code}': 'Exit-Code {code}',
  '{n} 行': '{n} Zeile|{n} Zeilen',
  '打开后 steamcmd 会逐个文件打印，日志会长很多 —— 排查「到底传了哪些文件」时才需要':
    'Lässt steamcmd jede Datei einzeln ausgeben – das Protokoll wird viel länger. Nur nötig, um zu prüfen, welche Dateien tatsächlich hochgeladen wurden',
  '详细日志': 'Ausführliches Protokoll',
  '自动滚动': 'Automatisch scrollen',
  '复制': 'Kopieren',
  '清空': 'Leeren',
  '中止': 'Abbrechen',

  '等你在手机上点确认…（盾牌图标 → 确认登录）':
    'Warte auf deine Bestätigung am Handy… (Schild-Symbol → Anmeldung bestätigen)',
  '输入后回车': 'Eingeben und Enter drücken',
  '提交': 'Absenden',
  'Steam 要 Steam Guard 验证码 —— 手机 Steam App 的「Steam 令牌」页或邮件里的那串码':
    'Steam verlangt einen Steam-Guard-Code – den Code von der Seite „Steam Guard“ in der Steam-App auf dem Handy oder aus der E-Mail',
  '验证码': 'Code',
  '带验证码重试': 'Mit Code erneut versuchen',
  '上传成功，已自动上线到「{branch}」分支（BuildID {id}）。':
    'Upload erfolgreich – der Build wurde automatisch im Branch „{branch}“ live geschaltet (BuildID {id}).',
  '上传成功，但未设置上线分支（BuildID {id}）。':
    'Upload erfolgreich, aber es ist kein Live-Branch festgelegt (BuildID {id}).',
  '上传成功，但「{branch}」分支尚未指向这次构建（BuildID {id}）。':
    'Upload erfolgreich, aber der Branch „{branch}“ zeigt noch nicht auf diesen Build (BuildID {id}).',
  '知道了': 'Verstanden',

  '新建 Depot': 'Neues Depot',
  '只在本地记录，不会写进 vdf': 'Nur lokal gespeichert, wird nicht in die vdf geschrieben',
  '用 steamcmd + 已保存的 Steam 账号读后台这个 App 的 Depot 列表':
    'Die Depot-Liste dieser App mit steamcmd und dem gespeicherten Steam-Konto aus dem Backend lesen',
  '读后台': 'Backend lesen',

  'Depot 名称': 'Depot-Name',
  '例如 MyGame Content': 'z. B. MyGame Content',
  '例如 1234561': 'z. B. 1234561',
  '后台新建时如果留空，Steam 会自动分配一个':
    'Wenn es beim Anlegen im Backend leer bleibt, vergibt Steam automatisch eine',
  '操作系统': 'Betriebssystem',
  '架构': 'Architektur',
  '本地 · SteamPipe': 'Lokal · SteamPipe',
  'vdf 里真正生效的部分': 'Der Teil, der in der vdf tatsächlich wirkt',
  '这个 App 已经有 {platform} 的 Depot（{id}）。':
    'Diese App hat bereits ein {platform}-Depot ({id}).',
  '确实要再加一个同平台的': 'Ja, ein weiteres Depot für dieselbe Plattform hinzufügen',

  '会写出什么': 'Was geschrieben wird',
  '＋ 脚本': '+ Skript',
  '＋ 目录': '+ Ordner',
  '（未填）': '(nicht gesetzt)',
  '创建 Depot': 'Depot erstellen',

  '读取失败': 'Lesen fehlgeschlagen',
  'AppID 冲突': 'AppID-Konflikt',
  '{n} 项待处理': '{n} Punkt mit Handlungsbedarf|{n} Punkte mit Handlungsbedarf',
  '改 AppID / 描述 / 项目文件夹 / 构建缓存目录':
    'AppID / Beschreibung / Projektordner / Build-Cache-Verzeichnis ändern',
  '编辑': 'Bearbeiten',
  '{n} 个 Depot': '{n} Depot|{n} Depots',
  '构建脚本': 'Build-Skript',

  '同时被这些本地 App 使用：': 'Wird auch von diesen lokalen Apps verwendet:',
  '。': '.',
  '给其中一个跑构建，内容会传到': 'Wenn du für eine davon einen Build startest, landen die Inhalte auf ',
  '同一个 Steam App': 'derselben Steam-App',
  ' 上。请到 Steamworks 后台核对各自的 AppID —— 本地读不到，只有后台有。':
    '. Prüfe die AppIDs im Steamworks-Backend – lokal lassen sie sich nicht auslesen, nur das Backend kennt sie.',

  '待处理': 'Handlungsbedarf',
  '{n} 项': '{n} Punkt|{n} Punkte',
  '另有 {n} 项已忽略（在「编辑」里恢复）': '{n} weitere ignoriert (in „Bearbeiten“ wiederherstellen)',
  '只这一次不提示 —— 重开应用会回来': 'Nur diesmal nicht anzeigen – beim nächsten App-Start kommt es wieder',
  '写进设置，以后都不再提示（原文完全一样才算同一条，路径变了会重新报）。想恢复去「编辑」里':
    'In den Einstellungen gespeichert, wird nie wieder angezeigt (nur ein identischer Originaltext gilt als derselbe Eintrag; ein geänderter Pfad wird neu gemeldet). Zum Wiederherstellen öffne „Bearbeiten“.',
  '读取 App 失败': 'App konnte nicht geladen werden'
}
