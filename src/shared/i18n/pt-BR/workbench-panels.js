export default {
  // BranchPanel: title / branch pill
  '从后台刷新分支（Web API GetAppBetas）': 'Atualizar branches do backend (Web API GetAppBetas)',
  'default 无效，Steam 会改为空': 'default é inválido — a Steam o transforma em vazio',
  '分支设为 default 无效：Steam 会把它当作空，不自动发布到任何分支':
    'Definir o branch como default é inválido: a Steam o trata como vazio e não publica automaticamente em nenhum branch',

  // BranchPanel: branch buttons / new / manage
  '分支': 'Branches',
  '后台 BuildID {id}{desc}': 'BuildID no backend {id}{desc}',
  '后台分支（Web API）': 'Branch do backend (Web API)',
  '本机记下的分支': 'Branch salvo localmente',
  '清空分支：构建只生成，不自动设到任何分支（上传后可在「生成版本上线」面板上线）':
    'Limpar branch: o build é apenas gerado e não é atribuído automaticamente a nenhum branch (após o envio, publique em “Publicar builds”)',
  '不设分支': 'Sem branch',
  '管理本机记录的分支；后台分支只读': 'Gerencie os branches salvos localmente; branches do backend são somente leitura',
  '管理分支': 'Gerenciar branches',
  '分支已切换到 "{branch}"': 'Branch alterado para “{branch}”',
  '已清空分支：构建只生成，不自动设到任何分支':
    'Branch limpo: o build é apenas gerado e não é atribuído automaticamente a nenhum branch',

  // ConsoleLog: header
  '构建输出': 'Saída do build',
  '退出码 {code}': 'Código de saída {code}',
  '{n} 行': '{n} linha|{n} linhas',
  '打开后 steamcmd 会逐个文件打印，日志会长很多 —— 排查「到底传了哪些文件」时才需要':
    'Quando ativado, o steamcmd exibe cada arquivo, e o log fica bem maior — use só para investigar “quais arquivos foram enviados”',
  '详细日志': 'Log detalhado',
  '自动滚动': 'Rolagem automática',
  '复制': 'Copiar',
  '清空': 'Limpar',
  '中止': 'Abortar',

  // ConsoleLog: input needed / upload succeeded
  '等你在手机上点确认…（盾牌图标 → 确认登录）':
    'Aguardando sua confirmação no celular... (ícone de escudo → Confirmar login)',
  '输入后回车': 'Digite e pressione Enter',
  '提交': 'Enviar',
  'Steam 要 Steam Guard 验证码 —— 手机 Steam App 的「Steam 令牌」页或邮件里的那串码':
    'A Steam está pedindo um código do Steam Guard — o código da página “Steam Guard” do app Steam no celular ou do e-mail',
  '验证码': 'Código',
  '带验证码重试': 'Tentar novamente com o código',
  '上传成功，已自动上线到「{branch}」分支（BuildID {id}）。':
    'Envio concluído: o build foi publicado automaticamente no branch “{branch}” (BuildID {id}).',
  '上传成功，但未设置上线分支（BuildID {id}）。':
    'Envio concluído, mas nenhum branch de publicação foi definido (BuildID {id}).',
  '上传成功，但「{branch}」分支尚未指向这次构建（BuildID {id}）。':
    'Envio concluído, mas o branch “{branch}” ainda não aponta para este build (BuildID {id}).',
  '知道了': 'Entendi',

  // NewDepotSlideover: header / backend read
  '新建 Depot': 'Novo depot',
  '只在本地记录，不会写进 vdf': 'Registrado apenas localmente; não é gravado no vdf',
  '用 steamcmd + 已保存的 Steam 账号读后台这个 App 的 Depot 列表':
    'Ler no backend a lista de depots deste app com steamcmd + a conta Steam salva',
  '读后台': 'Ler backend',

  // NewDepotSlideover: fields
  'Depot 名称': 'Nome do depot',
  '例如 MyGame Content': 'Ex.: MyGame Content',
  '例如 1234561': 'Ex.: 1234561',
  '后台新建时如果留空，Steam 会自动分配一个':
    'Se deixar em branco ao criar no backend, a Steam atribui um automaticamente',
  '操作系统': 'Sistema operacional',
  '架构': 'Arquitetura',
  '本地 · SteamPipe': 'Local · SteamPipe',
  'vdf 里真正生效的部分': 'A parte que realmente vale no vdf',
  '这个 App 已经有 {platform} 的 Depot（{id}）。':
    'Este app já tem um depot para {platform} ({id}).',
  '确实要再加一个同平台的': 'Sim, adicionar outro depot da mesma plataforma',

  // NewDepotSlideover: output preview / footer buttons
  '会写出什么': 'O que será criado',
  '＋ 脚本': '+ Script',
  '＋ 目录': '+ Pasta',
  '（未填）': '(não preenchido)',
  '创建 Depot': 'Criar depot',

  // AppHeader: status pill / basic info
  '读取失败': 'Falha ao ler',
  'AppID 冲突': 'Conflito de AppID',
  '{n} 项待处理': '{n} item requer atenção|{n} itens requerem atenção',
  '改 AppID / 描述 / 项目文件夹 / 构建缓存目录':
    'Alterar AppID / descrição / pasta do projeto / pasta de cache do build',
  '编辑': 'Editar',
  '{n} 个 Depot': '{n} depot|{n} depots',
  '构建脚本': 'Script de build',

  // AppHeader: AppID conflict block
  '同时被这些本地 App 使用：': 'também é usado por estes apps locais:',
  '。': '.',
  '给其中一个跑构建，内容会传到': 'Ao gerar um build para um deles, o conteúdo será enviado para ',
  '同一个 Steam App': 'o mesmo app Steam',
  ' 上。请到 Steamworks 后台核对各自的 AppID —— 本地读不到，只有后台有。':
    '. Confira o AppID de cada um no backend do Steamworks — não é possível lê-lo localmente; só o backend tem essa informação.',

  // AppHeader: needs-attention list
  '待处理': 'Requer atenção',
  '{n} 项': '{n} item|{n} itens',
  '另有 {n} 项已忽略（在「编辑」里恢复）':
    'Mais {n} ignorado (restaure em Editar)|Mais {n} ignorados (restaure em Editar)',
  '只这一次不提示 —— 重开应用会回来': 'Ignorar só desta vez — volta ao reabrir o app',
  '写进设置，以后都不再提示（原文完全一样才算同一条，路径变了会重新报）。想恢复去「编辑」里':
    'Salvar nas configurações e nunca mais mostrar (só a mensagem idêntica conta como o mesmo item; se o caminho mudar, será mostrado de novo). Para restaurar, abra Editar.',
  '读取 App 失败': 'Falha ao carregar o app'
}
