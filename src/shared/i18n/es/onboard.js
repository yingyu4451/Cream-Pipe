/**
 * 新手引导：OnboardGuide.vue（欢迎 → SDK 路径 → 登录 Steam 账号）
 * 三步引导的标题、状态行、手机确认提示和底部按钮。代码里的 steamcmd / DPAPI / 路径不翻。
 */
export default {
  // —— 步骤名与通用按钮 ——
  '欢迎': 'Bienvenido',
  'SDK 路径': 'Ruta del SDK',
  'SteamSDK 路径': 'Ruta de SteamSDK',
  '登录 Steam 账号': 'Iniciar sesión en Steam',
  '下一步': 'Siguiente',
  '正在验证…': 'Verificando...',
  '验证通过': 'Verificado',
  '完成': 'Finalizar',
  '上一步': 'Atrás',
  '跳过': 'Omitir',
  '跳过教程': 'Omitir tutorial',
  '新手教程': 'Inicio rápido',

  // —— 欢迎页 ——
  '一份 SDK 管所有 App / Depot / 版本，不用给每个版本复制一份 SDK。':
    'Un solo SDK sirve para todas las apps, depots y compilaciones; no hace falta copiar el SDK para cada versión.',
  '告诉它你的': 'Dile dónde está tu ',
  'SteamSDK 在哪': 'SteamSDK',
  '，它就能读到你配好的 App 和 Depot': ' y podrá leer las apps y depots que ya tengas configurados',
  '填一次': 'Escribe una vez tu ',
  'Steam 账号': 'cuenta de Steam',
  '，之后检查配置、空跑、正式上传都在界面里点': ' y luego podrás ejecutar Comprobar configuración, la prueba y la subida real desde la interfaz',
  '一个 App 一个项目文件夹，下面按平台挂 Depot ——': 'Una app, una carpeta del proyecto, con un depot por plataforma:',
  '一次构建全平台一起传': 'una compilación sube todas las plataformas a la vez',

  // —— 第 1 步：SDK 路径 ——
  '重新扫一遍常见位置': 'Volver a escanear las ubicaciones habituales',
  '正在找…': 'Buscando...',
  '重新识别': 'Volver a detectar',
  '自动找到的': 'Encontrado automáticamente',
  '✓ 用的是这个': '✓ Usando esta',
  '有 steamcmd': 'steamcmd disponible',
  '缺 steamcmd': 'falta steamcmd',
  '手动指定': 'Indicar manualmente',
  '选择…': 'Elegir...',
  '打开 Steamworks 官方下载页。要登录有该 App 权限的 Steamworks 账号，没有匿名直链':
    'Abre la página de descarga oficial de Steamworks. Debes iniciar sesión con una cuenta de Steamworks que tenga acceso a esta app; no hay enlace directo anónimo',
  '下载 Steamworks SDK': 'Descargar el SDK de Steamworks',

  // —— 第 2 步：登录 Steam 账号 ——
  '已完成登录': 'Sesión iniciada',
  'steamcmd 里存着这个账号的登录令牌，构建不用再输密码。直接点「完成」就行。':
    'steamcmd ya tiene un token de inicio de sesión para esta cuenta, así que las compilaciones no pedirán la contraseña. Solo pulsa “Finalizar”.',
  '正在看这台机器登录过没有…': 'Comprobando si esta máquina ya tiene una sesión iniciada...',
  'steamcmd 要用它上传构建，也用来读你后台配好的 Depot 列表。':
    'steamcmd usa esta cuenta para subir compilaciones y para leer la lista de depots que tienes configurados en el backend.',
  '不需要 Steamworks 管理员。': 'No necesitas una cuenta de administrador de Steamworks.',
  '账号名（不是邮箱）': 'Nombre de cuenta (no es un correo)',
  '例如 my_steam_login': 'Por ejemplo, my_steam_login',
  '密码': 'Contraseña',
  '留空就先不存': 'Déjala vacía para no guardarla',
  '密码用 Windows DPAPI 加密后存在本机，只有当前 Windows 用户能解 —— 不进命令行参数、不写进任何日志。不存也行，每次构建会问你要。':
    'La contraseña se cifra con Windows DPAPI y se guarda en esta máquina; solo el usuario actual de Windows puede descifrarla. Nunca aparece en argumentos de línea de comandos ni en los registros. Guardarla es opcional: cada compilación te la pedirá.',

  // —— 登录状态行 ——
  '检查失败：{error}': 'Error en la comprobación: {error}',
  '已登录{who} —— steamcmd 记住了，以后构建不用再输密码':
    'Sesión iniciada{who}: steamcmd la recuerda y las compilaciones ya no pedirán la contraseña',
  '已保存密码，构建时会自动填': 'Contraseña guardada; se rellenará automáticamente al compilar',
  '还没检测到登录凭据': 'Aún no se detectan credenciales de inicio de sesión',
  '等你在手机上点确认 —— 打开 Steam App，点「确认登录」':
    'Esperando que confirmes en el teléfono: abre la app de Steam y pulsa “Confirmar inicio de sesión”',
  '正在用你填的账号登录 steamcmd，第一次要十几秒…':
    'Iniciando sesión en steamcmd con la cuenta que escribiste; la primera vez tarda unos quince segundos...',
  '正在验证登录状态…': 'Verificando el estado de la sesión...',
  '等太久了 —— 网络慢，或者手机那边一直没确认。可以点「跳过」，构建时再试':
    'Tardó demasiado: la red va lenta o no se confirmó en el teléfono. Puedes pulsar “Omitir” e intentarlo al compilar',
  '账号密码没问题 —— steamcmd 已经登录并记住了（{account}）':
    'La cuenta y la contraseña son correctas: steamcmd inició sesión y la recordó ({account})',
  'steamcmd 用它以前缓存的令牌登录成功了（{account}）。你这次填的密码没被校验 —— 想真的验一次，先去设置里「删除登录凭证」':
    'steamcmd inició sesión con un token que tenía en caché ({account}). La contraseña que escribiste esta vez no se verificó; si quieres comprobarla de verdad, usa primero “Eliminar credenciales de inicio de sesión” en Configuración',
  'Steam 说密码不对（Invalid Password）。检查一下大小写，账号名不是邮箱':
    'Steam rechazó la contraseña (Invalid Password). Revisa las mayúsculas y minúsculas; el nombre de cuenta no es un correo',
  '一直在等你手机上确认，没等到。手机上打开 Steam App → 右下角盾牌图标里那条「确认登录」，点了它这就能过':
    'Se esperó la confirmación en el teléfono y no llegó. Abre la app de Steam → pulsa la solicitud “Confirmar inicio de sesión” en el icono del escudo de la esquina inferior derecha y esto continuará',
  'Steam 要一个 Steam Guard 验证码（不是手机确认那种）—— 填到下面再点一次「完成」':
    'Steam pide un código de Steam Guard (no la confirmación en el teléfono): escríbelo abajo y pulsa “Finalizar” de nuevo',
  'Steam 暂时限制了登录尝试（Rate Limit）。等几分钟再点一次':
    'Steam limitó temporalmente los intentos de inicio de sesión (Rate Limit). Espera unos minutos y vuelve a intentarlo',
  '找不到 steamcmd.exe —— 回上一步把 SDK 路径配对': 'No se encontró steamcmd.exe: vuelve al paso anterior y corrige la ruta del SDK',
  '账号名是空的': 'El nombre de cuenta está vacío',
  '登录没成功，也没认出具体原因。点「跳过」先继续，构建时能看到 steamcmd 的原始输出':
    'No se pudo iniciar sesión y no se reconoció el motivo. Pulsa “Omitir” para continuar; en la compilación verás la salida original de steamcmd',

  // —— 手机确认（steamcmd 停在等令牌）——
  'Steam 正在等你手机上点确认': 'Steam está esperando que confirmes en el teléfono',
  '拿出手机，打开': 'Saca el teléfono y abre ',
  '点右下角的': 'Pulsa ',
  '盾牌图标': 'el icono del escudo',
  '，里面有一条「确认登录」': ' de la esquina inferior derecha; allí está la solicitud “Confirmar inicio de sesión”',
  '点它。这边会自己继续，': 'Púlsala. Esta parte continuará sola, ',
  '不用在这个窗口里做任何操作': 'no tienes que hacer nada en esta ventana',

  // —— Steam Guard 验证码 ——
  'Steam Guard 验证码': 'Código de Steam Guard',
  '例如 K4F2B': 'Por ejemplo, K4F2B',
  '在手机 Steam App 的「Steam 令牌」页，或者 Steam 发来的邮件里。填好点下面的「完成」。':
    'Lo encontrarás en la página “Steam Guard” de la app móvil de Steam o en el correo que te envíe Steam. Escríbelo y pulsa “Finalizar”.'
}
