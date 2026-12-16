export default {
  '欢迎': 'Willkommen',
  'SDK 路径': 'SDK-Pfad',
  'SteamSDK 路径': 'SteamSDK-Pfad',
  '登录 Steam 账号': 'Bei Steam anmelden',
  '下一步': 'Weiter',
  '正在验证…': 'Wird überprüft…',
  '验证通过': 'Bestätigt',
  '完成': 'Fertig',
  '上一步': 'Zurück',
  '跳过': 'Überspringen',
  '跳过教程': 'Tutorial überspringen',
  '新手教程': 'Schnellstart',

  '一份 SDK 管所有 App / Depot / 版本，不用给每个版本复制一份 SDK。':
    'Ein SDK für alle Apps / Depots / Builds – du musst das SDK nicht für jede Version kopieren.',
  '告诉它你的': 'Zeig ihm deinen',
  'SteamSDK 在哪': 'SteamSDK-Ordner',
  '，它就能读到你配好的 App 和 Depot': ', und es liest die Apps und Depots, die du bereits eingerichtet hast',
  '填一次': 'Gib einmal dein',
  'Steam 账号': 'Steam-Konto',
  '，之后检查配置、空跑、正式上传都在界面里点': ' ein, danach kannst du Konfiguration prüfen, einen Testlauf starten und den echten Upload direkt in der Oberfläche auslösen',
  '一个 App 一个项目文件夹，下面按平台挂 Depot ——': 'Eine App, ein Projektordner, darunter je Plattform ein Depot –',
  '一次构建全平台一起传': 'ein Build lädt alle Plattformen zusammen hoch',

  '重新扫一遍常见位置': 'Übliche Speicherorte erneut durchsuchen',
  '正在找…': 'Wird gesucht…',
  '重新识别': 'Erneut suchen',
  '自动找到的': 'Automatisch gefunden',
  '✓ 用的是这个': '✓ Wird verwendet',
  '有 steamcmd': 'steamcmd vorhanden',
  '缺 steamcmd': 'steamcmd fehlt',
  '手动指定': 'Manuell festlegen',
  '选择…': 'Auswählen…',
  '打开 Steamworks 官方下载页。要登录有该 App 权限的 Steamworks 账号，没有匿名直链':
    'Öffnet die offizielle Steamworks-Downloadseite. Dafür musst du dich mit einem Steamworks-Konto anmelden, das Zugriff auf diese App hat; einen anonymen Direktlink gibt es nicht',
  '下载 Steamworks SDK': 'Steamworks SDK herunterladen',

  '已完成登录': 'Bereits angemeldet',
  'steamcmd 里存着这个账号的登录令牌，构建不用再输密码。直接点「完成」就行。':
    'steamcmd hat für dieses Konto bereits ein Anmelde-Token gespeichert – Builds fragen nicht mehr nach dem Passwort. Klicke einfach auf „Fertig“.',
  '正在看这台机器登录过没有…': 'Es wird geprüft, ob dieser Rechner bereits angemeldet ist…',
  'steamcmd 要用它上传构建，也用来读你后台配好的 Depot 列表。':
    'steamcmd verwendet es, um Builds hochzuladen und die im Backend eingerichtete Depot-Liste zu lesen.',
  '不需要 Steamworks 管理员。': 'Ein Steamworks-Admin-Konto ist nicht nötig.',
  '账号名（不是邮箱）': 'Kontoname (keine E-Mail-Adresse)',
  '例如 my_steam_login': 'z. B. my_steam_login',
  '密码': 'Passwort',
  '留空就先不存': 'Leer lassen, um nicht zu speichern',
  '密码用 Windows DPAPI 加密后存在本机，只有当前 Windows 用户能解 —— 不进命令行参数、不写进任何日志。不存也行，每次构建会问你要。':
    'Das Passwort wird mit Windows DPAPI verschlüsselt auf diesem Rechner gespeichert; nur der aktuelle Windows-Benutzer kann es entschlüsseln. Es landet weder in Befehlszeilenargumenten noch in Protokollen. Speichern ist optional – sonst fragt dich jeder Build danach.',

  '检查失败：{error}': 'Prüfung fehlgeschlagen: {error}',
  '已登录{who} —— steamcmd 记住了，以后构建不用再输密码':
    'Angemeldet{who} – steamcmd merkt sich das, künftige Builds fragen nicht mehr nach dem Passwort',
  '已保存密码，构建时会自动填': 'Passwort gespeichert – wird bei Builds automatisch eingetragen',
  '还没检测到登录凭据': 'Noch keine gespeicherten Anmeldedaten gefunden',
  '等你在手机上点确认 —— 打开 Steam App，点「确认登录」':
    'Warte auf deine Bestätigung am Handy – öffne die Steam-App und tippe auf „Anmeldung bestätigen“',
  '正在用你填的账号登录 steamcmd，第一次要十几秒…':
    'steamcmd wird mit dem eingegebenen Konto angemeldet – beim ersten Mal dauert das etwa 15 Sekunden…',
  '正在验证登录状态…': 'Anmeldestatus wird geprüft…',
  '等太久了 —— 网络慢，或者手机那边一直没确认。可以点「跳过」，构建时再试':
    'Das dauert zu lange – entweder ist das Netz langsam oder die Bestätigung am Handy kam nie an. Klicke auf „Überspringen“ und versuche es beim Build erneut',
  '账号密码没问题 —— steamcmd 已经登录并记住了（{account}）':
    'Konto und Passwort sind in Ordnung – steamcmd ist angemeldet und merkt sich das ({account})',
  'steamcmd 用它以前缓存的令牌登录成功了（{account}）。你这次填的密码没被校验 —— 想真的验一次，先去设置里「删除登录凭证」':
    'steamcmd hat sich mit einem früher gespeicherten Token angemeldet ({account}). Das gerade eingegebene Passwort wurde nicht überprüft – für einen echten Test wähle zuerst in den Einstellungen „Anmeldedaten löschen“',
  'Steam 说密码不对（Invalid Password）。检查一下大小写，账号名不是邮箱':
    'Steam meldet ein falsches Passwort (Invalid Password). Prüfe die Groß-/Kleinschreibung – der Kontoname ist keine E-Mail-Adresse',
  '一直在等你手机上确认，没等到。手机上打开 Steam App → 右下角盾牌图标里那条「确认登录」，点了它这就能过':
    'Gewartet auf die Bestätigung am Handy, aber sie kam nicht. Öffne die Steam-App → tippe unten rechts unter dem Schild-Symbol auf die Anfrage „Anmeldung bestätigen“, dann geht es weiter',
  'Steam 要一个 Steam Guard 验证码（不是手机确认那种）—— 填到下面再点一次「完成」':
    'Steam verlangt einen Steam-Guard-Code (keine Handy-Bestätigung) – gib ihn unten ein und klicke erneut auf „Fertig“',
  'Steam 暂时限制了登录尝试（Rate Limit）。等几分钟再点一次':
    'Steam begrenzt Anmeldeversuche vorübergehend (Rate Limit). Warte ein paar Minuten und versuche es dann erneut',
  '找不到 steamcmd.exe —— 回上一步把 SDK 路径配对':
    'steamcmd.exe nicht gefunden – gehe einen Schritt zurück und korrigiere den SDK-Pfad',
  '账号名是空的': 'Der Kontoname ist leer',
  '登录没成功，也没认出具体原因。点「跳过」先继续，构建时能看到 steamcmd 的原始输出':
    'Anmeldung fehlgeschlagen, Ursache nicht erkannt. Klicke auf „Überspringen“, um fortzufahren – beim Build siehst du die ungefilterte steamcmd-Ausgabe',

  'Steam 正在等你手机上点确认': 'Steam wartet auf deine Bestätigung am Handy',
  '拿出手机，打开': 'Nimm dein Handy und öffne die ',
  '点右下角的': 'Tippe unten rechts auf das ',
  '盾牌图标': 'Schild-Symbol',
  '，里面有一条「确认登录」': ' – dort findest du die Anfrage „Anmeldung bestätigen“',
  '点它。这边会自己继续，': 'Tippe darauf – hier geht es von selbst weiter, ',
  '不用在这个窗口里做任何操作': 'im Fenster musst du nichts tun',

  'Steam Guard 验证码': 'Steam-Guard-Code',
  '例如 K4F2B': 'z. B. K4F2B',
  '在手机 Steam App 的「Steam 令牌」页，或者 Steam 发来的邮件里。填好点下面的「完成」。':
    'Zu finden auf der Seite „Steam Guard“ in der Steam-App auf dem Handy oder in der E-Mail von Steam. Eingeben und unten auf „Fertig“ klicken.'
}
