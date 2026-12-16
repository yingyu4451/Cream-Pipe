/** 主进程核心：src/main/index.js、src/main/sdk.js、src/main/store.js */
export default {
  // —— 后台 Depot 读取 ——
  '还没有配置 Steam 账号名（设置 → 账号）': 'Aún no se ha configurado el nombre de la cuenta de Steam (Configuración → Cuenta)',
  '需要 Steam 账号 {account} 的密码才能用 steamcmd 查后台 Depot（设置里没存密码）':
    'Se necesita la contraseña de la cuenta de Steam {account} para consultar los depots del backend con steamcmd (no hay contraseña guardada en Configuración)',
  'steamcmd 查询失败：{message}': 'Error en la consulta con steamcmd: {message}',
  '想在向导里直接读后台 Depot，二选一：\n  • 在「设置」里保存 Steam 账号密码（用上传构建的那个账号），或者\n  • 找管理员要一个 Steamworks Web API 密钥，填在「设置」里。':
    'Para leer los depots del backend directamente en el asistente, elige una de estas opciones:\n  • Guarda la contraseña de la cuenta de Steam (la que usas para subir compilaciones) en “Configuración”, o\n  • Pide a un administrador una clave de la Web API de Steamworks y escríbela en “Configuración”.',
  '这个 App 没有 AppID，没法查后台': 'Esta app no tiene AppID; no se puede consultar el backend',
  '还没有配置 Web API 密钥': 'Aún no se ha configurado una clave de la Web API',

  // —— SDK 路径与构建脚本 ——
  '还没设置 SDK 路径': 'Aún no se ha definido la ruta del SDK',
  'SDK 路径里没有 tools\\ContentBuilder': 'La ruta del SDK no contiene tools\\ContentBuilder',
  '找不到 {label} —— SDK 路径没指向带 tools\\ContentBuilder 的目录：{path}':
    'No se encontró {label}: la ruta del SDK no apunta a una carpeta con tools\\ContentBuilder: {path}',
  '缺少 {label}，工具自带的也没能写进去（{dir}）。到设置里点「安装/修复脚本」重试。':
    'Falta {label} y tampoco se pudo escribir la copia incluida ({dir}). Pulsa “Instalar/reparar scripts” en Configuración para reintentar.',
  '拒绝访问 ContentBuilder 之外的路径：{path}': 'Se rechazó el acceso a una ruta fuera de ContentBuilder: {path}',
  '选择 SteamSDK 根目录': 'Seleccionar la carpeta raíz de SteamSDK',
  '找不到 {path}': 'No se encontró {path}',
  'build.ps1 未找到，请在设置里检查 SDK 路径': 'No se encontró build.ps1; revisa la ruta del SDK en Configuración',

  // —— 本地服务器 / 通知 / 成就 ——
  '服务器没在跑，先点「启动」。': 'El servidor no está en ejecución; pulsa primero “Iniciar”.',
  'http://127.0.0.1:{port}/ 没有应答 —— 端口上可能挂着别的东西。先「停止」再「启动」一次。':
    'http://127.0.0.1:{port}/ no responde: puede haber otra cosa ocupando el puerto. Pulsa “Detener” y luego “Iniciar” una vez más.',
  '系统不支持通知': 'El sistema no admite notificaciones',
  '没选中 App。': 'No hay ninguna app seleccionada.',
  '这个 App 的构建脚本里没有 AppID，清不了成就。':
    'El script de compilación de esta app no tiene AppID; no se pueden restablecer los logros.',
  '清空成就目前只支持 Windows。': 'Restablecer logros solo es compatible con Windows por ahora.',

  // —— 运行与登录 ——
  '查询超时': 'Tiempo de espera agotado',
  '参数不对': 'Parámetros no válidos',
  '检查 {app}': 'Comprobar {app}',
  '检查全部': 'Comprobar todas',
  'check.ps1 启动失败': 'No se pudo iniciar check.ps1',
  '还没填 Steam 账号名（设置 → 登录凭据）—— 上传要用它登录 steamcmd。':
    'Aún no se ha escrito el nombre de la cuenta de Steam (Configuración → Credenciales de inicio de sesión); se necesita para iniciar sesión en steamcmd al subir.',
  '需要 Steam 账号密码：steamcmd 没有缓存凭据。请在下方输入，或先点「登录一次」。':
    'Se necesita la contraseña de la cuenta de Steam: steamcmd no tiene credenciales en caché. Escríbela abajo o pulsa primero “Iniciar sesión una vez”.',
  '本地服务器': 'Servidor local',
  '正式上传': 'Subir',
  '找不到可用的终端程序，请使用内置登录控制台。':
    'No se encontró un programa de terminal disponible; usa la consola de inicio de sesión integrada.',

  // —— 路径与外链 ——
  '路径为空': 'La ruta está vacía',
  '路径不存在：{path}': 'La ruta no existe: {path}',
  '只允许打开 http/https': 'Solo se pueden abrir direcciones http/https',

  // —— 关窗确认 / 更新安装 ——
  '停止任务并退出': 'Detener tareas y salir',
  '还有任务在运行': 'Hay tareas en ejecución',
  '还有构建或检查任务在运行': 'Aún hay una compilación o comprobación en ejecución',
  '现在退出会中止正在运行的任务。': 'Si sales ahora, se detendrá la tarea en ejecución.',
  '还有任务在运行，等它结束或中止后再安装更新':
    'Aún hay una tarea en ejecución; espera a que termine o detenla antes de instalar la actualización'
}
