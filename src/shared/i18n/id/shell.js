/**
 * Shell: TitleBar.vue / Sidebar.vue / App.vue / EmptyState.vue / PathLink.vue
 * Keys follow the en/shell.js file verbatim; values are Indonesian.
 */
export default {
  // —— TitleBar: status ——
  '检查配置中': 'Memeriksa konfigurasi',
  '预览中': 'Pratinjau',
  '上传中': 'Mengunggah',

  // —— TitleBar: build scripts / new version ——
  '构建脚本需更新': 'Skrip build perlu diperbarui',
  'SDK 里的构建脚本和工具自带的版本不一致（{files}）。点这里同步成工具自带版本 —— 不更新的话，上传时「关掉某个 Depot」之类的开关可能不生效。':
    'Skrip build di SDK berbeda dari versi bawaan aplikasi ({files}). Klik di sini untuk menyinkronkan ke versi bawaan. Jika tidak, tombol seperti "nonaktifkan depot" mungkin tidak berlaku saat mengunggah.',
  '有新版本，点开去设置里更新': 'Versi baru tersedia — buka Pengaturan untuk memperbarui',
  'v{version} 可更新': 'v{version} tersedia',

  // —— TitleBar: window buttons ——
  '最小化': 'Minimalkan',
  '最大化': 'Maksimalkan',
  '向下还原': 'Pulihkan',
  '关闭': 'Tutup',

  // —— Sidebar: navigation ——
  '工作台': 'Ruang kerja',
  '构建历史': 'Riwayat build',
  '设置': 'Pengaturan',

  // —— Sidebar: app list header / empty state ——
  '新建文件夹（把 App 拖进去分类）': 'Folder baru (tarik aplikasi ke sini untuk mengelompokkan)',
  '新建文件夹': 'Folder baru',
  '重新扫描 scripts 目录': 'Pindai ulang folder scripts',
  '新建 App（Demo / 正式版 / 新平台）': 'Aplikasi baru (Demo / Rilis / Platform baru)',
  '新建 App': 'Aplikasi baru',
  '文件夹名称': 'Nama folder',
  '创建': 'Buat',
  '还没有 App': 'Belum ada aplikasi',
  '点右上角 + 新建一个，或把游戏文件夹拖进窗口。':
    'Klik + di kanan atas untuk membuatnya, atau tarik folder game ke jendela ini.',
  '未分类': 'Tanpa kategori',
  '拖到这里移出文件夹': 'Tarik ke sini untuk mengeluarkan dari folder',

  // —— Sidebar: folder header / row actions ——
  '展开': 'Bentangkan',
  '折叠': 'Lipat',
  '{action}「{name}」；拖动标题行可排序；把 App 拖到这里分类':
    '{action} "{name}"; tarik baris judul untuk mengurutkan; tarik aplikasi ke sini untuk mengelompokkan',
  '取消': 'Batal',
  '删除': 'Hapus',
  '删除文件夹（里面的 App 回到未分类，App 本身不受影响）':
    'Hapus folder (aplikasi di dalamnya kembali ke Tanpa kategori; aplikasinya sendiri tidak terpengaruh)',
  '删除文件夹（会先确认；里面的 App 回到未分类）':
    'Hapus folder (akan dikonfirmasi dulu; aplikasi di dalamnya kembali ke Tanpa kategori)',
  '重命名文件夹': 'Ganti nama folder',
  '调色：颜色与边框亮度': 'Warna: warna dan kecerahan tepi',

  // —— Sidebar: color dialog ——
  '色相': 'Hue',
  '透明度': 'Opasitas',
  '透明度（文件夹边框不透明度）': 'Opasitas (opasitas tepi folder)',
  '恢复默认': 'Kembalikan ke bawaan',

  // —— App: startup failure / loading / drop overlay ——
  '启动失败': 'Gagal memulai',
  '正在读取 SDK…': 'Membaca SDK...',
  '松手就分析': 'Lepaskan untuk menganalisis',
  '文件夹或压缩包': 'Folder atau arsip',

  // —— PathLink: path link title ——
  '在资源管理器里打开：{path}': 'Buka di File Explorer: {path}',
  '路径不存在，点一下试试：{path}': 'Path tidak ditemukan — klik untuk mencoba: {path}',

  // —— Web version (web-api.js) ——
  '选择文件夹路径（输入服务器上的绝对路径）':
    'Pilih path folder (masukkan path absolut di server)',
  '网页版无法直接打开服务器上的文件路径，请复制路径后手动访问。':
    'Versi web tidak dapat membuka path file di server secara langsung. Salin path lalu buka secara manual.',
  '网页版无法打开服务器上的浏览器，请手动访问上面的地址。':
    'Versi web tidak dapat membuka browser di server. Buka alamat di atas secara manual.',
  '网页版无法打开服务器上的终端窗口，请使用内置登录控制台。':
    'Versi web tidak dapat membuka jendela terminal di server. Gunakan konsol masuk bawaan.',
  '网页版不支持自动更新，请更新服务器上的程序。':
    'Versi web tidak mendukung pembaruan otomatis. Perbarui aplikasi di server.',
  '连接服务器失败：{message}': 'Gagal terhubung ke server: {message}',
  '未授权：请刷新页面重新登录': 'Tidak diizinkan — muat ulang halaman dan masuk kembali',
  '请求失败（HTTP {status}）': 'Permintaan gagal (HTTP {status})',
  '上传压缩包失败：{message}': 'Gagal mengunggah arsip: {message}',
  '正在上传压缩包…': 'Mengunggah arsip...',
  "选择服务器上的文件夹": "Pilih folder di server",
  "上一级": "Naik satu tingkat",
  "选择当前文件夹": "Pilih folder ini",
  "没有子文件夹": "Tidak ada subfolder",
  "正在上传文件夹…": "Mengunggah folder…",
  "上传文件夹失败：{message}": "Gagal mengunggah folder: {message}",
  '网页版不支持直接拖入文件夹，请压缩成支持的压缩包后再拖入。':
    'Versi web tidak mendukung drag folder langsung. Kompres folder menjadi arsip yang didukung lalu tarik ke sini.'
}
