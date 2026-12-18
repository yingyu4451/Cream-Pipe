/**
 * 工作台面板：BranchPanel / ConsoleLog / NewDepotSlideover / AppHeader
 */
export default {
  // —— BranchPanel：标题 / 分支 pill ——
  '从后台刷新分支（Web API GetAppBetas）': 'Actualizar las ramas desde el backend (Web API GetAppBetas)',
  'default 无效，Steam 会改为空': 'default no es válido; Steam lo convierte en vacío',
  '分支设为 default 无效：Steam 会把它当作空，不自动发布到任何分支':
    'Establecer la rama como default no es válido: Steam la trata como vacía y no publica automáticamente en ninguna rama',

  // —— BranchPanel：分支按钮 / 新建 / 管理 ——
  '分支': 'Ramas',
  '后台 BuildID {id}{desc}': 'BuildID del backend {id}{desc}',
  '后台分支（Web API）': 'Rama del backend (Web API)',
  '本机记下的分支': 'Rama guardada localmente',
  '清空分支：构建只生成，不自动设到任何分支（上传后可在「生成版本上线」面板上线）':
    'Sin rama: la compilación solo se genera y no se asigna automáticamente a ninguna rama (después de subir, puedes publicarla en el panel “Publicar compilaciones”)',
  '不设分支': 'Sin rama',
  '管理本机记录的分支；后台分支只读': 'Administra las ramas guardadas localmente; las del backend son de solo lectura',
  '管理分支': 'Administrar ramas',
  '分支已切换到 "{branch}"': 'Rama cambiada a “{branch}”',
  '已清空分支：构建只生成，不自动设到任何分支':
    'Rama borrada: la compilación solo se genera y no se asigna automáticamente a ninguna rama',

  // —— ConsoleLog：标题栏 ——
  '构建输出': 'Salida de compilación',
  '退出码 {code}': 'Código de salida {code}',
  '{n} 行': '{n} línea|{n} líneas',
  '打开后 steamcmd 会逐个文件打印，日志会长很多 —— 排查「到底传了哪些文件」时才需要':
    'Al activarlo, steamcmd imprime cada archivo y el registro se vuelve mucho más largo; solo hace falta para averiguar qué archivos se subieron realmente',
  '详细日志': 'Registro detallado',
  '自动滚动': 'Desplazamiento automático',
  '复制': 'Copiar',
  '清空': 'Vaciar',
  '中止': 'Detener',

  // —— ConsoleLog：需要输入 / 上传成功 ——
  '等你在手机上点确认…（盾牌图标 → 确认登录）':
    'Esperando que confirmes en el teléfono... (icono del escudo → Confirmar inicio de sesión)',
  '输入后回车': 'Escribe y pulsa Enter',
  '提交': 'Enviar',
  'Steam 要 Steam Guard 验证码 —— 手机 Steam App 的「Steam 令牌」页或邮件里的那串码':
    'Steam pide un código de Steam Guard: el código que aparece en la página “Steam Guard” de la app móvil de Steam o en el correo',
  '验证码': 'Código',
  '带验证码重试': 'Reintentar con código',
  '上传成功，已自动上线到「{branch}」分支（BuildID {id}）。':
    'Subida completada: la compilación se publicó automáticamente en la rama “{branch}” (BuildID {id}).',
  '上传成功，但未设置上线分支（BuildID {id}）。':
    'Subida completada, pero no se configuró ninguna rama de publicación (BuildID {id}).',
  '上传成功，但「{branch}」分支尚未指向这次构建（BuildID {id}）。':
    'Subida completada, pero la rama “{branch}” aún no apunta a esta compilación (BuildID {id}).',
  '知道了': 'Entendido',

  // —— NewDepotSlideover：头部 / 后台读取 ——
  '新建 Depot': 'Nuevo depot',
  '只在本地记录，不会写进 vdf': 'Solo se guarda localmente; no se escribe en el vdf',
  '用 steamcmd + 已保存的 Steam 账号读后台这个 App 的 Depot 列表':
    'Leer la lista de depots de esta app desde el backend con steamcmd y la cuenta de Steam guardada',
  '读后台': 'Leer backend',

  // —— NewDepotSlideover：字段 ——
  'Depot 名称': 'Nombre del depot',
  '例如 MyGame Content': 'Por ejemplo, MyGame Content',
  '例如 1234561': 'Por ejemplo, 1234561',
  '后台新建时如果留空，Steam 会自动分配一个':
    'Si lo dejas vacío al crearlo en el backend, Steam asigna uno automáticamente',
  '操作系统': 'Sistema operativo',
  '架构': 'Arquitectura',
  '本地 · SteamPipe': 'Local · SteamPipe',
  'vdf 里真正生效的部分': 'La parte que realmente se aplica en el vdf',
  '这个 App 已经有 {platform} 的 Depot（{id}）。':
    'Esta app ya tiene un depot para {platform} ({id}).',
  '确实要再加一个同平台的': 'Sí, añadir otro depot para la misma plataforma',

  // —— NewDepotSlideover：会写出什么 / 底部按钮 ——
  '会写出什么': 'Qué se escribirá',
  '＋ 脚本': '+ Script',
  '＋ 目录': '+ Carpeta',
  '（未填）': '(sin definir)',
  '创建 Depot': 'Crear depot',

  // —— AppHeader：状态 pill / 基本信息 ——
  '读取失败': 'Error al cargar',
  'AppID 冲突': 'Conflicto de AppID',
  '{n} 项待处理': '{n} elemento requiere atención|{n} elementos requieren atención',
  '改 AppID / 描述 / 项目文件夹 / 构建缓存目录':
    'Cambiar AppID / descripción / carpeta del proyecto / carpeta de caché de compilación',
  '编辑': 'Editar',
  '{n} 个 Depot': '{n} depot|{n} depots',
  '构建脚本': 'Script de compilación',

  // —— AppHeader：AppID 冲突块 ——
  '同时被这些本地 App 使用：': 'también lo usan estas apps locales:',
  '。': '.',
  '给其中一个跑构建，内容会传到': 'Si compilas una de ellas, el contenido se sube a ',
  '同一个 Steam App': 'la misma app de Steam',
  ' 上。请到 Steamworks 后台核对各自的 AppID —— 本地读不到，只有后台有。':
    '. Revisa el AppID de cada una en el backend de Steamworks: no se puede leer localmente, solo está en el backend.',

  // —— AppHeader：待处理清单 ——
  '待处理': 'Requiere atención',
  '{n} 项': '{n} elemento|{n} elementos',
  '另有 {n} 项已忽略（在「编辑」里恢复）':
    'Hay {n} más ignorado (restáuralo en “Editar”)|Hay {n} más ignorados (restáuralos en “Editar”)',
  '只这一次不提示 —— 重开应用会回来': 'Omitir solo esta vez: volverá cuando reinicies la aplicación',
  '写进设置，以后都不再提示（原文完全一样才算同一条，路径变了会重新报）。想恢复去「编辑」里':
    'Se guarda en la configuración y no vuelve a mostrarse (solo cuenta como el mismo elemento si el texto original es idéntico; si cambia la ruta, se vuelve a avisar). Para restaurarlo, ve a “Editar”',
  '读取 App 失败': 'Error al cargar la app'
}
