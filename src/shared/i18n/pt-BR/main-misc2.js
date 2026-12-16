export default {
  // List separator between entries
  '、': ', ',

  // forget.js: checklist (describeLogin)
  'steamcmd 缓存的登录令牌': 'Token de login em cache do steamcmd',
  '有（下次构建可以免密）': 'Presente (o próximo build dispensa senha)',
  '没有': 'Nenhum',
  'steamcmd 记住的账号名': 'Nome da conta lembrado pelo steamcmd',
  'steamcmd 的用户档案': 'Perfis de usuário do steamcmd',
  '本机保存的密码': 'Senha salva nesta máquina',
  '已加密存盘': 'Armazenada criptografada',
  '构建日志里的账号名': 'Nome da conta nos logs de build',

  // forget.js: cleanup results
  '花括号不配平，没敢写回去': 'Chaves desbalanceadas — o arquivo não foi regravado',
  'steamcmd 的登录令牌和账号名': 'Token de login e nome da conta do steamcmd',
  'config.vdf 没清掉：{message}': 'Não foi possível limpar o config.vdf: {message}',
  '用户档案没删掉：{message}': 'Não foi possível excluir os perfis de usuário: {message}',
  '设置里记住的账号名': 'Nome da conta lembrado nas Configurações',
  '本地凭据没清掉：{message}': 'Não foi possível limpar as credenciais locais: {message}',
  '构建日志里的账号名没清掉 —— steamcmd 正占着这个日志文件。把它的控制台窗口关掉再点一次「删除登录凭证」就行。（{reason}）':
    'Não foi possível remover o nome da conta dos logs de build — o steamcmd está usando o arquivo de log. Feche a janela do console dele e clique novamente em “Excluir credenciais de login”. ({reason})',

  // localserver.js: local content server state and errors
  '进程': 'Processo',
  '找不到 {path} —— 先在「构建目录」里跑一次带本地服务器的构建。':
    'Não foi possível encontrar {path} — execute primeiro um build com o servidor local em “Pasta de build”.',
  '端口 {port} 已经被占用：{holder}。': 'A porta {port} já está em uso: {holder}.',
  '端口 {port} 已经被占用。': 'A porta {port} já está em uso.',
  'Steam 客户端默认只连 80 端口，所以要么把占用它的程序关掉，要么换个端口（换端口后客户端那边多半连不上）。':
    'O cliente Steam só se conecta à porta 80 por padrão, então feche o programa que a está usando ou escolha outra porta (com outra porta o cliente provavelmente não vai conectar).',
  '换一个端口再试。': 'Tente outra porta.',
  '没有权限监听 {port} 端口 —— 1024 以下的端口要管理员身份运行。':
    'Sem permissão para ouvir na porta {port} — portas abaixo de 1024 exigem execução como administrador.',
  '监听 {port} 端口失败：{message}': 'Falha ao ouvir na porta {port}: {message}',
  '服务器起来了但 http://127.0.0.1:{port}/ 没有应答，已经停掉。':
    'O servidor iniciou, mas http://127.0.0.1:{port}/ não respondeu; ele foi parado.',
  '找不到 Steam 安装目录（注册表里没有）': 'Pasta de instalação da Steam não encontrada (não está no registro)',
  '写入失败：{message}': 'Falha ao gravar: {message}',

  // runner.js: run scripts / interactive prompts
  '该任务没有可写入的 stdin': 'Esta tarefa não tem stdin para escrita',
  '任务不存在或已结束': 'A tarefa não existe ou já terminou',
  '脚本不存在：{path}': 'Script não encontrado: {path}',
  'Steam 要你在手机上确认 —— 打开 Steam App，点「确认登录」。这边会自己继续':
    'A Steam precisa que você confirme no celular — abra o app Steam e toque em “Confirmar login”. Este lado continua sozinho',
  '无法启动 {exe}：{message}': 'Não foi possível iniciar {exe}: {message}',

  // scripts.js: install / repair bundled build scripts
  '没有 ContentBuilder 目录 —— 先在设置里选对 SDK 路径':
    'Não há pasta ContentBuilder — primeiro selecione o caminho correto do SDK nas Configurações',
  'ContentBuilder 目录不存在：{path}': 'Pasta ContentBuilder não encontrada: {path}',
  '这个安装包里没找到自带的构建脚本（resources\\scripts），装包不完整':
    'Os scripts de build incluídos (resources\\scripts) não foram encontrados neste pacote de instalação — o pacote está incompleto',
  '自带脚本缺失：{path}': 'Script incluído ausente: {path}',
  '写不进 {dir}（{files}）：{reason} —— 这个目录可能被占用或没有写权限':
    'Não é possível gravar em {dir} ({files}): {reason} — a pasta pode estar em uso ou sem permissão de escrita',
  '安装包里没找到自带的构建脚本': 'Os scripts de build incluídos não foram encontrados no pacote de instalação',

  // Steam Guard notice during build / steamcmd parsing
  'Steam 要 Steam Guard 验证码 —— 构建过程中没法中途补码，本次会失败；结束后在下面输入验证码重试':
    'A Steam pede um código do Steam Guard — não é possível fornecer o código no meio do build, então esta execução falhará; ao terminar, digite o código abaixo para tentar novamente',
  'steamcmd 读到了 AppID {id} 的信息，但输出里没有 depots 数据（可能输出不完整）。':
    'O steamcmd leu as informações do AppID {id}, mas a saída não contém dados de depots (a saída pode estar incompleta).',
  'steamcmd 没读到平台信息': 'O steamcmd não retornou informações de plataforma'
}
