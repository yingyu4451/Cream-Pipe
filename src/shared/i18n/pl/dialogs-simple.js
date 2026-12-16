/**
 * Małe okna potwierdzeń i zarządzania: BranchManageDialog / DeleteAppDialog / ClearAchievementsDialog /
 * ForgetDialog / AdoptOrphansDialog
 *
 * Teksty „kliknij ponownie, aby potwierdzić” zachowują ton ostrzeżenia.
 */
export default {
  // —— BranchManageDialog：stan gałęzi w backendzie / lokalnie ——
  '管理分支': 'Zarządzaj gałęziami',
  '当前分支': 'Bieżąca gałąź',
  '后台': 'Backend',
  '仅本机': 'Tylko lokalnie',
  '本机记录': 'Zapis lokalny',
  '后台 BuildID {id}': 'BuildID w backendzie {id}',

  // —— BranchManageDialog：dodawanie, usuwanie i błędy ——
  '新分支名': 'Nazwa nowej gałęzi',
  'default 不能作为分支': 'default nie może być gałęzią',
  '分支名，例如 qa / internal': 'Nazwa gałęzi, np. qa / internal',
  '添加': 'Dodaj',
  '删除': 'Usuń',
  '先切走当前分支，再删这条本机记录': 'Najpierw przełącz się z bieżącej gałęzi, potem usuń ten lokalny zapis',
  '只删本机记录，不影响后台': 'Usuwa tylko lokalny zapis — backend pozostaje bez zmian',
  '这个分支已经在列表里了': 'Ta gałąź jest już na liście',
  '还没有记录过分支': 'Nie zapisano jeszcze żadnej gałęzi',
  '设置还没加载好，稍后再试': 'Ustawienia wciąż się ładują — spróbuj ponownie za chwilę',
  '保存失败': 'Nie udało się zapisać',
  '保存失败：{error}': 'Nie udało się zapisać: {error}',
  '只管理本机记录；后台分支由 Steamworks 决定': 'Zarządzane są tylko lokalne zapisy; gałęzie w backendzie ustawia Steamworks',

  // —— DeleteAppDialog ——
  '删除 App「{name}」': 'Usuń aplikację „{name}”',
  '不可撤销。Steam 上已传的构建不受影响。':
    'Tej operacji nie można cofnąć. Buildy już przesłane do Steam pozostaną bez zmian.',
  '正在统计要删的东西…': 'Liczenie elementów do usunięcia…',
  '一定会删': 'Zostanie usunięte',
  '构建脚本目录': 'Folder skryptów builda',
  '{n} 个文件 · {size}': {
    one: '{n} plik · {size}',
    few: '{n} pliki · {size}',
    many: '{n} plików · {size}',
    other: '{n} pliku · {size}'
  },
  '{n} 个 · {size}': {
    one: '{n} plik · {size}',
    few: '{n} pliki · {size}',
    many: '{n} plików · {size}',
    other: '{n} pliku · {size}'
  },
  '包含 app_{id}.vdf 和所有 depot 脚本。以后再想要这个版本，得重新建一遍。':
    'Zawiera app_{id}.vdf i wszystkie skrypty depotów. Jeśli później zechcesz odzyskać tę wersję, trzeba będzie utworzyć ją od nowa.',
  '可选': 'Opcjonalne',
  '内容目录': 'Folder zawartości',
  '同时删除内容目录和项目文件夹': 'Usuń także foldery zawartości i folder projektu',
  '（游戏构建产物，删了要重新打包，确认不需要了再勾）':
    '(wynik builda gry — po usunięciu trzeba go spakować od nowa; zaznacz tylko, jeśli na pewno nie jest już potrzebny)',
  '不存在': 'Brak',
  '不在设置里的 buildsRoot 之内，为安全起见不会删':
    'Poza buildsRoot z ustawień — ze względów bezpieczeństwa nie zostanie usunięty',
  '跳过（不在 buildsRoot 内）': 'Pominięto (poza buildsRoot)',
  '没有可删的内容目录，所以这次只会删脚本。':
    'Brak folderów zawartości do usunięcia, więc zostaną usunięte tylko skrypty.',
  'Steam 后台的 App / Depot 不受影响': 'Aplikacje i depoty w backendzie Steam pozostaną bez zmian',
  '取消': 'Anuluj',
  '删除中…': 'Usuwanie…',
  '确认删除（{n}）': {
    one: 'Potwierdź usunięcie ({n})',
    few: 'Potwierdź usunięcie ({n})',
    many: 'Potwierdź usunięcie ({n})',
    other: 'Potwierdź usunięcie ({n})'
  },

  // —— ClearAchievementsDialog ——
  '清空成就': 'Wyczyść osiągnięcia',
  '让本机 Steam 客户端执行 reset_all_stats，把当前登录账号在这个 App 下的成就和统计一起重置。':
    'Uruchamia reset_all_stats w lokalnym kliencie Steam, aby zresetować osiągnięcia i statystyki aktualnie zalogowanego konta w tej aplikacji.',
  '不联网，也不需要 Web API 密钥。': 'Działa bez internetu i nie wymaga klucza Web API.',
  '已清空 {name} 的 Steam 成就': 'Wyczyszczono osiągnięcia Steam dla {name}',
  '清的是本机 Steam 客户端当前登录的账号。Steam 里的显示可能慢一步 —— 重启游戏或等一会儿再看。':
    'Dotyczy tylko konta aktualnie zalogowanego w lokalnym kliencie Steam. Wyświetlanie w Steam może chwilę trwać — uruchom grę ponownie lub sprawdź za jakiś czas.',
  '清的是': 'Czyści osiągnięcia dla ',
  '本机 Steam 客户端当前登录的账号': 'konta aktualnie zalogowanego w lokalnym kliencie Steam',
  '的成就。': '.',
  '工具不需要密码，也不会上传任何东西。': 'Narzędzie nie wymaga hasła i niczego nie przesyła.',
  '再点一次下面那个红色按钮才会真的清空。关掉窗口就取消。':
    'Kliknij ponownie czerwony przycisk poniżej, aby naprawdę wyczyścić. Zamknięcie okna anuluje operację.',
  '正在调用 Steam 控制台… 期间会短暂把 Steam 切到前台，清完自动切回来。':
    'Wywoływanie konsoli Steam… Steam na chwilę przejdzie na pierwszy plan, a po zakończeniu wróci do poprzedniego stanu.',
  '如果 Steam 弹出了别的窗口，可能会失败，重试一次即可。':
    'Jeśli Steam otworzy inne okno, operacja może się nie udać — po prostu spróbuj ponownie.',
  '重试': 'Ponów',
  '确认清空（{n}）': {
    one: 'Potwierdź wyczyszczenie ({n})',
    few: 'Potwierdź wyczyszczenie ({n})',
    many: 'Potwierdź wyczyszczenie ({n})',
    other: 'Potwierdź wyczyszczenie ({n})'
  },
  '清空全部成就': 'Wyczyść wszystkie osiągnięcia',

  // —— ForgetDialog ——
  '删除登录凭证': 'Usuń dane logowania',
  '删除这台机器上保存的 Steam 登录凭证，之后构建需要重新登录。':
    'Usuwa zapisane na tym komputerze dane logowania do Steam; następny build będzie wymagał ponownego zalogowania.',
  '会处理这些：': 'Zostaną usunięte:',
  '正在检查…': 'Sprawdzanie…',
  '再点一次下面那个红色按钮才会真的删除。关掉窗口就取消。':
    'Kliknij ponownie czerwony przycisk poniżej, aby naprawdę usunąć. Zamknięcie okna anuluje operację.',
  '已删除 {n} 项登录信息': {
    one: 'Usunięto {n} wpis danych logowania',
    few: 'Usunięto {n} wpisy danych logowania',
    many: 'Usunięto {n} wpisów danych logowania',
    other: 'Usunięto {n} wpisu danych logowania'
  },

  // —— AdoptOrphansDialog ——
  '把游离的 vdf 收进一个 App': 'Przenieś luźne pliki vdf do aplikacji',
  'App 名字（新文件夹的名字）': 'Nazwa aplikacji (nazwa nowego folderu)',
  '例如 MyGame': 'np. MyGame',
  '会被搬走的文件': 'Pliki, które zostaną przeniesione',
  '只搬文件，不动磁盘上的游戏内容': 'Przenosi tylko pliki — zawartość gry na dysku pozostaje bez zmian',
  '搬运中…': 'Przenoszenie…',
  '收拢': 'Przenieś',

  // —— wspólne：zamknięcie podwójnym kliknięciem pustego miejsca ——
  '再点一次空白处关闭窗口': 'Kliknij ponownie puste miejsce, aby zamknąć okno'
}
