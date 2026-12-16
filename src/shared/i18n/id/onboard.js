/**
 * Onboarding: OnboardGuide.vue (Welcome → SDK path → Steam sign-in)
 * Keys follow the en/onboard.js file verbatim; values are Indonesian.
 */
export default {
  // —— Step names and common buttons ——
  '欢迎': 'Selamat datang',
  'SDK 路径': 'Path SDK',
  'SteamSDK 路径': 'Path SteamSDK',
  '登录 Steam 账号': 'Masuk ke akun Steam',
  '下一步': 'Berikutnya',
  '正在验证…': 'Memverifikasi...',
  '验证通过': 'Terverifikasi',
  '完成': 'Selesai',
  '上一步': 'Kembali',
  '跳过': 'Lewati',
  '跳过教程': 'Lewati tutorial',
  '新手教程': 'Mulai cepat',

  // —— Welcome page ——
  '一份 SDK 管所有 App / Depot / 版本，不用给每个版本复制一份 SDK。':
    'Satu SDK untuk semua aplikasi / depot / build — tidak perlu menyalin SDK untuk setiap versi.',
  '告诉它你的': 'Tunjukkan',
  'SteamSDK 在哪': 'lokasi SteamSDK',
  '，它就能读到你配好的 App 和 Depot': ', dan aplikasi ini bisa membaca aplikasi serta depot yang sudah dikonfigurasi',
  '填一次': 'Isi saja',
  'Steam 账号': 'akun Steam',
  '，之后检查配置、空跑、正式上传都在界面里点': ', lalu periksa konfigurasi, uji jalan, dan unggah resmi cukup lewat antarmuka',
  '一个 App 一个项目文件夹，下面按平台挂 Depot ——': 'Satu aplikasi satu folder proyek, dengan depot per platform —',
  '一次构建全平台一起传': 'satu build mengunggah semua platform sekaligus',

  // —— Step 1: SDK path ——
  '重新扫一遍常见位置': 'Pindai ulang lokasi umum',
  '正在找…': 'Mencari...',
  '重新识别': 'Pindai lagi',
  '自动找到的': 'Ditemukan otomatis',
  '✓ 用的是这个': '✓ Memakai yang ini',
  '有 steamcmd': 'steamcmd tersedia',
  '缺 steamcmd': 'steamcmd tidak ada',
  '手动指定': 'Tentukan manual',
  '选择…': 'Pilih...',
  '打开 Steamworks 官方下载页。要登录有该 App 权限的 Steamworks 账号，没有匿名直链':
    'Membuka halaman unduhan resmi Steamworks. Perlu masuk dengan akun Steamworks yang memiliki akses ke aplikasi ini; tidak ada tautan langsung anonim',
  '下载 Steamworks SDK': 'Unduh Steamworks SDK',

  // —— Step 2: Steam sign-in ——
  '已完成登录': 'Sudah masuk',
  'steamcmd 里存着这个账号的登录令牌，构建不用再输密码。直接点「完成」就行。':
    'steamcmd sudah menyimpan token masuk untuk akun ini, jadi build tidak perlu mengetik sandi lagi. Cukup klik "Selesai".',
  '正在看这台机器登录过没有…': 'Memeriksa apakah mesin ini sudah pernah masuk...',
  'steamcmd 要用它上传构建，也用来读你后台配好的 Depot 列表。':
    'steamcmd memerlukannya untuk mengunggah build dan membaca daftar depot yang sudah diatur di backend.',
  '不需要 Steamworks 管理员。': 'Tidak memerlukan admin Steamworks.',
  '账号名（不是邮箱）': 'Nama akun (bukan email)',
  '例如 my_steam_login': 'Contoh: my_steam_login',
  '密码': 'Sandi',
  '留空就先不存': 'Kosongkan untuk melewati penyimpanan',
  '密码用 Windows DPAPI 加密后存在本机，只有当前 Windows 用户能解 —— 不进命令行参数、不写进任何日志。不存也行，每次构建会问你要。':
    'Sandi dienkripsi dengan Windows DPAPI dan disimpan di mesin ini; hanya pengguna Windows saat ini yang bisa mendekripsinya. Sandi tidak masuk ke argumen command line dan tidak ditulis ke log apa pun. Menyimpan opsional — setiap build akan memintanya.',

  // —— Sign-in status lines ——
  '检查失败：{error}': 'Pemeriksaan gagal: {error}',
  '已登录{who} —— steamcmd 记住了，以后构建不用再输密码':
    'Sudah masuk{who} — steamcmd mengingatnya, jadi build berikutnya tidak perlu mengetik sandi',
  '已保存密码，构建时会自动填': 'Sandi tersimpan — akan diisi otomatis saat build',
  '还没检测到登录凭据': 'Belum ada kredensial masuk yang terdeteksi',
  '等你在手机上点确认 —— 打开 Steam App，点「确认登录」':
    'Menunggu konfirmasi di ponsel — buka aplikasi Steam dan ketuk "Konfirmasi masuk"',
  '正在用你填的账号登录 steamcmd，第一次要十几秒…':
    'Masuk ke steamcmd dengan akun yang diisi — pertama kali butuh sekitar 15 detik...',
  '正在验证登录状态…': 'Memeriksa status masuk...',
  '等太久了 —— 网络慢，或者手机那边一直没确认。可以点「跳过」，构建时再试':
    'Terlalu lama — jaringan lambat, atau konfirmasi di ponsel tidak kunjung datang. Bisa klik "Lewati" dan coba lagi saat build',
  '账号密码没问题 —— steamcmd 已经登录并记住了（{account}）':
    'Akun dan sandi benar — steamcmd sudah masuk dan mengingatnya ({account})',
  'steamcmd 用它以前缓存的令牌登录成功了（{account}）。你这次填的密码没被校验 —— 想真的验一次，先去设置里「删除登录凭证」':
    'steamcmd berhasil masuk dengan token yang tersimpan sebelumnya ({account}). Sandi yang baru diisi belum diverifikasi — untuk benar-benar mengujinya, hapus dulu lewat "Hapus kredensial masuk" di Pengaturan',
  'Steam 说密码不对（Invalid Password）。检查一下大小写，账号名不是邮箱':
    'Steam menolak sandi (Invalid Password). Periksa huruf besar-kecilnya; nama akun bukan alamat email',
  '一直在等你手机上确认，没等到。手机上打开 Steam App → 右下角盾牌图标里那条「确认登录」，点了它这就能过':
    'Sudah menunggu konfirmasi di ponsel, tetapi tidak kunjung datang. Buka aplikasi Steam di ponsel → ketuk permintaan "Konfirmasi masuk" di ikon perisai kanan bawah, lalu proses ini akan lanjut',
  'Steam 要一个 Steam Guard 验证码（不是手机确认那种）—— 填到下面再点一次「完成」':
    'Steam memerlukan kode Steam Guard (bukan konfirmasi ponsel) — isi di bawah lalu klik "Selesai" lagi',
  'Steam 暂时限制了登录尝试（Rate Limit）。等几分钟再点一次':
    'Steam untuk sementara membatasi percobaan masuk (Rate Limit). Tunggu beberapa menit lalu coba lagi',
  '找不到 steamcmd.exe —— 回上一步把 SDK 路径配对':
    'steamcmd.exe tidak ditemukan — kembali satu langkah dan atur path SDK dengan benar',
  '账号名是空的': 'Nama akun kosong',
  '登录没成功，也没认出具体原因。点「跳过」先继续，构建时能看到 steamcmd 的原始输出':
    'Gagal masuk dan penyebabnya tidak dikenali. Klik "Lewati" untuk lanjut; keluaran asli steamcmd akan terlihat saat build',

  // —— Phone confirmation (steamcmd waiting for token) ——
  'Steam 正在等你手机上点确认': 'Steam sedang menunggu konfirmasi di ponsel',
  '拿出手机，打开': 'Ambil ponsel, buka',
  '点右下角的': 'Di kanan bawah, ketuk ',
  '盾牌图标': 'ikon perisai',
  '，里面有一条「确认登录」': ', di sana ada permintaan "Konfirmasi masuk"',
  '点它。这边会自己继续，': 'Ketuk itu. Proses di sini akan lanjut sendiri, ',
  '不用在这个窗口里做任何操作': 'tidak perlu melakukan apa pun di jendela ini',

  // —— Steam Guard code ——
  'Steam Guard 验证码': 'Kode Steam Guard',
  '例如 K4F2B': 'Contoh: K4F2B',
  '在手机 Steam App 的「Steam 令牌」页，或者 Steam 发来的邮件里。填好点下面的「完成」。':
    'Ada di halaman "Steam Guard" aplikasi Steam di ponsel, atau di email dari Steam. Isi lalu klik "Selesai" di bawah.'
}
