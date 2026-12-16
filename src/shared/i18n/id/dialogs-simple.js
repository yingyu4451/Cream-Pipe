/**
 * Small confirm/manage dialogs: BranchManageDialog / DeleteAppDialog / ClearAchievementsDialog /
 * ForgetDialog / AdoptOrphansDialog
 * Keys follow the en/dialogs-simple.js file verbatim; values are Indonesian.
 */
export default {
  // —— BranchManageDialog: backend / local branch status ——
  '管理分支': 'Kelola cabang',
  '当前分支': 'Cabang saat ini',
  '后台': 'Backend',
  '仅本机': 'Hanya lokal',
  '本机记录': 'Catatan lokal',
  '后台 BuildID {id}': 'BuildID backend {id}',

  // —— BranchManageDialog: add, delete and errors ——
  '新分支名': 'Nama cabang baru',
  'default 不能作为分支': 'default tidak bisa dijadikan cabang',
  '分支名，例如 qa / internal': 'Nama cabang, misalnya qa / internal',
  '添加': 'Tambah',
  '删除': 'Hapus',
  '先切走当前分支，再删这条本机记录': 'Beralih dulu dari cabang saat ini sebelum menghapus catatan lokal ini',
  '只删本机记录，不影响后台': 'Hanya menghapus catatan lokal; backend tidak terpengaruh',
  '这个分支已经在列表里了': 'Cabang itu sudah ada di daftar',
  '还没有记录过分支': 'Belum ada cabang tercatat',
  '设置还没加载好，稍后再试': 'Pengaturan masih dimuat — coba lagi sebentar lagi',
  '保存失败': 'Gagal menyimpan',
  '保存失败：{error}': 'Gagal menyimpan: {error}',
  '只管理本机记录；后台分支由 Steamworks 决定':
    'Hanya mengelola catatan lokal; cabang backend ditentukan oleh Steamworks',

  // —— DeleteAppDialog ——
  '删除 App「{name}」': 'Hapus aplikasi "{name}"',
  '不可撤销。Steam 上已传的构建不受影响。':
    'Tidak dapat dibatalkan. Build yang sudah diunggah ke Steam tidak terpengaruh.',
  '正在统计要删的东西…': 'Menghitung yang akan dihapus...',
  '一定会删': 'Selalu dihapus',
  '构建脚本目录': 'Folder skrip build',
  '{n} 个文件 · {size}': '{n} file · {size}',
  '{n} 个 · {size}': '{n} item · {size}',
  '包含 app_{id}.vdf 和所有 depot 脚本。以后再想要这个版本，得重新建一遍。':
    'Berisi app_{id}.vdf dan semua skrip depot. Jika nanti memerlukan versi ini lagi, aplikasi harus dibuat ulang.',
  '可选': 'Opsional',
  '内容目录': 'Folder konten',
  '同时删除内容目录和项目文件夹': 'Hapus juga folder konten dan folder proyek',
  '（游戏构建产物，删了要重新打包，确认不需要了再勾）':
    '(hasil build game — jika dihapus harus dikemas ulang; centang hanya jika yakin tidak diperlukan)',
  '不存在': 'Tidak ada',
  '不在设置里的 buildsRoot 之内，为安全起见不会删':
    'Di luar buildsRoot di pengaturan — tidak akan dihapus demi keamanan',
  '跳过（不在 buildsRoot 内）': 'Dilewati (di luar buildsRoot)',
  '没有可删的内容目录，所以这次只会删脚本。':
    'Tidak ada folder konten yang bisa dihapus, jadi kali ini hanya skrip yang dihapus.',
  'Steam 后台的 App / Depot 不受影响': 'Aplikasi / depot di backend Steam tidak terpengaruh',
  '取消': 'Batal',
  '删除中…': 'Menghapus...',
  '确认删除（{n}）': 'Konfirmasi hapus ({n})',

  // —— ClearAchievementsDialog ——
  '清空成就': 'Hapus pencapaian',
  '让本机 Steam 客户端执行 reset_all_stats，把当前登录账号在这个 App 下的成就和统计一起重置。':
    'Membuat klien Steam lokal menjalankan reset_all_stats untuk mereset pencapaian dan statistik akun yang sedang masuk pada aplikasi ini.',
  '不联网，也不需要 Web API 密钥。': 'Tidak memerlukan internet dan tidak memerlukan kunci Web API.',
  '已清空 {name} 的 Steam 成就': 'Pencapaian Steam untuk {name} telah dihapus',
  '清的是本机 Steam 客户端当前登录的账号。Steam 里的显示可能慢一步 —— 重启游戏或等一会儿再看。':
    'Yang dihapus adalah akun yang sedang masuk di klien Steam lokal. Tampilan di Steam mungkin tertunda — mulai ulang game atau periksa lagi sebentar lagi.',
  '清的是': 'Menghapus pencapaian untuk ',
  '本机 Steam 客户端当前登录的账号': 'akun yang sedang masuk di klien Steam lokal',
  '的成就。': '.',
  '工具不需要密码，也不会上传任何东西。': 'Alat ini tidak memerlukan sandi dan tidak mengunggah apa pun.',
  '再点一次下面那个红色按钮才会真的清空。关掉窗口就取消。':
    'Klik tombol merah di bawah sekali lagi untuk benar-benar menghapus. Menutup jendela akan membatalkan.',
  '正在调用 Steam 控制台… 期间会短暂把 Steam 切到前台，清完自动切回来。':
    'Memanggil konsol Steam... Steam akan sekilas dibawa ke depan, lalu kembali otomatis setelah selesai.',
  '如果 Steam 弹出了别的窗口，可能会失败，重试一次即可。':
    'Jika Steam memunculkan jendela lain, prosesnya mungkin gagal — cukup coba lagi.',
  '重试': 'Coba lagi',
  '确认清空（{n}）': 'Konfirmasi hapus ({n})',
  '清空全部成就': 'Hapus semua pencapaian',

  // —— ForgetDialog ——
  '删除登录凭证': "Hapus kredensial",
  '删除这台机器上保存的 Steam 登录凭证，之后构建需要重新登录。':
    'Menghapus kredensial masuk Steam yang tersimpan di mesin ini; build berikutnya perlu masuk lagi.',
  '会处理这些：': 'Yang akan ditangani:',
  '正在检查…': 'Memeriksa...',
  '再点一次下面那个红色按钮才会真的删除。关掉窗口就取消。':
    'Klik tombol merah di bawah sekali lagi untuk benar-benar menghapus. Menutup jendela akan membatalkan.',
  '已删除 {n} 项登录信息': '{n} item kredensial masuk dihapus',

  // —— AdoptOrphansDialog ——
  '把游离的 vdf 收进一个 App': 'Pindahkan vdf yang belum terkelola ke dalam aplikasi',
  'App 名字（新文件夹的名字）': 'Nama aplikasi (nama folder baru)',
  '例如 MyGame': 'Contoh: MyGame',
  '会被搬走的文件': 'File yang akan dipindahkan',
  '只搬文件，不动磁盘上的游戏内容': 'Hanya memindahkan file; konten game di disk tidak disentuh',
  '搬运中…': 'Memindahkan...',
  '收拢': 'Kumpulkan',

  // —— Common: click blank area again to close ——
  '再点一次空白处关闭窗口': 'Klik area kosong sekali lagi untuk menutup jendela'
}
