export default {
  // Backend depot reading
  '还没有配置 Steam 账号名（设置 → 账号）': 'Nenhum nome de conta Steam configurado ainda (Configurações → Conta)',
  '需要 Steam 账号 {account} 的密码才能用 steamcmd 查后台 Depot（设置里没存密码）':
    'O steamcmd precisa da senha da conta Steam {account} para consultar os depots do backend (nenhuma senha salva em Configurações)',
  'steamcmd 查询失败：{message}': 'Falha na consulta do steamcmd: {message}',
  '想在向导里直接读后台 Depot，二选一：\n  • 在「设置」里保存 Steam 账号密码（用上传构建的那个账号），或者\n  • 找管理员要一个 Steamworks Web API 密钥，填在「设置」里。':
    'Para ler os depots do backend direto no assistente, escolha uma opção:\n  • Salve a senha da conta Steam (a mesma usada nos envios) em Configurações, ou\n  • Peça uma chave da Web API do Steamworks a um administrador e preencha em Configurações.',
  '这个 App 没有 AppID，没法查后台': 'Este app não tem AppID, então não é possível consultar o backend',
  '还没有配置 Web API 密钥': 'Nenhuma chave da Web API configurada ainda',

  // SDK path and build scripts
  '还没设置 SDK 路径': 'O caminho do SDK ainda não foi definido',
  'SDK 路径里没有 tools\\ContentBuilder': 'O caminho do SDK não contém tools\\ContentBuilder',
  '找不到 {label} —— SDK 路径没指向带 tools\\ContentBuilder 的目录：{path}':
    'Não foi possível encontrar {label} — o caminho do SDK não aponta para uma pasta com tools\\ContentBuilder: {path}',
  '缺少 {label}，工具自带的也没能写进去（{dir}）。到设置里点「安装/修复脚本」重试。':
    '{label} está ausente e a cópia incluída na ferramenta também não pôde ser gravada ({dir}). Clique em “Instalar/reparar scripts” nas Configurações para tentar novamente.',
  '拒绝访问 ContentBuilder 之外的路径：{path}': 'Acesso negado a caminho fora de ContentBuilder: {path}',
  '选择 SteamSDK 根目录': 'Selecionar a pasta raiz do SteamSDK',
  '找不到 {path}': 'Não foi possível encontrar {path}',
  'build.ps1 未找到，请在设置里检查 SDK 路径': 'build.ps1 não encontrado — verifique o caminho do SDK em Configurações',

  // Local server / notifications / achievements
  '服务器没在跑，先点「启动」。': 'O servidor não está em execução. Clique em “Iniciar” primeiro.',
  'http://127.0.0.1:{port}/ 没有应答 —— 端口上可能挂着别的东西。先「停止」再「启动」一次。':
    'http://127.0.0.1:{port}/ não responde — pode haver outra coisa usando a porta. Clique em “Parar” e depois em “Iniciar” novamente.',
  '系统不支持通知': 'Este sistema não oferece notificações',
  '没选中 App。': 'Nenhum app selecionado.',
  '这个 App 的构建脚本里没有 AppID，清不了成就。':
    'O script de build deste app não tem AppID, então não é possível limpar as conquistas.',
  '清空成就目前只支持 Windows。': 'Limpar conquistas só é suportado no Windows no momento.',

  // Running and sign-in
  '查询超时': 'Tempo esgotado na consulta',
  '参数不对': 'Parâmetros inválidos',
  '检查 {app}': 'Verificar {app}',
  '检查全部': 'Verificar tudo',
  'check.ps1 启动失败': 'Falha ao iniciar check.ps1',
  '还没填 Steam 账号名（设置 → 登录凭据）—— 上传要用它登录 steamcmd。':
    'O nome da conta Steam ainda não foi preenchido (Configurações → Credenciais de login) — ele é necessário para fazer login no steamcmd e enviar.',
  '需要 Steam 账号密码：steamcmd 没有缓存凭据。请在下方输入，或先点「登录一次」。':
    'Senha da conta Steam necessária: o steamcmd não tem credenciais em cache. Digite abaixo ou clique em “Fazer login uma vez” primeiro.',
  '本地服务器': 'Servidor local',
  '正式上传': 'Enviar',
  '找不到可用的终端程序，请使用内置登录控制台。':
    'Nenhum terminal disponível foi encontrado — use o console de login integrado.',

  // Paths and external links
  '路径为空': 'O caminho está vazio',
  '路径不存在：{path}': 'O caminho não existe: {path}',
  '只允许打开 http/https': 'Somente URLs http/https podem ser abertas',

  // Quit confirmation / update install
  '停止任务并退出': 'Parar tarefas e sair',
  '还有任务在运行': 'Ainda há tarefas em execução',
  '还有构建或检查任务在运行': 'Ainda há um build ou verificação em execução',
  '现在退出会中止正在运行的任务。': 'Sair agora interromperá a tarefa em execução.',
  '还有任务在运行，等它结束或中止后再安装更新':
    'Ainda há uma tarefa em execução — aguarde terminar ou interrompa-a antes de instalar a atualização'
}
