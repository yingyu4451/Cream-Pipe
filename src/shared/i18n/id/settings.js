/**
 * Settings and logs: SettingsView.vue / HistoryView.vue / LoginConsole.vue
 * Keys follow the en/settings.js file verbatim; values are Indonesian.
 */
export default {
  // —— Interface language ——
  '界面语言': 'Bahasa antarmuka',
  '跟随系统': 'Ikuti sistem',
  '跟随系统 → {name}': 'Mengikuti sistem → {name}',

  // —— Settings: page skeleton ——
  'SDK 路径': 'Path SDK',
  '项目文件夹默认创建位置': 'Lokasi bawaan untuk membuat folder proyek',
  '默认项目文件夹不能为空': 'Folder proyek bawaan tidak boleh kosong',
  '默认项目文件夹已保存': 'Folder proyek bawaan disimpan',
  '选择…': 'Pilih...',
  '保存': 'Simpan',

  // —— Settings: SDK path ——
  '打开 Steamworks 官方下载页。要登录有该 App 权限的 Steamworks 账号，没有匿名直链':
    'Membuka halaman unduhan resmi Steamworks. Perlu masuk dengan akun Steamworks yang memiliki akses ke aplikasi ini; tidak ada tautan langsung anonim',
  '下载 Steamworks SDK': 'Unduh Steamworks SDK',
  '在资源管理器里打开构建目录：{path}': 'Buka folder build di File Explorer: {path}',
  '还没检测到构建目录，先把上面的 SDK 路径指到解压后的 SteamSDK':
    'Folder build belum terdeteksi — arahkan path SDK di atas ke SteamSDK yang sudah diekstrak',
  '构建目录': 'Folder build',
  '还没装 SDK —— 下完解压到任意目录，再把上面的路径指过去':
    'SDK belum terpasang — unduh, ekstrak ke folder mana pun, lalu arahkan path di atas ke sana',
  'SDK 根目录': 'Akar SDK',
  'scripts 目录': 'Folder scripts',
  'output 目录': 'Folder output',
  '把工具自带的 build.ps1 / check.ps1 写进 SDK 的 tools\\ContentBuilder（内容一样的不重写）':
    'Tulis build.ps1 / check.ps1 bawaan alat ke tools\\ContentBuilder di SDK (file yang isinya sama tidak ditulis ulang)',
  '写入中…': 'Menulis...',
  '安装/修复脚本': 'Pasang/perbaiki skrip',
  '这个安装包不完整（缺自带的 {files}）—— 重新装一次工具':
    'Paket instalasi ini tidak lengkap (file bawaan {files} tidak ada) — pasang ulang alat ini',
  '{files} 没写进去': '{files} tidak tertulis',
  '脚本和工具自带的版本不一致': 'Skrip berbeda dari versi bawaan alat',
  '写入失败': 'Gagal menulis',
  '已写入 {n} 个脚本': '{n} skrip ditulis',
  '脚本已是最新': 'Skrip sudah terbaru',
  '路径已保存，检查已刷新': 'Path disimpan — pemeriksaan diperbarui',
  '打不开构建目录': 'Tidak dapat membuka folder build',

  // —— Settings: sign-in credentials ——
  '登录凭据': 'Kredensial masuk',
  '已保存': 'Tersimpan',
  '未保存': 'Belum tersimpan',
  '系统不支持加密存储': 'Sistem tidak mendukung penyimpanan terenkripsi',
  'Steam 账号名（不是邮箱）': 'Nama akun Steam (bukan email)',
  'Steam 密码': 'Sandi Steam',
  'Steam Guard 验证码': 'Kode Steam Guard',
  '例如 K4F2B': 'Contoh: K4F2B',
  '等你在手机上点确认 —— 打开 Steam App，点「确认登录」':
    'Menunggu konfirmasi di ponsel — buka aplikasi Steam dan ketuk "Konfirmasi masuk"',
  '正在用 steamcmd 登录，第一次要十几秒…':
    'Masuk dengan steamcmd — percobaan pertama butuh sekitar sepuluh detik...',
  '登录验证通过，账号和密码已保存': 'Verifikasi masuk berhasil — akun dan sandi disimpan',
  'Steam 说密码不对（Invalid Password）——账号名不是邮箱，检查一下大小写':
    'Steam menolak sandi (Invalid Password) — nama akun bukan alamat email; periksa huruf besar-kecilnya',
  'Steam 要一个 Steam Guard 验证码，填到上面后再点一次「登录 Steam」':
    'Steam memerlukan kode Steam Guard — isi di atas lalu klik "Masuk ke Steam" lagi',
  '等手机确认超时了 —— 在 Steam App 右下角盾牌里点「确认登录」后再试':
    'Waktu tunggu konfirmasi ponsel habis — ketuk "Konfirmasi masuk" di ikon perisai kanan bawah aplikasi Steam, lalu coba lagi',
  'Steam 暂时限制了登录尝试（Rate Limit），等几分钟再试':
    'Steam untuk sementara membatasi percobaan masuk (Rate Limit) — tunggu beberapa menit lalu coba lagi',
  '找不到 steamcmd.exe —— 先在上面把 SDK 路径配对':
    'steamcmd.exe tidak ditemukan — atur path SDK yang benar di atas dulu',
  '先填 Steam 账号名': 'Isi nama akun Steam dulu',
  '先填 Steam 密码': 'Isi sandi Steam dulu',
  '密码没存上': 'Gagal menyimpan sandi',
  '登录没成功，也没认出具体原因': 'Gagal masuk dan penyebabnya tidak dapat dikenali',
  '打开系统命令行窗口，自己用 steamcmd 登录（内置窗口打不开时用这个）':
    'Buka jendela command prompt sistem dan masuk dengan steamcmd sendiri (gunakan ini jika jendela bawaan tidak bisa dibuka)',
  '打开 steamcmd': 'Buka steamcmd',
  '删除登录凭证': "Hapus kredensial",
  '正在登录…': 'Sedang masuk...',
  '登录 Steam': "Masuk",

  // —— Settings: Web API key ——
  'Steamworks Web API 密钥': 'Kunci Web API Steamworks',
  '已保存 ····{tail}': 'Tersimpan ····{tail}',
  '32 位十六进制 Publisher 密钥': 'Kunci Publisher heksadesimal 32 digit',
  '加密保存': 'Simpan terenkripsi',
  '清除': 'Hapus',
  '测试中…': 'Menguji...',
  '测试密钥': 'Uji kunci',
  '获取密钥': 'Dapatkan kunci',
  '密钥已用 DPAPI 加密保存': 'Kunci dienkripsi dengan DPAPI dan disimpan',
  '已清除密钥': 'Kunci dihapus',
  '密钥无效或权限不够（需要 Publisher 级别）':
    'Kunci tidak valid atau izinnya kurang (memerlukan level Publisher)',
  "本地密钥": "Kunci lokal",
  "服务器中转": "Relay server",
  "服务器地址": "Alamat server",
  "服务器访问密钥": "Kunci akses server",
  "已保存，留空则不修改": "Tersimpan — kosongkan agar tidak berubah",
  "测试连接": "Uji koneksi",
  "打开服务器管理页": "Buka halaman admin server",
  "服务器配置已保存": "Pengaturan server disimpan",
  "已清除服务器配置": "Pengaturan server dihapus",
  "服务器地址格式不正确": "Alamat server tidak valid",
  "请输入服务器访问密钥": "Masukkan kunci akses server",
  "还没有配置 Web API 中转服务器": "Server relay Web API belum dikonfigurasi",
  "连接 Web API 中转服务器失败：{message}": "Gagal terhubung ke server relay Web API: {message}",
  "中转服务器拒绝访问：服务器访问密钥无效或已失效": "Server relay menolak akses: kunci akses tidak valid atau sudah kedaluwarsa",
  "中转服务器还没有配置 Steamworks Web API 密钥": "Server relay belum mengonfigurasi kunci Steamworks Web API",
  '密钥可用，能看到 {n} 个 App': 'Kunci berfungsi — {n} aplikasi terlihat',

  // —— Settings: interface zoom ——
  '界面缩放': 'Zoom antarmuka',
  '缩小 5%': 'Perkecil 5%',
  '界面缩放百分比': 'Persentase zoom antarmuka',
  '放大 5%': 'Perbesar 5%',

  // —— Settings: about and updates ——
  '关于': 'Tentang',
  '读取版本中…': 'Membaca versi...',
  '有新版本 v{version}': 'Versi baru v{version} tersedia',
  '已是最新': 'Sudah terbaru',
  '检查中…': 'Memeriksa...',
  '检查更新': 'Periksa pembaruan',
  '新版本': 'Versi baru',
  '（当前 v{current}）': ' (saat ini v{current})',
  '增量下载': 'Unduhan inkremental',
  '（全量 {size}）': ' (penuh {size})',
  '未知大小': 'Ukuran tidak diketahui',
  '下载新版安装包；装在系统里的版本会走增量下载':
    'Unduh installer versi baru; versi yang terpasang di sistem akan memakai unduhan inkremental',
  'GitHub 这次没返回 release 的资产列表（刚发版时偶尔会这样）。过一会儿再点一次「检查更新」就有了，或者点「在 GitHub 上看」手动下载。':
    'Kali ini GitHub tidak mengembalikan daftar aset rilis (kadang terjadi tepat setelah rilis). Tunggu sebentar lalu klik "Periksa pembaruan" lagi, atau klik "Lihat di GitHub" untuk mengunduh manual.',
  '下载中…': 'Mengunduh...',
  '下载更新': 'Unduh pembaruan',
  '没读到安装包': 'Installer tidak ditemukan',
  '打开下载位置': 'Buka lokasi unduhan',
  '重启并安装': 'Mulai ulang dan pasang',
  '在 GitHub 上看': 'Lihat di GitHub',
  '这次没读到 release 的安装包列表（刚发版时偶尔会这样）。过一会儿再点「检查更新」，或者点「在 GitHub 上看」手动下载。':
    'Kali ini daftar installer rilis tidak terbaca (kadang terjadi tepat setelah rilis). Tunggu sebentar lalu klik "Periksa pembaruan", atau klik "Lihat di GitHub" untuk mengunduh manual.',
  '便携版没有安装目录，也覆盖不了正在运行的自己。':
    'Versi portabel tidak memiliki folder instalasi dan tidak bisa menimpa dirinya sendiri yang sedang berjalan.',
  '点「打开下载位置」，关掉工具，用新版替换掉你那个 exe 就行。':
    'Klik "Buka lokasi unduhan", tutup alat ini, lalu ganti file exe dengan versi baru.',
  '增量包已经下好了（只下了改动的部分）。':
    'Paket inkremental sudah diunduh (hanya bagian yang berubah).',
  '安装包已经下好了。': 'Installer sudah diunduh.',
  '点「重启并安装」会关掉工具、起安装程序。':
    'Mengklik "Mulai ulang dan pasang" akan menutup alat ini dan menjalankan installer.',
  'SteamPipe 文档': 'Dokumentasi SteamPipe',
  'Steamworks 构建页': 'Halaman build Steamworks',
  'GitHub 仓库': 'Repositori GitHub',
  '开发者信息': 'Informasi pengembang',
  '开源协议': 'Lisensi sumber terbuka',

  // —— Build history ——
  '构建历史': 'Riwayat build',
  '下的所有构建日志': ' — semua log build di dalamnya',
  '最近': 'Terbaru',
  '筛选文件名': 'Saring berdasarkan nama file',
  '在资源管理器里打开构建文件夹': 'Buka folder build di File Explorer',
  '构建文件夹': 'Folder build',
  '刷新': 'Segarkan',
  '全部': 'Semua',
  '还没有构建日志': 'Belum ada log build',
  '跑一次「检查配置」或「预览上传」，日志会落在 output 目录并出现在这里。':
    'Jalankan "Periksa konfigurasi" atau "Pratinjau unggahan"; log akan tersimpan di folder output dan muncul di sini.',
  '选一个日志': 'Pilih log',
  '读取失败：{error}': 'Gagal membaca: {error}',
  '读取中…': 'Memuat...',
  '选一个日志看内容': 'Pilih log untuk melihat isinya',
  '左边列表里点一下文件名；这里会显示明文，可以全选复制。':
    'Klik nama file di daftar sebelah kiri; teksnya akan tampil di sini dan bisa dipilih semua lalu disalin.',

  // —— Steam sign-in console ——
  'Steam 登录控制台': 'Konsol masuk Steam',
  '跑的就是 SDK 里的 steamcmd。已保存账号时会自动发 login 命令，密码 / 验证码在下面输入框回车发送。':
    'Menjalankan steamcmd dari SDK. Jika akun tersimpan, perintah login dikirim otomatis; ketik sandi / kode di kotak bawah lalu tekan Enter.',
  '关闭控制台': 'Tutup konsol',
  '未连接': 'Belum terhubung',
  '等待输入': 'Menunggu input',
  '等待手机确认': 'Menunggu konfirmasi ponsel',
  '已结束': 'Selesai',
  'Steam 正在等你手机上点确认': 'Steam sedang menunggu konfirmasi di ponsel',
  '—— 拿出手机打开 Steam App，点右下角盾牌图标里的「确认登录」。':
    '— Ambil ponsel, buka aplikasi Steam, lalu ketuk "Konfirmasi masuk" di ikon perisai kanan bawah.',
  '不用在下面输任何东西，确认完它自己会继续。':
    'Tidak perlu mengetik apa pun di bawah — proses akan berlanjut sendiri setelah dikonfirmasi.',
  '正在启动 steamcmd…': 'Menjalankan steamcmd...',
  '输入密码 / 验证码 / steamcmd 命令，回车发送':
    'Masukkan sandi / kode / perintah steamcmd, tekan Enter untuk mengirim',
  '发送': 'Kirim',
  '发送 Ctrl+C 中断当前命令': 'Kirim Ctrl+C untuk menghentikan perintah saat ini',
  '内置控制台启动失败': 'Gagal memulai konsol bawaan',
  '[无法启动内置控制台]': '[Konsol bawaan gagal dimulai]',
  '未知错误': 'Kesalahan tidak diketahui',
  '可以退回设置页点「打开 steamcmd」登录。':
    'Kembali ke halaman Pengaturan dan klik "Buka steamcmd" untuk masuk.',
  '[steamcmd 已退出，退出码 {code}]': '[steamcmd keluar dengan kode {code}]',
  '控制台已经结束了': 'Konsol sudah berakhir',

  // —— Update download/install buttons ——
  '取消下载': 'Batalkan unduhan',
  '正在安装…': 'Memasang...',
  '已取消下载': 'Unduhan dibatalkan',
  'steamcmd 登录成功，账号已保存（本次没有校验密码，未保存密码）':
    'steamcmd berhasil masuk — akun disimpan, tetapi sandi tidak diverifikasi dan tidak disimpan kali ini'
}
