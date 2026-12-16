/**
 * Main-process updater: src/main/updater.js
 * Keys follow the en/main-updater.js file verbatim; values are Indonesian.
 */
export default {
  // —— Check for updates (GitHub Releases) ——
  '请求超时': 'Waktu permintaan habis',
  '连不上 GitHub：{message}': 'Tidak dapat terhubung ke GitHub: {message}',
  '仓库里还没有发布过 release。': 'Repositori ini belum pernah merilis release.',
  'GitHub 返回 {status}': 'GitHub mengembalikan {status}',
  'feed 里没找到 release 地址。': 'URL rilis tidak ditemukan di feed.',
  '资产列表里没找到 .exe': 'Tidak ada .exe di daftar aset',
  '没读到安装包地址（GitHub 的资产列表当时没返回）。过一会儿再点一次「检查更新」。':
    'Alamat installer tidak terbaca (daftar aset GitHub tidak merespons saat itu). Klik "Periksa pembaruan" lagi sebentar lagi.',

  // —— Download the installer ——
  '下载失败：{message}': 'Gagal mengunduh: {message}',
  '下载失败：GitHub 返回 {status}': 'Gagal mengunduh: GitHub mengembalikan {status}',
  '下载超时（20 秒内没连上）': 'Waktu unduh habis (tidak terhubung dalam 20 detik)',
  '下载不完整（{got}/{total} 字节）': 'Unduhan tidak lengkap ({got}/{total} byte)',
  '写文件失败：{message}': 'Gagal menulis file: {message}',
  '下载中断：{message}': 'Unduhan terputus: {message}',
  '下载超时（{seconds} 秒没有收到数据）': 'Waktu unduh habis (tidak ada data selama {seconds} detik)',
  '当前没有在下载更新': 'Tidak ada pembaruan yang sedang diunduh',

  // —— Install ——
  '安装包已经不在了，重新下载一次': 'Installer sudah tidak ada — unduh lagi',
  '起不来安装程序：{message}': 'Tidak dapat menjalankan installer: {message}',

  // —— Incremental update (electron-updater, diagnostics only) ——
  '缓存里没有旧安装包': 'Tidak ada installer lama di cache',
  '旧块表 HTTP {status}': 'Blockmap lama HTTP {status}',
  '旧块表内容不像 blockmap': 'Isi blockmap lama tidak tampak seperti blockmap',
  '没读到 latest.yml 里的版本号': 'Nomor versi di latest.yml tidak terbaca'
}
