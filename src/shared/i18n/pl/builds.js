/**
 * Panel publikowania buildów i SetAppBuildLive (BuildsDialog.vue / steamapi.js / index.js / store.js)
 */
export default {
  // —— proces główny: SetAppBuildLive ——
  'BuildID 必须是数字': 'BuildID musi być liczbą',
  '分支名不能为空': 'Nazwa gałęzi nie może być pusta',
  '上线需要 Steamworks Web API 密钥（发布商密钥）。请先到「设置」里填写。':
    'Publikowanie wymaga klucza Steamworks Web API (klucza wydawcy). Najpierw wpisz go w „Ustawieniach”.',
  'Steam 要确认账号的 SteamID，但这台机器上没有读到登录过的 Steam 账号。请先在「设置」里登录一次 Steam。':
    'Steam wymaga SteamID konta potwierdzającego, ale na tym komputerze nie znaleziono zalogowanego konta Steam. Najpierw zaloguj się do Steam w „Ustawieniach”.',

  // —— store.js ——
  '这个 App 没有可用的 AppID': 'Ta aplikacja nie ma prawidłowego AppID',
  '上线失败': 'Nie udało się opublikować',
  'Build {id} 已上线到 {branch}': 'Build {id} jest teraz opublikowany na gałęzi {branch}',

  // —— BuildsDialog.vue ——
  '生成版本上线': 'Publikuj buildy',
  '从后台刷新构建和分支': 'Odśwież buildy i gałęzie z backendu',
  '需要 Steamworks Web API 密钥': 'Wymagany klucz Steamworks Web API',
  '查看生成版本并上线需要 Publisher 级别的 Web API 密钥；先到设置里填上。':
    'Wyświetlanie buildów i publikowanie wymaga klucza Web API poziomu Publisher; najpierw wpisz go w Ustawieniach.',
  '正在读取生成版本…': 'Odczytywanie buildów…',
  '当前密钥读不到构建历史': 'Ten klucz nie może odczytać historii buildów',
  '检查密钥权限，或在后台网页查看构建。':
    'Sprawdź uprawnienia klucza lub zobacz buildy na stronie Steamworks.',
  '后台还没有构建记录': 'W backendzie nie ma jeszcze żadnych buildów',
  '这个 build 当前已上线到该分支': 'Ten build jest obecnie opublikowany na tej gałęzi',
  '上线': 'Opublikuj',
  '去设置': 'Przejdź do ustawień',
  '最新': 'Najnowszy',
  '确认后这里会自动更新；也可以先关掉，稍后再看':
    'Po potwierdzeniu tutaj automatycznie się zaktualizuje; możesz też zamknąć i sprawdzić później',
  '把 Build {id} 上线到': 'Opublikuj Build {id} na',
  '已上线': 'Już opublikowany',
  '这个 build 已经上线到该分支': 'Ten build jest już opublikowany na tej gałęzi',
  '提交中…': 'Wysyłanie…',
  '共 {n} 条构建记录': {
    one: 'Łącznie {n} wpis historii buildów',
    few: 'Łącznie {n} wpisy historii buildów',
    many: 'Łącznie {n} wpisów historii buildów',
    other: 'Łącznie {n} wpisu historii buildów'
  },
  '等了很久还没确认 —— 手机确认后点「刷新」':
    'Długo czekam na potwierdzenie — potwierdź w telefonie i kliknij „Odśwież”',
  '已发送手机确认，请用 {account} 的 Steam 手机 App 确认':
    'Wysłano prośbę o potwierdzenie — potwierdź ją w mobilnej aplikacji Steam na koncie {account}',
  '已发送手机确认，请在 Steam 手机 App 里确认':
    'Wysłano prośbę o potwierdzenie — potwierdź ją w mobilnej aplikacji Steam',

  // —— wejście (BranchPanel) ——
  '查看生成版本并上线 / 回滚': 'Zobacz buildy; opublikuj lub wycofaj'
}
