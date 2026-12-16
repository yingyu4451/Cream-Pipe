/**
 * 主进程更新器：src/main/updater.js
 * 用法见 src/shared/i18n/core.js 顶部。键一律加引号。
 */
export default {
  // —— 检查更新（GitHub Releases）——
  '请求超时': 'Tiempo de espera agotado',
  '连不上 GitHub：{message}': 'No se pudo conectar a GitHub: {message}',
  '仓库里还没有发布过 release。': 'El repositorio aún no tiene ninguna versión publicada.',
  'GitHub 返回 {status}': 'GitHub devolvió {status}',
  'feed 里没找到 release 地址。': 'No se encontró la dirección de la versión en el feed.',
  '资产列表里没找到 .exe': 'No se encontró ningún .exe en la lista de archivos',
  '没读到安装包地址（GitHub 的资产列表当时没返回）。过一会儿再点一次「检查更新」。':
    'No se pudo obtener la dirección del instalador (la lista de archivos de GitHub no respondió en ese momento). Vuelve a pulsar “Buscar actualizaciones” en un momento.',

  // —— 下载安装包 ——
  '下载失败：{message}': 'Error de descarga: {message}',
  '下载失败：GitHub 返回 {status}': 'Error de descarga: GitHub devolvió {status}',
  '下载超时（20 秒内没连上）': 'Se agotó el tiempo de descarga (no se pudo conectar en 20 segundos)',
  '下载不完整（{got}/{total} 字节）': 'Descarga incompleta ({got}/{total} bytes)',
  '写文件失败：{message}': 'No se pudo escribir el archivo: {message}',
  '下载中断：{message}': 'Descarga interrumpida: {message}',
  '下载超时（{seconds} 秒没有收到数据）': 'Se agotó el tiempo de descarga (no se recibieron datos durante {seconds} segundos)',
  '当前没有在下载更新': 'No se está descargando ninguna actualización en este momento',

  // —— 安装 ——
  '安装包已经不在了，重新下载一次': 'El instalador ya no está; descárgalo de nuevo',
  '起不来安装程序：{message}': 'No se pudo iniciar el instalador: {message}',

  // —— 增量更新（electron-updater，仅诊断用）——
  '缓存里没有旧安装包': 'No hay un instalador anterior en la caché',
  '旧块表 HTTP {status}': 'HTTP {status} del mapa de bloques anterior',
  '旧块表内容不像 blockmap': 'El contenido del mapa de bloques anterior no parece un blockmap',
  '没读到 latest.yml 里的版本号': 'No se pudo leer la versión de latest.yml'
}
