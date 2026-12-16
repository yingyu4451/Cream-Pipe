export default {
  '还没有配置 Steam 账号名（设置 → 账号）': 'Noch kein Steam-Kontoname konfiguriert (Einstellungen → Konto)',
  '需要 Steam 账号 {account} 的密码才能用 steamcmd 查后台 Depot（设置里没存密码）':
    'Für die Backend-Depot-Abfrage mit steamcmd wird das Passwort des Steam-Kontos {account} benötigt (in den Einstellungen ist kein Passwort gespeichert)',
  'steamcmd 查询失败：{message}': 'steamcmd-Abfrage fehlgeschlagen: {message}',
  '想在向导里直接读后台 Depot，二选一：\n  • 在「设置」里保存 Steam 账号密码（用上传构建的那个账号），或者\n  • 找管理员要一个 Steamworks Web API 密钥，填在「设置」里。':
    'Um Backend-Depots direkt im Assistenten zu lesen, hast du zwei Möglichkeiten:\n  • Speichere das Steam-Kontopasswort in den Einstellungen (das Konto, mit dem du Builds hochlädst), oder\n  • Hole dir von einem Admin einen Steamworks-Web-API-Schlüssel und trage ihn in den Einstellungen ein.',
  '这个 App 没有 AppID，没法查后台': 'Diese App hat keine AppID – das Backend kann nicht abgefragt werden',
  '还没有配置 Web API 密钥': 'Noch kein Web-API-Schlüssel konfiguriert',

  '还没设置 SDK 路径': 'SDK-Pfad ist noch nicht gesetzt',
  'SDK 路径里没有 tools\\ContentBuilder': 'Der SDK-Pfad enthält kein tools\\ContentBuilder',
  '找不到 {label} —— SDK 路径没指向带 tools\\ContentBuilder 的目录：{path}':
    '{label} nicht gefunden – der SDK-Pfad zeigt nicht auf einen Ordner mit tools\\ContentBuilder: {path}',
  '缺少 {label}，工具自带的也没能写进去（{dir}）。到设置里点「安装/修复脚本」重试。':
    '{label} fehlt, und die mitgelieferte Kopie konnte auch nicht geschrieben werden ({dir}). Klicke in den Einstellungen auf „Skripte installieren/reparieren“, um es erneut zu versuchen.',
  '拒绝访问 ContentBuilder 之外的路径：{path}': 'Zugriff auf einen Pfad außerhalb von ContentBuilder abgelehnt: {path}',
  '选择 SteamSDK 根目录': 'SteamSDK-Stammordner auswählen',
  '找不到 {path}': '{path} nicht gefunden',
  'build.ps1 未找到，请在设置里检查 SDK 路径': 'build.ps1 nicht gefunden – prüfe den SDK-Pfad in den Einstellungen',

  '服务器没在跑，先点「启动」。': 'Der Server läuft nicht. Klicke zuerst auf „Starten“.',
  'http://127.0.0.1:{port}/ 没有应答 —— 端口上可能挂着别的东西。先「停止」再「启动」一次。':
    'http://127.0.0.1:{port}/ antwortet nicht – auf dem Port läuft möglicherweise etwas anderes. Klicke auf „Stoppen“ und dann erneut auf „Starten“.',
  '系统不支持通知': 'Systembenachrichtigungen werden nicht unterstützt',
  '没选中 App。': 'Keine App ausgewählt.',
  '这个 App 的构建脚本里没有 AppID，清不了成就。':
    'Das Build-Skript dieser App enthält keine AppID – Erfolge können nicht zurückgesetzt werden.',
  '清空成就目前只支持 Windows。': 'Erfolge zurücksetzen wird derzeit nur unter Windows unterstützt.',

  '查询超时': 'Zeitüberschreitung bei der Abfrage',
  '参数不对': 'Ungültige Parameter',
  '检查 {app}': '{app} prüfen',
  '检查全部': 'Alle prüfen',
  'check.ps1 启动失败': 'check.ps1 konnte nicht gestartet werden',
  '还没填 Steam 账号名（设置 → 登录凭据）—— 上传要用它登录 steamcmd。':
    'Steam-Kontoname fehlt noch (Einstellungen → Anmeldedaten) – er wird benötigt, um sich für Uploads bei steamcmd anzumelden.',
  '需要 Steam 账号密码：steamcmd 没有缓存凭据。请在下方输入，或先点「登录一次」。':
    'Steam-Kontopasswort erforderlich: steamcmd hat keine zwischengespeicherten Anmeldedaten. Gib es unten ein oder klicke zuerst auf „Einmal anmelden“.',
  '本地服务器': 'Lokaler Server',
  '正式上传': 'Upload',
  '找不到可用的终端程序，请使用内置登录控制台。':
    'Kein nutzbares Terminalprogramm gefunden – verwende die integrierte Anmeldekonsole.',

  '路径为空': 'Pfad ist leer',
  '路径不存在：{path}': 'Pfad existiert nicht: {path}',
  '只允许打开 http/https': 'Nur http/https-URLs können geöffnet werden',

  '停止任务并退出': 'Aufgaben stoppen und beenden',
  '还有任务在运行': 'Es laufen noch Aufgaben',
  '还有构建或检查任务在运行': 'Es läuft noch ein Build- oder Prüfvorgang',
  '现在退出会中止正在运行的任务。': 'Beim Beenden wird die laufende Aufgabe abgebrochen.',
  '还有任务在运行，等它结束或中止后再安装更新':
    'Es läuft noch eine Aufgabe – warte auf ihr Ende oder brich sie ab, bevor du das Update installierst'
}
