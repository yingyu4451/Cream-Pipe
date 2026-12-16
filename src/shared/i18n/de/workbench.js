export default {
  'scripts 根目录下有 {n} 个 vdf 没有被任何 App 管着':
    '{n} vdf-Datei im scripts-Stammverzeichnis gehört zu keiner App|{n} vdf-Dateien im scripts-Stammverzeichnis gehören zu keiner App',
  'app，AppID {id}': 'App, AppID {id}',
  '收进一个 App 文件夹': 'In einen App-Ordner verschieben',
  '左侧选一个 App': 'Wähle links eine App aus',
  '还没有 App 就点左栏的「＋」加一个；已有的点一下，就能开始检查、空跑或正式上传。':
    'Noch keine Apps? Klicke in der linken Leiste auf „+“, um eine hinzuzufügen. Klicke eine vorhandene App an, um mit Prüfen, Testlauf oder echtem Upload zu starten.',
  '正在读取 {dir}…': 'Lese {dir}…',

  '个文件': 'Datei|Dateien',
  '待处理': 'Handlungsbedarf',

  'steamcmd + 已保存的 Steam 账号': 'steamcmd + gespeichertes Steam-Konto',
  '检查配置': 'Konfiguration prüfen',
  '检查配置：跑 check.ps1，核对 vdf 里的 AppID / DepotID / 内容目录 / 排除规则，以及 depot 脚本之间对不对得上。不看实际文件。':
    'Konfiguration prüfen: führt check.ps1 aus und prüft AppID / DepotID / Inhaltsordner / Ausschlussregeln in den vdf-Dateien sowie die Übereinstimmung der Depot-Skripte. Die eigentlichen Dateien werden nicht angesehen.',
  '检查文件': 'Dateien prüfen',
  '检查文件：只检查当前选中的这个 Depot，扫一遍它真正会被上传的文件，找非法字符、超长路径、大小写冲突、符号链接、macOS 的 .app 包。每个 Depot 单独检查、单独记状态。':
    'Dateien prüfen: prüft nur das aktuell ausgewählte Depot und scannt die tatsächlich hochzuladenden Dateien auf ungültige Zeichen, zu lange Pfade, Konflikte bei Groß-/Kleinschreibung, symbolische Links und macOS-.app-Pakete. Jedes Depot wird einzeln geprüft und erhält einen eigenen Status.',
  '预览上传': 'Upload-Vorschau',
  '正式上传': 'Upload',
  '再点一次确认上传': 'Erneut klicken, um den Upload zu bestätigen',
  '在 Steamworks 后台打开这个 App 的生成版本页面':
    'Die Builds-Seite dieser App im Steamworks-Backend öffnen',
  '查看生成版本': 'Builds ansehen',
  '同步后台已经配好的 Depot 列表': 'Bereits im Backend konfigurierte Depots synchronisieren',
  '清空本机 Steam 账号在这个 App 下的全部成就（Steam 控制台执行，不联网、不需要密钥）':
    'Alle Erfolge des lokalen Steam-Kontos für diese App zurücksetzen (über die Steam-Konsole, offline und ohne Schlüssel)',
  'Steam 账号密码': 'Steam-Kontopasswort',
  '用这个密码空跑': 'Mit diesem Passwort Testlauf starten',
  '用这个密码上传': 'Mit diesem Passwort hochladen',
  '同步 Depot': 'Depots synchronisieren',
  '同步失败': 'Synchronisierung fehlgeschlagen',
  '改用 steamcmd': 'Stattdessen steamcmd verwenden',
  '去设置里填账号密码': 'Kontodaten in den Einstellungen eintragen',
  '正在读取后台 Depot…（走 steamcmd 时要 10–30 秒）':
    'Backend-Depots werden gelesen… (über steamcmd dauert das 10–30 Sekunden)',
  '后台 {n} 个 Depot': '{n} Depot im Backend|{n} Depots im Backend',
  '勾选要加进本地的': 'Die gewünschten lokal hinzufügen',
  '全选': 'Alle auswählen',
  '全不选': 'Keine auswählen',
  '平台未知': 'Plattform unbekannt',
  '手动加': 'Manuell hinzufügen',
  '添加中…': 'Wird hinzugefügt…',
  '添加选中的 {n} 个': '{n} ausgewähltes Depot hinzufügen|{n} ausgewählte Depots hinzufügen',
  '后台还没有 Depot': 'Noch keine Depots im Backend',
  '这个 App 在 Steamworks 后台一个 Depot 都没有，先在后台建一个再回来同步。':
    'Diese App hat im Steamworks-Backend noch kein Depot. Lege dort zuerst eines an und synchronisiere danach.',

  '检查文件结果': 'Ergebnis der Dateiprüfung',
  '{n} 个会拦住上传': '{n} Upload-Blocker|{n} Upload-Blocker',
  '{n} 个警告': '{n} Warnung|{n} Warnungen',
  '{n} 条提示': '{n} Hinweis|{n} Hinweise',
  '正在扫这个 Depot 的文件…': 'Dateien dieses Depots werden gescannt…',
  '先跑「检查配置」确认 vdf 和内容目录没问题；脚本的完整报错在底部「构建输出」里。':
    'Starte zuerst „Konfiguration prüfen“, um vdf und Inhaltsordner zu kontrollieren; die vollständige Skriptfehlermeldung steht unten in „Build-Ausgabe“.',
  '没有发现问题。': 'Keine Probleme gefunden.',
  '拦住': 'Blockierend',
  '警告': 'Warnung',
  '提示': 'Hinweis',

  '脚本缺失': 'Skript fehlt',
  'DepotID 不一致': 'DepotID stimmt nicht überein',
  '内容目录不存在': 'Inhaltsordner fehlt',
  '{n} 个可疑文件': '{n} verdächtige Datei|{n} verdächtige Dateien',
  '配置通过': 'Konfiguration in Ordnung',
  'app vdf 引用的 depot 脚本不存在':
    'Das von der App-vdf referenzierte Depot-Skript existiert nicht',
  '脚本里的 DepotID 与 app vdf 里写的不一致':
    'Die DepotID im Skript weicht von der in der App-vdf ab',
  'vdf 里的内容目录不存在：点「创建目录」，或在编辑抽屉里改':
    'Der Inhaltsordner in der vdf existiert nicht: Klicke auf „Ordner erstellen“ oder ändere ihn im Bearbeitungsbereich.',
  '内容目录里有 {n} 个可疑文件；跑一次「检查文件」看详情':
    'Im Inhaltsordner ist {n} verdächtige Datei; starte „Dateien prüfen“ für Details|Im Inhaltsordner sind {n} verdächtige Dateien; starte „Dateien prüfen“ für Details',
  '配置检查通过：脚本存在、DepotID 与文件名一致、内容目录存在、没有可疑文件（来自「检查配置」；实际文件另看「检查文件」）':
    'Konfigurationsprüfung bestanden: Skript vorhanden, DepotID entspricht dem Dateinamen, Inhaltsordner vorhanden, keine verdächtigen Dateien (aus „Konfiguration prüfen“; eigentliche Dateien siehe „Dateien prüfen“)',
  '文件未检查': 'Dateien nicht geprüft',
  '点上方「检查文件」只扫这一个 Depot（{id}）真正会被上传的文件':
    'Klicke oben auf „Dateien prüfen“, um nur die Dateien zu scannen, die Depot {id} tatsächlich hochlädt',
  '文件 {n} 个问题': '{n} Dateiproblem|{n} Dateiprobleme',
  '这个 Depot 扫出 {n} 个会拦住上传的文件问题（非法字符/超长路径/大小写冲突等）；点「检查文件」看详情':
    'Dieses Depot hat {n} Dateiproblem, das den Upload blockiert (ungültige Zeichen / zu lange Pfade / Groß-/Kleinschreibungskonflikte usw.); klicke auf „Dateien prüfen“ für Details|Dieses Depot hat {n} Dateiprobleme, die den Upload blockieren (ungültige Zeichen / zu lange Pfade / Groß-/Kleinschreibungskonflikte usw.); klicke auf „Dateien prüfen“ für Details',
  '文件 {n} 个警告': '{n} Dateiwarnung|{n} Dateiwarnungen',
  '这个 Depot 扫出 {n} 个警告（符号链接 / macOS 元数据 / .app 包等），点「检查文件」看详情':
    'Dieses Depot hat {n} Warnung (symbolische Links / macOS-Metadaten / .app-Pakete usw.); klicke auf „Dateien prüfen“ für Details|Dieses Depot hat {n} Warnungen (symbolische Links / macOS-Metadaten / .app-Pakete usw.); klicke auf „Dateien prüfen“ für Details',
  '文件通过': 'Dateien in Ordnung',
  '最近一次对这个 Depot 的「检查文件」没有发现会拦住上传的问题':
    'Die letzte „Dateien prüfen“-Prüfung für dieses Depot hat keine upload-blockierenden Probleme gefunden',

  '＋ 新建 Depot': '+ Neues Depot',
  '不上传': 'Nicht hochgeladen',
  '这个 Depot 会随构建上传；点击改为不上传':
    'Dieses Depot wird mit dem Build hochgeladen; klicke, um es auszuschließen',
  '这个 Depot 不会上传；点击改为上传':
    'Dieses Depot wird nicht hochgeladen; klicke, um es einzubeziehen',
  '切换 {platform} Depot 上传': 'Upload für {platform}-Depot umschalten',
  '创建目录': 'Ordner erstellen',
  '用「导入文件」导入这个 Depot 时记录的时间':
    'Zeitpunkt, der beim Import dieses Depots über „Dateien importieren“ erfasst wurde',
  '这个 Depot 没有导入记录；显示的是内容目录里最新文件的修改时间':
    'Dieses Depot hat keinen Importeintrag; angezeigt wird die Änderungszeit der neuesten Datei im Inhaltsordner',
  '导入时间': 'Importiert',
  '存档保护': 'Spielstandschutz',
  '没标任何玩家数据文件': 'Keine Spielerdatendateien markiert',

  '会被上传的可疑文件': 'Verdächtige Dateien, die hochgeladen werden',
  '这些应该加进 FileExclusion': 'Diese sollten zu FileExclusion hinzugefügt werden',
  '被 FileExclusion 挡下的文件': 'Durch FileExclusion ausgeschlossene Dateien',
  '… 还有 {n} 个': '… und {n} weitere',
  '没有文件被排除。': 'Keine Dateien ausgeschlossen.',
  '点击右上角「新建 Depot」': 'Klicke oben rechts auf „Neues Depot“',
  '也可以将游戏文件夹或游戏压缩包拖进窗口，直接导入 Depot':
    'Alternativ kannst du einen Spielordner oder ein Spielarchiv ins Fenster ziehen, um ein Depot direkt zu importieren',

  '创建失败': 'Erstellen fehlgeschlagen',
  '已创建 {path}': '{path} erstellt',
  '{path} 早就存在': '{path} existiert bereits',

  '拖动调整顺序/分类；点击切换到 {name}':
    'Zum Sortieren/Gruppieren ziehen; klicke, um zu {name} zu wechseln'
}
