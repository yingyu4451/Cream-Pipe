/**
 * Workbench panels: BranchPanel / ConsoleLog / NewDepotSlideover / AppHeader
 * Keys follow the en/workbench-panels.js file verbatim; values are Indonesian.
 */
export default {
  // —— BranchPanel: title / branch pill ——
  '从后台刷新分支（Web API GetAppBetas）': 'Segarkan cabang dari backend (Web API GetAppBetas)',
  'default 无效，Steam 会改为空': 'default tidak valid — Steam akan mengubahnya menjadi kosong',
  '分支设为 default 无效：Steam 会把它当作空，不自动发布到任何分支':
    'Menyetel cabang ke default tidak valid: Steam menganggapnya kosong dan tidak menerbitkan ke cabang mana pun secara otomatis',

  // —— BranchPanel: branch buttons / new / manage ——
  '分支': 'Cabang',
  '后台 BuildID {id}{desc}': 'BuildID backend {id}{desc}',
  '后台分支（Web API）': 'Cabang backend (Web API)',
  '本机记下的分支': 'Cabang yang tercatat lokal',
  '清空分支：构建只生成，不自动设到任何分支（上传后可在「生成版本上线」面板上线）':
    'Kosongkan cabang: build hanya dibuat, tidak otomatis disetel ke cabang mana pun (setelah unggah, terbitkan lewat panel "Terbitkan build")',
  '不设分支': 'Tanpa cabang',
  '管理本机记录的分支；后台分支只读': 'Kelola cabang yang tercatat lokal; cabang backend hanya bisa dibaca',
  '管理分支': 'Kelola cabang',
  '分支已切换到 "{branch}"': 'Cabang dialihkan ke "{branch}"',
  '已清空分支：构建只生成，不自动设到任何分支':
    'Cabang dikosongkan: build hanya dibuat dan tidak otomatis disetel ke cabang mana pun',

  // —— ConsoleLog: title bar ——
  '构建输出': 'Keluaran build',
  '退出码 {code}': 'Kode keluar {code}',
  '{n} 行': '{n} baris',
  '打开后 steamcmd 会逐个文件打印，日志会长很多 —— 排查「到底传了哪些文件」时才需要':
    'Jika aktif, steamcmd mencetak setiap file sehingga log jauh lebih panjang — hanya diperlukan saat mencari tahu file mana yang benar-benar diunggah',
  '详细日志': 'Log terperinci',
  '自动滚动': 'Gulir otomatis',
  '复制': 'Salin',
  '清空': 'Kosongkan',
  '中止': 'Hentikan',

  // —— ConsoleLog: needs input / upload succeeded ——
  '等你在手机上点确认…（盾牌图标 → 确认登录）':
    'Menunggu konfirmasi di ponsel... (ikon perisai → setujui masuk)',
  '输入后回车': 'Ketik lalu tekan Enter',
  '提交': 'Kirim',
  'Steam 要 Steam Guard 验证码 —— 手机 Steam App 的「Steam 令牌」页或邮件里的那串码':
    'Steam memerlukan kode Steam Guard — kode di halaman "Steam Guard" aplikasi Steam di ponsel atau di email',
  '验证码': 'Kode',
  '带验证码重试': 'Coba lagi dengan kode',
  '上传成功，已自动上线到「{branch}」分支（BuildID {id}）。':
    'Unggahan berhasil dan build otomatis diterbitkan ke cabang “{branch}” (BuildID {id}).',
  '上传成功，但未设置上线分支（BuildID {id}）。':
    'Unggahan berhasil, tetapi cabang terbit belum diatur (BuildID {id}).',
  '上传成功，但「{branch}」分支尚未指向这次构建（BuildID {id}）。':
    'Unggahan berhasil, tetapi cabang “{branch}” belum menunjuk ke build ini (BuildID {id}).',
  '知道了': 'Mengerti',

  // —— NewDepotSlideover: header / backend read ——
  '新建 Depot': 'Depot baru',
  '只在本地记录，不会写进 vdf': 'Hanya dicatat lokal, tidak ditulis ke vdf',
  '用 steamcmd + 已保存的 Steam 账号读后台这个 App 的 Depot 列表':
    'Baca daftar depot aplikasi ini di backend dengan steamcmd + akun Steam tersimpan',
  '读后台': 'Baca backend',

  // —— NewDepotSlideover: fields ——
  'Depot 名称': 'Nama depot',
  '例如 MyGame Content': 'Contoh: MyGame Content',
  '例如 1234561': 'Contoh: 1234561',
  '后台新建时如果留空，Steam 会自动分配一个':
    'Jika dikosongkan saat membuat di backend, Steam akan memberikannya otomatis',
  '操作系统': 'Sistem operasi',
  '架构': 'Arsitektur',
  '本地 · SteamPipe': 'Lokal · SteamPipe',
  'vdf 里真正生效的部分': 'Bagian yang benar-benar berlaku di vdf',
  '这个 App 已经有 {platform} 的 Depot（{id}）。':
    'Aplikasi ini sudah memiliki depot {platform} ({id}).',
  '确实要再加一个同平台的': 'Ya, tambahkan satu lagi untuk platform yang sama',

  // —— NewDepotSlideover: what will be written / bottom buttons ——
  '会写出什么': 'Yang akan ditulis',
  '＋ 脚本': '+ Skrip',
  '＋ 目录': '+ Folder',
  '（未填）': '(belum diisi)',
  '创建 Depot': 'Buat depot',

  // —— AppHeader: status pill / basic info ——
  '读取失败': 'Gagal memuat',
  'AppID 冲突': 'Konflik AppID',
  '{n} 项待处理': '{n} item perlu ditangani',
  '改 AppID / 描述 / 项目文件夹 / 构建缓存目录':
    'Ubah AppID / deskripsi / folder proyek / folder cache build',
  '编辑': 'Edit',
  '{n} 个 Depot': '{n} depot',
  '构建脚本': 'Skrip build',

  // —— AppHeader: AppID conflict block ——
  '同时被这些本地 App 使用：': 'juga digunakan oleh aplikasi lokal ini:',
  '。': '.',
  '给其中一个跑构建，内容会传到': 'Menjalankan build untuk salah satunya akan mengunggah konten ke ',
  '同一个 Steam App': 'aplikasi Steam yang sama',
  ' 上。请到 Steamworks 后台核对各自的 AppID —— 本地读不到，只有后台有。':
    '. Periksa AppID masing-masing di backend Steamworks — AppID tidak bisa dibaca secara lokal, hanya ada di backend.',

  // —— AppHeader: needs-attention list ——
  '待处理': 'Perlu ditangani',
  '{n} 项': '{n} item',
  '另有 {n} 项已忽略（在「编辑」里恢复）': '{n} item lain diabaikan (pulihkan di Edit)',
  '只这一次不提示 —— 重开应用会回来': 'Lewati hanya kali ini — akan muncul lagi saat aplikasi dibuka ulang',
  '写进设置，以后都不再提示（原文完全一样才算同一条，路径变了会重新报）。想恢复去「编辑」里':
    'Disimpan ke pengaturan dan tidak ditampilkan lagi (hanya teks asli yang persis sama yang dianggap item yang sama; path yang berubah akan dilaporkan lagi). Pulihkan di Edit.',
  '读取 App 失败': 'Gagal memuat aplikasi'
}
