/**
 * Workbench: WorkbenchView / ActionBar / DepotMatrix / AppCard
 * Keys follow the en/workbench.js file verbatim; values are Indonesian.
 */
export default {
  // --- WorkbenchView: orphan vdf notice / empty state ---
  'scripts 根目录下有 {n} 个 vdf 没有被任何 App 管着':
    'Ada {n} file vdf di akar folder scripts yang tidak dikelola aplikasi mana pun',
  'app，AppID {id}': 'aplikasi, AppID {id}',
  '收进一个 App 文件夹': 'Pindahkan ke folder aplikasi',
  '左侧选一个 App': 'Pilih aplikasi di sebelah kiri',
  '还没有 App 就点左栏的「＋」加一个；已有的点一下，就能开始检查、空跑或正式上传。':
    'Jika belum ada aplikasi, klik "+" di bilah kiri untuk menambahkannya. Klik aplikasi yang ada untuk mulai memeriksa, menjalankan uji jalan, atau mengunggah secara resmi.',
  '正在读取 {dir}…': 'Membaca {dir}...',

  // --- WorkbenchView: numbers ---
  '个文件': 'file',
  '待处理': 'Perlu ditangani',

  // --- ActionBar: buttons and tooltips ---
  'steamcmd + 已保存的 Steam 账号': 'steamcmd + akun Steam tersimpan',
  '检查配置': 'Periksa konfigurasi',
  '检查配置：跑 check.ps1，核对 vdf 里的 AppID / DepotID / 内容目录 / 排除规则，以及 depot 脚本之间对不对得上。不看实际文件。':
    'Periksa konfigurasi: menjalankan check.ps1 untuk memeriksa AppID / DepotID / folder konten / aturan pengecualian di vdf, serta kecocokan antarskrip depot. Tidak melihat file sebenarnya.',
  '检查文件': 'Periksa file',
  '检查文件：只检查当前选中的这个 Depot，扫一遍它真正会被上传的文件，找非法字符、超长路径、大小写冲突、符号链接、macOS 的 .app 包。每个 Depot 单独检查、单独记状态。':
    'Periksa file: memeriksa hanya depot yang sedang dipilih, memindai file yang benar-benar akan diunggah untuk mencari karakter tidak valid, path terlalu panjang, bentrok huruf besar-kecil, symlink, dan bundel .app macOS. Setiap depot diperiksa dan dicatat statusnya secara terpisah.',
  '预览上传': 'Pratinjau unggahan',
  '正式上传': 'Unggah resmi',
  '再点一次确认上传': 'Klik sekali lagi untuk mengonfirmasi unggahan',
  '在 Steamworks 后台打开这个 App 的生成版本页面':
    'Buka halaman build aplikasi ini di backend Steamworks',
  '查看生成版本': 'Lihat build',
  '同步后台已经配好的 Depot 列表': 'Sinkronkan daftar depot yang sudah dikonfigurasi di backend',
  '清空本机 Steam 账号在这个 App 下的全部成就（Steam 控制台执行，不联网、不需要密钥）':
    'Hapus semua pencapaian akun Steam lokal untuk aplikasi ini (dijalankan di konsol Steam; tanpa internet, tanpa kunci)',
  'Steam 账号密码': 'Sandi akun Steam',
  '用这个密码空跑': 'Uji jalan dengan sandi ini',
  '用这个密码上传': 'Unggah dengan sandi ini',
  '同步 Depot': 'Sinkronkan depot',
  '同步失败': 'Gagal sinkron',
  '改用 steamcmd': 'Gunakan steamcmd',
  '去设置里填账号密码': 'Isi akun dan sandi di Pengaturan',
  '正在读取后台 Depot…（走 steamcmd 时要 10–30 秒）':
    'Membaca depot backend... (lewat steamcmd butuh 10–30 detik)',
  '后台 {n} 个 Depot': '{n} depot di backend',
  '勾选要加进本地的': 'Centang yang akan ditambahkan ke lokal',
  '全选': 'Pilih semua',
  '全不选': 'Kosongkan pilihan',
  '平台未知': 'Platform tidak diketahui',
  '手动加': 'Tambah manual',
  '添加中…': 'Menambahkan...',
  '添加选中的 {n} 个': 'Tambahkan {n} yang dipilih',
  '后台还没有 Depot': 'Belum ada depot di backend',
  '这个 App 在 Steamworks 后台一个 Depot 都没有，先在后台建一个再回来同步。':
    'Aplikasi ini belum memiliki depot di backend Steamworks. Buat dulu di backend, lalu kembali dan sinkronkan.',

  // --- ActionBar: check files results ---
  '检查文件结果': 'Hasil pemeriksaan file',
  '{n} 个会拦住上传': '{n} penghalang unggahan',
  '{n} 个警告': '{n} peringatan',
  '{n} 条提示': '{n} catatan',
  '正在扫这个 Depot 的文件…': 'Memindai file depot ini...',
  '先跑「检查配置」确认 vdf 和内容目录没问题；脚本的完整报错在底部「构建输出」里。':
    'Jalankan "Periksa konfigurasi" dulu untuk memastikan vdf dan folder konten tidak bermasalah; kesalahan lengkap skrip ada di "Keluaran build" di bagian bawah.',
  '没有发现问题。': 'Tidak ditemukan masalah.',
  '拦住': 'Menghalangi',
  '警告': 'Peringatan',
  '提示': 'Catatan',

  // --- DepotMatrix: status labels and hover hints ---
  '脚本缺失': 'Skrip tidak ada',
  'DepotID 不一致': 'DepotID tidak cocok',
  '内容目录不存在': 'Folder konten tidak ada',
  '{n} 个可疑文件': '{n} file mencurigakan',
  '配置通过': 'Konfigurasi lolos',
  'app vdf 引用的 depot 脚本不存在':
    'Skrip depot yang dirujuk app vdf tidak ada',
  '脚本里的 DepotID 与 app vdf 里写的不一致':
    'DepotID di skrip tidak sama dengan yang tertulis di app vdf',
  'vdf 里的内容目录不存在：点「创建目录」，或在编辑抽屉里改':
    'Folder konten di vdf tidak ada. Klik "Buat folder", atau ubah di panel edit.',
  '内容目录里有 {n} 个可疑文件；跑一次「检查文件」看详情':
    'Ada {n} file mencurigakan di folder konten; jalankan "Periksa file" untuk detailnya',
  '配置检查通过：脚本存在、DepotID 与文件名一致、内容目录存在、没有可疑文件（来自「检查配置」；实际文件另看「检查文件」）':
    'Pemeriksaan konfigurasi lolos: skrip ada, DepotID cocok dengan nama file, folder konten ada, dan tidak ada file mencurigakan (dari "Periksa konfigurasi"; file sebenarnya diperiksa lewat "Periksa file")',
  '文件未检查': 'File belum diperiksa',
  '点上方「检查文件」只扫这一个 Depot（{id}）真正会被上传的文件':
    'Klik "Periksa file" di atas untuk memindai hanya file depot {id} yang benar-benar akan diunggah',
  '文件 {n} 个问题': '{n} masalah file',
  '这个 Depot 扫出 {n} 个会拦住上传的文件问题（非法字符/超长路径/大小写冲突等）；点「检查文件」看详情':
    'Depot ini memiliki {n} masalah file yang menghalangi unggahan (karakter tidak valid/path terlalu panjang/bentrok huruf besar-kecil, dll.); klik "Periksa file" untuk detailnya',
  '文件 {n} 个警告': '{n} peringatan file',
  '这个 Depot 扫出 {n} 个警告（符号链接 / macOS 元数据 / .app 包等），点「检查文件」看详情':
    'Ada {n} peringatan di depot ini (symlink / metadata macOS / bundel .app, dll.); klik "Periksa file" untuk detailnya',
  '文件通过': 'File lolos',
  '最近一次对这个 Depot 的「检查文件」没有发现会拦住上传的问题':
    'Pemeriksaan file terakhir untuk depot ini tidak menemukan masalah yang menghalangi unggahan',

  // --- DepotMatrix: cards / size / path ---
  '＋ 新建 Depot': '+ Depot baru',
  '不上传': 'Tidak diunggah',
  '这个 Depot 会随构建上传；点击改为不上传':
    'Depot ini ikut diunggah bersama build; klik untuk mengecualikannya',
  '这个 Depot 不会上传；点击改为上传':
    'Depot ini tidak diunggah; klik untuk menyertakannya',
  '切换 {platform} Depot 上传': 'Alihkan unggahan depot {platform}',
  '创建目录': 'Buat folder',
  '用「导入文件」导入这个 Depot 时记录的时间':
    'Waktu yang dicatat saat depot ini diimpor dengan "Impor file"',
  '这个 Depot 没有导入记录；显示的是内容目录里最新文件的修改时间':
    'Depot ini belum punya catatan impor; yang ditampilkan adalah waktu ubah file terbaru di folder konten',
  '导入时间': 'Waktu impor',
  '存档保护': 'Perlindungan simpanan',
  '没标任何玩家数据文件': 'Tidak ada file data pemain yang ditandai',

  // --- DepotMatrix: suspicious files / excluded files / empty state ---
  '会被上传的可疑文件': 'File mencurigakan yang akan diunggah',
  '这些应该加进 FileExclusion': 'Ini sebaiknya ditambahkan ke FileExclusion',
  '被 FileExclusion 挡下的文件': 'File yang dikecualikan oleh FileExclusion',
  '… 还有 {n} 个': '... dan {n} lagi',
  '没有文件被排除。': 'Tidak ada file yang dikecualikan.',
  '点击右上角「新建 Depot」': 'Klik "Depot baru" di kanan atas',
  '也可以将游戏文件夹或游戏压缩包拖进窗口，直接导入 Depot':
    'Folder game atau arsip game juga bisa ditarik ke jendela untuk langsung mengimpor depot',

  // --- DepotMatrix: toast ---
  '创建失败': 'Gagal membuat',
  '已创建 {path}': 'Dibuat: {path}',
  '{path} 早就存在': '{path} sudah ada',

  // --- AppCard ---
  '拖动调整顺序/分类；点击切换到 {name}':
    'Tarik untuk mengubah urutan/kategori; klik untuk beralih ke {name}'
}
