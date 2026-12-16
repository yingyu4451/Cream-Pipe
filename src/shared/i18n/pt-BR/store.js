export default {
  // Top onboarding / SteamSDK folder
  '常见位置没找到 SteamSDK —— 手动选一下它所在的文件夹':
    'O SteamSDK não foi encontrado nos locais comuns — selecione manualmente a pasta onde ele está',
  '先选一个 SteamSDK 目录': 'Selecione primeiro uma pasta do SteamSDK',
  '这个目录里没有 tools\\ContentBuilder —— {dir}': 'Não há tools\\ContentBuilder nesta pasta — {dir}',

  // Self-update
  '没读到安装包地址，过一会儿再点「检查更新」':
    'Não foi possível ler o endereço do instalador — clique em “Verificar atualizações” novamente em instantes',
  '检查失败': 'Falha na verificação',
  '刚才那份已经是最新的了': 'A versão que acabamos de buscar já é a mais recente',
  '增量包下好了（v{version}），点「重启并安装」':
    'Pacote incremental baixado (v{version}) — clique em “Reiniciar e instalar”',
  '下载好了，点「重启并安装」': 'Download concluído — clique em “Reiniciar e instalar”',
  '下载失败': 'Falha no download',
  '先点「下载更新」': 'Clique primeiro em “Baixar atualização”',
  '安装失败': 'Falha na instalação',
  '已经把新版所在的位置打开了 —— 关掉工具，替换掉你那个 exe':
    'A pasta com a nova versão foi aberta — feche a ferramenta e substitua seu exe',
  '登录凭证已删除': 'Credenciais de login excluídas',

  // Build script sync
  '先等这次任务跑完再更新脚本': 'Aguarde esta tarefa terminar antes de atualizar os scripts',
  '构建脚本写入失败': 'Falha ao gravar os scripts de build',
  '已更新 {n} 个构建脚本': '{n} script de build atualizado|{n} scripts de build atualizados',
  '构建脚本已是最新': 'Os scripts de build já estão atualizados',

  // Notices / ignore
  '没记下来': 'Não foi possível registrar',
  '永久忽略了，重开也不会再提示': 'Ignorado para sempre — não será mostrado novamente ao reabrir',
  '这次先不提示了（重开应用会回来）': 'Ignorado desta vez (volta ao reabrir o app)',
  '恢复提示': 'Restaurar aviso',

  // Depot upload toggle
  '切换失败': 'Falha ao alternar',
  '这个 Depot 会随构建上传': 'Este depot será enviado com o build',
  '已关闭这个 Depot 的上传，构建时跳过': 'Upload deste depot desativado — será ignorado no build',

  // Platform table / read backend
  '先把 AppID 填成数字': 'Preencha o AppID como um número primeiro',
  '后台还有 {n} 个 Depot 没有平台行可放：先在平台表里加一行，再读一次。':
  'Ainda falta {n} depot do backend sem linha de plataforma: adicione uma linha na tabela de plataformas e leia novamente.|Ainda faltam {n} depots do backend sem linha de plataforma: adicione uma linha na tabela de plataformas e leia novamente.',
  '已从后台填入 {n} 个 Depot（{app}）':
    '{n} depot preenchido a partir do backend ({app})|{n} depots preenchidos a partir do backend ({app})',
  '已从后台填入 {n} 个 Depot':
    '{n} depot preenchido a partir do backend|{n} depots preenchidos a partir do backend',
  '后台这个 App 下还没有 Depot': 'Este app ainda não tem depots no backend',
  '平台行不够用了：先去平台表里加一行，再勾这个后台 Depot。':
    'Não há linhas de plataforma suficientes: adicione uma linha na tabela de plataformas e depois marque este depot do backend.',
  '至少要选一个平台': 'Selecione pelo menos uma plataforma',
  '每个平台的 DepotID 都必须是数字': 'O DepotID de cada plataforma deve ser um número',
  'DepotID 有重复': 'DepotID repetido',
  'DepotID 必须是数字': 'O DepotID deve ser um número',
  '{platform} 的内容目录不能为空': 'A pasta de conteúdo de {platform} não pode ficar vazia',
  '内容目录不能为空': 'A pasta de conteúdo não pode ficar vazia',
  '平台未知': 'Plataforma desconhecida',
  '64 位': '64 bits',

  // Folder / app
  '已创建 {name}（{n} 个 Depot），并建好 {made} 个内容目录':
    'Criado {name} ({n} depot) com {made} pasta de conteúdo|Criado {name} ({n} depots) com {made} pastas de conteúdo',
  '已创建 {name}': 'Criado: {name}',
  '已创建 {name}（{n} 个 Depot）': 'Criado {name} ({n} depot)|Criado {name} ({n} depots)',
  '已改名为 {name}': 'Renomeado para {name}',
  '已删除 {name}{dirs}{skip}': 'Excluído {name}{dirs}{skip}',
  '，连同 {n} 个内容目录': ', junto com {n} pasta de conteúdo|, junto com {n} pastas de conteúdo',
  '（{n} 个目录不在 buildsRoot 内，已跳过）':
    ' ({n} pasta fora do buildsRoot — ignorada)| ({n} pastas fora do buildsRoot — ignoradas)',

  // Upload / build results
  '这次日志里没有 BuildID —— 不是正式上传（Preview / 本地构建都不带 BuildID）':
    'Este log não tem BuildID — não foi um envio de verdade (pré-visualização e builds locais não geram BuildID)',
  '✔ 已上传：BuildID {id}': '✔ Enviado: BuildID {id}',
  '已上传 {app}（BuildID {id}）': '{app} enviado (BuildID {id})',
  '已上传（BuildID {id}）': 'Enviado (BuildID {id})',
  '构建脚本不是最新（{files}），已中止预览上传：点右上角「构建脚本需更新」同步后再试':
    'Os scripts de build estão desatualizados ({files}) — pré-visualização de upload cancelada: clique em “Scripts de build desatualizados” no canto superior direito para sincronizar e tente novamente',
  '构建脚本不是最新（{files}），已中止上传：点右上角「构建脚本需更新」同步后再试':
    'Os scripts de build estão desatualizados ({files}) — upload cancelado: clique em “Scripts de build desatualizados” no canto superior direito para sincronizar e tente novamente',
  '— 进程结束，退出码 {code} —': '— processo encerrado, código de saída {code} —',
  '构建失败，退出码 {code}': 'Falha no build, código de saída {code}',
  '构建没能启动': 'Não foi possível iniciar o build',
  '内容已经进本地服务器了 —— 重启 Steam 就能下到':
    'O conteúdo já está no servidor local — reinicie a Steam para baixá-lo',
  '构建成功，但 htdocs 里还是空的': 'Build concluído, mas o htdocs continua vazio',

  // System notifications
  '出错了': 'Algo deu errado',
  '检查配置通过': 'Configuração aprovada',
  '内容已送进本地服务器': 'Conteúdo entregue ao servidor local',
  '预览完成': 'Pré-visualização concluída',
  '上传完成': 'Upload concluído',
  '全部 App': 'Todos os apps',
  '{who} · 退出码 {code}': '{who} · código de saída {code}',
  '{who} · 结构与排除规则都没问题': '{who} · estrutura e regras de exclusão estão corretas',
  '{who} · 重启 Steam 后就能从本机下到': '{who} · reinicie a Steam para baixar desta máquina',
  '{who} · 空跑成功，没有上传任何东西': '{who} · execução de teste concluída — nada foi enviado',
  '{who} · 去 Steamworks 把这次构建上线': '{who} · publique este build no Steamworks',
  '> check.ps1（所有 App）': '> check.ps1 (todos os apps)',
  '(全部)': '(todos)',

  // Depot add/remove / drag and drop / import
  '一个都没勾': 'Nada marcado',
  '加了 {n} 个，失败：{list}': 'Adicionados: {n}, falha: {list}',
  '；': '; ',
  '已加入 {n} 个 Depot': '{n} depot adicionado|{n} depots adicionados',
  '这个 App 还没有 AppID，读不了后台': 'Este app ainda não tem AppID — não é possível ler o backend',
  '需要先在设置里保存 Steam 账号密码': 'Salve primeiro a conta e a senha da Steam em Configurações',
  '读不到后台': 'Não foi possível ler o backend',
  '本地已经有 Depot {id}（{platform}）了': 'O depot {id} ({platform}) já existe localmente',
  '本地还没有这个 DepotID。点右上角「读后台」能核对后台有没有。':
    'Este DepotID ainda não existe localmente. Clique em “Ler backend” no canto superior direito para verificar se ele existe no backend.',
  '后台有：{platform} · 最近构建 {id}': 'No backend: {platform} · build mais recente {id}',
  '后台有：{platform} · 还没有构建': 'No backend: {platform} · ainda sem builds',
  '后台这个 App 下没有这个 DepotID —— 要么打错了，要么后台还没建':
    'Não existe este DepotID neste app no backend — ou foi digitado errado, ou ainda não foi criado no backend',
  '已新建 Depot {file}': 'Depot {file} criado',
  '已把 {n} 个 vdf 收进 scripts\\{dir}':
    '{n} vdf movido para scripts\\{dir}|{n} arquivos vdf movidos para scripts\\{dir}',
  '已保存（文件重命名为 {file}）': 'Salvo (arquivo renomeado para {file})',
  '添加失败': 'Falha ao adicionar',
  '已添加 Depot {id}，并建好目录 {path}': 'Depot {id} adicionado e pasta {path} criada',
  '已添加 Depot {id}': 'Depot {id} adicionado',
  '删除失败': 'Falha ao excluir',
  '已删除该 Depot': 'Depot excluído',
  '已打开登录窗口：在里面的 steamcmd 提示符下执行 login {account}':
    'Janela de login aberta: execute login {account} no prompt do steamcmd dentro dela',
  '<账号>': '<conta>',
  '正在中止…': 'Interrompendo...',
  '已提交验证码': 'Código enviado',
  '读不出来': 'Não foi possível ler',
  '没什么可同步的': 'Nada para sincronizar',
  '补不进来': 'Não foi possível adicionar',
  '已把 Depot {id} 补进本地': 'Depot {id} adicionado localmente',
  '读不了这个路径': 'Não é possível ler este caminho',
  '先选一个 App': 'Selecione um app primeiro',
  '放不进去': 'Não foi possível soltar aí',
  '已复制进 {path}': 'Copiado para {path}',
  '先选一个有 AppID 的 App': 'Selecione primeiro um app que tenha AppID',
  '清空失败': 'Falha ao limpar',
  '已清空 {app} 的 Steam 成就': 'Conquistas da Steam de {app} foram limpas',
  '检查文件失败': 'Falha na verificação de arquivos',
  'Depot {id}：发现 {n} 个会挡住上传的问题':
    'Depot {id}: {n} problema que bloqueia o upload|Depot {id}: {n} problemas que bloqueiam o upload',
  'Depot {id}：通过，有 {n} 个警告可以看一眼':
    'Depot {id}: aprovado, com {n} aviso para conferir|Depot {id}: aprovado, com {n} avisos para conferir',
  'Depot {id}：检查通过，没有发现问题': 'Depot {id}: verificação aprovada — nenhum problema encontrado',

  // Local content server / save flag
  '改不了': 'Não foi possível alterar',
  '这个 App 的构建会传进本地内容服务器': 'Os builds deste app serão enviados para o servidor de conteúdo local',
  '已改回正常上传 Steam': 'Voltou a enviar normalmente para a Steam',
  '已更新玩家存档标记': 'Marcação de save do jogador atualizada',
  '本地内容服务器已启动：{url}': 'Servidor de conteúdo local iniciado: {url}',
  '本地内容服务器已停': 'Servidor de conteúdo local parado',
  '写不了 steam_dev.cfg': 'Não é possível gravar steam_dev.cfg',
  '已写入 {file}{backup}': 'Gravado {file}{backup}',
  '（原文件备份成 .bak）': ' (arquivo original salvo como .bak)',
  '内容服务器起不来': 'Não foi possível iniciar o servidor de conteúdo',
  '写不进 vdf': 'Não é possível gravar no vdf',
  '打不开': 'Não foi possível abrir',
  '密码没存上': 'Não foi possível salvar a senha',
  '保存失败': 'Falha ao salvar',
  '已保存': 'Salvo',
  '读取失败': 'Falha ao ler',
  '启动失败': 'Falha ao iniciar',
  '还在处理上一个导入，稍等一下': 'Ainda processando a importação anterior — aguarde um instante',

  // Backend depots: Web API first, platform info via steamcmd later
  '部分 Depot 的平台还在识别…': 'Ainda identificando a plataforma de alguns depots...',
  '有 Depot 的平台没认出来': 'A plataforma de alguns depots não pôde ser identificada',
  '后台列表读到了，正在补平台信息…': 'Lista do backend recebida — buscando informações de plataforma...',
  '已读到 {n} 个 Depot，正在补平台信息…':
    '{n} depot encontrado — buscando informações de plataforma...|{n} depots encontrados — buscando informações de plataforma...',
  '后台读到了 {n} 个 Depot，但补平台信息失败：{error}':
    '{n} depot lido do backend, mas falha ao buscar plataforma: {error}|{n} depots lidos do backend, mas falha ao buscar plataforma: {error}'
}
