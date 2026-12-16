/**
 * Publish builds panel and SetAppBuildLive (BuildsDialog.vue / steamapi.js / index.js / store.js)
 * Keys follow the en/builds.js file verbatim; values are Indonesian.
 */
export default {
  // —— Main process: SetAppBuildLive ——
  'BuildID 必须是数字': 'BuildID harus berupa angka',
  '分支名不能为空': 'Nama cabang tidak boleh kosong',
  '上线需要 Steamworks Web API 密钥（发布商密钥）。请先到「设置」里填写。':
    'Penerbitan memerlukan kunci Web API Steamworks (kunci penerbit). Isi di Pengaturan terlebih dahulu.',
  'Steam 要确认账号的 SteamID，但这台机器上没有读到登录过的 Steam 账号。请先在「设置」里登录一次 Steam。':
    'Steam memerlukan SteamID akun untuk konfirmasi, tetapi tidak ada akun Steam yang masuk di mesin ini. Masuk ke Steam sekali lewat Pengaturan terlebih dahulu.',

  // —— store.js ——
  '这个 App 没有可用的 AppID': 'Aplikasi ini tidak memiliki AppID yang dapat digunakan',
  '上线失败': 'Gagal menerbitkan build',
  'Build {id} 已上线到 {branch}': 'Build {id} sekarang terbit di cabang {branch}',

  // —— BuildsDialog.vue ——
  '生成版本上线': 'Terbitkan build',
  '从后台刷新构建和分支': 'Segarkan build dan cabang dari backend',
  '需要 Steamworks Web API 密钥': 'Memerlukan kunci Web API Steamworks',
  '查看生成版本并上线需要 Publisher 级别的 Web API 密钥；先到设置里填上。':
    'Melihat dan menerbitkan build memerlukan kunci Web API level Publisher; isi di Pengaturan terlebih dahulu.',
  '正在读取生成版本…': 'Membaca build...',
  '当前密钥读不到构建历史': 'Kunci ini tidak dapat membaca riwayat build',
  '检查密钥权限，或在后台网页查看构建。':
    'Periksa izin kunci, atau lihat build di situs web backend.',
  '后台还没有构建记录': 'Belum ada catatan build di backend',
  '这个 build 当前已上线到该分支': 'Build ini saat ini sudah terbit di cabang tersebut',
  '上线': 'Terbitkan',
  '去设置': 'Ke Pengaturan',
  '最新': 'Terbaru',
  '确认后这里会自动更新；也可以先关掉，稍后再看':
    'Bagian ini akan diperbarui otomatis setelah dikonfirmasi; bisa juga ditutup dulu dan dilihat nanti',
  '把 Build {id} 上线到': 'Terbitkan Build {id} ke',
  '已上线': 'sudah terbit',
  '这个 build 已经上线到该分支': 'Build ini sudah terbit di cabang tersebut',
  '提交中…': 'Mengirim...',
  '共 {n} 条构建记录': 'Total {n} catatan build',
  '等了很久还没确认 —— 手机确认后点「刷新」':
    'Sudah lama menunggu konfirmasi — setujui di ponsel lalu klik "Segarkan"',
  '已发送手机确认，请用 {account} 的 Steam 手机 App 确认':
    'Konfirmasi dikirim — setujui di aplikasi Steam di ponsel untuk {account}',
  '已发送手机确认，请在 Steam 手机 App 里确认':
    'Konfirmasi dikirim — setujui di aplikasi Steam di ponsel',

  // —— Entry point (BranchPanel) ——
  '查看生成版本并上线 / 回滚': 'Lihat build; terbitkan atau rollback'
}
