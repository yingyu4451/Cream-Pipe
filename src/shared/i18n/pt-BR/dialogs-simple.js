export default {
  // BranchManageDialog: backend / local branch status
  '管理分支': 'Gerenciar branches',
  '当前分支': 'Branch atual',
  '后台': 'Backend',
  '仅本机': 'Somente local',
  '本机记录': 'Registro local',
  '后台 BuildID {id}': 'BuildID no backend {id}',

  // BranchManageDialog: add/remove and errors
  '新分支名': 'Nome do novo branch',
  'default 不能作为分支': 'default não pode ser usado como branch',
  '分支名，例如 qa / internal': 'Nome do branch, ex.: qa / internal',
  '添加': 'Adicionar',
  '删除': 'Excluir',
  '先切走当前分支，再删这条本机记录': 'Troque o branch atual antes de excluir este registro local',
  '只删本机记录，不影响后台': 'Exclui apenas o registro local; o backend não é afetado',
  '这个分支已经在列表里了': 'Esse branch já está na lista',
  '还没有记录过分支': 'Nenhum branch registrado ainda',
  '设置还没加载好，稍后再试': 'As configurações ainda estão carregando — tente novamente em instantes',
  '保存失败': 'Falha ao salvar',
  '保存失败：{error}': 'Falha ao salvar: {error}',
  '只管理本机记录；后台分支由 Steamworks 决定':
    'Gerencia apenas registros locais; os branches do backend são definidos pelo Steamworks',

  // DeleteAppDialog
  '删除 App「{name}」': 'Excluir app “{name}”',
  '不可撤销。Steam 上已传的构建不受影响。':
    'Não é possível desfazer. Builds já enviados para a Steam não são afetados.',
  '正在统计要删的东西…': 'Calculando o que será excluído...',
  '一定会删': 'Sempre excluído',
  '构建脚本目录': 'Pasta de scripts de build',
  '{n} 个文件 · {size}': '{n} arquivo · {size}|{n} arquivos · {size}',
  '{n} 个 · {size}': '{n} item · {size}|{n} itens · {size}',
  '包含 app_{id}.vdf 和所有 depot 脚本。以后再想要这个版本，得重新建一遍。':
    'Contém app_{id}.vdf e todos os scripts de depot. Se precisar deste app de novo, será necessário criá-lo novamente.',
  '可选': 'Opcional',
  '内容目录': 'Pasta de conteúdo',
  '同时删除内容目录和项目文件夹': 'Excluir também as pastas de conteúdo e a pasta do projeto',
  '（游戏构建产物，删了要重新打包，确认不需要了再勾）':
    '(saída do build do jogo — excluir exige gerar o pacote de novo; marque só se tiver certeza)',
  '不存在': 'Não existe',
  '不在设置里的 buildsRoot 之内，为安全起见不会删':
    'Fora do buildsRoot das configurações — não será excluído por segurança',
  '跳过（不在 buildsRoot 内）': 'Ignorado (fora do buildsRoot)',
  '没有可删的内容目录，所以这次只会删脚本。':
    'Não há pastas de conteúdo para excluir, então apenas os scripts serão excluídos.',
  'Steam 后台的 App / Depot 不受影响': 'Apps / depots no backend do Steamworks não são afetados',
  '取消': 'Cancelar',
  '删除中…': 'Excluindo...',
  '确认删除（{n}）': 'Confirmar exclusão ({n})',

  // ClearAchievementsDialog
  '清空成就': 'Limpar conquistas',
  '让本机 Steam 客户端执行 reset_all_stats，把当前登录账号在这个 App 下的成就和统计一起重置。':
    'Faz o cliente Steam local executar reset_all_stats, zerando as conquistas e estatísticas da conta conectada no momento neste app.',
  '不联网，也不需要 Web API 密钥。': 'Funciona offline e não precisa de chave da Web API.',
  '已清空 {name} 的 Steam 成就': 'Conquistas da Steam de {name} foram limpas',
  '清的是本机 Steam 客户端当前登录的账号。Steam 里的显示可能慢一步 —— 重启游戏或等一会儿再看。':
    'Isso limpa apenas a conta conectada no momento no cliente Steam local. A exibição na Steam pode demorar um pouco — reinicie o jogo ou verifique daqui a pouco.',
  '清的是': 'Limpa as conquistas ',
  '本机 Steam 客户端当前登录的账号': 'da conta conectada no momento no cliente Steam local',
  '的成就。': '.',
  '工具不需要密码，也不会上传任何东西。': 'A ferramenta não precisa de senha e não envia nada.',
  '再点一次下面那个红色按钮才会真的清空。关掉窗口就取消。':
    'Clique novamente no botão vermelho abaixo para realmente limpar. Fechar a janela cancela.',
  '正在调用 Steam 控制台… 期间会短暂把 Steam 切到前台，清完自动切回来。':
    'Chamando o console da Steam... A Steam será trazida para frente por um instante e voltará quando terminar.',
  '如果 Steam 弹出了别的窗口，可能会失败，重试一次即可。':
    'Se a Steam abrir outra janela, isso pode falhar — basta tentar novamente.',
  '重试': 'Tentar novamente',
  '确认清空（{n}）': 'Confirmar limpeza ({n})',
  '清空全部成就': 'Limpar todas as conquistas',

  // ForgetDialog
  '删除登录凭证': "Excluir credenciais",
  '删除这台机器上保存的 Steam 登录凭证，之后构建需要重新登录。':
    'Exclui as credenciais de login da Steam salvas nesta máquina; os próximos builds precisarão de login novamente.',
  '会处理这些：': 'Serão tratados:',
  '正在检查…': 'Verificando...',
  '再点一次下面那个红色按钮才会真的删除。关掉窗口就取消。':
    'Clique novamente no botão vermelho abaixo para realmente excluir. Fechar a janela cancela.',
  '已删除 {n} 项登录信息': '{n} item de dados de login excluído|{n} itens de dados de login excluídos',

  // AdoptOrphansDialog
  '把游离的 vdf 收进一个 App': 'Mover arquivos vdf soltos para um app',
  'App 名字（新文件夹的名字）': 'Nome do app (nome da nova pasta)',
  '例如 MyGame': 'Ex.: MyGame',
  '会被搬走的文件': 'Arquivos que serão movidos',
  '只搬文件，不动磁盘上的游戏内容': 'Move apenas arquivos; o conteúdo do jogo no disco não é alterado',
  '搬运中…': 'Movendo...',
  '收拢': 'Agrupar',

  // Common: double-click blank area to close
  '再点一次空白处关闭窗口': 'Clique novamente no espaço vazio para fechar a janela'
}
