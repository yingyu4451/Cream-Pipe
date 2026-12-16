/**
 * 主进程检查/登录/落盘相关：preflight.js / login.js / dropzone.js / vdf-edit.js / vdf.js
 */
export default {
  // --- preflight.js：检查文件的问题标题 / 正文 / 建议 ---
  '…还有 {n} 个': '... y {n} más',
  '这个 Depot 没有内容目录': 'Este depot no tiene carpeta de contenido',
  '配置里写的内容目录不存在：{path}': 'La carpeta de contenido indicada en la configuración no existe: {path}',
  '(空)': '(vacío)',
  '把游戏构建输出到这个目录，或者在「编辑」里改成现有目录。没有内容目录就没法检查文件，也没法上传。':
    'Compila el juego en esta carpeta o cámbiala en “Editar” por una que exista. Sin carpeta de contenido no se pueden comprobar archivos ni subir nada.',
  '文件名里有 Windows 不允许的字符': 'Hay nombres de archivo con caracteres que Windows no permite',
  '文件名不能带 < > : " | ? *，Steam 打包会直接失败。改名后重新检查；不想改名就把这些文件加到 Depot 的排除规则里。':
    'Los nombres de archivo no pueden llevar < > : " | ? *; Steam fallará al empaquetar. Renómbralos y vuelve a comprobar, o añádelos a las reglas de exclusión del depot si prefieres no cambiarles el nombre.',
  '文件路径太长（超过 {max} 个字符）': 'Rutas de archivo demasiado largas (más de {max} caracteres)',
  '{n} 字符：{path}': '{n} carácter: {path}|{n} caracteres: {path}',
  '超过 {max} 个字符，玩家在 Windows 上解压会失败。把目录层级缩短一层，或者换个更浅的目录。':
    'Supera los {max} caracteres; los jugadores en Windows no podrán extraerlo. Reduce un nivel en la jerarquía de carpetas o muévelo a una carpeta menos profunda.',
  '单个文件/文件夹名太长（超过 {max} 个字符）': 'Nombre de archivo o carpeta demasiado largo (más de {max} caracteres)',
  '改短这个名字后重新检查。': 'Acorta el nombre y vuelve a comprobar.',
  '有文件只是大小写不同': 'Hay archivos que solo difieren en mayúsculas y minúsculas',
  'Steam 区分大小写，但玩家在 Windows 上下载会撞成同一个文件，只剩一个。删掉或改名其中一个。':
    'Steam distingue mayúsculas y minúsculas, pero en Windows estos archivos chocan y solo queda uno. Elimina o cambia el nombre de uno de ellos.',
  '有快捷方式式的文件（符号链接）': 'Hay archivos tipo acceso directo (enlaces simbólicos)',
  'Steam 上传时不保留符号链接，玩家下载到的可能是坏的或空文件。建议删掉或换成真实文件（macOS .app 里的符号链接属正常结构，已自动忽略）。':
    'Steam no conserva los enlaces simbólicos al subir, así que los jugadores podrían recibir archivos vacíos o dañados. Elimínalos o cámbialos por archivos reales (los enlaces simbólicos dentro de un .app de macOS son una estructura normal y ya se ignoran).',
  '有 macOS 自动生成的垃圾文件': 'macOS dejó archivos basura en la compilación',
  '{n} 个，例如：{list}': '{n} encontrado, por ejemplo: {list}|{n} encontrados, por ejemplo: {list}',
  '像 .DS_Store、._xxx、__MACOSX 这些是 macOS 顺手生成的，不属于游戏文件。在 Depot 的排除规则里加上 .DS_Store / ._* / __MACOSX 就能挡掉。':
    'Archivos como .DS_Store, ._xxx o __MACOSX los crea macOS y no forman parte del juego. Añade .DS_Store / ._* / __MACOSX a las reglas de exclusión del depot para bloquearlos.',
  'macOS 程序包不完整（找不到可执行文件）': 'Paquete de macOS incompleto (no se encontró el ejecutable)',
  '{path}（{n} 个文件，没有 Contents/MacOS 可执行文件）':
    '{path} ({n} archivo, sin ejecutable en Contents/MacOS)|{path} ({n} archivos, sin ejecutable en Contents/MacOS)',
  '确认这两个 .app 是完整的 macOS 程序，或者从 Depot 里去把它们排除掉。':
    'Confirma que estos dos .app son aplicaciones de macOS completas o exclúyelos del depot.',
  'macOS 程序包会按目录结构上传': 'Los paquetes de macOS se suben con su estructura de carpetas',
  '{name}（{n} 个文件{sym}）': '{name} ({n} archivo{sym})|{name} ({n} archivos{sym})',
  '，含 {n} 个符号链接': ', con {n} enlace simbólico|, con {n} enlaces simbólicos',
  'App 的启动方式在 Steamworks 后台的「安装 → 启动选项」里指定（可写 Game.app/Contents/MacOS/Game）；现在的 SteamPipe 直接认 .app 目录，不需要再用 ContentPrep（Valve 已标记为废弃）。':
    'La forma de iniciar la app se define en “Instalación → Opciones de inicio” del backend de Steamworks (puedes escribir Game.app/Contents/MacOS/Game); SteamPipe ya acepta carpetas .app directamente, así que ContentPrep (marcado como obsoleto por Valve) ya no hace falta.',
  '有不会被上传的空目录': 'Hay carpetas vacías que no se subirán',
  '{n} 个：{list}': '{n} encontrada: {list}|{n} encontradas: {list}',
  'Steam 只上传文件，空目录不会出现在玩家那边。这条只是说明，不影响上传，可以忽略。':
    'Steam solo sube archivos, así que las carpetas vacías nunca llegan a los jugadores. Esto es solo informativo y no afecta la subida; puedes ignorarlo.',
  '这个 Depot 的脚本文件不存在': 'El archivo de script de este depot no existe',
  'app 的 vdf 里引用了这个 depot 脚本，但 scripts 目录里没有它。补上脚本，或者从 app vdf 里删掉这一行。':
    'El vdf de la app hace referencia a este script de depot, pero no está en la carpeta scripts. Vuelve a añadir el script o elimina esa línea del vdf de la app.',
  '找不到 Depot {id}': 'No se encontró el depot {id}',
  // 列表分隔符：中文用「、」，英文用逗号
  '、': ', ',

  // --- dropzone.js：拖入 zip / 文件夹 ---
  '根下有 .app bundle': 'Hay un paquete .app en la raíz',
  '有 UnityPlayer 的 .dylib': 'Hay un .dylib de UnityPlayer',
  '有 UnityPlayer.so': 'Hay UnityPlayer.so',
  '有可执行的 {name}': 'Hay un ejecutable {name}',
  '有 UnityPlayer.dll': 'Hay UnityPlayer.dll',
  '有 {name}': 'Hay {name}',
  '有 *_Data 目录': 'Hay una carpeta *_Data',
  'Unity 构建（*_Data 目录）': 'Compilación de Unity (carpeta *_Data)',
  '{n} 个 .app bundle': '{n} paquete .app|{n} paquetes .app',
  '文件夹名里有「{name}」': 'El nombre de la carpeta contiene “{name}”',
  '不支持的压缩格式：{ext}': 'Formato de archivo comprimido no compatible: {ext}',
  'RAR 解压组件不可用': 'El componente de extracción de RAR no está disponible',
  '压缩包里的文件太多，无法导入': 'El archivo comprimido contiene demasiados archivos para importar',
  '解压超时': 'Se agotó el tiempo de extracción',
  '正在解压…': 'Extrayendo...',
  '解压失败': 'Error al extraer',
  '没拿到路径': 'No se recibió la ruta',
  '找不到：{path}': 'No se encontró: {path}',
  '读不了：{message}': 'No se puede leer: {message}',
  '正在统计文件…': 'Contando archivos...',
  '只能拖文件夹或者压缩包': 'Arrastra solo una carpeta o un archivo comprimido',
  '{name} 不是压缩包。拖文件夹，或者支持的压缩包。':
    '{name} no es un archivo comprimido. Arrastra una carpeta o un archivo comprimido compatible.',
  '解压失败：{message}': 'Error al extraer: {message}',
  '没拿到要放进去的项目平台目录 —— 先在界面上选一个项目文件夹':
    'No se recibió la carpeta de plataforma del proyecto de destino; selecciona primero una carpeta del proyecto en la interfaz',
  '系统 + 架构组合出来是 {os}，和选的 {platform} 不一致':
    'La combinación de sistema y arquitectura da {os}, que no coincide con la plataforma {platform} seleccionada',
  '找不到要导入的文件夹：{path}': 'No se encontró la carpeta que se va a importar: {path}',
  '新建 Depot 失败': 'No se pudo crear el depot',
  '更新 Depot 内容目录失败': 'No se pudo actualizar la carpeta de contenido del depot',
  '这个 App 还没有项目文件夹，先在「编辑」里设置再导入':
    'Esta app aún no tiene carpeta del proyecto; defínela en “Editar” antes de importar',
  '项目文件夹是整个磁盘的根目录，拒绝清空：{path}':
    'La carpeta del proyecto es la raíz de toda la unidad; se rechazó vaciarla: {path}',
  '只能导入到项目文件夹下的平台子目录，拒绝清空：{path}':
    'Solo se puede importar en una subcarpeta de plataforma dentro de la carpeta del proyecto; se rechazó vaciar: {path}',
  '不能清空整个磁盘：{path}': 'No se puede vaciar toda la unidad: {path}',
  '不能清空构建根目录：{path}': 'No se puede vaciar la raíz de compilación: {path}',
  '源文件夹包含了目标内容目录，不能先清空再导入：{src} → {dest}':
    'La carpeta de origen contiene la carpeta de contenido de destino; no se puede vaciar antes de importar: {src} → {dest}',
  '要导入的文件夹是空的，没有清空目标目录':
    'La carpeta que se va a importar está vacía; no se vació la carpeta de destino',
  '读不了要导入的文件夹：{message}': 'No se puede leer la carpeta que se va a importar: {message}',
  '目标内容目录不可用：{message}': 'La carpeta de contenido de destino no está disponible: {message}',
  '准备导入暂存目录失败：{message}': 'No se pudo preparar la carpeta temporal de importación: {message}',
  '清空内容目录失败：{message}（可能有文件被占用，关掉占用它的程序再试）':
    'No se pudo vaciar la carpeta de contenido: {message} (puede que un archivo esté en uso; cierra el programa que lo use e inténtalo de nuevo)',
  '复制失败：{message}（旧文件已清空，重新导入一次即可）':
    'Error al copiar: {message} (los archivos antiguos ya se vaciaron; vuelve a importar para terminar)',

  // --- vdf-edit.js：Depot 语言回退值（语言表本身是模块加载时的常量，保持中文） ---
  '所有语言': 'Todos los idiomas',

  // --- vdf-edit.js：架构标签（DEPOT_ARCH 是模块加载时的常量，渲染时 t(x.label) 现翻） ---
  '64 位': '64 bits',
  '32 位': '32 bits'
}
