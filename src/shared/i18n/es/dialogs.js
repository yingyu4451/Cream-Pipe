/**
 * 大弹窗：EditDrawer.vue / NewAppWizard.vue / DropDialog.vue
 */
export default {
  // —— EditDrawer / NewAppWizard：App 一行一条、名字与描述 ——
  'App 名字': 'Nombre de la app',
  '描述': 'Descripción',
  '项目文件夹': 'Carpeta del proyecto',
  '构建输出目录': 'Carpeta de salida de compilación',
  '未设置': 'Sin configurar',
  '空': 'Vacío',
  '默认': 'Predeterminado',
  '修改': 'Cambiar',
  '改名': 'Cambiar nombre',
  '改名中…': 'Cambiando nombre...',
  '确定': 'Confirmar',
  '名字没变': 'El nombre no cambió',
  'AppID 不能空': 'El AppID no puede estar vacío',
  '构建输出目录不能为空 —— 日志和构建缓存都放这儿':
    'La carpeta de salida de compilación no puede estar vacía: aquí se guardan los registros y la caché de compilación',
  'Steamworks 给这个 App 的唯一数字 ID；上传和读取后台都靠它':
    'El ID numérico único que Steamworks asigna a esta app; se usa para subir y para consultar el backend',
  '构建描述，写在 app vdf 的 Desc 字段里，用来区分不同构建':
    'Descripción de la compilación; se escribe en el campo Desc del vdf de la app para distinguir las compilaciones',
  '项目文件夹：这个 App 各平台内容目录的父目录，Depot 默认放在它的平台子目录下':
    'Carpeta del proyecto: la carpeta principal que contiene las carpetas de contenido por plataforma de esta app; cada depot se coloca por defecto en su subcarpeta de plataforma',
  '构建输出目录：存放构建日志和分块缓存；每个 App 独立目录':
    'Carpeta de salida de compilación: guarda los registros de compilación y la caché de fragmentos; cada app tiene su propia carpeta',
  'App 名字：scripts 下的文件夹名，改名会连同文件夹一起重命名':
    'Nombre de la app: el nombre de la carpeta dentro de scripts; cambiarlo también cambia el nombre de la carpeta',

  // 改名说明：路径外面套着 font-mono，只能拆成几段翻；拼起来是
  // 「This renames the whole scripts\X folder to scripts\Y, and the script files
  //  are renamed with it. The content folder stays the same.」
  '会把': 'Esto cambia el nombre de toda la carpeta ',
  '整个文件夹改成': ' a ',
  '，脚本文件跟着重命名。内容目录': ', y los archivos de script se renombran con ella. La carpeta de contenido ',
  '不动': ' no cambia',
  '。': '.',

  // —— EditDrawer：已忽略的提示 ——
  '已忽略的提示': 'Avisos ignorados',
  '{n} 条': '{n} aviso|{n} avisos',
  '永久忽略': 'Ignorado para siempre',
  '本次忽略': 'Ignorado en esta sesión',
  '恢复之后会重新出现在 App 头上的待处理里':
    'Al restaurarlo, volverá a aparecer en Requiere atención, en la parte superior de la app',
  '恢复提示': 'Restaurar',

  // —— EditDrawer：脚本 / 删除 ——
  '用系统编辑器打开': 'Abrir en el editor del sistema',
  '删除APP': 'Eliminar app',
  '编辑 App': 'Editar app',
  '编辑 Depot {id}': 'Editar depot {id}',

  // —— EditDrawer：Depot 表单 ——
  '平台': 'Plataforma',
  '内容目录': 'Carpeta de contenido',
  '改 DepotID 或平台会自动重命名脚本文件，并同步 app 脚本里的引用。':
    'Cambiar el DepotID o la plataforma renombra el archivo de script y actualiza las referencias en el script de la app.',
  'FileExclusion（{n} 条）': 'FileExclusion ({n} regla)|FileExclusion ({n} reglas)',
  '没有任何排除规则 —— 内容目录里的日志、符号文件都会被传上去。':
    'No hay reglas de exclusión: los registros y archivos de símbolos de la carpeta de contenido también se subirán.',
  '加一条，例如 *.pdb 或 logs\\*': 'Añade una, por ejemplo *.pdb o logs\\*',
  '这条规则已经有了': 'Esa regla ya existe',
  '这条已经有了': 'Esa entrada ya existe',
  '添加': 'Añadir',
  'FileProperties / userconfig（{n} 条）':
    'FileProperties / userconfig ({n} entrada)|FileProperties / userconfig ({n} entradas)',
  '玩家运行时会改的文件：Steam 首次安装时放一份，之后升级不再覆盖':
    'Archivos que el juego modifica al ejecutarse: Steam coloca una copia en la primera instalación y no la sobrescribe en las actualizaciones',
  '保护存档': 'Protege las partidas guardadas',
  '没有标记为玩家数据的文件 —— 玩家存档在升级时会被覆盖掉。':
    'No hay archivos marcados como datos del jugador: las partidas guardadas se sobrescribirán al actualizar.',
  '相对内容目录，例如 MyGame_Data/Progress': 'Relativa a la carpeta de contenido, por ejemplo MyGame_Data/Progress',
  '确认删除 Depot（{n}）': 'Confirmar eliminación del depot ({n})',
  '删除depot': 'Eliminar depot',
  '会删掉文件 {file}，并从 app 脚本里移除引用。':
    'Elimina el archivo {file} y quita su referencia del script de la app.',
  'Steam 上已经传过的 depot 不受影响。5 秒内再点一次才真删。':
    'Los depots ya subidos a Steam no se ven afectados. Haz clic otra vez en menos de 5 segundos para eliminarlo de verdad.',

  // —— DropDialog：读文件 / 分析结果 ——
  '文件导入': 'Importar archivos',
  '已等 {n} 秒': '{n} segundo transcurrido|{n} segundos transcurridos',
  '正在读 {name}…': 'Leyendo {name}...',
  '正在读…': 'Leyendo...',
  '{n} 个文件': '{n} archivo|{n} archivos',
  '解压后的内容': 'el contenido extraído',
  '这个文件夹': 'esta carpeta',
  '（项目文件夹还没设置）': '(la carpeta del proyecto aún no está configurada)',
  '把{what}复制进 {dest}，并把后台 Depot {id} 的内容目录指到这里':
    'Copiar {what} en {dest} y apuntar allí la carpeta de contenido del depot {id} del backend',
  '把{what}复制进 {dest}，并作为新 Depot {id} 的内容目录':
    'Copiar {what} en {dest} y usarlo como carpeta de contenido del nuevo depot {id}',
  '把{what}复制进 {dest}，并把 {platform} Depot {id} 的内容目录指到这里':
    'Copiar {what} en {dest} y apuntar allí la carpeta de contenido del depot de {platform} {id}',
  '压缩包会先在这里解开再数一遍。包大的话要等几分钟 —— 别关窗口，也别再拖一次。':
    'El archivo comprimido se descomprime aquí primero para contarlo. Si es grande, tardará unos minutos: no cierres la ventana ni lo arrastres de nuevo.',
  '同时在读取后台 Depot…': 'También se están leyendo los depots del backend...',
  '平台没认出来': 'No se reconoció la plataforma',
  '压缩包': 'Archivo comprimido',
  '名字里的 AppID {id}': 'AppID {id} en el nombre',
  '判断依据：{why}': 'Detectado por: {why}',
  '特征：{list}': 'Indicadores: {list}',
  '文件太多，只统计了前 3 万个。': 'Hay demasiados archivos; solo se contaron los primeros 30 000.',

  // —— DropDialog：选 Depot ——
  '文件已经读完，后台 Depot 还在读取…列表稍后会自动补全。':
    'Los archivos ya se leyeron, pero los depots del backend aún se están cargando... la lista se completará automáticamente.',
  '导入哪个 Depot': 'En qué depot importar',
  '平台一致': 'La plataforma coincide',
  '（没有内容目录）': '(sin carpeta de contenido)',
  '未在本地配置': 'No configurado localmente',
  '新建一个 Depot': 'Crear un depot nuevo',
  '（这个 App 还没有 Depot）': '(esta app aún no tiene depots)',
  '没读到后台：{error}': 'No se pudo leer el backend: {error}',
  '重试': 'Reintentar',
  '后台的 Depot 本地都配齐了{app}。': 'Todos los depots del backend ya están configurados localmente{app}.',
  '（{name}）': ' ({name})',
  '·已占用': '· En uso',
  'Depot 名称': 'Nombre del depot',
  '内容会复制到': 'El contenido se copiará a',
  '导入前会先清空这个目录里的旧文件。': 'Antes de importar se vaciarán los archivos antiguos de esta carpeta.',
  '＋ 脚本 {file}': '+ Script {file}',
  '处理中…': 'Procesando...',
  '同步并导入': 'Sincronizar e importar',
  '复制并导入': 'Copiar e importar',
  '新建并导入': 'Crear e importar',

  // —— NewAppWizard：顶部字段与已知 App ——
  '<App名>': '<Nombre de la app>',
  '（未填）': '(sin definir)',
  '↑↓ 选择，Enter 填入': '↑↓ para elegir, Enter para completar',
  '（没有名字）': '(sin nombre)',
  '本地已有': 'Ya existe localmente',
  '本地已有，不能再创建': 'Ya existe localmente; no se puede crear otra',
  '读后台 Depot': 'Leer depots del backend',
  '新建 App': 'Nueva app',
  '例如 MyGame': 'Por ejemplo, MyGame',
  '例如 1234560；输入可搜索已知 App': 'Por ejemplo, 1234560; escribe para buscar apps conocidas',
  '展开已知 App 列表': 'Mostrar la lista de apps conocidas',
  '已知 App': 'Apps conocidas',
  '没有匹配的 App —— 可以继续手填 AppID': 'Ninguna app coincide; puedes escribir el AppID manualmente',
  'AppID {id} 已经被本地 App「{names}」用了 —— 再建一个就是两个本地 App 指着同一个 Steam App，构建会传到同一处。':
    'El AppID {id} ya lo usa la app local “{names}”: si creas otra, habrá dos apps locales apuntando a la misma app de Steam y las compilaciones se subirán al mismo lugar.',
  '改用它': 'Usar esa app',
  '去设置里配': 'Configurar en Configuración',
  '用 steamcmd 再试一次': 'Intentar de nuevo con steamcmd',

  // —— NewAppWizard：平台表 ——
  '平台 ↑↓': 'Plataforma ↑↓',
  '拖动排序：从上到下就是 DepotID +1、+2… 的顺序':
    'Arrastra para ordenar: de arriba abajo se asigna DepotID +1, +2...',
  '例如 MyGame 正式版': 'Por ejemplo, MyGame versión final',

  // —— NewAppWizard：描述 / 会创建 ——
  '脚本': 'Scripts',
  '展开': 'Expandir',
  '收起': 'Contraer',
  'DepotID 有重复 —— 同一个 App 下每个 DepotID 必须不一样。':
    'Hay DepotID duplicados: cada depot de la misma app debe tener un DepotID distinto.',
  '创建中…': 'Creando...',
  '创建（{n} 个 Depot）': 'Crear ({n} depot)|Crear ({n} depots)',

  // —— 通用按钮 ——
  '取消': 'Cancelar',
  '保存': 'Guardar',
  '保存中…': 'Guardando...',
  '添加 FileExclusion 阻挡示例': 'Añadir reglas de ejemplo de FileExclusion',
  '示例规则': 'Reglas de ejemplo'
}
