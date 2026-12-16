export default {
  '、': ', ',

  'steamcmd 缓存的登录令牌': 'Von steamcmd gespeichertes Anmelde-Token',
  '有（下次构建可以免密）': 'Vorhanden (der nächste Build braucht kein Passwort)',
  '没有': 'Nicht vorhanden',
  'steamcmd 记住的账号名': 'Von steamcmd gemerkter Kontoname',
  'steamcmd 的用户档案': 'steamcmd-Benutzerprofile',
  '本机保存的密码': 'Lokal gespeichertes Passwort',
  '已加密存盘': 'Verschlüsselt gespeichert',
  '构建日志里的账号名': 'Kontoname in den Build-Protokollen',

  '花括号不配平，没敢写回去': 'Unausgeglichene Klammern – Datei wurde sicherheitshalber nicht zurückgeschrieben',
  'steamcmd 的登录令牌和账号名': 'Anmelde-Token und Kontoname von steamcmd',
  'config.vdf 没清掉：{message}': 'config.vdf konnte nicht bereinigt werden: {message}',
  '用户档案没删掉：{message}': 'Benutzerprofile konnten nicht gelöscht werden: {message}',
  '设置里记住的账号名': 'In den Einstellungen gemerkter Kontoname',
  '本地凭据没清掉：{message}': 'Lokale Anmeldedaten konnten nicht entfernt werden: {message}',
  '构建日志里的账号名没清掉 —— steamcmd 正占着这个日志文件。把它的控制台窗口关掉再点一次「删除登录凭证」就行。（{reason}）':
    'Der Kontoname in den Build-Protokollen konnte nicht entfernt werden – steamcmd hält die Protokolldatei noch offen. Schließe sein Konsolenfenster und klicke erneut auf „Anmeldedaten löschen“. ({reason})',

  '进程': 'Prozess',
  '找不到 {path} —— 先在「构建目录」里跑一次带本地服务器的构建。':
    '{path} nicht gefunden – starte zuerst im „Build-Ordner“ einen Build mit lokalem Server.',
  '端口 {port} 已经被占用：{holder}。': 'Port {port} ist bereits belegt: {holder}.',
  '端口 {port} 已经被占用。': 'Port {port} ist bereits belegt.',
  'Steam 客户端默认只连 80 端口，所以要么把占用它的程序关掉，要么换个端口（换端口后客户端那边多半连不上）。':
    'Der Steam-Client verbindet sich standardmäßig nur über Port 80 – schließe entweder das Programm, das den Port belegt, oder wähle einen anderen Port (mit einem anderen Port verbindet sich der Client vermutlich nicht).',
  '换一个端口再试。': 'Versuche es mit einem anderen Port.',
  '没有权限监听 {port} 端口 —— 1024 以下的端口要管理员身份运行。':
    'Keine Berechtigung, Port {port} zu belegen – Ports unter 1024 erfordern Administratorrechte.',
  '监听 {port} 端口失败：{message}': 'Port {port} konnte nicht belegt werden: {message}',
  '服务器起来了但 http://127.0.0.1:{port}/ 没有应答，已经停掉。':
    'Der Server ist gestartet, aber http://127.0.0.1:{port}/ antwortet nicht – er wurde gestoppt.',
  '找不到 Steam 安装目录（注册表里没有）': 'Steam-Installationsordner nicht gefunden (nicht in der Registry)',
  '写入失败：{message}': 'Schreiben fehlgeschlagen: {message}',

  '该任务没有可写入的 stdin': 'Diese Aufgabe hat kein beschreibbares stdin',
  '任务不存在或已结束': 'Die Aufgabe existiert nicht oder ist bereits beendet',
  '脚本不存在：{path}': 'Skript nicht gefunden: {path}',
  'Steam 要你在手机上确认 —— 打开 Steam App，点「确认登录」。这边会自己继续':
    'Steam verlangt eine Bestätigung am Handy – öffne die Steam-App und tippe auf „Anmeldung bestätigen“. Hier geht es dann von selbst weiter',
  '无法启动 {exe}：{message}': '{exe} konnte nicht gestartet werden: {message}',

  '没有 ContentBuilder 目录 —— 先在设置里选对 SDK 路径':
    'Kein ContentBuilder-Ordner – wähle zuerst in den Einstellungen den richtigen SDK-Pfad',
  'ContentBuilder 目录不存在：{path}': 'ContentBuilder-Ordner existiert nicht: {path}',
  '这个安装包里没找到自带的构建脚本（resources\\scripts），装包不完整':
    'Die mitgelieferten Build-Skripte (resources\\scripts) fehlen in diesem Installationspaket – das Paket ist unvollständig',
  '自带脚本缺失：{path}': 'Mitgeliefertes Skript fehlt: {path}',
  '写不进 {dir}（{files}）：{reason} —— 这个目录可能被占用或没有写权限':
    'In {dir} kann nicht geschrieben werden ({files}): {reason} – der Ordner ist möglicherweise belegt oder nicht beschreibbar',
  '安装包里没找到自带的构建脚本': 'Im Installationspaket wurden keine mitgelieferten Build-Skripte gefunden',

  'Steam 要 Steam Guard 验证码 —— 构建过程中没法中途补码，本次会失败；结束后在下面输入验证码重试':
    'Steam verlangt einen Steam-Guard-Code – mitten im Build lässt sich kein Code nachreichen, dieser Lauf schlägt fehl. Gib den Code nach dem Ende unten ein und versuche es erneut',
  'steamcmd 读到了 AppID {id} 的信息，但输出里没有 depots 数据（可能输出不完整）。':
    'steamcmd hat Informationen zu AppID {id} gelesen, aber die Ausgabe enthält keine Depot-Daten (möglicherweise ist die Ausgabe unvollständig).',
  'steamcmd 没读到平台信息': 'steamcmd hat keine Plattforminformationen gelesen'
}
