/**
 * 渲染层 store：src/renderer/src/store.js 里的提示、状态标签、步骤名
 * 键一律加引号；带 {n} 的用 '|' 分单复数。
 */
export default {
  // —— 顶部引导 / SteamSDK 目录 ——
  '常见位置没找到 SteamSDK —— 手动选一下它所在的文件夹': 'No se encontró SteamSDK en las ubicaciones habituales: elige manualmente la carpeta donde está',
  '先选一个 SteamSDK 目录': 'Elige primero una carpeta de SteamSDK',
  '这个目录里没有 tools\\ContentBuilder —— {dir}': 'Esta carpeta no tiene tools\\ContentBuilder: {dir}',

  // —— 自更新 ——
  '没读到安装包地址，过一会儿再点「检查更新」': 'No se pudo leer la dirección del instalador; vuelve a pulsar “Buscar actualizaciones” en un momento',
  '检查失败': 'Error en la comprobación',
  '刚才那份已经是最新的了': 'La última descarga ya es la más reciente',
  '增量包下好了（v{version}），点「重启并安装」': 'Paquete incremental descargado (v{version}); pulsa “Reiniciar e instalar”',
  '下载好了，点「重启并安装」': 'Descargado; pulsa “Reiniciar e instalar”',
  '下载失败': 'Error de descarga',
  '先点「下载更新」': 'Pulsa primero “Descargar actualización”',
  '安装失败': 'Error de instalación',
  '已经把新版所在的位置打开了 —— 关掉工具，替换掉你那个 exe':
    'Ya se abrió la ubicación de la nueva versión: cierra la herramienta y reemplaza tu exe',
  '登录凭证已删除': 'Credenciales de inicio de sesión eliminadas',

  // —— 构建脚本同步 ——
  '先等这次任务跑完再更新脚本': 'Espera a que termine esta tarea antes de actualizar los scripts',
  '构建脚本写入失败': 'No se pudieron escribir los scripts de compilación',
  '已更新 {n} 个构建脚本': 'Se actualizó {n} script de compilación|Se actualizaron {n} scripts de compilación',
  '构建脚本已是最新': 'Los scripts de compilación están actualizados',

  // —— 提示 / 忽略 ——
  '没记下来': 'No se pudo guardar',
  '永久忽略了，重开也不会再提示': 'Se ignoró para siempre; no volverá a mostrarse al reiniciar',
  '这次先不提示了（重开应用会回来）': 'Omitido por ahora (volverá al reiniciar la aplicación)',
  '恢复提示': 'Restaurar',

  // —— Depot 上传开关 ——
  '切换失败': 'Error al cambiar',
  '这个 Depot 会随构建上传': 'Este depot se sube con la compilación',
  '已关闭这个 Depot 的上传，构建时跳过': 'Se desactivó la subida de este depot; se omitirá al compilar',

  // —— 平台表 / 读后台 ——
  '先把 AppID 填成数字': 'Escribe primero el AppID como número',
  '后台还有 {n} 个 Depot 没有平台行可放：先在平台表里加一行，再读一次。':
    '{n} depot del backend aún necesita una fila de plataforma: añade una fila a la tabla de plataformas y vuelve a leer.|{n} depots del backend aún necesitan una fila de plataforma: añade una fila a la tabla de plataformas y vuelve a leer.',
  '已从后台填入 {n} 个 Depot（{app}）': 'Se rellenó {n} depot desde el backend ({app})|Se rellenaron {n} depots desde el backend ({app})',
  '已从后台填入 {n} 个 Depot': 'Se rellenó {n} depot desde el backend|Se rellenaron {n} depots desde el backend',
  '后台这个 App 下还没有 Depot': 'Esta app aún no tiene depots en el backend',
  '平台行不够用了：先去平台表里加一行，再勾这个后台 Depot。':
    'No quedan filas de plataforma: añade una a la tabla de plataformas y luego marca este depot del backend.',
  '至少要选一个平台': 'Selecciona al menos una plataforma',
  '每个平台的 DepotID 都必须是数字': 'El DepotID de cada plataforma debe ser un número',
  'DepotID 有重复': 'DepotID duplicado',
  'DepotID 必须是数字': 'El DepotID debe ser un número',
  '{platform} 的内容目录不能为空': 'La carpeta de contenido de {platform} no puede estar vacía',
  '内容目录不能为空': 'La carpeta de contenido no puede estar vacía',
  '平台未知': 'Plataforma desconocida',
  '64 位': '64 bits',

  // —— 文件夹 / App ——
  '已创建 {name}（{n} 个 Depot），并建好 {made} 个内容目录':
    'Se creó {name} ({n} depot) y {made} carpeta de contenido|Se creó {name} ({n} depots) y {made} carpetas de contenido',
  '已创建 {name}': 'Se creó {name}',
  '已创建 {name}（{n} 个 Depot）': 'Se creó {name} ({n} depot)|Se creó {name} ({n} depots)',
  '已改名为 {name}': 'Se cambió el nombre a {name}',
  '已删除 {name}{dirs}{skip}': 'Se eliminó {name}{dirs}{skip}',
  '，连同 {n} 个内容目录': ', junto con {n} carpeta de contenido|, junto con {n} carpetas de contenido',
  '（{n} 个目录不在 buildsRoot 内，已跳过）': ' ({n} carpeta fuera de buildsRoot; omitida)| ({n} carpetas fuera de buildsRoot; omitidas)',

  // —— 上传 / 构建结果 ——
  '这次日志里没有 BuildID —— 不是正式上传（Preview / 本地构建都不带 BuildID）':
    'Este registro no tiene BuildID: no fue una subida real (la vista previa y las compilaciones locales no llevan BuildID)',
  '✔ 已上传：BuildID {id}': '✔ Subido: BuildID {id}',
  '已上传 {app}（BuildID {id}）': 'Se subió {app} (BuildID {id})',
  '已上传（BuildID {id}）': 'Subido (BuildID {id})',
  '构建脚本不是最新（{files}），已中止预览上传：点右上角「构建脚本需更新」同步后再试':
    'Los scripts de compilación no están actualizados ({files}); se canceló la vista previa de subida: pulsa “Scripts de compilación desactualizados” arriba a la derecha para sincronizar y vuelve a intentarlo',
  '构建脚本不是最新（{files}），已中止上传：点右上角「构建脚本需更新」同步后再试':
    'Los scripts de compilación no están actualizados ({files}); se canceló la subida: pulsa “Scripts de compilación desactualizados” arriba a la derecha para sincronizar y vuelve a intentarlo',
  '— 进程结束，退出码 {code} —': '— proceso finalizado con código {code} —',
  '构建失败，退出码 {code}': 'Error de compilación, código de salida {code}',
  '构建没能启动': 'No se pudo iniciar la compilación',
  '内容已经进本地服务器了 —— 重启 Steam 就能下到': 'El contenido ya está en el servidor local: reinicia Steam para poder descargarlo',
  '构建成功，但 htdocs 里还是空的': 'La compilación se completó, pero htdocs sigue vacío',

  // —— 系统通知 ——
  '出错了': 'Algo salió mal',
  '检查配置通过': 'Comprobación de configuración superada',
  '内容已送进本地服务器': 'Contenido enviado al servidor local',
  '预览完成': 'Vista previa completada',
  '上传完成': 'Subida completada',
  '全部 App': 'Todas las apps',
  '{who} · 退出码 {code}': '{who} · código de salida {code}',
  '{who} · 结构与排除规则都没问题': '{who} · la estructura y las reglas de exclusión están bien',
  '{who} · 重启 Steam 后就能从本机下到': '{who} · reinicia Steam para descargarlo desde esta máquina',
  '{who} · 空跑成功，没有上传任何东西': '{who} · ejecución de prueba correcta, no se subió nada',
  '{who} · 去 Steamworks 把这次构建上线': '{who} · publica esta compilación en Steamworks',
  '> check.ps1（所有 App）': '> check.ps1 (todas las apps)',
  '(全部)': '(todas)',

  // —— Depot 增删 / 拖放 / 导入 ——
  '一个都没勾': 'No hay nada marcado',
  '加了 {n} 个，失败：{list}': 'Se añadió {n}, falló: {list}|Se añadieron {n}, fallaron: {list}',
  '；': '; ',
  '已加入 {n} 个 Depot': 'Se añadió {n} depot|Se añadieron {n} depots',
  '这个 App 还没有 AppID，读不了后台': 'Esta app aún no tiene AppID; no se puede leer el backend',
  '需要先在设置里保存 Steam 账号密码': 'Primero debes guardar la cuenta y contraseña de Steam en Configuración',
  '读不到后台': 'No se pudo leer el backend',
  '本地已经有 Depot {id}（{platform}）了': 'El depot {id} ({platform}) ya existe localmente',
  '本地还没有这个 DepotID。点右上角「读后台」能核对后台有没有。':
    'Este DepotID aún no existe localmente. Pulsa “Leer backend” arriba a la derecha para comprobar si está en el backend.',
  '后台有：{platform} · 最近构建 {id}': 'En el backend: {platform} · última compilación {id}',
  '后台有：{platform} · 还没有构建': 'En el backend: {platform} · aún sin compilaciones',
  '后台这个 App 下没有这个 DepotID —— 要么打错了，要么后台还没建':
    'Este DepotID no existe en esta app del backend: o está mal escrito o aún no se ha creado allí',
  '已新建 Depot {file}': 'Se creó el depot {file}',
  '已把 {n} 个 vdf 收进 scripts\\{dir}': 'Se movió {n} vdf a scripts\\{dir}|Se movieron {n} vdf a scripts\\{dir}',
  '已保存（文件重命名为 {file}）': 'Guardado (archivo renombrado a {file})',
  '添加失败': 'Error al añadir',
  '已添加 Depot {id}，并建好目录 {path}': 'Se añadió el depot {id} y se creó {path}',
  '已添加 Depot {id}': 'Se añadió el depot {id}',
  '删除失败': 'Error al eliminar',
  '已删除该 Depot': 'Depot eliminado',
  '已打开登录窗口：在里面的 steamcmd 提示符下执行 login {account}':
    'Se abrió la ventana de inicio de sesión: ejecuta login {account} en el indicador de steamcmd',
  '<账号>': '<cuenta>',
  '正在中止…': 'Deteniendo...',
  '已提交验证码': 'Código enviado',
  '读不出来': 'No se pudo leer',
  '没什么可同步的': 'No hay nada que sincronizar',
  '补不进来': 'No se pudo añadir',
  '已把 Depot {id} 补进本地': 'Se añadió el depot {id} localmente',
  '读不了这个路径': 'No se puede leer esta ruta',
  '先选一个 App': 'Elige primero una app',
  '放不进去': 'No se pudo colocar ahí',
  '已复制进 {path}': 'Copiado en {path}',
  '先选一个有 AppID 的 App': 'Elige primero una app que tenga AppID',
  '清空失败': 'Error al restablecer',
  '已清空 {app} 的 Steam 成就': 'Se restablecieron los logros de Steam de {app}',
  '检查文件失败': 'Error al comprobar archivos',
  'Depot {id}：发现 {n} 个会挡住上传的问题': 'Depot {id}: se encontró {n} problema que bloquea la subida|Depot {id}: se encontraron {n} problemas que bloquean la subida',
  'Depot {id}：通过，有 {n} 个警告可以看一眼': 'Depot {id}: correcto, con {n} advertencia que puedes revisar|Depot {id}: correcto, con {n} advertencias que puedes revisar',
  'Depot {id}：检查通过，没有发现问题': 'Depot {id}: comprobación superada, sin problemas',

  // —— 本地内容服务器 / 存档标记 ——
  '改不了': 'No se pudo cambiar',
  '这个 App 的构建会传进本地内容服务器': 'Las compilaciones de esta app se subirán al servidor de contenido local',
  '已改回正常上传 Steam': 'Se volvió a subir a Steam con normalidad',
  '已更新玩家存档标记': 'Se actualizó la marca de partidas guardadas del jugador',
  '本地内容服务器已启动：{url}': 'Servidor de contenido local iniciado: {url}',
  '本地内容服务器已停': 'Servidor de contenido local detenido',
  '写不了 steam_dev.cfg': 'No se puede escribir steam_dev.cfg',
  '已写入 {file}{backup}': 'Se escribió {file}{backup}',
  '（原文件备份成 .bak）': ' (el archivo original se copió como .bak)',
  '内容服务器起不来': 'No se pudo iniciar el servidor de contenido',
  '写不进 vdf': 'No se puede escribir en el vdf',
  '打不开': 'No se pudo abrir',
  '密码没存上': 'No se pudo guardar la contraseña',
  '保存失败': 'Error al guardar',
  '已保存': 'Guardado',
  '读取失败': 'Error al cargar',
  '启动失败': 'Error al iniciar',
  '还在处理上一个导入，稍等一下': 'Aún se está procesando la importación anterior; espera un momento',

  // —— 后台 Depot：Web API 先返回，平台信息由 steamcmd 后台补 ——
  '部分 Depot 的平台还在识别…': 'Aún se está identificando la plataforma de algunos depots...',
  '有 Depot 的平台没认出来': 'No se reconoció la plataforma de algunos depots',
  '后台列表读到了，正在补平台信息…': 'Lista del backend recibida; completando la información de plataformas...',
  '已读到 {n} 个 Depot，正在补平台信息…': 'Se leyó {n} depot; completando la información de plataformas...|Se leyeron {n} depots; completando la información de plataformas...',
  '后台读到了 {n} 个 Depot，但补平台信息失败：{error}':
    'Se leyó {n} depot del backend, pero falló la obtención de plataformas: {error}|Se leyeron {n} depots del backend, pero falló la obtención de plataformas: {error}'
}
