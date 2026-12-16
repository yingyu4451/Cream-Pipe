/**
 * Main process checks / sign-in / drop zone / VDF editing:
 * preflight.js / login.js / dropzone.js / vdf-edit.js / vdf.js
 * Keys follow the en/main-tools.js file verbatim; values are Indonesian.
 */
export default {
  // --- preflight.js: check files issue title / body / advice ---
  '…还有 {n} 个': '...dan {n} lagi',
  '这个 Depot 没有内容目录': 'Depot ini tidak memiliki folder konten',
  '配置里写的内容目录不存在：{path}': 'Folder konten yang tertulis di konfigurasi tidak ada: {path}',
  '(空)': '(kosong)',
  '把游戏构建输出到这个目录，或者在「编辑」里改成现有目录。没有内容目录就没法检查文件，也没法上传。':
    'Build game ke folder ini, atau ubah ke folder yang ada lewat "Edit". Tanpa folder konten, file tidak bisa diperiksa dan tidak bisa diunggah.',
  '文件名里有 Windows 不允许的字符': 'Nama file mengandung karakter yang tidak diizinkan Windows',
  '文件名不能带 < > : " | ? *，Steam 打包会直接失败。改名后重新检查；不想改名就把这些文件加到 Depot 的排除规则里。':
    'Nama file tidak boleh mengandung < > : " | ? * — pengemasan Steam akan langsung gagal. Ganti nama lalu periksa lagi; jika tidak ingin mengganti nama, tambahkan file tersebut ke aturan pengecualian depot.',
  '文件路径太长（超过 {max} 个字符）': 'Path file terlalu panjang (lebih dari {max} karakter)',
  '{n} 字符：{path}': '{n} karakter: {path}',
  '超过 {max} 个字符，玩家在 Windows 上解压会失败。把目录层级缩短一层，或者换个更浅的目录。':
    'Melebihi {max} karakter — pemain di Windows akan gagal mengekstraknya. Kurangi satu tingkat kedalaman folder, atau pindahkan ke folder yang lebih dangkal.',
  '单个文件/文件夹名太长（超过 {max} 个字符）': 'Nama file/folder terlalu panjang (lebih dari {max} karakter)',
  '改短这个名字后重新检查。': 'Persingkat nama ini lalu periksa lagi.',
  '有文件只是大小写不同': 'Ada file yang hanya berbeda huruf besar-kecil',
  'Steam 区分大小写，但玩家在 Windows 上下载会撞成同一个文件，只剩一个。删掉或改名其中一个。':
    'Steam membedakan huruf besar-kecil, tetapi di Windows file tersebut akan bertabrakan menjadi satu file dan hanya satu yang tersisa. Hapus atau ganti nama salah satunya.',
  '有快捷方式式的文件（符号链接）': 'Ada file berupa symlink (pintasan)',
  'Steam 上传时不保留符号链接，玩家下载到的可能是坏的或空文件。建议删掉或换成真实文件（macOS .app 里的符号链接属正常结构，已自动忽略）。':
    'Steam tidak mempertahankan symlink saat mengunggah, sehingga pemain bisa mendapat file rusak atau kosong. Sebaiknya hapus atau ganti dengan file asli (symlink di dalam .app macOS adalah struktur normal dan sudah diabaikan otomatis).',
  '有 macOS 自动生成的垃圾文件': 'Ada file sampah yang dibuat otomatis oleh macOS',
  '{n} 个，例如：{list}': '{n} file, misalnya: {list}',
  '像 .DS_Store、._xxx、__MACOSX 这些是 macOS 顺手生成的，不属于游戏文件。在 Depot 的排除规则里加上 .DS_Store / ._* / __MACOSX 就能挡掉。':
    'File seperti .DS_Store, ._xxx, __MACOSX dibuat oleh macOS dan bukan bagian dari game. Tambahkan .DS_Store / ._* / __MACOSX ke aturan pengecualian depot untuk mencegahnya.',
  'macOS 程序包不完整（找不到可执行文件）': 'Bundel aplikasi macOS tidak lengkap (file eksekusi tidak ditemukan)',
  '{path}（{n} 个文件，没有 Contents/MacOS 可执行文件）':
    '{path} ({n} file, tidak ada file eksekusi Contents/MacOS)',
  '确认这两个 .app 是完整的 macOS 程序，或者从 Depot 里去把它们排除掉。':
    'Pastikan kedua bundel .app adalah aplikasi macOS yang lengkap, atau kecualikan dari depot.',
  'macOS 程序包会按目录结构上传': 'Bundel aplikasi macOS diunggah dengan struktur foldernya',
  '{name}（{n} 个文件{sym}）': '{name} ({n} file{sym})',
  '，含 {n} 个符号链接': ', termasuk {n} symlink',
  'App 的启动方式在 Steamworks 后台的「安装 → 启动选项」里指定（可写 Game.app/Contents/MacOS/Game）；现在的 SteamPipe 直接认 .app 目录，不需要再用 ContentPrep（Valve 已标记为废弃）。':
    'Cara aplikasi diluncurkan ditentukan di "Instalasi → Opsi peluncuran" pada backend Steamworks (bisa diisi Game.app/Contents/MacOS/Game); SteamPipe sekarang langsung mengenali folder .app, jadi ContentPrep (sudah ditandai usang oleh Valve) tidak diperlukan lagi.',
  '有不会被上传的空目录': 'Ada folder kosong yang tidak akan diunggah',
  '{n} 个：{list}': '{n} folder: {list}',
  'Steam 只上传文件，空目录不会出现在玩家那边。这条只是说明，不影响上传，可以忽略。':
    'Steam hanya mengunggah file, jadi folder kosong tidak akan sampai ke pemain. Ini hanya informasi, tidak memengaruhi unggahan, dan boleh diabaikan.',
  '这个 Depot 的脚本文件不存在': 'File skrip depot ini tidak ada',
  'app 的 vdf 里引用了这个 depot 脚本，但 scripts 目录里没有它。补上脚本，或者从 app vdf 里删掉这一行。':
    'app vdf merujuk skrip depot ini, tetapi skripnya tidak ada di folder scripts. Tambahkan skripnya, atau hapus baris itu dari app vdf.',
  '找不到 Depot {id}': 'Depot {id} tidak ditemukan',
  // List separator
  '、': ', ',

  // --- dropzone.js: drop zip / folder ---
  '根下有 .app bundle': 'Ada bundel .app di akar',
  '有 UnityPlayer 的 .dylib': 'Ada .dylib UnityPlayer',
  '有 UnityPlayer.so': 'Ada UnityPlayer.so',
  '有可执行的 {name}': 'Ada file eksekusi {name}',
  '有 UnityPlayer.dll': 'Ada UnityPlayer.dll',
  '有 {name}': 'Ada {name}',
  '有 *_Data 目录': 'Ada folder *_Data',
  'Unity 构建（*_Data 目录）': 'Build Unity (folder *_Data)',
  '{n} 个 .app bundle': '{n} bundel .app',
  '文件夹名里有「{name}」': 'Nama folder mengandung "{name}"',
  '不支持的压缩格式：{ext}': 'Format arsip tidak didukung: {ext}',
  'RAR 解压组件不可用': 'Komponen ekstrak RAR tidak tersedia',
  '压缩包里的文件太多，无法导入': 'Arsip berisi terlalu banyak file untuk diimpor',
  '解压超时': 'Waktu ekstrak habis',
  '正在解压…': 'Mengekstrak...',
  '解压失败': 'Gagal mengekstrak',
  '没拿到路径': 'Path tidak diterima',
  '找不到：{path}': 'Tidak ditemukan: {path}',
  '读不了：{message}': 'Tidak dapat membaca: {message}',
  '正在统计文件…': 'Menghitung file...',
  '只能拖文件夹或者压缩包': 'Tarik folder atau arsip terkompresi',
  '{name} 不是压缩包。拖文件夹，或者支持的压缩包。':
    '{name} bukan arsip. Tarik folder, atau arsip yang didukung.',
  '解压失败：{message}': 'Gagal mengekstrak: {message}',
  '没拿到要放进去的项目平台目录 —— 先在界面上选一个项目文件夹':
    'Folder platform tujuan tidak diterima — pilih folder proyek di antarmuka terlebih dahulu',
  '系统 + 架构组合出来是 {os}，和选的 {platform} 不一致':
    'Kombinasi OS + arsitektur menghasilkan {os}, tidak cocok dengan {platform} yang dipilih',
  '找不到要导入的文件夹：{path}': 'Folder yang akan diimpor tidak ditemukan: {path}',
  '新建 Depot 失败': 'Gagal membuat depot',
  '更新 Depot 内容目录失败': 'Gagal memperbarui folder konten depot',
  '这个 App 还没有项目文件夹，先在「编辑」里设置再导入':
    'Aplikasi ini belum memiliki folder proyek — atur di "Edit" sebelum mengimpor',
  '项目文件夹是整个磁盘的根目录，拒绝清空：{path}':
    'Folder proyek adalah akar seluruh drive — menolak mengosongkan: {path}',
  '只能导入到项目文件夹下的平台子目录，拒绝清空：{path}':
    'Impor hanya boleh ke subfolder platform di dalam folder proyek — menolak mengosongkan: {path}',
  '不能清空整个磁盘：{path}': 'Tidak boleh mengosongkan seluruh drive: {path}',
  '不能清空构建根目录：{path}': 'Tidak boleh mengosongkan akar folder build: {path}',
  '源文件夹包含了目标内容目录，不能先清空再导入：{src} → {dest}':
    'Folder sumber mencakup folder konten tujuan, jadi tidak bisa dikosongkan dulu sebelum impor: {src} → {dest}',
  '要导入的文件夹是空的，没有清空目标目录':
    'Folder yang akan diimpor kosong; folder tujuan tidak dikosongkan',
  '读不了要导入的文件夹：{message}': 'Tidak dapat membaca folder yang akan diimpor: {message}',
  '目标内容目录不可用：{message}': 'Folder konten tujuan tidak dapat digunakan: {message}',
  '准备导入暂存目录失败：{message}': 'Gagal menyiapkan folder sementara untuk impor: {message}',
  '清空内容目录失败：{message}（可能有文件被占用，关掉占用它的程序再试）':
    'Gagal mengosongkan folder konten: {message} (mungkin ada file yang sedang dipakai — tutup program yang memakainya lalu coba lagi)',
  '复制失败：{message}（旧文件已清空，重新导入一次即可）':
    'Gagal menyalin: {message} (file lama sudah dikosongkan; impor sekali lagi untuk menyelesaikan)',

  // --- vdf-edit.js: depot language fallback value ---
  '所有语言': 'Semua bahasa',

  // --- vdf-edit.js: architecture labels ---
  '64 位': '64-bit',
  '32 位': '32-bit'
}
