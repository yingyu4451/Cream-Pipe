/** Other main-process tooling: src/main/{forget,localserver,runner,scripts}.js */
export default {
  // —— List separator between items ——
  '、': ', ',

  // --- forget.js: inventory (describeLogin) ---
  'steamcmd 缓存的登录令牌': 'Token masuk yang di-cache steamcmd',
  '有（下次构建可以免密）': 'Ada (build berikutnya bisa tanpa sandi)',
  '没有': 'Tidak ada',
  'steamcmd 记住的账号名': 'Nama akun yang diingat steamcmd',
  'steamcmd 的用户档案': 'Profil pengguna steamcmd',
  '本机保存的密码': 'Sandi yang disimpan di mesin ini',
  '已加密存盘': 'Disimpan terenkripsi',
  '构建日志里的账号名': 'Nama akun di log build',

  // --- forget.js: cleanup results ---
  '花括号不配平，没敢写回去': 'Kurung kurawal tidak berpasangan — file tidak ditulis kembali',
  'steamcmd 的登录令牌和账号名': 'Token masuk dan nama akun steamcmd',
  'config.vdf 没清掉：{message}': 'config.vdf gagal dibersihkan: {message}',
  '用户档案没删掉：{message}': 'Profil pengguna gagal dihapus: {message}',
  '设置里记住的账号名': 'Nama akun yang diingat di Pengaturan',
  '本地凭据没清掉：{message}': 'Kredensial lokal gagal dihapus: {message}',
  '构建日志里的账号名没清掉 —— steamcmd 正占着这个日志文件。把它的控制台窗口关掉再点一次「删除登录凭证」就行。（{reason}）':
    'Nama akun di log build gagal dibersihkan — steamcmd sedang memakai file log itu. Tutup jendela konsolnya lalu klik "Hapus kredensial masuk" lagi. ({reason})',

  // --- localserver.js: local content server status and errors ---
  '进程': 'Proses',
  '找不到 {path} —— 先在「构建目录」里跑一次带本地服务器的构建。':
    '{path} tidak ditemukan — jalankan dulu build dengan server konten lokal dari "Folder build".',
  '端口 {port} 已经被占用：{holder}。': 'Port {port} sudah digunakan: {holder}.',
  '端口 {port} 已经被占用。': 'Port {port} sudah digunakan.',
  'Steam 客户端默认只连 80 端口，所以要么把占用它的程序关掉，要么换个端口（换端口后客户端那边多半连不上）。':
    'Klien Steam secara bawaan hanya terhubung ke port 80, jadi tutup program yang memakainya atau ganti port (klien kemungkinan tidak akan terhubung di port lain).',
  '换一个端口再试。': 'Coba port lain.',
  '没有权限监听 {port} 端口 —— 1024 以下的端口要管理员身份运行。':
    'Tidak ada izin untuk mendengarkan port {port} — port di bawah 1024 memerlukan hak administrator.',
  '监听 {port} 端口失败：{message}': 'Gagal mendengarkan port {port}: {message}',
  '服务器起来了但 http://127.0.0.1:{port}/ 没有应答，已经停掉。':
    'Server berjalan tetapi http://127.0.0.1:{port}/ tidak merespons, jadi sudah dihentikan.',
  '找不到 Steam 安装目录（注册表里没有）': 'Folder instalasi Steam tidak ditemukan (tidak ada di registry)',
  '写入失败：{message}': 'Gagal menulis: {message}',

  // --- runner.js: run scripts / interactive prompts ---
  '该任务没有可写入的 stdin': 'Tugas ini tidak memiliki stdin yang bisa ditulis',
  '任务不存在或已结束': 'Tugas tidak ada atau sudah selesai',
  '脚本不存在：{path}': 'Skrip tidak ada: {path}',
  'Steam 要你在手机上确认 —— 打开 Steam App，点「确认登录」。这边会自己继续':
    'Steam meminta konfirmasi di ponsel — buka aplikasi Steam dan ketuk "Konfirmasi masuk". Proses ini akan lanjut sendiri',
  '无法启动 {exe}：{message}': 'Tidak dapat menjalankan {exe}: {message}',

  // --- scripts.js: install / repair bundled build scripts ---
  '没有 ContentBuilder 目录 —— 先在设置里选对 SDK 路径':
    'Folder ContentBuilder tidak ada — pilih path SDK yang benar di Pengaturan dulu',
  'ContentBuilder 目录不存在：{path}': 'Folder ContentBuilder tidak ada: {path}',
  '这个安装包里没找到自带的构建脚本（resources\\scripts），装包不完整':
    'Skrip build bawaan (resources\\scripts) tidak ditemukan di paket instalasi ini — paketnya tidak lengkap',
  '自带脚本缺失：{path}': 'Skrip bawaan tidak ada: {path}',
  '写不进 {dir}（{files}）：{reason} —— 这个目录可能被占用或没有写权限':
    'Tidak dapat menulis ke {dir} ({files}): {reason} — folder mungkin sedang dipakai atau tidak memiliki izin tulis',
  '安装包里没找到自带的构建脚本': 'Skrip build bawaan tidak ditemukan di paket instalasi',

  // —— Steam Guard notice during build / steamcmd parsing ——
  'Steam 要 Steam Guard 验证码 —— 构建过程中没法中途补码，本次会失败；结束后在下面输入验证码重试':
    'Steam meminta kode Steam Guard — kode tidak bisa diberikan di tengah build, jadi proses ini akan gagal; setelah selesai, masukkan kode di bawah untuk mencoba lagi',
  'steamcmd 读到了 AppID {id} 的信息，但输出里没有 depots 数据（可能输出不完整）。':
    'steamcmd membaca info AppID {id}, tetapi keluarannya tidak berisi data depots (mungkin keluarannya tidak lengkap).',
  'steamcmd 没读到平台信息': 'steamcmd tidak membaca informasi platform'
}
