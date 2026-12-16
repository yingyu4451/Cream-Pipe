/**
 * 主进程更新器：src/main/updater.js
 * 用法见 src/shared/i18n/core.js 顶部。键一律加引号。
 */
export default {
  // —— 检查更新（GitHub Releases）——
  '请求超时': 'Délai d’attente dépassé',
  '连不上 GitHub：{message}': 'Impossible de joindre GitHub : {message}',
  '仓库里还没有发布过 release。': 'Ce dépôt n’a encore publié aucune release.',
  'GitHub 返回 {status}': 'GitHub a renvoyé {status}',
  'feed 里没找到 release 地址。': 'Aucune URL de release dans le flux.',
  '资产列表里没找到 .exe': 'Aucun .exe dans la liste des fichiers',
  '没读到安装包地址（GitHub 的资产列表当时没返回）。过一会儿再点一次「检查更新」。':
    'Impossible de lire l’adresse de l’installateur (la liste des fichiers GitHub n’a pas répondu). Cliquez à nouveau sur « Rechercher une mise à jour » dans un instant.',

  // —— 下载安装包 ——
  '下载失败：{message}': 'Échec du téléchargement : {message}',
  '下载失败：GitHub 返回 {status}': 'Échec du téléchargement : GitHub a renvoyé {status}',
  '下载超时（20 秒内没连上）': 'Délai de téléchargement dépassé (connexion impossible en 20 secondes)',
  '下载不完整（{got}/{total} 字节）': 'Téléchargement incomplet ({got}/{total} octets)',
  '写文件失败：{message}': 'Échec de l’écriture du fichier : {message}',
  '下载中断：{message}': 'Téléchargement interrompu : {message}',
  '下载超时（{seconds} 秒没有收到数据）': 'Délai de téléchargement dépassé (aucune donnée reçue pendant {seconds} secondes)',
  '当前没有在下载更新': 'Aucune mise à jour en cours de téléchargement',

  // —— 安装 ——
  '安装包已经不在了，重新下载一次': 'L’installateur n’est plus là — téléchargez-le à nouveau',
  '起不来安装程序：{message}': 'Impossible de lancer l’installateur : {message}',

  // —— 增量更新（electron-updater，仅诊断用）——
  '缓存里没有旧安装包': 'Aucun ancien installateur dans le cache',
  '旧块表 HTTP {status}': 'Ancienne table de blocs HTTP {status}',
  '旧块表内容不像 blockmap': 'L’ancienne table de blocs ne ressemble pas à un blockmap',
  '没读到 latest.yml 里的版本号': 'Impossible de lire le numéro de version dans latest.yml'
}
