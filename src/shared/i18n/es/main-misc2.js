/** 主进程其余工具层：src/main/{forget,localserver,runner,scripts}.js */
export default {
  // —— 清单项之间的顿号；主进程没有 listSeparator，只能用 t('、') ——
  '、': ', ',

  // --- forget.js：清单（describeLogin）---
  'steamcmd 缓存的登录令牌': 'Token de inicio de sesión en caché de steamcmd',
  '有（下次构建可以免密）': 'Sí (la próxima compilación no pedirá contraseña)',
  '没有': 'No',
  'steamcmd 记住的账号名': 'Nombre de cuenta que recuerda steamcmd',
  'steamcmd 的用户档案': 'Perfiles de usuario de steamcmd',
  '本机保存的密码': 'Contraseña guardada en esta máquina',
  '已加密存盘': 'Guardada cifrada',
  '构建日志里的账号名': 'Nombre de cuenta en el registro de compilación',

  // --- forget.js：清理结果 ---
  '花括号不配平，没敢写回去': 'Las llaves no están balanceadas; no se escribió el archivo',
  'steamcmd 的登录令牌和账号名': 'Token de inicio de sesión y nombre de cuenta de steamcmd',
  'config.vdf 没清掉：{message}': 'No se pudo limpiar config.vdf: {message}',
  '用户档案没删掉：{message}': 'No se pudieron eliminar los perfiles de usuario: {message}',
  '设置里记住的账号名': 'Nombre de cuenta recordado en Configuración',
  '本地凭据没清掉：{message}': 'No se pudieron eliminar las credenciales locales: {message}',
  '构建日志里的账号名没清掉 —— steamcmd 正占着这个日志文件。把它的控制台窗口关掉再点一次「删除登录凭证」就行。（{reason}）':
    'No se pudo borrar el nombre de cuenta del registro de compilación: steamcmd está usando el archivo. Cierra su ventana de consola y pulsa de nuevo “Eliminar credenciales de inicio de sesión”. ({reason})',

  // --- localserver.js：本地内容服务器状态与报错 ---
  '进程': 'Proceso',
  '找不到 {path} —— 先在「构建目录」里跑一次带本地服务器的构建。':
    'No se encontró {path}: ejecuta primero una compilación con el servidor de contenido local desde “Carpeta de compilación”.',
  '端口 {port} 已经被占用：{holder}。': 'El puerto {port} ya está en uso: {holder}.',
  '端口 {port} 已经被占用。': 'El puerto {port} ya está en uso.',
  'Steam 客户端默认只连 80 端口，所以要么把占用它的程序关掉，要么换个端口（换端口后客户端那边多半连不上）。':
    'El cliente de Steam solo se conecta al puerto 80 por defecto, así que cierra el programa que lo ocupa o elige otro puerto (probablemente el cliente no se conecte con otro puerto).',
  '换一个端口再试。': 'Prueba con otro puerto.',
  '没有权限监听 {port} 端口 —— 1024 以下的端口要管理员身份运行。':
    'No hay permisos para escuchar en el puerto {port}: los puertos menores que 1024 requieren ejecutar como administrador.',
  '监听 {port} 端口失败：{message}': 'No se pudo escuchar en el puerto {port}: {message}',
  '服务器起来了但 http://127.0.0.1:{port}/ 没有应答，已经停掉。':
    'El servidor se inició, pero http://127.0.0.1:{port}/ no respondió y se detuvo.',
  '找不到 Steam 安装目录（注册表里没有）': 'No se encontró la carpeta de instalación de Steam (no está en el registro)',
  '写入失败：{message}': 'Error de escritura: {message}',

  // --- runner.js：跑脚本 / 交互提示 ---
  '该任务没有可写入的 stdin': 'Esta tarea no tiene stdin en el que se pueda escribir',
  '任务不存在或已结束': 'La tarea no existe o ya finalizó',
  '脚本不存在：{path}': 'El script no existe: {path}',
  'Steam 要你在手机上确认 —— 打开 Steam App，点「确认登录」。这边会自己继续':
    'Steam necesita que confirmes en el teléfono: abre la app de Steam y pulsa “Confirmar inicio de sesión”. Esta parte continuará sola',
  '无法启动 {exe}：{message}': 'No se pudo iniciar {exe}: {message}',

  // --- scripts.js：自带构建脚本的安装 / 修复 ---
  '没有 ContentBuilder 目录 —— 先在设置里选对 SDK 路径':
    'No hay carpeta ContentBuilder: elige primero la ruta correcta del SDK en Configuración',
  'ContentBuilder 目录不存在：{path}': 'La carpeta ContentBuilder no existe: {path}',
  '这个安装包里没找到自带的构建脚本（resources\\scripts），装包不完整':
    'No se encontraron los scripts de compilación incluidos (resources\\scripts) en este paquete de instalación; el paquete está incompleto',
  '自带脚本缺失：{path}': 'Falta un script incluido: {path}',
  '写不进 {dir}（{files}）：{reason} —— 这个目录可能被占用或没有写权限':
    'No se puede escribir en {dir} ({files}): {reason}; puede que la carpeta esté en uso o sin permisos de escritura',
  '安装包里没找到自带的构建脚本': 'No se encontraron los scripts de compilación incluidos en el paquete de instalación',

  // —— 构建时 Steam Guard 通知 / steamcmd 解析 ——
  'Steam 要 Steam Guard 验证码 —— 构建过程中没法中途补码，本次会失败；结束后在下面输入验证码重试':
    'Steam pide un código de Steam Guard: no se puede introducir a mitad de la compilación, así que esta vez fallará; cuando termine, escribe el código abajo para reintentar',
  'steamcmd 读到了 AppID {id} 的信息，但输出里没有 depots 数据（可能输出不完整）。':
    'steamcmd leyó la información del AppID {id}, pero la salida no contiene datos de depots (puede estar incompleta).',
  'steamcmd 没读到平台信息': 'steamcmd no leyó información de plataforma'
}
