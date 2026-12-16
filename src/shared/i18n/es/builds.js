/**
 * 后台构建面板与 SetAppBuildLive（BuildsDialog.vue / steamapi.js / index.js / store.js）
 */
export default {
  // —— 主进程：SetAppBuildLive ——
  'BuildID 必须是数字': 'El BuildID debe ser un número',
  '分支名不能为空': 'El nombre de la rama no puede estar vacío',
  '上线需要 Steamworks Web API 密钥（发布商密钥）。请先到「设置」里填写。':
    'Para publicar se necesita una clave de la Web API de Steamworks (clave Publisher). Añádela primero en “Configuración”.',
  'Steam 要确认账号的 SteamID，但这台机器上没有读到登录过的 Steam 账号。请先在「设置」里登录一次 Steam。':
    'Steam necesita el SteamID de la cuenta que confirma, pero no se encontró ninguna cuenta de Steam con sesión iniciada en esta máquina. Inicia sesión en Steam una vez desde “Configuración”.',

  // —— store.js ——
  '这个 App 没有可用的 AppID': 'Esta app no tiene un AppID utilizable',
  '上线失败': 'No se pudo publicar la compilación',
  'Build {id} 已上线到 {branch}': 'Se publicó Build {id} en {branch}',

  // —— BuildsDialog.vue ——
  '生成版本上线': 'Publicar compilaciones',
  '从后台刷新构建和分支': 'Actualizar compilaciones y ramas desde el backend',
  '需要 Steamworks Web API 密钥': 'Se necesita una clave de la Web API de Steamworks',
  '查看生成版本并上线需要 Publisher 级别的 Web API 密钥；先到设置里填上。':
    'Para ver compilaciones y publicarlas se necesita una clave de la Web API de nivel Publisher; añádela primero en Configuración.',
  '正在读取生成版本…': 'Leyendo compilaciones...',
  '当前密钥读不到构建历史': 'Esta clave no puede leer el historial de compilaciones',
  '检查密钥权限，或在后台网页查看构建。':
    'Revisa los permisos de la clave o consulta las compilaciones en la web de Steamworks.',
  '后台还没有构建记录': 'Aún no hay compilaciones en el backend',
  '这个 build 当前已上线到该分支': 'Esta compilación ya está publicada en esta rama',
  '上线': 'Publicar',
  '去设置': 'Ir a Configuración',
  '最新': 'Más reciente',
  '确认后这里会自动更新；也可以先关掉，稍后再看':
    'Se actualizará automáticamente cuando se confirme; también puedes cerrar y mirar más tarde',
  '把 Build {id} 上线到': 'Publicar Build {id} en',
  '已上线': 'Ya publicada',
  '这个 build 已经上线到该分支': 'Esta compilación ya está publicada en esa rama',
  '提交中…': 'Enviando...',
  '共 {n} 条构建记录': '{n} registro de compilación en total|{n} registros de compilación en total',
  '等了很久还没确认 —— 手机确认后点「刷新」':
    'Aún no se confirma: apruébalo en el teléfono y pulsa “Actualizar”',
  '已发送手机确认，请用 {account} 的 Steam 手机 App 确认':
    'Confirmación enviada; apruébala en la app móvil de Steam de {account}',
  '已发送手机确认，请在 Steam 手机 App 里确认':
    'Confirmación enviada; apruébala en la app móvil de Steam',

  // —— 入口（BranchPanel） ——
  '查看生成版本并上线 / 回滚': 'Ver compilaciones; publicar o revertir'
}
