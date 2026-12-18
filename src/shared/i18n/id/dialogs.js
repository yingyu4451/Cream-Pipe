/**
 * Large dialogs: EditDrawer.vue / NewAppWizard.vue / DropDialog.vue
 * Keys follow the en/dialogs.js file verbatim; values are Indonesian.
 */
export default {
  // —— EditDrawer / NewAppWizard: app rows, name and description ——
  'App 名字': 'Nama aplikasi',
  '描述': 'Deskripsi',
  '项目文件夹': 'Folder proyek',
  '构建输出目录': 'Folder keluaran build',
  '未设置': 'Belum diatur',
  '空': 'Kosong',
  '默认': 'Bawaan',
  '修改': 'Ubah',
  '改名': 'Ganti nama',
  '改名中…': 'Mengganti nama...',
  '确定': 'Konfirmasi',
  '名字没变': 'Nama tidak berubah',
  'AppID 不能空': 'AppID tidak boleh kosong',
  '构建输出目录不能为空 —— 日志和构建缓存都放这儿':
    'Folder keluaran build tidak boleh kosong — log dan cache build disimpan di sini',
  'Steamworks 给这个 App 的唯一数字 ID；上传和读取后台都靠它':
    'ID numerik unik dari Steamworks untuk aplikasi ini; dipakai untuk mengunggah dan membaca backend',
  '构建描述，写在 app vdf 的 Desc 字段里，用来区分不同构建':
    'Deskripsi build yang ditulis di kolom Desc pada app vdf untuk membedakan build',
  '项目文件夹：这个 App 各平台内容目录的父目录，Depot 默认放在它的平台子目录下':
    'Folder proyek: induk dari folder konten per platform aplikasi ini; depot secara bawaan berada di subfolder platformnya',
  '构建输出目录：存放构建日志和分块缓存；每个 App 独立目录':
    'Folder keluaran build: menyimpan log build dan cache blok; setiap aplikasi memiliki folder sendiri',
  'App 名字：scripts 下的文件夹名，改名会连同文件夹一起重命名':
    'Nama aplikasi: nama folder di bawah scripts; mengganti nama akan mengganti nama foldernya juga',

  // Rename note (split around the monospace paths)
  '会把': 'Ini mengganti nama seluruh folder',
  '整个文件夹改成': 'menjadi',
  '，脚本文件跟着重命名。内容目录': ', dan file skrip ikut diganti namanya. Folder konten',
  '不动': 'tidak berubah',
  '。': '.',

  // —— EditDrawer: ignored notices ——
  '已忽略的提示': 'Pemberitahuan yang diabaikan',
  '{n} 条': '{n} pemberitahuan',
  '永久忽略': 'Diabaikan permanen',
  '本次忽略': 'Diabaikan sesi ini',
  '恢复之后会重新出现在 App 头上的待处理里':
    'Setelah dipulihkan, akan muncul lagi di bagian Perlu ditangani pada header aplikasi',
  '恢复提示': 'Pulihkan',

  // —— EditDrawer: scripts / delete ——
  '用系统编辑器打开': 'Buka di editor sistem',
  '删除APP': 'Hapus aplikasi',
  '编辑 App': 'Edit aplikasi',
  '编辑 Depot {id}': 'Edit depot {id}',

  // —— EditDrawer: depot form ——
  '平台': 'Platform',
  '内容目录': 'Folder konten',
  '改 DepotID 或平台会自动重命名脚本文件，并同步 app 脚本里的引用。':
    'Mengubah DepotID atau platform akan otomatis mengganti nama file skrip dan menyinkronkan rujukannya di skrip app.',
  'FileExclusion（{n} 条）': 'FileExclusion ({n} aturan)',
  '没有任何排除规则 —— 内容目录里的日志、符号文件都会被传上去。':
    'Tidak ada aturan pengecualian — log dan file simbol di folder konten juga akan ikut diunggah.',
  '加一条，例如 *.pdb 或 logs\\*': 'Tambah satu, misalnya *.pdb atau logs\\*',
  '这条规则已经有了': 'Aturan itu sudah ada',
  '这条已经有了': 'Entri itu sudah ada',
  '添加': 'Tambah',
  'FileProperties / userconfig（{n} 条）':
    'FileProperties / userconfig ({n} entri)',
  '玩家运行时会改的文件：Steam 首次安装时放一份，之后升级不再覆盖':
    'File yang diubah pemain saat bermain: Steam memasangnya sekali saat instalasi pertama dan tidak menimpanya saat pembaruan',
  '保护存档': 'Melindungi simpanan',
  '没有标记为玩家数据的文件 —— 玩家存档在升级时会被覆盖掉。':
    'Tidak ada file yang ditandai sebagai data pemain — simpanan pemain akan tertimpa saat pembaruan.',
  '相对内容目录，例如 MyGame_Data/Progress': 'Relatif terhadap folder konten, misalnya MyGame_Data/Progress',
  '确认删除 Depot（{n}）': 'Konfirmasi hapus depot ({n})',
  '删除depot': 'Hapus depot',
  '会删掉文件 {file}，并从 app 脚本里移除引用。':
    'Akan menghapus file {file} dan menghapus rujukannya dari skrip app.',
  'Steam 上已经传过的 depot 不受影响。5 秒内再点一次才真删。':
    'Depot yang sudah pernah diunggah ke Steam tidak terpengaruh. Klik lagi dalam 5 detik untuk benar-benar menghapus.',

  // —— DropDialog: reading files / analysis results ——
  '文件导入': 'Impor file',
  '已等 {n} 秒': 'Sudah menunggu {n} detik',
  '正在读 {name}…': 'Membaca {name}...',
  '正在读…': 'Membaca...',
  '{n} 个文件': '{n} file',
  '解压后的内容': 'isi arsip yang diekstrak',
  '这个文件夹': 'folder ini',
  '（项目文件夹还没设置）': '(folder proyek belum diatur)',
  '把{what}复制进 {dest}，并把后台 Depot {id} 的内容目录指到这里':
    'Salin {what} ke {dest}, dan arahkan folder konten depot backend {id} ke sini',
  '把{what}复制进 {dest}，并作为新 Depot {id} 的内容目录':
    'Salin {what} ke {dest}, dan jadikan sebagai folder konten depot baru {id}',
  '把{what}复制进 {dest}，并把 {platform} Depot {id} 的内容目录指到这里':
    'Salin {what} ke {dest}, dan arahkan folder konten depot {platform} {id} ke sini',
  '压缩包会先在这里解开再数一遍。包大的话要等几分钟 —— 别关窗口，也别再拖一次。':
    'Arsip akan diekstrak di sini dulu lalu dihitung. Untuk arsip besar perlu beberapa menit — jangan tutup jendela dan jangan tarik lagi.',
  '同时在读取后台 Depot…': 'Sekaligus membaca depot backend...',
  '平台没认出来': 'Platform tidak dikenali',
  '压缩包': 'Arsip',
  '名字里的 AppID {id}': 'AppID {id} dari nama',
  '判断依据：{why}': 'Dasar penentuan: {why}',
  '特征：{list}': 'Ciri: {list}',
  '文件太多，只统计了前 3 万个。': 'Terlalu banyak file — hanya 30.000 file pertama yang dihitung.',

  // —— DropDialog: choose depot ——
  '文件已经读完，后台 Depot 还在读取…列表稍后会自动补全。':
    'File selesai dibaca, depot backend masih dimuat... daftar akan dilengkapi otomatis.',
  '导入哪个 Depot': 'Impor ke depot mana',
  '平台一致': 'Platform cocok',
  '（没有内容目录）': '(tidak ada folder konten)',
  '未在本地配置': 'Belum dikonfigurasi secara lokal',
  '新建一个 Depot': 'Buat depot baru',
  '（这个 App 还没有 Depot）': '(aplikasi ini belum memiliki depot)',
  '没读到后台：{error}': 'Gagal membaca backend: {error}',
  '重试': 'Coba lagi',
  '后台的 Depot 本地都配齐了{app}。': 'Semua depot di backend sudah dikonfigurasi secara lokal{app}.',
  '（{name}）': ' ({name})',
  '·已占用': '· Terpakai',
  'Depot 名称': 'Nama depot',
  '内容会复制到': 'Konten akan disalin ke',
  '导入前会先清空这个目录里的旧文件。': 'File lama di folder ini akan dikosongkan sebelum impor.',
  '＋ 脚本 {file}': '+ Skrip {file}',
  '处理中…': 'Memproses...',
  '同步并导入': 'Sinkronkan dan impor',
  '复制并导入': 'Salin dan impor',
  '新建并导入': 'Buat dan impor',

  // —— NewAppWizard: top fields and known apps ——
  '<App名>': '<Nama aplikasi>',
  '（未填）': '(belum diisi)',
  '↑↓ 选择，Enter 填入': '↑↓ untuk memilih, Enter untuk mengisi',
  '（没有名字）': '(tanpa nama)',
  '本地已有': 'Sudah ada lokal',
  '本地已有，不能再创建': 'Sudah ada secara lokal — tidak bisa dibuat lagi',
  '读后台 Depot': 'Baca depot backend',
  '新建 App': 'Aplikasi baru',
  '例如 MyGame': 'Contoh: MyGame',
  '例如 1234560；输入可搜索已知 App': 'Contoh: 1234560; ketik untuk mencari aplikasi yang dikenal',
  '展开已知 App 列表': 'Tampilkan daftar aplikasi yang dikenal',
  '已知 App': 'Aplikasi dikenal',
  '没有匹配的 App —— 可以继续手填 AppID': 'Tidak ada aplikasi yang cocok — AppID tetap bisa diisi manual',
  'AppID {id} 已经被本地 App「{names}」用了 —— 再建一个就是两个本地 App 指着同一个 Steam App，构建会传到同一处。':
    'AppID {id} sudah dipakai aplikasi lokal "{names}" — membuat satu lagi berarti dua aplikasi lokal menunjuk aplikasi Steam yang sama, dan build akan terkirim ke tempat yang sama.',
  '改用它': 'Gunakan aplikasi itu',
  '去设置里配': 'Atur di Pengaturan',
  '用 steamcmd 再试一次': 'Coba lagi dengan steamcmd',

  // —— NewAppWizard: platform table ——
  '平台 ↑↓': 'Platform ↑↓',
  '拖动排序：从上到下就是 DepotID +1、+2… 的顺序':
    'Tarik untuk mengurutkan: dari atas ke bawah menjadi urutan DepotID +1, +2...',
  '例如 MyGame 正式版': 'Contoh: MyGame Rilis',

  // —— NewAppWizard: description / what will be created ——
  '脚本': 'Skrip',
  '展开': 'Bentangkan',
  '收起': 'Lipat',
  'DepotID 有重复 —— 同一个 App 下每个 DepotID 必须不一样。':
    'Ada DepotID duplikat — setiap depot dalam satu aplikasi harus memiliki DepotID berbeda.',
  '创建中…': 'Membuat...',
  '创建（{n} 个 Depot）': 'Buat ({n} depot)',

  // —— Common buttons ——
  '取消': 'Batal',
  '保存': 'Simpan',
  '保存中…': 'Menyimpan...',
  '添加 FileExclusion 阻挡示例': 'Tambahkan contoh aturan FileExclusion',
  '示例规则': 'Contoh aturan'
}
