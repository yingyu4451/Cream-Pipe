/**
 * Other main-process modules: localserver / steamapi / steam-console / steamcmdinfo /
 * forget / scripts / runner / ptyconsole
 * Keys follow the en/main-misc.js file verbatim; values are Indonesian.
 */
export default {
  /* ---------------- steam-console.js: local Steam console / clear achievements ---------------- */
  'Steam 没在运行。先打开 Steam 客户端再试。': 'Steam tidak berjalan. Buka klien Steam terlebih dahulu lalu coba lagi.',
  '找不到 Steam 的安装路径（注册表里没有）。': 'Path instalasi Steam tidak ditemukan (tidak ada di registry).',
  '没找到 Steam 主窗口。先把 Steam 主界面打开，再试一次。':
    'Jendela utama Steam tidak ditemukan. Buka antarmuka utama Steam lalu coba lagi.',
  '切不到 Steam 窗口（可能被别的窗口挡住了）。再试一次。':
    'Tidak dapat membawa jendela Steam ke depan (mungkin tertutup jendela lain). Coba lagi.',
  '打不开 Steam 控制台页面。': 'Tidak dapat membuka halaman konsol Steam.',
  '读不到 Steam 窗口的位置。再试一次。': 'Tidak dapat membaca posisi jendela Steam. Coba lagi.',
  '点不到 Steam 控制台的输入框（窗口可能在屏幕外）。把 Steam 窗口拖回屏幕里再试。':
    'Tidak dapat mengklik kotak input konsol Steam (jendela mungkin di luar layar). Tarik jendela Steam kembali ke dalam layar lalu coba lagi.',
  '切到 Steam 后焦点又被别的窗口抢走了。等别的程序安静下来再试一次。':
    'Setelah beralih ke Steam, fokus direbut jendela lain. Tunggu program lain tenang lalu coba lagi.',
  '模拟键盘输入失败。': 'Gagal menyimulasikan input keyboard.',
  '没等到 Steam 控制台的返回。确认 Steam 已登录，然后重试。':
    'Konsol Steam tidak merespons. Pastikan Steam sudah masuk, lalu coba lagi.',
  '清空失败，Steam 返回了未知错误。': 'Penghapusan gagal: Steam mengembalikan kesalahan yang tidak diketahui.',
  '这个 App 的构建脚本里没有可用的 AppID。': 'Skrip build aplikasi ini tidak memiliki AppID yang dapat digunakan.',
  '写临时脚本失败：{error}': 'Gagal menulis skrip sementara: {error}',
  '清空失败：没拿到 Steam 的返回（{error}）。': 'Penghapusan gagal: tidak ada respons dari Steam ({error}).',
  '清空失败：没拿到 Steam 的返回。': 'Penghapusan gagal: tidak ada respons dari Steam.',
  '{msg}（当前前台窗口是「{window}」）': '{msg} (jendela latar depan saat ini adalah "{window}")',
  'Steam 返回「清空失败」。确认这个账号拥有该 App，并且已经登录 Steam。':
    'Steam melaporkan "penghapusan gagal". Pastikan akun ini memiliki aplikasi tersebut dan sudah masuk ke Steam.',

  /* ---------------- steamapi.js: partner Web API errors and fallback notices ---------------- */
  '还没有配置 Web API 密钥': 'Kunci Web API belum dikonfigurasi',
  '请求超时（{seconds}s）：{endpoint}': 'Waktu permintaan habis ({seconds} detik): {endpoint}',
  '网络错误：{error}': 'Kesalahan jaringan: {error}',
  '密钥被拒绝（{status}）。三种常见原因：① 密钥打错或已作废；② 这个密钥不是从 Steamworks 后台「用户与权限 → API 密钥」签发的；③ 密钥没有这个 App 的权限。':
    'Kunci ditolak ({status}). Tiga penyebab umum: ① kunci salah ketik atau sudah dicabut; ② kunci tidak diterbitkan dari "Pengguna & Izin → Kunci API" di backend Steamworks; ③ kunci tidak memiliki izin untuk aplikasi ini.',
  'HTTP {status}：{body}': 'HTTP {status}: {body}',
  '返回的不是 JSON：{body}': 'Respons bukan JSON: {body}',
  'depot {id} 后台没有': 'depot {id} tidak ada di backend',
  '本地脚本 {file} 写的是 depot {id}（{platform}），但后台 AppID {appId} 下不存在这个 Depot。要么 DepotID 写错了，要么这个 Depot 还没在后台建。':
    'Skrip lokal {file} menulis depot {id} ({platform}), tetapi depot tersebut tidak ada di bawah AppID {appId} di backend. DepotID mungkin salah atau depot belum dibuat di backend.',
  'depot {id} 后台还没有任何 Manifest': 'depot {id} belum memiliki manifes apa pun di backend',
  '后台存在这个 Depot（{name}），但从来没传过内容。':
    'Depot ini ada di backend ({name}), tetapi belum pernah ada konten yang diunggah.',
  '后台存在这个 Depot，但从来没传过内容。':
    'Depot ini ada di backend, tetapi belum pernah ada konten yang diunggah.',
  'depot {id} 匹配': 'depot {id} cocok',
  '本地：{local}　后台：{remote}{os}{branch}{build}':
    'Lokal: {local} · Backend: {remote}{os}{branch}{build}',
  '分支 {branch}': 'cabang {branch}',
  '未命名': 'Tanpa nama',
  '注意：后台这个 Depot 的 Manifest 标的是 {remote}，本地脚本写的是 {local}。平台对不上通常意味着 DepotID 串了。':
    'Perhatian: manifes depot ini di backend ditandai {remote}, sedangkan skrip lokal menulis {local}. Platform yang tidak cocok biasanya berarti DepotID tertukar.',
  '后台多了 depot {id}': 'depot {id} hanya ada di backend',
  '后台 AppID {appId} 下有 depot {id}（{name}），本地脚本里没有 —— 这次构建不会更新它。要一起传就在 Depot 矩阵里加上。':
    'AppID {appId} memiliki depot {id} ({name}) di backend, tetapi tidak ada di skrip lokal — build ini tidak akan memperbaruinya. Tambahkan ke matriks depot agar ikut terunggah.',
  '后台 AppID {appId} 下有 depot {id}，本地脚本里没有 —— 这次构建不会更新它。要一起传就在 Depot 矩阵里加上。':
    'AppID {appId} memiliki depot {id} di backend, tetapi tidak ada di skrip lokal — build ini tidak akan memperbaruinya. Tambahkan ke matriks depot agar ikut terunggah.',
  '分支 {branch} 后台不存在': 'cabang {branch} tidak ada di backend',
  '本地历史里有这个分支名，但后台读不到。SetLive 写错分支名会静默失败，先确认后台建过它。':
    'Nama cabang ini ada di riwayat lokal, tetapi tidak terbaca di backend. SetLive akan gagal diam-diam jika nama cabang salah — pastikan cabang sudah dibuat di backend terlebih dahulu.',
  '分支 {branch} 存在': 'cabang {branch} ada',
  'Steamworks 后台的 beta 分支': 'Cabang beta di backend Steamworks',

  /* ---------------- steamcmdinfo.js: steamcmd reads appinfo ---------------- */
  '无法启动 steamcmd：{error}': 'Tidak dapat menjalankan steamcmd: {error}',
  'steamcmd 超时（{seconds} 秒）。可能是登录卡住了 —— 密码不对、或者账号开了两步验证需要验证码。':
    'Waktu steamcmd habis ({seconds} detik). Kemungkinan proses masuk macet — sandi salah, atau akun mengaktifkan verifikasi dua langkah dan memerlukan kode.',
  'steamcmd 启动失败：{error}': 'Gagal menjalankan steamcmd: {error}',
  '找不到 steamcmd：{path}': 'steamcmd tidak ditemukan: {path}',
  'AppID 必须是数字': 'AppID harus berupa angka',
  'steamcmd 登录失败。检查账号密码；如果账号开了 Steam Guard，这个功能用不了（steamcmd 拿不到验证码）—— 可以改从 Web API 密钥读。':
    'Gagal masuk dengan steamcmd. Periksa akun dan sandi; jika akun mengaktifkan Steam Guard, fitur ini tidak bisa dipakai (steamcmd tidak bisa menerima kode) — coba baca lewat kunci Web API.',
  'steamcmd 没有返回 AppID {id} 的任何内容。\n{output}': 'steamcmd tidak mengembalikan apa pun untuk AppID {id}.\n{output}',
  'steamcmd 读不到 AppID {id} 的信息（返回了空块）。两种可能：\n  ① 这个 AppID 不存在或写错了；\n  ② 当前 steamcmd 账号没有这个 App 的权限 —— 用上传构建的那个账号登录才行。':
    'steamcmd tidak dapat membaca info AppID {id} (mengembalikan blok kosong). Dua kemungkinan:\n  ① AppID ini tidak ada atau salah ketik;\n  ② akun steamcmd saat ini tidak memiliki izin untuk aplikasi ini — masuk dengan akun yang dipakai untuk mengunggah build.',
  'steamcmd 读不到 AppID {id} 的信息（返回了空块）。两种可能：\n  ① 这个 AppID 不存在或写错了；\n  ② 当前 steamcmd 账号没有这个 App 的权限 —— 用上传构建的那个账号登录才行（现在用的是 anonymous，只能看已公开的 App）。':
    'steamcmd tidak dapat membaca info AppID {id} (mengembalikan blok kosong). Dua kemungkinan:\n  ① AppID ini tidak ada atau salah ketik;\n  ② akun steamcmd saat ini tidak memiliki izin untuk aplikasi ini — masuk dengan akun yang dipakai untuk mengunggah build (saat ini memakai anonymous, yang hanya bisa membaca aplikasi publik).',

  /* ---------------- ptyconsole.js: built-in sign-in console ---------------- */
  'node-pty 没有加载成功（预编译产物缺失），只能用外置登录窗口':
    'node-pty gagal dimuat (biner prabangun tidak ada), jadi hanya jendela masuk eksternal yang tersedia',
  '没有找到 steamcmd.exe': 'steamcmd.exe tidak ditemukan',
  '启动伪终端失败：{error}': 'Gagal menjalankan pseudo-terminal: {error}',
  '会话已结束': 'Sesi telah berakhir'
}
