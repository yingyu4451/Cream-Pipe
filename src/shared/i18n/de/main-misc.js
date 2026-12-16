export default {
  'Steam 没在运行。先打开 Steam 客户端再试。': 'Steam läuft nicht. Öffne zuerst den Steam-Client und versuche es erneut.',
  '找不到 Steam 的安装路径（注册表里没有）。': 'Steam-Installationspfad nicht gefunden (nicht in der Registry).',
  '没找到 Steam 主窗口。先把 Steam 主界面打开，再试一次。':
    'Steam-Hauptfenster nicht gefunden. Öffne zuerst die Steam-Hauptansicht und versuche es erneut.',
  '切不到 Steam 窗口（可能被别的窗口挡住了）。再试一次。':
    'Das Steam-Fenster lässt sich nicht in den Vordergrund holen (möglicherweise verdeckt ein anderes Fenster es). Versuche es erneut.',
  '打不开 Steam 控制台页面。': 'Die Steam-Konsolenseite lässt sich nicht öffnen.',
  '读不到 Steam 窗口的位置。再试一次。': 'Die Position des Steam-Fensters kann nicht gelesen werden. Versuche es erneut.',
  '点不到 Steam 控制台的输入框（窗口可能在屏幕外）。把 Steam 窗口拖回屏幕里再试。':
    'Das Eingabefeld der Steam-Konsole lässt sich nicht anklicken (das Fenster ist eventuell außerhalb des Bildschirms). Ziehe das Steam-Fenster zurück auf den Bildschirm und versuche es erneut.',
  '切到 Steam 后焦点又被别的窗口抢走了。等别的程序安静下来再试一次。':
    'Nach dem Wechsel zu Steam hat ein anderes Fenster den Fokus wieder gestohlen. Warte, bis die anderen Programme ruhig sind, und versuche es erneut.',
  '模拟键盘输入失败。': 'Simulierte Tastatureingabe fehlgeschlagen.',
  '没等到 Steam 控制台的返回。确认 Steam 已登录，然后重试。':
    'Keine Antwort von der Steam-Konsole erhalten. Stelle sicher, dass Steam angemeldet ist, und versuche es erneut.',
  '清空失败，Steam 返回了未知错误。': 'Zurücksetzen fehlgeschlagen: Steam hat einen unbekannten Fehler gemeldet.',
  '这个 App 的构建脚本里没有可用的 AppID。': 'Das Build-Skript dieser App enthält keine verwendbare AppID.',
  '写临时脚本失败：{error}': 'Temporäres Skript konnte nicht geschrieben werden: {error}',
  '清空失败：没拿到 Steam 的返回（{error}）。': 'Zurücksetzen fehlgeschlagen: keine Antwort von Steam ({error}).',
  '清空失败：没拿到 Steam 的返回。': 'Zurücksetzen fehlgeschlagen: keine Antwort von Steam.',
  '{msg}（当前前台窗口是「{window}」）': '{msg} (das aktuelle Vordergrundfenster ist „{window}“)',
  'Steam 返回「清空失败」。确认这个账号拥有该 App，并且已经登录 Steam。':
    'Steam meldet „Zurücksetzen fehlgeschlagen“. Stelle sicher, dass dieses Konto die App besitzt und bei Steam angemeldet ist.',

  '还没有配置 Web API 密钥': 'Noch kein Web-API-Schlüssel konfiguriert',
  '请求超时（{seconds}s）：{endpoint}': 'Zeitüberschreitung der Anfrage ({seconds}s): {endpoint}',
  '网络错误：{error}': 'Netzwerkfehler: {error}',
  '密钥被拒绝（{status}）。三种常见原因：① 密钥打错或已作废；② 这个密钥不是从 Steamworks 后台「用户与权限 → API 密钥」签发的；③ 密钥没有这个 App 的权限。':
    'Schlüssel abgelehnt ({status}). Drei häufige Ursachen: ① der Schlüssel ist falsch eingetragen oder widerrufen; ② er wurde nicht im Steamworks-Backend unter „Benutzer & Berechtigungen → API-Schlüssel“ ausgestellt; ③ er hat keine Berechtigung für diese App.',
  'HTTP {status}：{body}': 'HTTP {status}: {body}',
  '返回的不是 JSON：{body}': 'Die Antwort ist kein JSON: {body}',
  'depot {id} 后台没有': 'Depot {id} fehlt im Backend',
  '本地脚本 {file} 写的是 depot {id}（{platform}），但后台 AppID {appId} 下不存在这个 Depot。要么 DepotID 写错了，要么这个 Depot 还没在后台建。':
    'Das lokale Skript {file} nennt Depot {id} ({platform}), aber unter AppID {appId} gibt es im Backend kein solches Depot. Entweder ist die DepotID falsch oder das Depot wurde im Backend noch nicht angelegt.',
  'depot {id} 后台还没有任何 Manifest': 'Depot {id} hat im Backend noch kein Manifest',
  '后台存在这个 Depot（{name}），但从来没传过内容。':
    'Dieses Depot existiert im Backend ({name}), aber es wurde noch nie Inhalt hochgeladen.',
  '后台存在这个 Depot，但从来没传过内容。':
    'Dieses Depot existiert im Backend, aber es wurde noch nie Inhalt hochgeladen.',
  'depot {id} 匹配': 'Depot {id} passt',
  '本地：{local}　后台：{remote}{os}{branch}{build}':
    'Lokal: {local} · Backend: {remote}{os}{branch}{build}',
  '分支 {branch}': 'Branch {branch}',
  '未命名': 'Unbenannt',
  '注意：后台这个 Depot 的 Manifest 标的是 {remote}，本地脚本写的是 {local}。平台对不上通常意味着 DepotID 串了。':
    'Achtung: Das Manifest dieses Depots im Backend ist als {remote} gekennzeichnet, das lokale Skript nennt {local}. Eine abweichende Plattform bedeutet meist, dass die DepotIDs vertauscht sind.',
  '后台多了 depot {id}': 'Depot {id} nur im Backend vorhanden',
  '后台 AppID {appId} 下有 depot {id}（{name}），本地脚本里没有 —— 这次构建不会更新它。要一起传就在 Depot 矩阵里加上。':
    'Unter AppID {appId} gibt es im Backend Depot {id} ({name}), in den lokalen Skripten fehlt es – dieser Build aktualisiert es nicht. Füge es in der Depot-Matrix hinzu, um es mit hochzuladen.',
  '后台 AppID {appId} 下有 depot {id}，本地脚本里没有 —— 这次构建不会更新它。要一起传就在 Depot 矩阵里加上。':
    'Unter AppID {appId} gibt es im Backend Depot {id}, in den lokalen Skripten fehlt es – dieser Build aktualisiert es nicht. Füge es in der Depot-Matrix hinzu, um es mit hochzuladen.',
  '分支 {branch} 后台不存在': 'Branch {branch} fehlt im Backend',
  '本地历史里有这个分支名，但后台读不到。SetLive 写错分支名会静默失败，先确认后台建过它。':
    'Der lokale Verlauf kennt diesen Branch-Namen, das Backend liefert ihn aber nicht. SetLive schlägt bei falschem Branch-Namen stillschweigend fehl – prüfe zuerst, ob er im Backend angelegt ist.',
  '分支 {branch} 存在': 'Branch {branch} existiert',
  'Steamworks 后台的 beta 分支': 'Beta-Branch im Steamworks-Backend',

  '无法启动 steamcmd：{error}': 'steamcmd konnte nicht gestartet werden: {error}',
  'steamcmd 超时（{seconds} 秒）。可能是登录卡住了 —— 密码不对、或者账号开了两步验证需要验证码。':
    'steamcmd hat eine Zeitüberschreitung ({seconds} Sekunden). Möglicherweise hängt die Anmeldung – falsches Passwort oder Zwei-Faktor-Authentifizierung, die einen Code verlangt.',
  'steamcmd 启动失败：{error}': 'steamcmd konnte nicht gestartet werden: {error}',
  '找不到 steamcmd：{path}': 'steamcmd nicht gefunden: {path}',
  'AppID 必须是数字': 'AppID muss eine Zahl sein',
  'steamcmd 登录失败。检查账号密码；如果账号开了 Steam Guard，这个功能用不了（steamcmd 拿不到验证码）—— 可以改从 Web API 密钥读。':
    'steamcmd-Anmeldung fehlgeschlagen. Prüfe Konto und Passwort; wenn beim Konto Steam Guard aktiv ist, funktioniert diese Funktion nicht (steamcmd kann keinen Code empfangen) – lies stattdessen über einen Web-API-Schlüssel.',
  'steamcmd 没有返回 AppID {id} 的任何内容。\n{output}': 'steamcmd hat für AppID {id} nichts zurückgegeben.\n{output}',
  'steamcmd 读不到 AppID {id} 的信息（返回了空块）。两种可能：\n  ① 这个 AppID 不存在或写错了；\n  ② 当前 steamcmd 账号没有这个 App 的权限 —— 用上传构建的那个账号登录才行。':
    'steamcmd kann die Informationen zu AppID {id} nicht lesen (leerer Block zurückgegeben). Zwei Möglichkeiten:\n  ① die AppID existiert nicht oder ist falsch eingetragen;\n  ② das aktuelle steamcmd-Konto hat keine Berechtigung für diese App – melde dich mit dem Konto an, mit dem du Builds hochlädst.',
  'steamcmd 读不到 AppID {id} 的信息（返回了空块）。两种可能：\n  ① 这个 AppID 不存在或写错了；\n  ② 当前 steamcmd 账号没有这个 App 的权限 —— 用上传构建的那个账号登录才行（现在用的是 anonymous，只能看已公开的 App）。':
    'steamcmd kann die Informationen zu AppID {id} nicht lesen (leerer Block zurückgegeben). Zwei Möglichkeiten:\n  ① die AppID existiert nicht oder ist falsch eingetragen;\n  ② das aktuelle steamcmd-Konto hat keine Berechtigung für diese App – melde dich mit dem Konto an, mit dem du Builds hochlädst (aktuell wird anonymous verwendet, das nur öffentliche Apps sehen kann).',

  'node-pty 没有加载成功（预编译产物缺失），只能用外置登录窗口':
    'node-pty konnte nicht geladen werden (vorkompiliertes Binary fehlt) – nur das externe Anmeldefenster ist verfügbar',
  '没有找到 steamcmd.exe': 'steamcmd.exe nicht gefunden',
  '启动伪终端失败：{error}': 'Pseudoterminal konnte nicht gestartet werden: {error}',
  '会话已结束': 'Sitzung beendet'
}
