export default {
  // WorkbenchView: loose vdf notice / empty state
  'scripts 根目录下有 {n} 个 vdf 没有被任何 App 管着':
    '{n} arquivo vdf na raiz de scripts não está vinculado a nenhum app|{n} arquivos vdf na raiz de scripts não estão vinculados a nenhum app',
  'app，AppID {id}': 'app, AppID {id}',
  '收进一个 App 文件夹': 'Mover para uma pasta de app',
  '左侧选一个 App': 'Selecione um app à esquerda',
  '还没有 App 就点左栏的「＋」加一个；已有的点一下，就能开始检查、空跑或正式上传。':
    'Se ainda não há apps, clique em “＋” na barra lateral para adicionar um. Clique em um app existente para começar a verificar, fazer um teste ou enviar de verdade.',
  '正在读取 {dir}…': 'Lendo {dir}...',

  // WorkbenchView: counts
  '个文件': 'arquivo|arquivos',
  '待处理': 'Requer atenção',

  // ActionBar: buttons and hints
  'steamcmd + 已保存的 Steam 账号': 'steamcmd + conta Steam salva',
  '检查配置': 'Verificar configuração',
  '检查配置：跑 check.ps1，核对 vdf 里的 AppID / DepotID / 内容目录 / 排除规则，以及 depot 脚本之间对不对得上。不看实际文件。':
    'Verificar configuração: executa check.ps1 e confere AppID / DepotID / pasta de conteúdo / regras de exclusão no vdf, além de verificar se os scripts de depot estão coerentes entre si. Não analisa os arquivos reais.',
  '检查文件': 'Verificar arquivos',
  '检查文件：只检查当前选中的这个 Depot，扫一遍它真正会被上传的文件，找非法字符、超长路径、大小写冲突、符号链接、macOS 的 .app 包。每个 Depot 单独检查、单独记状态。':
    'Verificar arquivos: verifica apenas o depot selecionado no momento, examinando os arquivos que realmente serão enviados em busca de caracteres inválidos, caminhos muito longos, conflitos de maiúsculas/minúsculas, links simbólicos e pacotes .app do macOS. Cada depot é verificado e registrado separadamente.',
  '预览上传': 'Pré-visualizar upload',
  '正式上传': 'Enviar',
  '再点一次确认上传': 'Clique novamente para confirmar o envio',
  '在 Steamworks 后台打开这个 App 的生成版本页面':
    'Abrir a página de builds deste app no backend do Steamworks',
  '查看生成版本': 'Ver builds',
  '同步后台已经配好的 Depot 列表': 'Sincronizar a lista de depots já configurada no backend',
  '清空本机 Steam 账号在这个 App 下的全部成就（Steam 控制台执行，不联网、不需要密钥）':
    'Limpar todas as conquistas da conta Steam local neste app (executado no console da Steam; sem internet e sem chave)',
  'Steam 账号密码': 'Senha da conta Steam',
  '用这个密码空跑': 'Fazer execução de teste com esta senha',
  '用这个密码上传': 'Enviar com esta senha',
  '同步 Depot': 'Sincronizar depots',
  '同步失败': 'Falha na sincronização',
  '改用 steamcmd': 'Usar steamcmd',
  '去设置里填账号密码': 'Informe a conta e a senha em Configurações',
  '正在读取后台 Depot…（走 steamcmd 时要 10–30 秒）':
    'Lendo depots do backend... (pelo steamcmd leva de 10 a 30 segundos)',
  '后台 {n} 个 Depot': '{n} depot no backend|{n} depots no backend',
  '勾选要加进本地的': 'Marque os que deseja adicionar localmente',
  '全选': 'Selecionar todos',
  '全不选': 'Desmarcar todos',
  '平台未知': 'Plataforma desconhecida',
  '手动加': 'Adicionar manualmente',
  '添加中…': 'Adicionando...',
  '添加选中的 {n} 个': 'Adicionar {n} selecionado|Adicionar {n} selecionados',
  '后台还没有 Depot': 'Ainda não há depots no backend',
  '这个 App 在 Steamworks 后台一个 Depot 都没有，先在后台建一个再回来同步。':
    'Este app não tem nenhum depot no backend do Steamworks. Crie um por lá primeiro e depois volte para sincronizar.',

  // ActionBar: file check results
  '检查文件结果': 'Resultado da verificação de arquivos',
  '{n} 个会拦住上传': '{n} bloqueio de upload|{n} bloqueios de upload',
  '{n} 个警告': '{n} aviso|{n} avisos',
  '{n} 条提示': '{n} observação|{n} observações',
  '正在扫这个 Depot 的文件…': 'Verificando os arquivos deste depot...',
  '先跑「检查配置」确认 vdf 和内容目录没问题；脚本的完整报错在底部「构建输出」里。':
    'Execute “Verificar configuração” primeiro para garantir que o vdf e a pasta de conteúdo estão corretos; o erro completo do script aparece em “Saída do build” no rodapé.',
  '没有发现问题。': 'Nenhum problema encontrado.',
  '拦住': 'Bloqueio',
  '警告': 'Aviso',
  '提示': 'Observação',

  // DepotMatrix: status labels and tooltips
  '脚本缺失': 'Script ausente',
  'DepotID 不一致': 'DepotID divergente',
  '内容目录不存在': 'Pasta de conteúdo inexistente',
  '{n} 个可疑文件': '{n} arquivo suspeito|{n} arquivos suspeitos',
  '配置通过': 'Configuração aprovada',
  'app vdf 引用的 depot 脚本不存在':
    'O script de depot referenciado pelo app vdf não existe',
  '脚本里的 DepotID 与 app vdf 里写的不一致':
    'O DepotID no script não bate com o gravado no app vdf',
  'vdf 里的内容目录不存在：点「创建目录」，或在编辑抽屉里改':
    'A pasta de conteúdo do vdf não existe. Clique em “Criar pasta” ou altere no painel de edição.',
  '内容目录里有 {n} 个可疑文件；跑一次「检查文件」看详情':
    '{n} arquivo suspeito na pasta de conteúdo; execute “Verificar arquivos” para ver os detalhes|{n} arquivos suspeitos na pasta de conteúdo; execute “Verificar arquivos” para ver os detalhes',
  '配置检查通过：脚本存在、DepotID 与文件名一致、内容目录存在、没有可疑文件（来自「检查配置」；实际文件另看「检查文件」）':
    'Configuração aprovada: o script existe, o DepotID confere com o nome do arquivo, a pasta de conteúdo existe e não há arquivos suspeitos (resultado de “Verificar configuração”; para os arquivos reais, use “Verificar arquivos”)',
  '文件未检查': 'Arquivos não verificados',
  '点上方「检查文件」只扫这一个 Depot（{id}）真正会被上传的文件':
    'Clique em “Verificar arquivos” acima para verificar apenas os arquivos que o depot {id} realmente enviará',
  '文件 {n} 个问题': '{n} problema nos arquivos|{n} problemas nos arquivos',
  '这个 Depot 扫出 {n} 个会拦住上传的文件问题（非法字符/超长路径/大小写冲突等）；点「检查文件」看详情':
    'Este depot tem {n} problema de arquivo que bloqueia o upload (caracteres inválidos / caminhos longos / conflitos de maiúsculas etc.); clique em “Verificar arquivos” para ver os detalhes|Este depot tem {n} problemas de arquivo que bloqueiam o upload (caracteres inválidos / caminhos longos / conflitos de maiúsculas etc.); clique em “Verificar arquivos” para ver os detalhes',
  '文件 {n} 个警告': '{n} aviso nos arquivos|{n} avisos nos arquivos',
  '这个 Depot 扫出 {n} 个警告（符号链接 / macOS 元数据 / .app 包等），点「检查文件」看详情':
    'Este depot tem {n} aviso (links simbólicos / metadados do macOS / pacotes .app etc.); clique em “Verificar arquivos” para ver os detalhes|Este depot tem {n} avisos (links simbólicos / metadados do macOS / pacotes .app etc.); clique em “Verificar arquivos” para ver os detalhes',
  '文件通过': 'Arquivos aprovados',
  '最近一次对这个 Depot 的「检查文件」没有发现会拦住上传的问题':
  'A última execução de “Verificar arquivos” deste depot não encontrou problemas que bloqueiem o upload',

  // DepotMatrix: cards / size / paths
  '＋ 新建 Depot': '+ Novo depot',
  '不上传': 'Não enviar',
  '这个 Depot 会随构建上传；点击改为不上传':
    'Este depot será incluído no envio; clique para deixar de fora',
  '这个 Depot 不会上传；点击改为上传':
    'Este depot está fora do envio; clique para incluir',
  '切换 {platform} Depot 上传': 'Alternar o envio do depot {platform}',
  '创建目录': 'Criar pasta',
  '用「导入文件」导入这个 Depot 时记录的时间':
    'Horário registrado ao importar este depot com “Importar arquivos”',
  '这个 Depot 没有导入记录；显示的是内容目录里最新文件的修改时间':
    'Este depot não tem registro de importação; exibindo a data de modificação do arquivo mais recente da pasta de conteúdo',
  '导入时间': 'Importado em',
  '存档保护': 'Proteção de saves',
  '没标任何玩家数据文件': 'Nenhum arquivo de dados do jogador marcado',

  // DepotMatrix: suspicious files / excluded files / empty state
  '会被上传的可疑文件': 'Arquivos suspeitos que serão enviados',
  '这些应该加进 FileExclusion': 'Estes deveriam ser adicionados a FileExclusion',
  '被 FileExclusion 挡下的文件': 'Arquivos bloqueados por FileExclusion',
  '… 还有 {n} 个': '... e mais {n}',
  '没有文件被排除。': 'Nenhum arquivo excluído.',
  '点击右上角「新建 Depot」': 'Clique em “Novo depot” no canto superior direito',
  '也可以将游戏文件夹或游戏压缩包拖进窗口，直接导入 Depot':
    'Você também pode arrastar a pasta do jogo ou um arquivo compactado do jogo para a janela e importar um depot diretamente',

  // DepotMatrix: toast
  '创建失败': 'Falha ao criar',
  '已创建 {path}': 'Criado: {path}',
  '{path} 早就存在': '{path} já existia',

  // AppCard
  '拖动调整顺序/分类；点击切换到 {name}':
    'Arraste para reordenar ou recategorizar; clique para trocar para {name}'
}
