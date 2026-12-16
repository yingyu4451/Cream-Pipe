/**
 * Renderer store: notices, status labels and step names in src/renderer/src/store.js
 * Keys follow the en/store.js file verbatim; values are Indonesian (no plural forms).
 */
export default {
  // —— Top guide / SteamSDK folder ——
  '常见位置没找到 SteamSDK —— 手动选一下它所在的文件夹': 'SteamSDK tidak ditemukan di lokasi umum — pilih folder tempatnya berada secara manual',
  '先选一个 SteamSDK 目录': 'Pilih folder SteamSDK dulu',
  '这个目录里没有 tools\\ContentBuilder —— {dir}': 'Tidak ada tools\\ContentBuilder di folder ini — {dir}',

  // —— Self-update ——
  '没读到安装包地址，过一会儿再点「检查更新」': 'Alamat installer tidak terbaca — coba "Periksa pembaruan" lagi sebentar lagi',
  '检查失败': 'Pemeriksaan gagal',
  '刚才那份已经是最新的了': 'Versi yang baru diambil sudah terbaru',
  '增量包下好了（v{version}），点「重启并安装」': 'Pembaruan diunduh (v{version}) — klik "Mulai ulang dan pasang"',
  '下载好了，点「重启并安装」': 'Sudah diunduh — klik "Mulai ulang dan pasang"',
  '下载失败': 'Gagal mengunduh',
  '先点「下载更新」': 'Klik "Unduh pembaruan" dulu',
  '安装失败': 'Gagal memasang',
  '已经把新版所在的位置打开了 —— 关掉工具，替换掉你那个 exe':
    'Folder versi baru sudah dibuka — tutup alat ini lalu ganti file exe',
  '登录凭证已删除': 'Kredensial masuk dihapus',

  // —— Build script sync ——
  '先等这次任务跑完再更新脚本': 'Tunggu tugas ini selesai sebelum memperbarui skrip',
  '构建脚本写入失败': 'Gagal menulis skrip build',
  '已更新 {n} 个构建脚本': '{n} skrip build diperbarui',
  '构建脚本已是最新': 'Skrip build sudah terbaru',

  // —— Notices / ignore ——
  '没记下来': 'Gagal menyimpan',
  '永久忽略了，重开也不会再提示': 'Diabaikan permanen — tidak akan muncul lagi setelah dibuka ulang',
  '这次先不提示了（重开应用会回来）': 'Dilewati untuk sekarang (akan muncul lagi setelah aplikasi dibuka ulang)',
  '恢复提示': 'Pulihkan',

  // —— Depot upload toggle ——
  '切换失败': 'Gagal mengalihkan',
  '这个 Depot 会随构建上传': 'Depot ini ikut diunggah bersama build',
  '已关闭这个 Depot 的上传，构建时跳过': 'Unggahan depot ini dimatikan — dilewati saat build',

  // —— Platform table / read backend ——
  '先把 AppID 填成数字': 'Isi AppID sebagai angka dulu',
  '后台还有 {n} 个 Depot 没有平台行可放：先在平台表里加一行，再读一次。':
    'Masih ada {n} depot backend yang belum punya baris platform — tambahkan satu baris di tabel platform, lalu baca lagi.',
  '已从后台填入 {n} 个 Depot（{app}）': '{n} depot diisi dari backend ({app})',
  '已从后台填入 {n} 个 Depot': '{n} depot diisi dari backend',
  '后台这个 App 下还没有 Depot': 'Aplikasi ini belum memiliki depot di backend',
  '平台行不够用了：先去平台表里加一行，再勾这个后台 Depot。':
    'Baris platform tidak cukup — tambahkan satu baris di tabel platform, lalu centang depot backend ini.',
  '至少要选一个平台': 'Pilih setidaknya satu platform',
  '每个平台的 DepotID 都必须是数字': 'DepotID setiap platform harus berupa angka',
  'DepotID 有重复': 'DepotID duplikat',
  'DepotID 必须是数字': 'DepotID harus berupa angka',
  '{platform} 的内容目录不能为空': 'Folder konten untuk {platform} tidak boleh kosong',
  '内容目录不能为空': 'Folder konten tidak boleh kosong',
  '平台未知': 'Platform tidak diketahui',
  '64 位': '64-bit',

  // —— Folder / app ——
  '已创建 {name}（{n} 个 Depot），并建好 {made} 个内容目录':
    '{name} dibuat ({n} depot) beserta {made} folder konten',
  '已创建 {name}': '{name} dibuat',
  '已创建 {name}（{n} 个 Depot）': '{name} dibuat ({n} depot)',
  '已改名为 {name}': 'Diganti nama menjadi {name}',
  '已删除 {name}{dirs}{skip}': '{name} dihapus{dirs}{skip}',
  '，连同 {n} 个内容目录': ', beserta {n} folder konten',
  '（{n} 个目录不在 buildsRoot 内，已跳过）': ' ({n} folder di luar buildsRoot dilewati)',

  // —— Upload / build results ——
  '这次日志里没有 BuildID —— 不是正式上传（Preview / 本地构建都不带 BuildID）':
    'Tidak ada BuildID di log ini — bukan unggahan resmi (pratinjau / build lokal tidak menyertakan BuildID)',
  '✔ 已上传：BuildID {id}': '✔ Terunggah: BuildID {id}',
  '已上传 {app}（BuildID {id}）': '{app} terunggah (BuildID {id})',
  '已上传（BuildID {id}）': 'Terunggah (BuildID {id})',
  '构建脚本不是最新（{files}），已中止预览上传：点右上角「构建脚本需更新」同步后再试':
    'Skrip build belum terbaru ({files}) — pratinjau unggahan dihentikan: klik "Skrip build perlu diperbarui" di kanan atas untuk menyinkronkan, lalu coba lagi',
  '构建脚本不是最新（{files}），已中止上传：点右上角「构建脚本需更新」同步后再试':
    'Skrip build belum terbaru ({files}) — unggahan dihentikan: klik "Skrip build perlu diperbarui" di kanan atas untuk menyinkronkan, lalu coba lagi',
  '— 进程结束，退出码 {code} —': '— proses selesai dengan kode {code} —',
  '构建失败，退出码 {code}': 'Build gagal dengan kode {code}',
  '构建没能启动': 'Build tidak dapat dimulai',
  '内容已经进本地服务器了 —— 重启 Steam 就能下到': 'Konten sudah ada di server lokal — mulai ulang Steam untuk mengunduhnya',
  '构建成功，但 htdocs 里还是空的': 'Build berhasil, tetapi htdocs masih kosong',

  // —— System notifications ——
  '出错了': 'Terjadi kesalahan',
  '检查配置通过': 'Pemeriksaan konfigurasi lolos',
  '内容已送进本地服务器': 'Konten telah dikirim ke server lokal',
  '预览完成': 'Pratinjau selesai',
  '上传完成': 'Unggahan selesai',
  '全部 App': 'Semua aplikasi',
  '{who} · 退出码 {code}': '{who} · kode keluar {code}',
  '{who} · 结构与排除规则都没问题': '{who} · struktur dan aturan pengecualian tidak bermasalah',
  '{who} · 重启 Steam 后就能从本机下到': '{who} · mulai ulang Steam untuk mengunduh dari mesin ini',
  '{who} · 空跑成功，没有上传任何东西': '{who} · uji jalan berhasil — tidak ada yang diunggah',
  '{who} · 去 Steamworks 把这次构建上线': '{who} · terbitkan build ini di Steamworks',
  '> check.ps1（所有 App）': '> check.ps1 (semua aplikasi)',
  '(全部)': '(semua)',

  // —— Depot add/remove / drag-drop / import ——
  '一个都没勾': 'Tidak ada yang dicentang',
  '加了 {n} 个，失败：{list}': '{n} ditambahkan, gagal: {list}',
  '；': '; ',
  '已加入 {n} 个 Depot': '{n} depot ditambahkan',
  '这个 App 还没有 AppID，读不了后台': 'Aplikasi ini belum memiliki AppID — tidak bisa membaca backend',
  '需要先在设置里保存 Steam 账号密码': 'Simpan akun dan sandi Steam di Pengaturan terlebih dahulu',
  '读不到后台': 'Tidak dapat membaca backend',
  '本地已经有 Depot {id}（{platform}）了': 'Depot {id} sudah ada secara lokal ({platform})',
  '本地还没有这个 DepotID。点右上角「读后台」能核对后台有没有。':
    'DepotID ini belum ada secara lokal. Klik "Baca backend" di kanan atas untuk memeriksa apakah ada di backend.',
  '后台有：{platform} · 最近构建 {id}': 'Ada di backend: {platform} · build terbaru {id}',
  '后台有：{platform} · 还没有构建': 'Ada di backend: {platform} · belum ada build',
  '后台这个 App 下没有这个 DepotID —— 要么打错了，要么后台还没建':
    'DepotID ini tidak ada di bawah aplikasi ini di backend — mungkin salah ketik atau belum dibuat di backend',
  '已新建 Depot {file}': 'Depot {file} dibuat',
  '已把 {n} 个 vdf 收进 scripts\\{dir}': '{n} file vdf dipindahkan ke scripts\\{dir}',
  '已保存（文件重命名为 {file}）': 'Disimpan (file diganti nama menjadi {file})',
  '添加失败': 'Gagal menambahkan',
  '已添加 Depot {id}，并建好目录 {path}': 'Depot {id} ditambahkan dan folder {path} dibuat',
  '已添加 Depot {id}': 'Depot {id} ditambahkan',
  '删除失败': 'Gagal menghapus',
  '已删除该 Depot': 'Depot dihapus',
  '已打开登录窗口：在里面的 steamcmd 提示符下执行 login {account}':
    'Jendela masuk dibuka: jalankan login {account} di prompt steamcmd di dalamnya',
  '<账号>': '<akun>',
  '正在中止…': 'Menghentikan...',
  '已提交验证码': 'Kode dikirim',
  '读不出来': 'Tidak dapat dibaca',
  '没什么可同步的': 'Tidak ada yang perlu disinkronkan',
  '补不进来': 'Tidak dapat ditambahkan',
  '已把 Depot {id} 补进本地': 'Depot {id} ditambahkan secara lokal',
  '读不了这个路径': 'Tidak dapat membaca path ini',
  '先选一个 App': 'Pilih aplikasi dulu',
  '放不进去': 'Tidak dapat dipindahkan ke sana',
  '已复制进 {path}': 'Disalin ke {path}',
  '先选一个有 AppID 的 App': 'Pilih aplikasi yang memiliki AppID dulu',
  '清空失败': 'Gagal menghapus',
  '已清空 {app} 的 Steam 成就': 'Pencapaian Steam untuk {app} telah dihapus',
  '检查文件失败': 'Pemeriksaan file gagal',
  'Depot {id}：发现 {n} 个会挡住上传的问题': 'Depot {id}: ditemukan {n} masalah yang menghalangi unggahan',
  'Depot {id}：通过，有 {n} 个警告可以看一眼': 'Depot {id}: lolos, ada {n} peringatan yang layak dilihat',
  'Depot {id}：检查通过，没有发现问题': 'Depot {id}: pemeriksaan lolos — tidak ditemukan masalah',

  // —— Local content server / save flags ——
  '改不了': 'Tidak dapat diubah',
  '这个 App 的构建会传进本地内容服务器': 'Build aplikasi ini akan dikirim ke server konten lokal',
  '已改回正常上传 Steam': 'Kembali mengunggah ke Steam',
  '已更新玩家存档标记': 'Tanda simpanan pemain diperbarui',
  '本地内容服务器已启动：{url}': 'Server konten lokal dijalankan: {url}',
  '本地内容服务器已停': 'Server konten lokal dihentikan',
  '写不了 steam_dev.cfg': 'Tidak dapat menulis steam_dev.cfg',
  '已写入 {file}{backup}': '{file} ditulis{backup}',
  '（原文件备份成 .bak）': ' (file asli dicadangkan sebagai .bak)',
  '内容服务器起不来': 'Server konten tidak dapat dijalankan',
  '写不进 vdf': 'Tidak dapat menulis vdf',
  '打不开': 'Tidak dapat dibuka',
  '密码没存上': 'Gagal menyimpan sandi',
  '保存失败': 'Gagal menyimpan',
  '已保存': 'Tersimpan',
  '读取失败': 'Gagal memuat',
  '启动失败': 'Gagal memulai',
  '还在处理上一个导入，稍等一下': 'Masih memproses impor sebelumnya — tunggu sebentar',

  // —— Backend depots: Web API first, platform info filled by steamcmd ——
  '部分 Depot 的平台还在识别…': 'Platform beberapa depot masih diidentifikasi...',
  '有 Depot 的平台没认出来': 'Ada depot yang platformnya tidak dikenali',
  '后台列表读到了，正在补平台信息…': 'Daftar backend terbaca — sedang melengkapi info platform...',
  '已读到 {n} 个 Depot，正在补平台信息…': '{n} depot terbaca — sedang melengkapi info platform...',
  '后台读到了 {n} 个 Depot，但补平台信息失败：{error}':
    '{n} depot terbaca dari backend, tetapi gagal melengkapi info platform: {error}'
}
