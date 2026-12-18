export default {
  // EditDrawer / NewAppWizard: app fields, name and description
  'App 名字': 'Nome do app',
  '描述': 'Descrição',
  '项目文件夹': 'Pasta do projeto',
  '构建输出目录': 'Pasta de saída do build',
  '未设置': 'Não definido',
  '空': 'Vazio',
  '默认': 'Padrão',
  '修改': 'Alterar',
  '改名': 'Renomear',
  '改名中…': 'Renomeando...',
  '确定': 'Confirmar',
  '名字没变': 'O nome não mudou',
  'AppID 不能空': 'O AppID não pode ficar vazio',
  '构建输出目录不能为空 —— 日志和构建缓存都放这儿':
    'A pasta de saída do build não pode ficar vazia — os logs e o cache do build ficam aqui',
  'Steamworks 给这个 App 的唯一数字 ID；上传和读取后台都靠它':
    'O ID numérico único que o Steamworks dá a este app; é usado no envio e na leitura do backend',
  '构建描述，写在 app vdf 的 Desc 字段里，用来区分不同构建':
    'Descrição do build, gravada no campo Desc do app vdf para diferenciar builds',
  '项目文件夹：这个 App 各平台内容目录的父目录，Depot 默认放在它的平台子目录下':
    'Pasta do projeto: a pasta pai das pastas de conteúdo por plataforma deste app; cada depot fica por padrão na subpasta da sua plataforma',
  '构建输出目录：存放构建日志和分块缓存；每个 App 独立目录':
    'Pasta de saída do build: guarda logs de build e cache de blocos; cada app tem sua própria pasta',
  'App 名字：scripts 下的文件夹名，改名会连同文件夹一起重命名':
    'Nome do app: o nome da pasta em scripts; renomear também renomeia a pasta',

  // Rename note (split into segments around font-mono paths)
  '会把': 'Isso renomeia toda a pasta',
  '整个文件夹改成': 'para',
  '，脚本文件跟着重命名。内容目录': ', e os scripts são renomeados junto. A pasta de conteúdo',
  '不动': 'não muda',
  '。': '.',

  // EditDrawer: ignored notices
  '已忽略的提示': 'Avisos ignorados',
  '{n} 条': '{n} aviso|{n} avisos',
  '永久忽略': 'Ignorado para sempre',
  '本次忽略': 'Ignorado nesta sessão',
  '恢复之后会重新出现在 App 头上的待处理里':
    'Ao restaurar, aparece novamente em Requer atenção no topo do app',
  '恢复提示': 'Restaurar aviso',

  // EditDrawer: scripts / delete
  '用系统编辑器打开': 'Abrir no editor do sistema',
  '删除APP': 'Excluir app',
  '编辑 App': 'Editar app',
  '编辑 Depot {id}': 'Editar depot {id}',

  // EditDrawer: depot form
  '平台': 'Plataforma',
  '内容目录': 'Pasta de conteúdo',
  '改 DepotID 或平台会自动重命名脚本文件，并同步 app 脚本里的引用。':
    'Alterar o DepotID ou a plataforma renomeia automaticamente os arquivos de script e atualiza as referências no script do app.',
  'FileExclusion（{n} 条）': 'FileExclusion ({n} regra)|FileExclusion ({n} regras)',
  '没有任何排除规则 —— 内容目录里的日志、符号文件都会被传上去。':
    'Nenhuma regra de exclusão — logs e arquivos de símbolos na pasta de conteúdo também serão enviados.',
  '加一条，例如 *.pdb 或 logs\\*': 'Adicione uma, ex.: *.pdb ou logs\\*',
  '这条规则已经有了': 'Essa regra já existe',
  '这条已经有了': 'Essa entrada já existe',
  '添加': 'Adicionar',
  'FileProperties / userconfig（{n} 条）':
    'FileProperties / userconfig ({n} entrada)|FileProperties / userconfig ({n} entradas)',
  '玩家运行时会改的文件：Steam 首次安装时放一份，之后升级不再覆盖':
    'Arquivos que o jogo altera ao rodar: a Steam instala uma cópia na primeira vez e não sobrescreve nas atualizações',
  '保护存档': 'Protege saves',
  '没有标记为玩家数据的文件 —— 玩家存档在升级时会被覆盖掉。':
    'Nenhum arquivo marcado como dados do jogador — os saves dos jogadores serão sobrescritos nas atualizações.',
  '相对内容目录，例如 MyGame_Data/Progress': 'Relativo à pasta de conteúdo, ex.: MyGame_Data/Progress',
  '确认删除 Depot（{n}）': 'Confirmar exclusão do depot ({n})',
  '删除depot': 'Excluir depot',
  '会删掉文件 {file}，并从 app 脚本里移除引用。':
    'Exclui o arquivo {file} e remove a referência do script do app.',
  'Steam 上已经传过的 depot 不受影响。5 秒内再点一次才真删。':
    'Depots já enviados para a Steam não são afetados. Clique novamente em até 5 segundos para excluir de verdade.',

  // DropDialog: file read / analysis results
  '文件导入': 'Importar arquivos',
  '已等 {n} 秒': '{n} segundo decorrido|{n} segundos decorridos',
  '正在读 {name}…': 'Lendo {name}...',
  '正在读…': 'Lendo...',
  '{n} 个文件': '{n} arquivo|{n} arquivos',
  '解压后的内容': 'o conteúdo extraído',
  '这个文件夹': 'esta pasta',
  '（项目文件夹还没设置）': '(pasta do projeto ainda não definida)',
  '把{what}复制进 {dest}，并把后台 Depot {id} 的内容目录指到这里':
    'Copiar {what} para {dest} e apontar a pasta de conteúdo do depot {id} do backend para cá',
  '把{what}复制进 {dest}，并作为新 Depot {id} 的内容目录':
    'Copiar {what} para {dest} e usar como pasta de conteúdo do novo depot {id}',
  '把{what}复制进 {dest}，并把 {platform} Depot {id} 的内容目录指到这里':
    'Copiar {what} para {dest} e apontar a pasta de conteúdo do depot {platform} {id} para cá',
  '压缩包会先在这里解开再数一遍。包大的话要等几分钟 —— 别关窗口，也别再拖一次。':
    'O arquivo compactado será extraído aqui e contado primeiro. Se for grande, pode levar alguns minutos — não feche a janela nem arraste de novo.',
  '同时在读取后台 Depot…': 'Lendo também os depots do backend...',
  '平台没认出来': 'Plataforma não reconhecida',
  '压缩包': 'Arquivo compactado',
  '名字里的 AppID {id}': 'AppID {id} no nome',
  '判断依据：{why}': 'Detectado por: {why}',
  '特征：{list}': 'Indicadores: {list}',
  '文件太多，只统计了前 3 万个。': 'Há arquivos demais — apenas os primeiros 30.000 foram contados.',

  // DropDialog: choose depot
  '文件已经读完，后台 Depot 还在读取…列表稍后会自动补全。':
    'Arquivos lidos; os depots do backend ainda estão carregando... a lista será preenchida automaticamente.',
  '导入哪个 Depot': 'Importar para qual depot',
  '平台一致': 'Plataforma compatível',
  '（没有内容目录）': '(sem pasta de conteúdo)',
  '未在本地配置': 'Não configurado localmente',
  '新建一个 Depot': 'Criar um novo depot',
  '（这个 App 还没有 Depot）': '(este app ainda não tem depots)',
  '没读到后台：{error}': 'Falha ao ler o backend: {error}',
  '重试': 'Tentar novamente',
  '后台的 Depot 本地都配齐了{app}。': 'Todos os depots do backend já estão configurados localmente{app}.',
  '（{name}）': ' ({name})',
  '·已占用': '· Em uso',
  'Depot 名称': 'Nome do depot',
  '内容会复制到': 'O conteúdo será copiado para',
  '导入前会先清空这个目录里的旧文件。': 'Os arquivos antigos desta pasta serão apagados antes de copiar o novo conteúdo.',
  '＋ 脚本 {file}': '+ Script {file}',
  '处理中…': 'Processando...',
  '同步并导入': 'Sincronizar e importar',
  '复制并导入': 'Copiar e importar',
  '新建并导入': 'Criar e importar',

  // NewAppWizard: top fields and known apps
  '<App名>': '<Nome do app>',
  '（未填）': '(não preenchido)',
  '↑↓ 选择，Enter 填入': '↑↓ para escolher, Enter para preencher',
  '（没有名字）': '(sem nome)',
  '本地已有': 'Local',
  '本地已有，不能再创建': 'Já existe localmente — não é possível criar outro',
  '读后台 Depot': 'Ler depots do backend',
  '新建 App': 'Novo app',
  '例如 MyGame': 'Ex.: MyGame',
  '例如 1234560；输入可搜索已知 App': 'Ex.: 1234560; digite para buscar apps conhecidos',
  '展开已知 App 列表': 'Mostrar lista de apps conhecidos',
  '已知 App': 'Apps conhecidos',
  '没有匹配的 App —— 可以继续手填 AppID': 'Nenhum app correspondente — você ainda pode digitar o AppID manualmente',
  'AppID {id} 已经被本地 App「{names}」用了 —— 再建一个就是两个本地 App 指着同一个 Steam App，构建会传到同一处。':
    'O AppID {id} já está em uso pelo app local “{names}” — criar outro significa dois apps locais apontando para o mesmo app Steam, e os builds irão para o mesmo lugar.',
  '改用它': 'Usar esse app',
  '去设置里配': 'Configurar em Configurações',
  '用 steamcmd 再试一次': 'Tentar novamente com steamcmd',

  // NewAppWizard: platform table
  '平台 ↑↓': 'Plataforma ↑↓',
  '拖动排序：从上到下就是 DepotID +1、+2… 的顺序':
    'Arraste para reordenar: de cima para baixo é a ordem de DepotID +1, +2...',
  '例如 MyGame 正式版': 'Ex.: MyGame versão final',

  // NewAppWizard: description / what gets created
  '脚本': 'Scripts',
  '展开': 'Expandir',
  '收起': 'Recolher',
  'DepotID 有重复 —— 同一个 App 下每个 DepotID 必须不一样。':
    'Há DepotIDs repetidos — cada depot do mesmo app precisa de um DepotID diferente.',
  '创建中…': 'Criando...',
  '创建（{n} 个 Depot）': 'Criar ({n} depot)|Criar ({n} depots)',

  // Common buttons
  '取消': 'Cancelar',
  '保存': 'Salvar',
  '保存中…': 'Salvando...',
  '添加 FileExclusion 阻挡示例': 'Adicionar regras de exemplo do FileExclusion',
  '示例规则': 'Regras de exemplo'
}
