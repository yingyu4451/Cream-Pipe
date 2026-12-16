/**
 * Samouczek: OnboardGuide.vue (powitanie → ścieżka SDK → logowanie na konto Steam)
 * Tytuły, wiersze stanu, podpowiedzi potwierdzenia w telefonie i przyciski dolne.
 */
export default {
  // —— nazwy kroków i wspólne przyciski ——
  '欢迎': 'Witaj',
  'SDK 路径': 'Ścieżka SDK',
  'SteamSDK 路径': 'Ścieżka SteamSDK',
  '登录 Steam 账号': 'Zaloguj się na konto Steam',
  '下一步': 'Dalej',
  '正在验证…': 'Weryfikowanie…',
  '验证通过': 'Zweryfikowano',
  '完成': 'Zakończ',
  '上一步': 'Wstecz',
  '跳过': 'Pomiń',
  '跳过教程': 'Pomiń samouczek',
  '新手教程': 'Szybki start',

  // —— strona powitalna ——
  '一份 SDK 管所有 App / Depot / 版本，不用给每个版本复制一份 SDK。':
    'Jeden SDK obsługuje wszystkie aplikacje / depoty / buildy — nie musisz kopiować SDK dla każdego wydania.',
  '告诉它你的': 'Wskaż swój',
  'SteamSDK 在哪': 'folder SteamSDK',
  '，它就能读到你配好的 App 和 Depot': ', a odczyta skonfigurowane aplikacje i depoty',
  '填一次': 'Wpisz raz',
  'Steam 账号': 'konto Steam',
  '，之后检查配置、空跑、正式上传都在界面里点': ', a potem sprawdzanie konfiguracji, przebieg testowy i przesyłanie uruchamiaj z tego okna',
  '一个 App 一个项目文件夹，下面按平台挂 Depot ——': 'Jedna aplikacja, jeden folder projektu, z depotem dla każdej platformy —',
  '一次构建全平台一起传': 'jeden build przesyła wszystkie platformy naraz',

  // —— krok 1: ścieżka SDK ——
  '重新扫一遍常见位置': 'Przeskanuj ponownie typowe lokalizacje',
  '正在找…': 'Wyszukiwanie…',
  '重新识别': 'Rozpoznaj ponownie',
  '自动找到的': 'Znaleziono automatycznie',
  '✓ 用的是这个': '✓ Używana jest ta',
  '有 steamcmd': 'steamcmd znaleziony',
  '缺 steamcmd': 'brak steamcmd',
  '手动指定': 'Wskaż ręcznie',
  '选择…': 'Wybierz…',
  '打开 Steamworks 官方下载页。要登录有该 App 权限的 Steamworks 账号，没有匿名直链':
    'Otwiera oficjalną stronę pobierania Steamworks. Musisz zalogować się na konto Steamworks z uprawnieniami do tej aplikacji; nie ma anonimowego bezpośredniego linku',
  '下载 Steamworks SDK': 'Pobierz Steamworks SDK',

  // —— krok 2: logowanie na konto Steam ——
  '已完成登录': 'Już zalogowano',
  'steamcmd 里存着这个账号的登录令牌，构建不用再输密码。直接点「完成」就行。':
    'steamcmd ma zapisany token logowania tego konta, więc buildy nie będą już prosić o hasło. Po prostu kliknij „Zakończ”.',
  '正在看这台机器登录过没有…': 'Sprawdzanie, czy na tym komputerze już się zalogowano…',
  'steamcmd 要用它上传构建，也用来读你后台配好的 Depot 列表。':
    'steamcmd używa go do przesyłania buildów i do odczytu listy depotów skonfigurowanej w backendzie.',
  '不需要 Steamworks 管理员。': 'Nie potrzebujesz konta administratora Steamworks.',
  '账号名（不是邮箱）': 'Nazwa konta (nie e-mail)',
  '例如 my_steam_login': 'np. my_steam_login',
  '密码': 'Hasło',
  '留空就先不存': 'Pozostaw puste, aby nie zapisywać',
  '密码用 Windows DPAPI 加密后存在本机，只有当前 Windows 用户能解 —— 不进命令行参数、不写进任何日志。不存也行，每次构建会问你要。':
    'Hasło jest szyfrowane przez Windows DPAPI i zapisywane lokalnie; odszyfrować może je tylko bieżący użytkownik Windows. Nie trafia do argumentów wiersza poleceń ani do żadnych logów. Zapisanie jest opcjonalne — każdy build poprosi o nie.',

  // —— wiersze stanu logowania ——
  '检查失败：{error}': 'Sprawdzenie nie powiodło się: {error}',
  '已登录{who} —— steamcmd 记住了，以后构建不用再输密码':
    'Zalogowano{who} — steamcmd zapamiętał konto, więc buildy nie będą już prosić o hasło',
  '已保存密码，构建时会自动填': 'Hasło zapisane — będzie automatycznie wstawiane przy buildach',
  '还没检测到登录凭据': 'Nie wykryto jeszcze zapisanych danych logowania',
  '等你在手机上点确认 —— 打开 Steam App，点「确认登录」':
    'Czekam na potwierdzenie w telefonie — otwórz aplikację Steam i dotknij „Potwierdź logowanie”',
  '正在用你填的账号登录 steamcmd，第一次要十几秒…':
    'Logowanie do steamcmd podanym kontem — pierwsza próba zajmuje kilkanaście sekund…',
  '正在验证登录状态…': 'Sprawdzanie stanu logowania…',
  '等太久了 —— 网络慢，或者手机那边一直没确认。可以点「跳过」，构建时再试':
    'Minęło zbyt dużo czasu — wolna sieć lub brak potwierdzenia w telefonie. Możesz kliknąć „Pomiń” i spróbować przy kolejnym buildzie',
  '账号密码没问题 —— steamcmd 已经登录并记住了（{account}）':
    'Konto i hasło są poprawne — steamcmd jest zalogowany i zapamiętał konto ({account})',
  'steamcmd 用它以前缓存的令牌登录成功了（{account}）。你这次填的密码没被校验 —— 想真的验一次，先去设置里「删除登录凭证」':
    'steamcmd zalogował się wcześniej zapisanym tokenem ({account}). Wpisane teraz hasło nie zostało zweryfikowane — aby je naprawdę sprawdzić, najpierw użyj „Usuń dane logowania” w Ustawieniach',
  'Steam 说密码不对（Invalid Password）。检查一下大小写，账号名不是邮箱':
    'Steam odrzucił hasło (Invalid Password). Sprawdź wielkość liter — nazwa konta to nie adres e-mail',
  '一直在等你手机上确认，没等到。手机上打开 Steam App → 右下角盾牌图标里那条「确认登录」，点了它这就能过':
    'Czekano na potwierdzenie w telefonie, ale go nie było. Otwórz aplikację Steam na telefonie → dotknij prośby „Potwierdź logowanie” pod ikoną tarczy w prawym dolnym rogu, a proces przejdzie dalej',
  'Steam 要一个 Steam Guard 验证码（不是手机确认那种）—— 填到下面再点一次「完成」':
    'Steam wymaga kodu Steam Guard (wpisywanego, nie potwierdzenia w telefonie) — wpisz go poniżej i kliknij ponownie „Zakończ”',
  'Steam 暂时限制了登录尝试（Rate Limit）。等几分钟再点一次':
    'Steam tymczasowo ogranicza próby logowania (Rate Limit). Odczekaj kilka minut i spróbuj ponownie',
  '找不到 steamcmd.exe —— 回上一步把 SDK 路径配对':
    'Nie znaleziono steamcmd.exe — wróć o krok wstecz i popraw ścieżkę SDK',
  '账号名是空的': 'Nazwa konta jest pusta',
  '登录没成功，也没认出具体原因。点「跳过」先继续，构建时能看到 steamcmd 的原始输出':
    'Logowanie się nie powiodło i nie udało się rozpoznać przyczyny. Kliknij „Pomiń”, aby kontynuować — surowe dane wyjściowe steamcmd zobaczysz podczas builda',

  // —— potwierdzenie w telefonie (steamcmd czeka na token) ——
  'Steam 正在等你手机上点确认': 'Steam czeka na potwierdzenie w telefonie',
  '拿出手机，打开': 'Weź telefon i otwórz',
  '点右下角的': 'W prawym dolnym rogu dotknij ',
  '盾牌图标': 'ikony tarczy',
  '，里面有一条「确认登录」': ', gdzie znajdziesz prośbę „Potwierdź logowanie”',
  '点它。这边会自己继续，': 'Dotknij jej — dalej wszystko potoczy się samo, ',
  '不用在这个窗口里做任何操作': 'nic nie musisz robić w tym oknie',

  // —— kod Steam Guard ——
  'Steam Guard 验证码': 'Kod Steam Guard',
  '例如 K4F2B': 'np. K4F2B',
  '在手机 Steam App 的「Steam 令牌」页，或者 Steam 发来的邮件里。填好点下面的「完成」。':
    'Znajdziesz go na stronie „Steam Guard” w mobilnej aplikacji Steam lub w wiadomości e-mail od Steam. Wpisz go i kliknij „Zakończ” poniżej.'
}
