export default {
  // Interface language
  '界面语言': 'Idioma da interface',
  '跟随系统': 'Seguir o sistema',
  '跟随系统 → {name}': 'Seguindo o sistema → {name}',

  // Settings page: page layout
  'SDK 路径': 'Caminho do SDK',
  '项目文件夹默认创建位置': 'Local padrão de criação da pasta do projeto',
  '默认项目文件夹不能为空': 'A pasta padrão do projeto não pode ficar vazia',
  '默认项目文件夹已保存': 'Pasta padrão do projeto salva',
  '选择…': 'Selecionar…',
  '保存': 'Salvar',

  // Settings page: SDK path
  '打开 Steamworks 官方下载页。要登录有该 App 权限的 Steamworks 账号，没有匿名直链':
    'Abre a página oficial de downloads do Steamworks. É preciso fazer login com uma conta Steamworks que tenha acesso a este app; não há link direto anônimo',
  '下载 Steamworks SDK': 'Baixar o SDK do Steamworks',
  '在资源管理器里打开构建目录：{path}': 'Abrir a pasta de build no Explorador de Arquivos: {path}',
  '还没检测到构建目录，先把上面的 SDK 路径指到解压后的 SteamSDK':
    'Nenhuma pasta de build detectada ainda — aponte o caminho do SDK acima para o SteamSDK extraído primeiro',
  '构建目录': 'Pasta de build',
  '还没装 SDK —— 下完解压到任意目录，再把上面的路径指过去':
    'SDK ainda não instalado — baixe, extraia em qualquer pasta e aponte o caminho acima para ela',
  'SDK 根目录': 'Raiz do SDK',
  'scripts 目录': 'pasta scripts',
  'output 目录': 'pasta output',
  '把工具自带的 build.ps1 / check.ps1 写进 SDK 的 tools\\ContentBuilder（内容一样的不重写）':
    'Grava os build.ps1 / check.ps1 incluídos na ferramenta em tools\\ContentBuilder do SDK (arquivos com o mesmo conteúdo não são regravados)',
  '写入中…': 'Gravando...',
  '安装/修复脚本': 'Instalar/reparar scripts',
  '这个安装包不完整（缺自带的 {files}）—— 重新装一次工具':
    'Este pacote de instalação está incompleto (não inclui {files}) — reinstale a ferramenta',
  '{files} 没写进去': 'Não foi possível gravar {files}',
  '脚本和工具自带的版本不一致': 'Os scripts estão diferentes da versão incluída na ferramenta',
  '写入失败': 'Falha ao gravar',
  '已写入 {n} 个脚本': '{n} script gravado|{n} scripts gravados',
  '脚本已是最新': 'Os scripts já estão atualizados',
  '路径已保存，检查已刷新': 'Caminho salvo, verificação atualizada',
  '打不开构建目录': 'Não foi possível abrir a pasta de build',

  // Settings page: sign-in credentials
  '登录凭据': 'Credenciais de login',
  '已保存': 'Salvo',
  '未保存': 'Não salvo',
  '系统不支持加密存储': 'Este sistema não oferece armazenamento criptografado',
  'Steam 账号名（不是邮箱）': 'Nome da conta Steam (não é o e-mail)',
  'Steam 密码': 'Senha da Steam',
  'Steam Guard 验证码': 'Código do Steam Guard',
  '例如 K4F2B': 'Ex.: K4F2B',
  '等你在手机上点确认 —— 打开 Steam App，点「确认登录」':
    'Aguardando sua confirmação no celular — abra o app Steam e toque em “Confirmar login”',
  '正在用 steamcmd 登录，第一次要十几秒…':
    'Fazendo login com o steamcmd — a primeira vez leva cerca de dez segundos...',
  '登录验证通过，账号和密码已保存': 'Login verificado — conta e senha salvas',
  'Steam 说密码不对（Invalid Password）——账号名不是邮箱，检查一下大小写':
    'A Steam recusou a senha (Invalid Password) — o nome da conta não é um e-mail; verifique maiúsculas e minúsculas',
  'Steam 要一个 Steam Guard 验证码，填到上面后再点一次「登录 Steam」':
    'A Steam pede um código do Steam Guard — preencha acima e clique novamente em “Fazer login na Steam”',
  '等手机确认超时了 —— 在 Steam App 右下角盾牌里点「确认登录」后再试':
    'Tempo esgotado aguardando a confirmação no celular — toque em “Confirmar login” no escudo do canto inferior direito do app Steam e tente novamente',
  'Steam 暂时限制了登录尝试（Rate Limit），等几分钟再试':
    'A Steam limitou temporariamente as tentativas de login (Rate Limit) — aguarde alguns minutos e tente novamente',
  '找不到 steamcmd.exe —— 先在上面把 SDK 路径配对':
    'steamcmd.exe não encontrado — primeiro aponte o caminho correto do SDK acima',
  '先填 Steam 账号名': 'Preencha o nome da conta Steam primeiro',
  '先填 Steam 密码': 'Preencha a senha da Steam primeiro',
  '密码没存上': 'Não foi possível salvar a senha',
  '登录没成功，也没认出具体原因': 'O login não foi concluído e o motivo não pôde ser identificado',
  '打开系统命令行窗口，自己用 steamcmd 登录（内置窗口打不开时用这个）':
    'Abrir uma janela de linha de comando do sistema e fazer login com o steamcmd manualmente (use se a janela integrada não abrir)',
  '打开 steamcmd': 'Abrir o steamcmd',
  '删除登录凭证': "Excluir credenciais",
  '正在登录…': 'Fazendo login...',
  '登录 Steam': "Fazer login",

  // Settings page: Web API key
  'Steamworks Web API 密钥': 'Chave da Web API do Steamworks',
  '已保存 ····{tail}': 'Salvo ····{tail}',
  '32 位十六进制 Publisher 密钥': 'Chave Publisher hexadecimal de 32 dígitos',
  '加密保存': 'Salvar criptografada',
  '清除': 'Limpar',
  '测试中…': 'Testando...',
  '测试密钥': 'Testar chave',
  '获取密钥': 'Obter chave',
  '密钥已用 DPAPI 加密保存': 'Chave criptografada com DPAPI e salva',
  '已清除密钥': 'Chave removida',
  '密钥无效或权限不够（需要 Publisher 级别）':
    'A chave é inválida ou não tem permissão suficiente (nível Publisher necessário)',
  "本地密钥": "Chave local",
  "服务器中转": "Servidor relay",
  "服务器地址": "Endereço do servidor",
  "服务器访问密钥": "Chave de acesso do servidor",
  "已保存，留空则不修改": "Salvo — deixe em branco para não alterar",
  "测试连接": "Testar conexão",
  "打开服务器管理页": "Abrir página de administração do servidor",
  "服务器配置已保存": "Configurações do servidor salvas",
  "已清除服务器配置": "Configurações do servidor limpas",
  "服务器地址格式不正确": "Endereço do servidor inválido",
  "请输入服务器访问密钥": "Digite a chave de acesso do servidor",
  "还没有配置 Web API 中转服务器": "Nenhum servidor relay da Web API configurado",
  "连接 Web API 中转服务器失败：{message}": "Não foi possível conectar ao servidor relay da Web API: {message}",
  "中转服务器拒绝访问：服务器访问密钥无效或已失效": "O servidor relay negou o acesso: a chave de acesso é inválida ou expirou",
  "中转服务器还没有配置 Steamworks Web API 密钥": "O servidor relay não tem uma chave da Steamworks Web API configurada",
  '密钥可用，能看到 {n} 个 App': 'Chave válida — {n} app visível|Chave válida — {n} apps visíveis',

  // Settings page: interface zoom
  '界面缩放': 'Zoom da interface',
  '缩小 5%': 'Reduzir 5%',
  '界面缩放百分比': 'Porcentagem do zoom da interface',
  '放大 5%': 'Aumentar 5%',

  // Settings page: about and updates
  '关于': 'Sobre',
  '读取版本中…': 'Lendo versão...',
  '有新版本 v{version}': 'Nova versão v{version} disponível',
  '已是最新': 'Atualizado',
  '检查中…': 'Verificando...',
  '检查更新': 'Verificar atualizações',
  '新版本': 'Nova versão',
  '（当前 v{current}）': ' (atual v{current})',
  '增量下载': 'Download incremental',
  '（全量 {size}）': ' (completo {size})',
  '未知大小': 'Tamanho desconhecido',
  '下载新版安装包；装在系统里的版本会走增量下载':
    'Baixar o instalador da nova versão; instalações no sistema usam download incremental',
  'GitHub 这次没返回 release 的资产列表（刚发版时偶尔会这样）。过一会儿再点一次「检查更新」就有了，或者点「在 GitHub 上看」手动下载。':
    'O GitHub não retornou a lista de arquivos da release desta vez (às vezes acontece logo após o lançamento). Aguarde um pouco e clique novamente em “Verificar atualizações”, ou clique em “Ver no GitHub” para baixar manualmente.',
  '下载中…': 'Baixando...',
  '下载更新': 'Baixar atualização',
  '没读到安装包': 'Instalador não encontrado',
  '打开下载位置': 'Abrir local do download',
  '重启并安装': 'Reiniciar e instalar',
  '在 GitHub 上看': 'Ver no GitHub',
  '这次没读到 release 的安装包列表（刚发版时偶尔会这样）。过一会儿再点「检查更新」，或者点「在 GitHub 上看」手动下载。':
    'Não foi possível ler a lista de instaladores da release desta vez (às vezes acontece logo após o lançamento). Aguarde um pouco e clique em “Verificar atualizações”, ou clique em “Ver no GitHub” para baixar manualmente.',
  '便携版没有安装目录，也覆盖不了正在运行的自己。':
    'A versão portátil não tem pasta de instalação nem consegue substituir a si mesma em execução.',
  '点「打开下载位置」，关掉工具，用新版替换掉你那个 exe 就行。':
    'Clique em “Abrir local do download”, feche a ferramenta e substitua seu exe pela nova versão.',
  '增量包已经下好了（只下了改动的部分）。':
    'O pacote incremental foi baixado (apenas as partes alteradas).',
  '安装包已经下好了。': 'O instalador foi baixado.',
  '点「重启并安装」会关掉工具、起安装程序。':
    'Clicar em “Reiniciar e instalar” fecha a ferramenta e abre o instalador.',
  'SteamPipe 文档': 'Documentação do SteamPipe',
  'Steamworks 构建页': 'Página de builds do Steamworks',
  'GitHub 仓库': 'Repositório no GitHub',
  '开发者信息': 'Informações dos desenvolvedores',
  '开源协议': 'Licença de código aberto',

  // Build history
  '构建历史': 'Histórico de builds',
  '下的所有构建日志': '— todos os logs de build nele',
  '最近': 'Recentes',
  '筛选文件名': 'Filtrar por nome de arquivo',
  '在资源管理器里打开构建文件夹': 'Abrir a pasta de build no Explorador de Arquivos',
  '构建文件夹': 'Pasta de build',
  '刷新': 'Atualizar',
  '全部': 'Todos',
  '还没有构建日志': 'Nenhum log de build ainda',
  '跑一次「检查配置」或「预览上传」，日志会落在 output 目录并出现在这里。':
    'Execute “Verificar configuração” ou “Pré-visualizar upload”; os logs ficam na pasta output e aparecem aqui.',
  '选一个日志': 'Selecione um log',
  '读取失败：{error}': 'Falha ao ler: {error}',
  '读取中…': 'Carregando...',
  '选一个日志看内容': 'Selecione um log para ver o conteúdo',
  '左边列表里点一下文件名；这里会显示明文，可以全选复制。':
    'Clique em um nome na lista à esquerda; o texto aparece aqui e pode ser selecionado e copiado.',

  // Steam sign-in console
  'Steam 登录控制台': 'Console de login da Steam',
  '跑的就是 SDK 里的 steamcmd。已保存账号时会自动发 login 命令，密码 / 验证码在下面输入框回车发送。':
    'Executa o steamcmd do SDK. Com uma conta salva, o comando login é enviado automaticamente; digite a senha / o código na caixa abaixo e pressione Enter.',
  '关闭控制台': 'Fechar console',
  '未连接': 'Desconectado',
  '等待输入': 'Aguardando entrada',
  '等待手机确认': 'Aguardando confirmação no celular',
  '已结束': 'Encerrado',
  'Steam 正在等你手机上点确认': 'A Steam está aguardando sua confirmação no celular',
  '—— 拿出手机打开 Steam App，点右下角盾牌图标里的「确认登录」。':
    '— Pegue o celular, abra o app Steam e toque em “Confirmar login” no ícone de escudo do canto inferior direito.',
  '不用在下面输任何东西，确认完它自己会继续。':
    'Não é preciso digitar nada abaixo — ele continua sozinho após a confirmação.',
  '正在启动 steamcmd…': 'Iniciando o steamcmd...',
  '输入密码 / 验证码 / steamcmd 命令，回车发送':
    'Digite senha / código / comando do steamcmd e pressione Enter para enviar',
  '发送': 'Enviar',
  '发送 Ctrl+C 中断当前命令': 'Enviar Ctrl+C para interromper o comando atual',
  '内置控制台启动失败': 'Falha ao iniciar o console integrado',
  '[无法启动内置控制台]': '[Não foi possível iniciar o console integrado]',
  '未知错误': 'Erro desconhecido',
  '可以退回设置页点「打开 steamcmd」登录。':
    'Você pode voltar às Configurações e clicar em “Abrir o steamcmd” para fazer login.',
  '[steamcmd 已退出，退出码 {code}]': '[steamcmd encerrado com código {code}]',
  '控制台已经结束了': 'O console já foi encerrado',

  // Update download/install buttons
  '取消下载': 'Cancelar download',
  '正在安装…': 'Instalando...',
  '已取消下载': 'Download cancelado',
  'steamcmd 登录成功，账号已保存（本次没有校验密码，未保存密码）':
    'Login do steamcmd concluído — conta salva (a senha não foi verificada nem salva desta vez)'
}
