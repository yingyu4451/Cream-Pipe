export default {
  '管理分支': 'Branches verwalten',
  '当前分支': 'Aktueller Branch',
  '后台': 'Backend',
  '仅本机': 'Nur lokal',
  '本机记录': 'Lokaler Eintrag',
  '后台 BuildID {id}': 'Backend-BuildID {id}',

  '新分支名': 'Neuer Branch-Name',
  'default 不能作为分支': 'default kann nicht als Branch verwendet werden',
  '分支名，例如 qa / internal': 'Branch-Name, z. B. qa / internal',
  '添加': 'Hinzufügen',
  '删除': 'Löschen',
  '先切走当前分支，再删这条本机记录': 'Wechsle zuerst vom aktuellen Branch weg, bevor du diesen lokalen Eintrag löschst',
  '只删本机记录，不影响后台': 'Löscht nur den lokalen Eintrag, das Backend bleibt unberührt',
  '这个分支已经在列表里了': 'Dieser Branch steht bereits in der Liste',
  '还没有记录过分支': 'Noch keine Branches gespeichert',
  '设置还没加载好，稍后再试': 'Einstellungen werden noch geladen – versuche es gleich noch einmal',
  '保存失败': 'Speichern fehlgeschlagen',
  '保存失败：{error}': 'Speichern fehlgeschlagen: {error}',
  '只管理本机记录；后台分支由 Steamworks 决定':
    'Nur lokale Einträge; Backend-Branches verwaltet Steamworks',

  '删除 App「{name}」': 'App „{name}“ löschen',
  '不可撤销。Steam 上已传的构建不受影响。':
    'Nicht rückgängig zu machen. Bereits auf Steam hochgeladene Builds bleiben unberührt.',
  '正在统计要删的东西…': 'Zu löschende Inhalte werden ermittelt…',
  '一定会删': 'Wird immer gelöscht',
  '构建脚本目录': 'Build-Skript-Ordner',
  '{n} 个文件 · {size}': '{n} Datei · {size}|{n} Dateien · {size}',
  '{n} 个 · {size}': '{n} Datei · {size}|{n} Dateien · {size}',
  '包含 app_{id}.vdf 和所有 depot 脚本。以后再想要这个版本，得重新建一遍。':
    'Enthält app_{id}.vdf und alle Depot-Skripte. Wenn du diese Version später wieder brauchst, musst du sie neu anlegen.',
  '可选': 'Optional',
  '内容目录': 'Inhaltsordner',
  '同时删除内容目录和项目文件夹': 'Auch die Inhaltsordner und den Projektordner löschen',
  '（游戏构建产物，删了要重新打包，确认不需要了再勾）':
    '(Build-Ausgabe des Spiels – nach dem Löschen musst du neu paketieren; nur ankreuzen, wenn du sicher bist)',
  '不存在': 'Fehlt',
  '不在设置里的 buildsRoot 之内，为安全起见不会删':
    'Außerhalb von buildsRoot aus den Einstellungen – wird aus Sicherheitsgründen nicht gelöscht',
  '跳过（不在 buildsRoot 内）': 'Übersprungen (außerhalb von buildsRoot)',
  '没有可删的内容目录，所以这次只会删脚本。':
    'Keine löschbaren Inhaltsordner – es werden nur die Skripte gelöscht.',
  'Steam 后台的 App / Depot 不受影响': 'Apps und Depots im Steamworks-Backend bleiben unberührt',
  '取消': 'Abbrechen',
  '删除中…': 'Wird gelöscht…',
  '确认删除（{n}）': 'Löschen bestätigen ({n})',

  '清空成就': 'Erfolge zurücksetzen',
  '让本机 Steam 客户端执行 reset_all_stats，把当前登录账号在这个 App 下的成就和统计一起重置。':
    'Führt reset_all_stats im lokalen Steam-Client aus und setzt die Erfolge und Statistiken des aktuell angemeldeten Kontos für diese App zurück.',
  '不联网，也不需要 Web API 密钥。': 'Funktioniert offline und benötigt keinen Web-API-Schlüssel.',
  '已清空 {name} 的 Steam 成就': 'Steam-Erfolge für {name} zurückgesetzt',
  '清的是本机 Steam 客户端当前登录的账号。Steam 里的显示可能慢一步 —— 重启游戏或等一会儿再看。':
    'Betroffen ist nur das aktuell im lokalen Steam-Client angemeldete Konto. Steam zeigt die Änderung eventuell erst verzögert an – starte das Spiel neu oder sieh gleich noch einmal nach.',
  '清的是': 'Setzt die Erfolge zurück für ',
  '本机 Steam 客户端当前登录的账号': 'das aktuell im lokalen Steam-Client angemeldete Konto',
  '的成就。': '.',
  '工具不需要密码，也不会上传任何东西。': 'Das Tool braucht kein Passwort und lädt nichts hoch.',
  '再点一次下面那个红色按钮才会真的清空。关掉窗口就取消。':
    'Erst ein weiterer Klick auf den roten Button unten setzt wirklich zurück. Schließt du das Fenster, wird abgebrochen.',
  '正在调用 Steam 控制台… 期间会短暂把 Steam 切到前台，清完自动切回来。':
    'Steam-Konsole wird aufgerufen… Steam wird kurz in den Vordergrund geholt und danach automatisch wieder zurückgeschaltet.',
  '如果 Steam 弹出了别的窗口，可能会失败，重试一次即可。':
    'Falls Steam ein anderes Fenster öffnet, kann es fehlschlagen – dann einfach einmal erneut versuchen.',
  '重试': 'Erneut versuchen',
  '确认清空（{n}）': 'Zurücksetzen bestätigen ({n})',
  '清空全部成就': 'Alle Erfolge zurücksetzen',

  '删除登录凭证': 'Anmeldedaten löschen',
  '删除这台机器上保存的 Steam 登录凭证，之后构建需要重新登录。':
    'Löscht die auf diesem Rechner gespeicherten Steam-Anmeldedaten; der nächste Build muss sich neu anmelden.',
  '会处理这些：': 'Folgendes wird entfernt:',
  '正在检查…': 'Wird geprüft…',
  '再点一次下面那个红色按钮才会真的删除。关掉窗口就取消。':
    'Erst ein weiterer Klick auf den roten Button unten löscht wirklich. Schließt du das Fenster, wird abgebrochen.',
  '已删除 {n} 项登录信息': '{n} Anmeldeeintrag gelöscht|{n} Anmeldeeinträge gelöscht',

  '把游离的 vdf 收进一个 App': 'Verwaiste vdf-Dateien in eine App übernehmen',
  'App 名字（新文件夹的名字）': 'App-Name (Name des neuen Ordners)',
  '例如 MyGame': 'z. B. MyGame',
  '会被搬走的文件': 'Dateien, die verschoben werden',
  '只搬文件，不动磁盘上的游戏内容': 'Verschiebt nur Dateien – Spielinhalte auf der Festplatte bleiben unberührt',
  '搬运中…': 'Wird verschoben…',
  '收拢': 'Übernehmen',

  '再点一次空白处关闭窗口': 'Erneut in den leeren Bereich klicken, um das Fenster zu schließen'
}
