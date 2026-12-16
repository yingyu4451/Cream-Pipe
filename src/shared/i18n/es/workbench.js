/**
 * 工作台主界面：WorkbenchView / ActionBar / DepotMatrix / AppCard
 */
export default {
  // --- WorkbenchView：游离 vdf 提示 / 空状态 ---
  'scripts 根目录下有 {n} 个 vdf 没有被任何 App 管着':
    '{n} archivo vdf en la raíz de scripts no pertenece a ninguna app|{n} archivos vdf en la raíz de scripts no pertenecen a ninguna app',
  'app，AppID {id}': 'app, AppID {id}',
  '收进一个 App 文件夹': 'Mover a una carpeta de app',
  '左侧选一个 App': 'Selecciona una app a la izquierda',
  '还没有 App 就点左栏的「＋」加一个；已有的点一下，就能开始检查、空跑或正式上传。':
    'Si aún no tienes apps, haz clic en “＋” en la barra izquierda para añadir una. Si ya tienes, haz clic en una para empezar a comprobar, ejecutar una prueba o subir de verdad.',
  '正在读取 {dir}…': 'Leyendo {dir}...',

  // --- WorkbenchView：数字 ---
  '个文件': 'archivo|archivos',
  '待处理': 'Requiere atención',

  // --- ActionBar：按钮与提示 ---
  'steamcmd + 已保存的 Steam 账号': 'steamcmd + cuenta de Steam guardada',
  '检查配置': 'Comprobar configuración',
  '检查配置：跑 check.ps1，核对 vdf 里的 AppID / DepotID / 内容目录 / 排除规则，以及 depot 脚本之间对不对得上。不看实际文件。':
    'Comprobar configuración: ejecuta check.ps1 para verificar el AppID / DepotID / la carpeta de contenido / las reglas de exclusión del vdf y que los scripts de los depots coincidan entre sí. No revisa los archivos reales.',
  '检查文件': 'Comprobar archivos',
  '检查文件：只检查当前选中的这个 Depot，扫一遍它真正会被上传的文件，找非法字符、超长路径、大小写冲突、符号链接、macOS 的 .app 包。每个 Depot 单独检查、单独记状态。':
    'Comprobar archivos: revisa solo el depot seleccionado y escanea los archivos que realmente se subirán para detectar caracteres no válidos, rutas demasiado largas, conflictos de mayúsculas y minúsculas, enlaces simbólicos y paquetes .app de macOS. Cada depot se comprueba y registra por separado.',
  '预览上传': 'Vista previa de subida',
  '正式上传': 'Subir',
  '再点一次确认上传': 'Haz clic de nuevo para confirmar la subida',
  '在 Steamworks 后台打开这个 App 的生成版本页面':
    'Abrir la página de compilaciones de esta app en el backend de Steamworks',
  '查看生成版本': 'Ver compilaciones',
  '同步后台已经配好的 Depot 列表': 'Sincronizar la lista de depots ya configurados en el backend',
  '清空本机 Steam 账号在这个 App 下的全部成就（Steam 控制台执行，不联网、不需要密钥）':
    'Restablecer todos los logros de la cuenta de Steam local para esta app (se ejecuta en la consola de Steam; sin conexión ni clave)',
  'Steam 账号密码': 'Contraseña de la cuenta de Steam',
  '用这个密码空跑': 'Ejecutar prueba con esta contraseña',
  '用这个密码上传': 'Subir con esta contraseña',
  '同步 Depot': 'Sincronizar depots',
  '同步失败': 'Error de sincronización',
  '改用 steamcmd': 'Usar steamcmd',
  '去设置里填账号密码': 'Añadir credenciales en Configuración',
  '正在读取后台 Depot…（走 steamcmd 时要 10–30 秒）':
    'Leyendo depots del backend... (con steamcmd tarda de 10 a 30 segundos)',
  '后台 {n} 个 Depot': '{n} depot en el backend|{n} depots en el backend',
  '勾选要加进本地的': 'Selecciona los que quieras añadir localmente',
  '全选': 'Seleccionar todos',
  '全不选': 'Quitar selección',
  '平台未知': 'Plataforma desconocida',
  '手动加': 'Añadir manualmente',
  '添加中…': 'Añadiendo...',
  '添加选中的 {n} 个': 'Añadir {n} depot seleccionado|Añadir {n} depots seleccionados',
  '后台还没有 Depot': 'Aún no hay depots en el backend',
  '这个 App 在 Steamworks 后台一个 Depot 都没有，先在后台建一个再回来同步。':
    'Esta app no tiene ningún depot en el backend de Steamworks; crea uno allí primero y luego vuelve a sincronizar.',

  // --- ActionBar：检查文件结果 ---
  '检查文件结果': 'Resultados de Comprobar archivos',
  '{n} 个会拦住上传': '{n} bloqueo de subida|{n} bloqueos de subida',
  '{n} 个警告': '{n} advertencia|{n} advertencias',
  '{n} 条提示': '{n} aviso|{n} avisos',
  '正在扫这个 Depot 的文件…': 'Escaneando los archivos de este depot...',
  '先跑「检查配置」确认 vdf 和内容目录没问题；脚本的完整报错在底部「构建输出」里。':
    'Ejecuta primero “Comprobar configuración” para asegurarte de que el vdf y la carpeta de contenido están bien; el error completo del script aparece abajo, en “Salida de compilación”.',
  '没有发现问题。': 'No se encontraron problemas.',
  '拦住': 'Bloquea',
  '警告': 'Advertencia',
  '提示': 'Aviso',

  // --- DepotMatrix：状态标签与悬停说明 ---
  '脚本缺失': 'Falta el script',
  'DepotID 不一致': 'DepotID no coincide',
  '内容目录不存在': 'Falta la carpeta de contenido',
  '{n} 个可疑文件': '{n} archivo sospechoso|{n} archivos sospechosos',
  '配置通过': 'Configuración correcta',
  'app vdf 引用的 depot 脚本不存在':
    'El script del depot al que hace referencia el vdf de la app no existe',
  '脚本里的 DepotID 与 app vdf 里写的不一致':
    'El DepotID del script no coincide con el del vdf de la app',
  'vdf 里的内容目录不存在：点「创建目录」，或在编辑抽屉里改':
    'La carpeta de contenido del vdf no existe: haz clic en “Crear carpeta” o cámbiala en el panel de edición',
  '内容目录里有 {n} 个可疑文件；跑一次「检查文件」看详情':
    'Hay {n} archivo sospechoso en la carpeta de contenido; ejecuta “Comprobar archivos” para ver los detalles|Hay {n} archivos sospechosos en la carpeta de contenido; ejecuta “Comprobar archivos” para ver los detalles',
  '配置检查通过：脚本存在、DepotID 与文件名一致、内容目录存在、没有可疑文件（来自「检查配置」；实际文件另看「检查文件」）':
    'Comprobación de configuración superada: el script existe, el DepotID coincide con el nombre del archivo, la carpeta de contenido existe y no hay archivos sospechosos (según “Comprobar configuración”; los archivos reales se revisan con “Comprobar archivos”)',
  '文件未检查': 'Archivos sin comprobar',
  '点上方「检查文件」只扫这一个 Depot（{id}）真正会被上传的文件':
    'Haz clic en “Comprobar archivos” arriba para escanear solo los archivos que este depot ({id}) subirá realmente',
  '文件 {n} 个问题': '{n} problema de archivos|{n} problemas de archivos',
  '这个 Depot 扫出 {n} 个会拦住上传的文件问题（非法字符/超长路径/大小写冲突等）；点「检查文件」看详情':
    'Este depot tiene {n} problema de archivos que bloquea la subida (caracteres no válidos, rutas demasiado largas, conflictos de mayúsculas y minúsculas, etc.); haz clic en “Comprobar archivos” para ver los detalles|Este depot tiene {n} problemas de archivos que bloquean la subida (caracteres no válidos, rutas demasiado largas, conflictos de mayúsculas y minúsculas, etc.); haz clic en “Comprobar archivos” para ver los detalles',
  '文件 {n} 个警告': '{n} advertencia de archivos|{n} advertencias de archivos',
  '这个 Depot 扫出 {n} 个警告（符号链接 / macOS 元数据 / .app 包等），点「检查文件」看详情':
    'Este depot tiene {n} advertencia (enlaces simbólicos, metadatos de macOS, paquetes .app, etc.); haz clic en “Comprobar archivos” para ver los detalles|Este depot tiene {n} advertencias (enlaces simbólicos, metadatos de macOS, paquetes .app, etc.); haz clic en “Comprobar archivos” para ver los detalles',
  '文件通过': 'Archivos correctos',
  '最近一次对这个 Depot 的「检查文件」没有发现会拦住上传的问题':
    'La última ejecución de “Comprobar archivos” en este depot no encontró problemas que bloqueen la subida',

  // --- DepotMatrix：卡片 / 体积 / 路径 ---
  '＋ 新建 Depot': '+ Nuevo depot',
  '不上传': 'No se sube',
  '这个 Depot 会随构建上传；点击改为不上传':
    'Este depot se incluye en la subida; haz clic para excluirlo',
  '这个 Depot 不会上传；点击改为上传':
    'Este depot está excluido de la subida; haz clic para incluirlo',
  '切换 {platform} Depot 上传': 'Activar o desactivar la subida del depot de {platform}',
  '创建目录': 'Crear carpeta',
  '用「导入文件」导入这个 Depot 时记录的时间':
    'Fecha registrada al importar este depot con “Importar archivos”',
  '这个 Depot 没有导入记录；显示的是内容目录里最新文件的修改时间':
    'Este depot no tiene registro de importación; se muestra la fecha de modificación del archivo más reciente de la carpeta de contenido',
  '导入时间': 'Importado',
  '存档保护': 'Protección de partidas guardadas',
  '没标任何玩家数据文件': 'No hay archivos de datos del jugador marcados',

  // --- DepotMatrix：可疑文件 / 被排除的文件 / 空状态 ---
  '会被上传的可疑文件': 'Archivos sospechosos que se subirán',
  '这些应该加进 FileExclusion': 'Deberían añadirse a FileExclusion',
  '被 FileExclusion 挡下的文件': 'Archivos excluidos por FileExclusion',
  '… 还有 {n} 个': '... y {n} más',
  '没有文件被排除。': 'No se excluyó ningún archivo.',
  '点击右上角「新建 Depot」': 'Haz clic en “Nuevo depot” arriba a la derecha',
  '也可以将游戏文件夹或游戏压缩包拖进窗口，直接导入 Depot':
    'También puedes arrastrar una carpeta o un archivo comprimido del juego a la ventana para importar un depot directamente',

  // --- DepotMatrix：toast ---
  '创建失败': 'Error al crear',
  '已创建 {path}': 'Se creó {path}',
  '{path} 早就存在': '{path} ya existía',

  // --- AppCard ---
  '拖动调整顺序/分类；点击切换到 {name}':
    'Arrastra para reordenar o reclasificar; haz clic para cambiar a {name}'
}
