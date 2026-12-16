/** Main process core: src/main/index.js, src/main/sdk.js, src/main/store.js */
export default {
  // —— Backend depot reading ——
  '还没有配置 Steam 账号名（设置 → 账号）': 'Nama akun Steam belum diatur (Pengaturan → Akun)',
  '需要 Steam 账号 {account} 的密码才能用 steamcmd 查后台 Depot（设置里没存密码）':
    'steamcmd memerlukan sandi akun Steam {account} untuk menanyakan depot backend (sandi tidak tersimpan di Pengaturan)',
  'steamcmd 查询失败：{message}': 'Kueri steamcmd gagal: {message}',
  '想在向导里直接读后台 Depot，二选一：\n  • 在「设置」里保存 Steam 账号密码（用上传构建的那个账号），或者\n  • 找管理员要一个 Steamworks Web API 密钥，填在「设置」里。':
    'Untuk membaca depot backend langsung di panduan, pilih salah satu:\n  • Simpan sandi akun Steam (akun yang dipakai untuk mengunggah build) di Pengaturan, atau\n  • Minta kunci Web API Steamworks dari admin dan isi di Pengaturan.',
  '这个 App 没有 AppID，没法查后台': 'Aplikasi ini tidak memiliki AppID sehingga backend tidak bisa ditanyakan',
  '还没有配置 Web API 密钥': 'Kunci Web API belum dikonfigurasi',

  // —— SDK path and build scripts ——
  '还没设置 SDK 路径': 'Path SDK belum diatur',
  'SDK 路径里没有 tools\\ContentBuilder': 'Path SDK tidak memiliki tools\\ContentBuilder',
  '找不到 {label} —— SDK 路径没指向带 tools\\ContentBuilder 的目录：{path}':
    '{label} tidak ditemukan — path SDK tidak menunjuk folder yang memiliki tools\\ContentBuilder: {path}',
  '缺少 {label}，工具自带的也没能写进去（{dir}）。到设置里点「安装/修复脚本」重试。':
    '{label} tidak ada dan salinan bawaan alat juga gagal ditulis ({dir}). Klik "Pasang/perbaiki skrip" di Pengaturan untuk mencoba lagi.',
  '拒绝访问 ContentBuilder 之外的路径：{path}': 'Menolak mengakses path di luar ContentBuilder: {path}',
  '选择 SteamSDK 根目录': 'Pilih folder akar SteamSDK',
  '找不到 {path}': 'Tidak dapat menemukan {path}',
  'build.ps1 未找到，请在设置里检查 SDK 路径': 'build.ps1 tidak ditemukan — periksa path SDK di Pengaturan',

  // —— Local server / notifications / achievements ——
  '服务器没在跑，先点「启动」。': 'Server tidak berjalan — klik "Mulai" dulu.',
  'http://127.0.0.1:{port}/ 没有应答 —— 端口上可能挂着别的东西。先「停止」再「启动」一次。':
    'http://127.0.0.1:{port}/ tidak merespons — mungkin ada program lain yang memakai port itu. Klik "Hentikan" lalu "Mulai" lagi.',
  '系统不支持通知': 'Sistem tidak mendukung notifikasi',
  '没选中 App。': 'Tidak ada aplikasi yang dipilih.',
  '这个 App 的构建脚本里没有 AppID，清不了成就。':
    'Skrip build aplikasi ini tidak memiliki AppID, jadi pencapaian tidak bisa dihapus.',
  '清空成就目前只支持 Windows。': 'Menghapus pencapaian saat ini hanya didukung di Windows.',

  // —— Running and sign-in ——
  '查询超时': 'Waktu kueri habis',
  '参数不对': 'Parameter tidak valid',
  '检查 {app}': 'Periksa {app}',
  '检查全部': 'Periksa semua',
  'check.ps1 启动失败': 'Gagal menjalankan check.ps1',
  '还没填 Steam 账号名（设置 → 登录凭据）—— 上传要用它登录 steamcmd。':
    'Nama akun Steam belum diisi (Pengaturan → Kredensial masuk) — diperlukan untuk masuk ke steamcmd saat mengunggah.',
  '需要 Steam 账号密码：steamcmd 没有缓存凭据。请在下方输入，或先点「登录一次」。':
    'Sandi akun Steam diperlukan: steamcmd tidak memiliki kredensial tersimpan. Masukkan di bawah, atau klik "Masuk sekali" dulu.',
  '本地服务器': 'Server lokal',
  '正式上传': 'Unggah resmi',
  '找不到可用的终端程序，请使用内置登录控制台。':
    'Tidak ada program terminal yang tersedia — gunakan konsol masuk bawaan.',

  // —— Paths and links ——
  '路径为空': 'Path kosong',
  '路径不存在：{path}': 'Path tidak ada: {path}',
  '只允许打开 http/https': 'Hanya http/https yang diizinkan untuk dibuka',

  // —— Close confirmation / update install ——
  '停止任务并退出': 'Hentikan tugas dan keluar',
  '还有任务在运行': 'Masih ada tugas berjalan',
  '还有构建或检查任务在运行': 'Masih ada tugas build atau pemeriksaan yang berjalan',
  '现在退出会中止正在运行的任务。': 'Keluar sekarang akan menghentikan tugas yang sedang berjalan.',
  '还有任务在运行，等它结束或中止后再安装更新':
    'Masih ada tugas berjalan — tunggu selesai atau hentikan sebelum memasang pembaruan'
}
