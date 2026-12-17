/**
 * 设置与日志：SettingsView.vue / HistoryView.vue / LoginConsole.vue
 * 用法见 src/shared/i18n/core.js 顶部。键一律加引号。
 */
export default {
  // —— 界面语言（切换语言的地方本身当然也得能翻）——
  '界面语言': 'Idioma de la interfaz',
  '跟随系统': 'Seguir el sistema',
  '跟随系统 → {name}': 'Según el sistema → {name}',

  // —— 设置页：页面骨架 ——
  'SDK 路径': 'Ruta del SDK',
  '项目文件夹默认创建位置': 'Ubicación predeterminada de la carpeta del proyecto',
  '默认项目文件夹不能为空': 'La carpeta del proyecto predeterminada no puede estar vacía',
  '默认项目文件夹已保存': 'Carpeta del proyecto predeterminada guardada',
  '选择…': 'Elegir...',
  '保存': 'Guardar',

  // —— 设置页：SDK 路径 ——
  '打开 Steamworks 官方下载页。要登录有该 App 权限的 Steamworks 账号，没有匿名直链':
    'Abre la página de descarga oficial de Steamworks. Debes iniciar sesión con una cuenta de Steamworks que tenga acceso a esta app; no hay enlace directo anónimo',
  '下载 Steamworks SDK': 'Descargar el SDK de Steamworks',
  '在资源管理器里打开构建目录：{path}': 'Abrir la carpeta de compilación en el Explorador de archivos: {path}',
  '还没检测到构建目录，先把上面的 SDK 路径指到解压后的 SteamSDK':
    'Aún no se detecta la carpeta de compilación; primero indica arriba la ruta del SDK al SteamSDK descomprimido',
  '构建目录': 'Carpeta de compilación',
  '还没装 SDK —— 下完解压到任意目录，再把上面的路径指过去':
    'El SDK aún no está instalado: descárgalo, descomprímelo en cualquier carpeta y luego indica arriba esa ruta',
  'SDK 根目录': 'Raíz del SDK',
  'scripts 目录': 'Carpeta scripts',
  'output 目录': 'Carpeta output',
  '把工具自带的 build.ps1 / check.ps1 写进 SDK 的 tools\\ContentBuilder（内容一样的不重写）':
    'Escribe build.ps1 / check.ps1 incluidos con la herramienta en tools\\ContentBuilder del SDK (los que ya tienen el mismo contenido no se reescriben)',
  '写入中…': 'Escribiendo...',
  '安装/修复脚本': 'Instalar/reparar scripts',
  '这个安装包不完整（缺自带的 {files}）—— 重新装一次工具':
    'Este paquete de instalación está incompleto (faltan {files} incluidos); vuelve a instalar la herramienta',
  '{files} 没写进去': 'No se escribieron {files}',
  '脚本和工具自带的版本不一致': 'Los scripts no coinciden con la versión incluida en la herramienta',
  '写入失败': 'Error de escritura',
  '已写入 {n} 个脚本': 'Se escribió {n} script|Se escribieron {n} scripts',
  '脚本已是最新': 'Los scripts están actualizados',
  '路径已保存，检查已刷新': 'Ruta guardada; comprobación actualizada',
  '打不开构建目录': 'No se pudo abrir la carpeta de compilación',

  // —— 设置页：登录凭据 ——
  '登录凭据': 'Credenciales de inicio de sesión',
  '已保存': 'Guardado',
  '未保存': 'Sin guardar',
  '系统不支持加密存储': 'Este sistema no admite almacenamiento cifrado',
  'Steam 账号名（不是邮箱）': 'Nombre de la cuenta de Steam (no es un correo electrónico)',
  'Steam 密码': 'Contraseña de Steam',
  'Steam Guard 验证码': 'Código de Steam Guard',
  '例如 K4F2B': 'Por ejemplo, K4F2B',
  '等你在手机上点确认 —— 打开 Steam App，点「确认登录」':
    'Esperando que confirmes en el teléfono: abre la app de Steam y pulsa “Confirmar inicio de sesión”',
  '正在用 steamcmd 登录，第一次要十几秒…':
    'Iniciando sesión con steamcmd; la primera vez tarda unos quince segundos...',
  '登录验证通过，账号和密码已保存': 'Inicio de sesión verificado; cuenta y contraseña guardadas',
  'Steam 说密码不对（Invalid Password）——账号名不是邮箱，检查一下大小写':
    'Steam rechazó la contraseña (Invalid Password): el nombre de cuenta no es un correo; revisa las mayúsculas y minúsculas',
  'Steam 要一个 Steam Guard 验证码，填到上面后再点一次「登录 Steam」':
    'Steam pide un código de Steam Guard; escríbelo arriba y vuelve a pulsar “Iniciar sesión en Steam”',
  '等手机确认超时了 —— 在 Steam App 右下角盾牌里点「确认登录」后再试':
    'Se agotó el tiempo de espera de la confirmación en el teléfono: pulsa “Confirmar inicio de sesión” en el escudo de la esquina inferior derecha de la app de Steam y vuelve a intentarlo',
  'Steam 暂时限制了登录尝试（Rate Limit），等几分钟再试':
    'Steam limitó temporalmente los intentos de inicio de sesión (Rate Limit); espera unos minutos y vuelve a intentarlo',
  '找不到 steamcmd.exe —— 先在上面把 SDK 路径配对':
    'No se encontró steamcmd.exe: corrige primero la ruta del SDK arriba',
  '先填 Steam 账号名': 'Escribe primero el nombre de la cuenta de Steam',
  '先填 Steam 密码': 'Escribe primero la contraseña de Steam',
  '密码没存上': 'No se pudo guardar la contraseña',
  '登录没成功，也没认出具体原因': 'No se pudo iniciar sesión y no se reconoció el motivo',
  '打开系统命令行窗口，自己用 steamcmd 登录（内置窗口打不开时用这个）':
    'Abrir una ventana de línea de comandos del sistema e iniciar sesión con steamcmd manualmente (útil si la ventana integrada no abre)',
  '打开 steamcmd': 'Abrir steamcmd',
  '删除登录凭证': "Eliminar credenciales",
  '正在登录…': 'Iniciando sesión...',
  '登录 Steam': "Iniciar sesión",

  // —— 设置页：Web API 密钥 ——
  'Steamworks Web API 密钥': 'Clave de la Web API de Steamworks',
  '已保存 ····{tail}': 'Guardada ····{tail}',
  '32 位十六进制 Publisher 密钥': 'Clave Publisher hexadecimal de 32 caracteres',
  '加密保存': 'Guardar cifrada',
  '清除': 'Borrar',
  '测试中…': 'Probando...',
  '测试密钥': 'Probar clave',
  '获取密钥': 'Obtener clave',
  '密钥已用 DPAPI 加密保存': 'Clave cifrada con DPAPI y guardada',
  '已清除密钥': 'Clave borrada',
  '密钥无效或权限不够（需要 Publisher 级别）':
    'La clave no es válida o no tiene permisos (se requiere nivel Publisher)',
  "本地密钥": "Clave local",
  "服务器中转": "Servidor intermedio",
  "服务器地址": "Dirección del servidor",
  "服务器访问密钥": "Clave de acceso al servidor",
  "已保存，留空则不修改": "Guardado — déjalo vacío para no cambiarlo",
  "测试连接": "Probar conexión",
  "打开服务器管理页": "Abrir página de administración del servidor",
  "服务器配置已保存": "Configuración del servidor guardada",
  "已清除服务器配置": "Configuración del servidor borrada",
  "服务器地址格式不正确": "La dirección del servidor no es válida",
  "请输入服务器访问密钥": "Introduce la clave de acceso al servidor",
  "还没有配置 Web API 中转服务器": "El servidor intermedio de Web API no está configurado",
  "连接 Web API 中转服务器失败：{message}": "No se pudo conectar al servidor intermedio de Web API: {message}",
  "中转服务器拒绝访问：服务器访问密钥无效或已失效": "El servidor intermedio denegó el acceso: la clave de acceso no es válida o ha caducado",
  "中转服务器还没有配置 Steamworks Web API 密钥": "El servidor intermedio no tiene configurada una clave de Steamworks Web API",
  '密钥可用，能看到 {n} 个 App': 'La clave funciona; se ve {n} app|La clave funciona; se ven {n} apps',

  // —— 设置页：界面缩放 ——
  '界面缩放': 'Zoom de la interfaz',
  '缩小 5%': 'Reducir 5 %',
  '界面缩放百分比': 'Porcentaje de zoom de la interfaz',
  '放大 5%': 'Aumentar 5 %',

  // —— 设置页：关于与更新 ——
  '关于': 'Acerca de',
  '读取版本中…': 'Leyendo versión...',
  '有新版本 v{version}': 'Nueva versión v{version} disponible',
  '已是最新': 'Al día',
  '检查中…': 'Comprobando...',
  '检查更新': 'Buscar actualizaciones',
  '新版本': 'Nueva versión',
  '（当前 v{current}）': ' (actual v{current})',
  '增量下载': 'Descarga incremental',
  '（全量 {size}）': ' (completa {size})',
  '未知大小': 'Tamaño desconocido',
  '下载新版安装包；装在系统里的版本会走增量下载':
    'Descargar el instalador de la nueva versión; la versión instalada en el sistema usa descarga incremental',
  'GitHub 这次没返回 release 的资产列表（刚发版时偶尔会这样）。过一会儿再点一次「检查更新」就有了，或者点「在 GitHub 上看」手动下载。':
    'Esta vez GitHub no devolvió la lista de archivos de la versión (a veces pasa justo después de publicarla). Espera un poco y pulsa de nuevo “Buscar actualizaciones”, o pulsa “Ver en GitHub” para descargar manualmente.',
  '下载中…': 'Descargando...',
  '下载更新': 'Descargar actualización',
  '没读到安装包': 'No se encontró el instalador',
  '打开下载位置': 'Abrir ubicación de descarga',
  '重启并安装': 'Reiniciar e instalar',
  '在 GitHub 上看': 'Ver en GitHub',
  '这次没读到 release 的安装包列表（刚发版时偶尔会这样）。过一会儿再点「检查更新」，或者点「在 GitHub 上看」手动下载。':
    'Esta vez no se pudo leer la lista de instaladores de la versión (a veces pasa justo después de publicarla). Espera un poco y pulsa “Buscar actualizaciones”, o pulsa “Ver en GitHub” para descargar manualmente.',
  '便携版没有安装目录，也覆盖不了正在运行的自己。':
    'La versión portable no tiene carpeta de instalación y no puede sobrescribirse mientras se ejecuta.',
  '点「打开下载位置」，关掉工具，用新版替换掉你那个 exe 就行。':
    'Pulsa “Abrir ubicación de descarga”, cierra la herramienta y reemplaza tu exe por la versión nueva.',
  '增量包已经下好了（只下了改动的部分）。':
    'El paquete incremental ya se descargó (solo las partes modificadas).',
  '安装包已经下好了。': 'El instalador ya se descargó.',
  '点「重启并安装」会关掉工具、起安装程序。':
    'Al pulsar “Reiniciar e instalar” se cerrará la herramienta y se iniciará el instalador.',
  'SteamPipe 文档': 'Documentación de SteamPipe',
  'Steamworks 构建页': 'Página de compilaciones de Steamworks',
  'GitHub 仓库': 'Repositorio de GitHub',
  '开发者信息': 'Información de los desarrolladores',
  '开源协议': 'Licencia de código abierto',

  // —— 构建历史 ——
  '构建历史': "Historial",
  '下的所有构建日志': '— todos los registros de compilación que contiene',
  '最近': 'Recientes',
  '筛选文件名': 'Filtrar por nombre de archivo',
  '在资源管理器里打开构建文件夹': 'Abrir la carpeta de compilación en el Explorador de archivos',
  '构建文件夹': 'Carpeta de compilación',
  '刷新': 'Actualizar',
  '全部': 'Todos',
  '还没有构建日志': 'Aún no hay registros de compilación',
  '跑一次「检查配置」或「预览上传」，日志会落在 output 目录并出现在这里。':
    'Ejecuta “Comprobar configuración” o una vista previa de subida; los registros se guardarán en la carpeta output y aparecerán aquí.',
  '选一个日志': 'Selecciona un registro',
  '读取失败：{error}': 'Error de lectura: {error}',
  '读取中…': 'Cargando...',
  '选一个日志看内容': 'Selecciona un registro para ver su contenido',
  '左边列表里点一下文件名；这里会显示明文，可以全选复制。':
    'Haz clic en un nombre de archivo de la lista de la izquierda; aquí se mostrará el texto sin formato y podrás seleccionarlo y copiarlo todo.',

  // —— Steam 登录控制台 ——
  'Steam 登录控制台': 'Consola de inicio de sesión de Steam',
  '跑的就是 SDK 里的 steamcmd。已保存账号时会自动发 login 命令，密码 / 验证码在下面输入框回车发送。':
    'Ejecuta el steamcmd del SDK. Si hay una cuenta guardada, envía el comando login automáticamente; escribe la contraseña o el código en el cuadro de abajo y pulsa Enter para enviarlo.',
  '关闭控制台': 'Cerrar consola',
  '未连接': 'Sin conexión',
  '等待输入': 'Esperando entrada',
  '等待手机确认': 'Esperando confirmación en el teléfono',
  '已结束': 'Finalizada',
  'Steam 正在等你手机上点确认': 'Steam está esperando que confirmes en el teléfono',
  '—— 拿出手机打开 Steam App，点右下角盾牌图标里的「确认登录」。':
    '— Saca el teléfono, abre la app de Steam y pulsa “Confirmar inicio de sesión” en el icono del escudo de la esquina inferior derecha.',
  '不用在下面输任何东西，确认完它自己会继续。':
    'No hace falta escribir nada abajo; continuará solo cuando confirmes.',
  '正在启动 steamcmd…': 'Iniciando steamcmd...',
  '输入密码 / 验证码 / steamcmd 命令，回车发送':
    'Escribe la contraseña, el código o un comando de steamcmd y pulsa Enter para enviar',
  '发送': 'Enviar',
  '发送 Ctrl+C 中断当前命令': 'Enviar Ctrl+C para interrumpir el comando actual',
  '内置控制台启动失败': 'No se pudo iniciar la consola integrada',
  '[无法启动内置控制台]': '[No se pudo iniciar la consola integrada]',
  '未知错误': 'Error desconocido',
  '可以退回设置页点「打开 steamcmd」登录。':
    'Puedes volver a Configuración y pulsar “Abrir steamcmd” para iniciar sesión.',
  '[steamcmd 已退出，退出码 {code}]': '[steamcmd finalizó con el código {code}]',
  '控制台已经结束了': 'La consola ya finalizó',

  // —— 更新下载/安装按钮 ——
  '取消下载': 'Cancelar descarga',
  '正在安装…': 'Instalando...',
  '已取消下载': 'Descarga cancelada',
  'steamcmd 登录成功，账号已保存（本次没有校验密码，未保存密码）':
    'Inicio de sesión correcto con steamcmd; la cuenta se guardó, pero esta vez no se verificó ni se guardó la contraseña'
}
