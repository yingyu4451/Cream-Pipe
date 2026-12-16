/**
 * 外壳：TitleBar.vue / Sidebar.vue / App.vue / EmptyState.vue / PathLink.vue 等通用件
 * 用法见 src/shared/i18n/core.js 顶部。键一律加引号——中文键里常有空格和括号。
 */
export default {
  // —— TitleBar：运行状态 ——
  '检查配置中': 'Comprobando configuración',
  '预览中': 'En vista previa',
  '上传中': 'Subiendo',

  // —— TitleBar：构建脚本 / 新版本提示 ——
  '构建脚本需更新': 'Scripts de compilación desactualizados',
  'SDK 里的构建脚本和工具自带的版本不一致（{files}）。点这里同步成工具自带版本 —— 不更新的话，上传时「关掉某个 Depot」之类的开关可能不生效。':
    'Los scripts de compilación del SDK no coinciden con los que incluye la herramienta ({files}). Haz clic aquí para sincronizarlos con la versión incluida. Si no los actualizas, opciones como “desactivar un depot” pueden no aplicarse al subir.',
  '有新版本，点开去设置里更新': 'Hay una versión nueva; abre Configuración para actualizar',
  'v{version} 可更新': 'v{version} disponible',

  // —— TitleBar：窗口按钮 ——
  '最小化': 'Minimizar',
  '最大化': 'Maximizar',
  '向下还原': 'Restaurar',
  '关闭': 'Cerrar',

  // —— Sidebar：左侧导航 ——
  '工作台': 'Espacio de trabajo',
  '构建历史': "Historial",
  '设置': 'Configuración',

  // —— Sidebar：App 列表头 / 空状态 ——
  '新建文件夹（把 App 拖进去分类）': 'Nueva carpeta (arrastra apps aquí para agruparlas)',
  '新建文件夹': 'Nueva carpeta',
  '重新扫描 scripts 目录': 'Volver a escanear la carpeta scripts',
  '新建 App（Demo / 正式版 / 新平台）': 'Nueva app (demo / versión final / nueva plataforma)',
  '新建 App': 'Nueva app',
  '文件夹名称': 'Nombre de la carpeta',
  '创建': 'Crear',
  '还没有 App': 'Aún no hay apps',
  '点右上角 + 新建一个，或把游戏文件夹拖进窗口。':
    'Haz clic en + arriba a la derecha para crear una, o arrastra una carpeta de juego a la ventana.',
  '未分类': 'Sin clasificar',
  '拖到这里移出文件夹': 'Arrastra aquí para sacar de la carpeta',

  // —— Sidebar：文件夹标题行 / 行内操作 ——
  '展开': 'Expandir',
  '折叠': 'Contraer',
  '{action}「{name}」；拖动标题行可排序；把 App 拖到这里分类':
    '{action} “{name}”; arrastra la fila de título para reordenar; arrastra una app aquí para clasificarla',
  '取消': 'Cancelar',
  '删除': 'Eliminar',
  '删除文件夹（里面的 App 回到未分类，App 本身不受影响）':
    'Eliminar carpeta (las apps de dentro vuelven a Sin clasificar; las apps no se ven afectadas)',
  '删除文件夹（会先确认；里面的 App 回到未分类）':
    'Eliminar carpeta (pide confirmación; las apps de dentro vuelven a Sin clasificar)',
  '重命名文件夹': 'Cambiar nombre de la carpeta',
  '调色：颜色与边框亮度': 'Color: tono e intensidad del borde',

  // —— Sidebar：调色弹窗 ——
  '色相': 'Tono',
  '透明度': 'Opacidad',
  '透明度（文件夹边框不透明度）': 'Opacidad (opacidad del borde de la carpeta)',
  '恢复默认': 'Restablecer valores predeterminados',

  // —— Sidebar：健康状态 title ——

  // —— App：启动失败 / 读取中 / 拖放浮层 ——
  '启动失败': 'Error al iniciar',
  '正在读取 SDK…': 'Leyendo SDK...',
  '松手就分析': 'Suelta para analizar',
  '文件夹或压缩包': 'Una carpeta o un archivo comprimido',

  // —— PathLink：路径链接 title ——
  '在资源管理器里打开：{path}': 'Abrir en el Explorador de archivos: {path}',
  '路径不存在，点一下试试：{path}': 'La ruta no existe; haz clic para intentarlo de todos modos: {path}',

  // —— 网页版（web-api.js） ——
  '选择文件夹路径（输入服务器上的绝对路径）':
    'Ruta de la carpeta (escribe una ruta absoluta en el servidor)',
  '网页版无法直接打开服务器上的文件路径，请复制路径后手动访问。':
    'La versión web no puede abrir rutas de archivos del servidor directamente; copia la ruta y ábrela manualmente.',
  '网页版无法打开服务器上的浏览器，请手动访问上面的地址。':
    'La versión web no puede abrir un navegador en el servidor; abre la dirección de arriba manualmente.',
  '网页版无法打开服务器上的终端窗口，请使用内置登录控制台。':
    'La versión web no puede abrir una ventana de terminal en el servidor; usa la consola de inicio de sesión integrada.',
  '网页版不支持自动更新，请更新服务器上的程序。':
    'La versión web no admite actualizaciones automáticas; actualiza la aplicación en el servidor.',
  '连接服务器失败：{message}': 'No se pudo conectar al servidor: {message}',
  '未授权：请刷新页面重新登录': 'No autorizado: actualiza la página e inicia sesión de nuevo',
  '请求失败（HTTP {status}）': 'Error en la solicitud (HTTP {status})',
  '上传压缩包失败：{message}': 'No se pudo subir el archivo comprimido: {message}',
  '正在上传压缩包…': 'Subiendo el archivo comprimido...',
  "选择服务器上的文件夹": "Elige una carpeta en el servidor",
  "上一级": "Subir",
  "选择当前文件夹": "Seleccionar esta carpeta",
  "没有子文件夹": "No hay subcarpetas",
  "正在上传文件夹…": "Subiendo carpeta…",
  "上传文件夹失败：{message}": "No se pudo subir la carpeta: {message}",
  '网页版不支持直接拖入文件夹，请压缩成支持的压缩包后再拖入。':
    'La versión web no acepta carpetas directamente; comprímela en un formato compatible y arrástrala después.'
}
