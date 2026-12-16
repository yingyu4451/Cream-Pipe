/**
 * 小的确认/管理弹窗：BranchManageDialog / DeleteAppDialog / ClearAchievementsDialog /
 * ForgetDialog / AdoptOrphansDialog
 *
 * 「再点一次确认」的文案保留警示语气，别写成普通确认。
 */
export default {
  // —— BranchManageDialog：后台 / 本机分支状态 ——
  '管理分支': 'Administrar ramas',
  '当前分支': 'Rama actual',
  '后台': 'Backend',
  '仅本机': 'Solo local',
  '本机记录': 'Registro local',
  '后台 BuildID {id}': 'BuildID del backend {id}',

  // —— BranchManageDialog：增删与报错 ——
  '新分支名': 'Nombre de la nueva rama',
  'default 不能作为分支': 'default no se puede usar como rama',
  '分支名，例如 qa / internal': 'Nombre de la rama, por ejemplo qa / internal',
  '添加': 'Añadir',
  '删除': 'Eliminar',
  '先切走当前分支，再删这条本机记录': 'Cambia primero de rama antes de eliminar este registro local',
  '只删本机记录，不影响后台': 'Solo elimina el registro local; el backend no se ve afectado',
  '这个分支已经在列表里了': 'Esa rama ya está en la lista',
  '还没有记录过分支': 'Aún no hay ramas registradas',
  '设置还没加载好，稍后再试': 'La configuración aún está cargando; inténtalo de nuevo en un momento',
  '保存失败': 'Error al guardar',
  '保存失败：{error}': 'Error al guardar: {error}',
  '只管理本机记录；后台分支由 Steamworks 决定':
    'Solo administra los registros locales; las ramas del backend las controla Steamworks',

  // —— DeleteAppDialog ——
  '删除 App「{name}」': 'Eliminar la app “{name}”',
  '不可撤销。Steam 上已传的构建不受影响。':
    'No se puede deshacer. Las compilaciones ya subidas a Steam no se ven afectadas.',
  '正在统计要删的东西…': 'Calculando qué se eliminará...',
  '一定会删': 'Se elimina siempre',
  '构建脚本目录': 'Carpeta de scripts de compilación',
  '{n} 个文件 · {size}': '{n} archivo · {size}|{n} archivos · {size}',
  '{n} 个 · {size}': '{n} archivo · {size}|{n} archivos · {size}',
  '包含 app_{id}.vdf 和所有 depot 脚本。以后再想要这个版本，得重新建一遍。':
    'Incluye app_{id}.vdf y todos los scripts de depot. Si más adelante vuelves a necesitar esta app, tendrás que crearla de nuevo.',
  '可选': 'Opcional',
  '内容目录': 'Carpeta de contenido',
  '同时删除下面的内容目录': 'Eliminar también las carpetas de contenido siguientes',
  '（游戏构建产物，删了要重新打包，确认不需要了再勾）':
    '(salida de compilación del juego; si la eliminas tendrás que volver a empaquetar, así que márcala solo si estás seguro)',
  '不存在': 'No existe',
  '不在设置里的 buildsRoot 之内，为安全起见不会删':
    'Está fuera de buildsRoot, definido en la configuración; por seguridad no se eliminará',
  '跳过（不在 buildsRoot 内）': 'Omitida (fuera de buildsRoot)',
  '没有可删的内容目录，所以这次只会删脚本。':
    'No hay carpetas de contenido que se puedan eliminar, así que solo se eliminarán los scripts.',
  'Steam 后台的 App / Depot 不受影响': 'Las apps y los depots del backend de Steam no se ven afectados',
  '取消': 'Cancelar',
  '删除中…': 'Eliminando...',
  '确认删除（{n}）': 'Confirmar eliminación ({n})',

  // —— ClearAchievementsDialog ——
  '清空成就': 'Restablecer logros',
  '让本机 Steam 客户端执行 reset_all_stats，把当前登录账号在这个 App 下的成就和统计一起重置。':
    'Ejecuta reset_all_stats en el cliente de Steam local para restablecer, en esta app, los logros y las estadísticas de la cuenta que tiene la sesión iniciada.',
  '不联网，也不需要 Web API 密钥。': 'No necesita conexión a Internet ni clave de la Web API.',
  '已清空 {name} 的 Steam 成就': 'Se restablecieron los logros de Steam de {name}',
  '清的是本机 Steam 客户端当前登录的账号。Steam 里的显示可能慢一步 —— 重启游戏或等一会儿再看。':
    'Solo se restablecen los de la cuenta que tiene la sesión iniciada en el cliente de Steam local. Steam puede tardar un poco en reflejarlo: reinicia el juego o vuelve a mirar en un rato.',
  /* 这句中间夹着 <strong>，拆成三段翻：中文原文拼起来和原来一字不差 */
  '清的是': 'Se restablecen los logros de ',
  '本机 Steam 客户端当前登录的账号': 'la cuenta que tiene la sesión iniciada en el cliente de Steam local',
  '的成就。': '.',
  '工具不需要密码，也不会上传任何东西。': 'La herramienta no necesita contraseña y no sube nada.',
  '再点一次下面那个红色按钮才会真的清空。关掉窗口就取消。':
    'Haz clic otra vez en el botón rojo de abajo para restablecerlos de verdad. Si cierras la ventana, se cancela.',
  '正在调用 Steam 控制台… 期间会短暂把 Steam 切到前台，清完自动切回来。':
    'Llamando a la consola de Steam... Steam pasará brevemente al primer plano y volverá a su sitio al terminar.',
  '如果 Steam 弹出了别的窗口，可能会失败，重试一次即可。':
    'Si Steam abre otra ventana, puede fallar; basta con reintentar una vez.',
  '重试': 'Reintentar',
  '确认清空（{n}）': 'Confirmar restablecimiento ({n})',
  '清空全部成就': 'Restablecer todos los logros',

  // —— ForgetDialog ——
  '删除登录凭证': 'Eliminar credenciales de inicio de sesión',
  '删除这台机器上保存的 Steam 登录凭证，之后构建需要重新登录。':
    'Elimina las credenciales de inicio de sesión de Steam guardadas en esta máquina; la próxima compilación tendrá que iniciar sesión de nuevo.',
  '会处理这些：': 'Se gestionarán estos elementos:',
  '正在检查…': 'Comprobando...',
  '再点一次下面那个红色按钮才会真的删除。关掉窗口就取消。':
    'Haz clic otra vez en el botón rojo de abajo para eliminar de verdad. Si cierras la ventana, se cancela.',
  '已删除 {n} 项登录信息': 'Se eliminó {n} elemento de inicio de sesión|Se eliminaron {n} elementos de inicio de sesión',

  // —— AdoptOrphansDialog ——
  '把游离的 vdf 收进一个 App': 'Mover archivos vdf huérfanos a una app',
  'App 名字（新文件夹的名字）': 'Nombre de la app (nombre de la nueva carpeta)',
  '例如 MyGame': 'Por ejemplo, MyGame',
  '会被搬走的文件': 'Archivos que se moverán',
  '只搬文件，不动磁盘上的游戏内容': 'Solo se mueven archivos; el contenido del juego en el disco no se toca',
  '搬运中…': 'Moviendo...',
  '收拢': 'Mover',

  // —— 通用：空白处双击关闭 ——
  '再点一次空白处关闭窗口': 'Haz clic otra vez en el área vacía para cerrar la ventana'
}
