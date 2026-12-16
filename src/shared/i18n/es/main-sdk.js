/**
 * 主进程 SDK 层：src/main/sdk.js、src/main/store.js
 *
 * 待处理问题的 key 也在这里：sdk.js 用 problem('中文模板', params) 报，
 * 界面显示走 problemLabel()；「忽略」记的是中文渲染结果，和这里无关。
 */
export default {
  // --- 待处理问题（sdk.js collectProblems）---
  'app vdf 里没有 AppID': 'No hay AppID en el vdf de la app',
  'app vdf 和 depot 脚本里都没有 ContentRoot':
    'Ni el vdf de la app ni el script del depot definen ContentRoot',
  '项目文件夹不存在：{path}': 'La carpeta del proyecto no existe: {path}',
  'Depot {a} 和 {b} 的内容目录是同一个：{root}':
    'Los depots {a} y {b} comparten la misma carpeta de contenido: {root}',
  'Depot {outer} 的内容目录 {outerRoot} 套着 Depot {inner} 的 {innerRoot} —— 构建时会把对方的文件一起传上去':
    'La carpeta de contenido {outerRoot} del depot {outer} contiene la carpeta {innerRoot} del depot {inner}: al compilar se subirían juntos los archivos de ambos',
  'Depot {id} 上传的是 {root}，不在项目文件夹 {base} 里':
    'El depot {id} sube {root}, que está fuera de la carpeta del proyecto {base}',
  'app vdf 花括号不配对：{open} 个 { / {close} 个 }':
    'El vdf de la app tiene llaves desbalanceadas: {open} de { / {close} de }',
  'Depot {id} 引用的脚本不存在：{file}': 'No existe el script al que hace referencia el depot {id}: {file}',
  'DepotID 不一致：app 写 {app}，{file} 写 {depot}':
    'DepotID no coincide: el vdf de la app indica {app} y {file} indica {depot}',
  '{file} 缺少 FileMapping 块': '{file} no tiene un bloque FileMapping',
  '{file}：还有 {n} 个疑似调试文件会被上传':
    '{file}: aún se subirá {n} archivo sospechoso de depuración|{file}: aún se subirán {n} archivos sospechosos de depuración',

  // --- sdk.js：扫描 / 收拢 / 读取 ---
  '未知': 'Desconocido',
  '找不到目录 {dir}': 'No se encontró la carpeta {dir}',
  '目录 {dir} 里没有 app_*.vdf': 'No hay app_*.vdf en la carpeta {dir}',
  '读取失败 {path}': 'Error al leer {path}',
  'scripts 目录不存在：{path}': 'La carpeta scripts no existe: {path}',
  'scripts 根目录下没有游离的 vdf 文件': 'No hay archivos vdf huérfanos en la raíz de scripts',
  '已经存在同名的 App：{name}': 'Ya existe una app con el mismo nombre: {name}',
  '根目录下有 {n} 个 app_*.vdf，一次只能收一个（先手动挑一个）':
    'La raíz tiene {n} archivo app_*.vdf; solo se puede mover uno a la vez (elige uno manualmente primero)|La raíz tiene {n} archivos app_*.vdf; solo se puede mover uno a la vez (elige uno manualmente primero)',
  '没有可收拢的文件': 'No hay archivos que mover',
  '建目录失败：{message}': 'No se pudo crear la carpeta: {message}',
  '搬文件失败：{message}': 'No se pudieron mover los archivos: {message}',
  '文件已搬好，但 app vdf 里的引用没改成功：{message}':
    'Los archivos se movieron, pero no se pudieron actualizar las referencias del vdf de la app: {message}',
  '拒绝访问 scripts 之外的路径：{path}': 'Se rechazó el acceso a una ruta fuera de scripts: {path}',
  '项目文件夹是空的': 'La carpeta del proyecto está vacía',

  // --- sdk.js：depot 增删改 ---
  '找不到 depot 脚本 {file}': 'No se encontró el script del depot {file}',
  '{file} 不存在': '{file} no existe',
  'DepotID 必须是数字': 'El DepotID debe ser un número',
  'app 脚本里找不到 depot 映射行，文件已改名但引用没更新':
    'No se encontró la línea de asignación del depot en el script de la app; el archivo se renombró pero la referencia no se actualizó',
  'Depot {id} 已经在这个 App 里了': 'El depot {id} ya está en esta app',
  '这个 App 已经有 {platform} 的 Depot 了': 'Esta app ya tiene un depot de {platform}',
  '文件已存在：{file}': 'El archivo ya existe: {file}',
  'app 脚本里找不到 Depots 块，已回滚': 'No se encontró el bloque Depots en el script de la app; se revirtió el cambio',
  '找不到 depot {file}': 'No se encontró el depot {file}',
  'app 脚本里找不到这行 depot 映射': 'No se encontró esa línea de asignación del depot en el script de la app',

  // --- sdk.js：App 名校验 / 新建 / 改名 / 删除 ---
  '名字不能为空': 'El nombre no puede estar vacío',
  '名字不能以下划线开头（_ 开头的目录会被扫描跳过）':
    'El nombre no puede empezar con guion bajo (las carpetas que empiezan con _ se omiten al escanear)',
  '名字里不能有 \\ / : * ? " < > | 这几个字符':
    'El nombre no puede contener \\ / : * ? " < > |',
  '名字里不能有控制字符': 'El nombre no puede contener caracteres de control',
  '名字里只能用字母、数字、下划线、点、横线、空格、括号或中文':
    'Usa solo letras, números, guiones bajos, puntos, guiones, espacios, paréntesis o caracteres chinos',
  '名字不合法': 'Nombre no válido',
  '名字太长了（最多 64 字）': 'El nombre es demasiado largo (máximo 64 caracteres)',
  '找不到 {name}': 'No se encontró {name}',
  '重命名失败：{message}': 'Error al cambiar el nombre: {message}',
  'AppID 必须是数字': 'El AppID debe ser un número',
  'DepotID 重复：{id}': 'DepotID duplicado: {id}',
  '同一个 App 里 {platform} 只能有一个 Depot': 'Solo puede haber un depot de {platform} por app',
  '创建失败：{message}': 'Error al crear: {message}',
  '这个 depot 没有设置内容目录': 'Este depot no tiene carpeta de contenido definida',
  '删除脚本目录失败：{message}': 'No se pudo eliminar la carpeta de scripts: {message}',

  // --- sdk.js：构建历史 / 日志 ---
  '…（仅显示最后 {kb} KB）…': '...(solo se muestran los últimos {kb} KB)...',
  '读取日志失败：{message}': 'No se pudo leer el registro: {message}',

  // --- store.js ---
  'DepotID 不能为空': 'El DepotID no puede estar vacío',
  '缺少 App 名或问题内容': 'Falta el nombre de la app o el texto del problema',
  '系统不支持安全存储（safeStorage 不可用），密码不会被保存':
    'Este sistema no admite almacenamiento seguro (safeStorage no está disponible); la contraseña no se guardará',
  '系统不支持安全存储（safeStorage 不可用），密钥不会被保存':
    'Este sistema no admite almacenamiento seguro (safeStorage no está disponible); la clave no se guardará',
  'Web API 密钥应该是 32 位十六进制字符': 'La clave de la Web API debe tener 32 caracteres hexadecimales'
}
