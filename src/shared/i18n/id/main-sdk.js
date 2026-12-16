/**
 * Main process SDK layer: src/main/sdk.js, src/main/store.js
 * Keys follow the en/main-sdk.js file verbatim; values are Indonesian.
 */
export default {
  // --- Problems needing attention (sdk.js collectProblems) ---
  'app vdf 里没有 AppID': 'Tidak ada AppID di app vdf',
  'app vdf 和 depot 脚本里都没有 ContentRoot':
    'Tidak ada ContentRoot di app vdf maupun di skrip depot',
  '项目文件夹不存在：{path}': 'Folder proyek tidak ada: {path}',
  'Depot {a} 和 {b} 的内容目录是同一个：{root}':
    'Depot {a} dan {b} memakai folder konten yang sama: {root}',
  'Depot {outer} 的内容目录 {outerRoot} 套着 Depot {inner} 的 {innerRoot} —— 构建时会把对方的文件一起传上去':
    'Folder konten Depot {outer} ({outerRoot}) mencakup Depot {inner} ({innerRoot}) — saat build, file keduanya akan ikut terunggah',
  'Depot {id} 上传的是 {root}，不在项目文件夹 {base} 里':
    'Depot {id} mengunggah {root}, yang berada di luar folder proyek {base}',
  'app vdf 花括号不配对：{open} 个 { / {close} 个 }':
    'Kurung kurawal app vdf tidak berpasangan: {open} pembuka / {close} penutup',
  'Depot {id} 引用的脚本不存在：{file}': 'Skrip yang dirujuk Depot {id} tidak ada: {file}',
  'DepotID 不一致：app 写 {app}，{file} 写 {depot}':
    'DepotID tidak cocok: app vdf menulis {app}, {file} menulis {depot}',
  '{file} 缺少 FileMapping 块': '{file} tidak memiliki blok FileMapping',
  '{file}：还有 {n} 个疑似调试文件会被上传':
    '{file}: masih ada {n} file debug mencurigakan yang akan ikut diunggah',

  // --- sdk.js: scan / adopt / read ---
  '未知': 'Tidak diketahui',
  '找不到目录 {dir}': 'Folder tidak ditemukan: {dir}',
  '目录 {dir} 里没有 app_*.vdf': 'Tidak ada app_*.vdf di folder {dir}',
  '读取失败 {path}': 'Gagal membaca {path}',
  'scripts 目录不存在：{path}': 'Folder scripts tidak ada: {path}',
  'scripts 根目录下没有游离的 vdf 文件': 'Tidak ada file vdf yang belum terkelola di akar folder scripts',
  '已经存在同名的 App：{name}': 'Aplikasi dengan nama yang sama sudah ada: {name}',
  '根目录下有 {n} 个 app_*.vdf，一次只能收一个（先手动挑一个）':
    'Ada {n} file app_*.vdf di akar folder scripts — hanya bisa mengumpulkan satu per satu (pilih satu secara manual dulu)',
  '没有可收拢的文件': 'Tidak ada file untuk dikumpulkan',
  '建目录失败：{message}': 'Gagal membuat folder: {message}',
  '搬文件失败：{message}': 'Gagal memindahkan file: {message}',
  '文件已搬好，但 app vdf 里的引用没改成功：{message}':
    'File sudah dipindahkan, tetapi rujukan di app vdf gagal diperbarui: {message}',
  '拒绝访问 scripts 之外的路径：{path}': 'Menolak mengakses path di luar scripts: {path}',
  '项目文件夹是空的': 'Folder proyek kosong',

  // --- sdk.js: depot add/remove/edit ---
  '找不到 depot 脚本 {file}': 'Skrip depot tidak ditemukan: {file}',
  '{file} 不存在': '{file} tidak ada',
  'DepotID 必须是数字': 'DepotID harus berupa angka',
  'app 脚本里找不到 depot 映射行，文件已改名但引用没更新':
    'Baris pemetaan depot tidak ditemukan di skrip app — file sudah diganti nama tetapi rujukannya belum diperbarui',
  'Depot {id} 已经在这个 App 里了': 'Depot {id} sudah ada di aplikasi ini',
  '这个 App 已经有 {platform} 的 Depot 了': 'Aplikasi ini sudah memiliki depot {platform}',
  '文件已存在：{file}': 'File sudah ada: {file}',
  'app 脚本里找不到 Depots 块，已回滚': 'Blok Depots tidak ditemukan di skrip app — perubahan dibatalkan',
  '找不到 depot {file}': 'Depot tidak ditemukan: {file}',
  'app 脚本里找不到这行 depot 映射': 'Baris pemetaan depot itu tidak ditemukan di skrip app',

  // --- sdk.js: app name validation / create / rename / delete ---
  '名字不能为空': 'Nama tidak boleh kosong',
  '名字不能以下划线开头（_ 开头的目录会被扫描跳过）':
    'Nama tidak boleh diawali garis bawah (folder berawalan _ dilewati saat pemindaian)',
  '名字里不能有 \\ / : * ? " < > | 这几个字符':
    'Nama tidak boleh berisi karakter \\ / : * ? " < > |',
  '名字里不能有控制字符': 'Nama tidak boleh berisi karakter kontrol',
  '名字里只能用字母、数字、下划线、点、横线、空格、括号或中文':
    'Nama hanya boleh berisi huruf, angka, garis bawah, titik, tanda hubung, spasi, tanda kurung, atau karakter Tionghoa',
  '名字不合法': 'Nama tidak valid',
  '名字太长了（最多 64 字）': 'Nama terlalu panjang (maksimal 64 karakter)',
  '找不到 {name}': 'Tidak dapat menemukan {name}',
  '重命名失败：{message}': 'Gagal mengganti nama: {message}',
  'AppID 必须是数字': 'AppID harus berupa angka',
  'DepotID 重复：{id}': 'DepotID duplikat: {id}',
  '同一个 App 里 {platform} 只能有一个 Depot': 'Hanya boleh ada satu depot {platform} dalam satu aplikasi',
  '创建失败：{message}': 'Gagal membuat: {message}',
  '这个 depot 没有设置内容目录': 'Depot ini tidak memiliki folder konten',
  '删除脚本目录失败：{message}': 'Gagal menghapus folder skrip: {message}',

  // --- sdk.js: build history / logs ---
  '…（仅显示最后 {kb} KB）…': '...(hanya menampilkan {kb} KB terakhir)...',
  '读取日志失败：{message}': 'Gagal membaca log: {message}',

  // --- store.js ---
  'DepotID 不能为空': 'DepotID tidak boleh kosong',
  '缺少 App 名或问题内容': 'Nama aplikasi atau isi masalah tidak ada',
  '系统不支持安全存储（safeStorage 不可用），密码不会被保存':
    'Sistem tidak mendukung penyimpanan aman (safeStorage tidak tersedia); sandi tidak akan disimpan',
  '系统不支持安全存储（safeStorage 不可用），密钥不会被保存':
    'Sistem tidak mendukung penyimpanan aman (safeStorage tidak tersedia); kunci tidak akan disimpan',
  'Web API 密钥应该是 32 位十六进制字符': 'Kunci Web API harus 32 karakter heksadesimal'
}
