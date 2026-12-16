export default {
  // Step names and common buttons
  '欢迎': 'Bem-vindo',
  'SDK 路径': 'Caminho do SDK',
  'SteamSDK 路径': 'Caminho do SteamSDK',
  '登录 Steam 账号': 'Fazer login na conta Steam',
  '下一步': 'Avançar',
  '正在验证…': 'Verificando...',
  '验证通过': 'Verificado',
  '完成': 'Concluir',
  '上一步': 'Voltar',
  '跳过': 'Pular',
  '跳过教程': 'Pular tutorial',
  '新手教程': 'Início rápido',

  // Welcome page
  '一份 SDK 管所有 App / Depot / 版本，不用给每个版本复制一份 SDK。':
    'Um único SDK atende todos os apps, depots e builds — não é preciso copiar o SDK para cada versão.',
  '告诉它你的': 'Aponte para sua',
  'SteamSDK 在哪': 'pasta do SteamSDK',
  '，它就能读到你配好的 App 和 Depot': ', e ele lê os apps e depots que você já configurou',
  '填一次': 'Informe sua',
  'Steam 账号': 'conta Steam',
  '，之后检查配置、空跑、正式上传都在界面里点':
    ', e depois verifique a configuração, faça um teste ou envie de verdade direto nesta janela',
  '一个 App 一个项目文件夹，下面按平台挂 Depot ——':
    'Um app, uma pasta do projeto, com um depot por plataforma —',
  '一次构建全平台一起传': 'um build envia todas as plataformas juntas',

  // Step 1: SDK path
  '重新扫一遍常见位置': 'Verificar novamente os locais comuns',
  '正在找…': 'Procurando...',
  '重新识别': 'Verificar novamente',
  '自动找到的': 'Encontrado automaticamente',
  '✓ 用的是这个': '✓ Usando este',
  '有 steamcmd': 'steamcmd encontrado',
  '缺 steamcmd': 'steamcmd ausente',
  '手动指定': 'Definir manualmente',
  '选择…': 'Selecionar…',
  '打开 Steamworks 官方下载页。要登录有该 App 权限的 Steamworks 账号，没有匿名直链':
    'Abre a página oficial de downloads do Steamworks. É preciso fazer login com uma conta Steamworks que tenha acesso a este app; não há link direto anônimo',
  '下载 Steamworks SDK': 'Baixar o SDK do Steamworks',

  // Step 2: sign in to Steam
  '已完成登录': 'Login já concluído',
  'steamcmd 里存着这个账号的登录令牌，构建不用再输密码。直接点「完成」就行。':
    'O steamcmd já tem um token de login para esta conta, então os builds não pedem a senha novamente. Basta clicar em “Concluir”.',
  '正在看这台机器登录过没有…': 'Verificando se esta máquina já tem login...',
  'steamcmd 要用它上传构建，也用来读你后台配好的 Depot 列表。':
    'O steamcmd usa essa conta para enviar builds e para ler a lista de depots configurada no backend.',
  '不需要 Steamworks 管理员。': 'Você não precisa de uma conta de administrador do Steamworks.',
  '账号名（不是邮箱）': 'Nome da conta (não é o e-mail)',
  '例如 my_steam_login': 'Ex.: my_steam_login',
  '密码': 'Senha',
  '留空就先不存': 'Deixe em branco para não salvar agora',
  '密码用 Windows DPAPI 加密后存在本机，只有当前 Windows 用户能解 —— 不进命令行参数、不写进任何日志。不存也行，每次构建会问你要。':
    'A senha é criptografada com o Windows DPAPI e armazenada nesta máquina; só o usuário atual do Windows consegue descriptografá-la. Ela nunca entra em argumentos de linha de comando nem em logs. Salvar é opcional — você pode digitá-la a cada build.',

  // Sign-in status lines
  '检查失败：{error}': 'Falha na verificação: {error}',
  '已登录{who} —— steamcmd 记住了，以后构建不用再输密码':
    'Login feito{who} — o steamcmd lembrou, então os builds não pedem a senha novamente',
  '已保存密码，构建时会自动填': 'Senha salva — será preenchida automaticamente nos builds',
  '还没检测到登录凭据': 'Nenhuma credencial de login detectada ainda',
  '等你在手机上点确认 —— 打开 Steam App，点「确认登录」':
    'Aguardando sua confirmação no celular — abra o app Steam e toque em “Confirmar login”',
  '正在用你填的账号登录 steamcmd，第一次要十几秒…':
    'Fazendo login no steamcmd com a conta informada — na primeira vez leva cerca de 15 segundos...',
  '正在验证登录状态…': 'Verificando o status do login...',
  '等太久了 —— 网络慢，或者手机那边一直没确认。可以点「跳过」，构建时再试':
    'Demorou demais — a rede está lenta ou a confirmação no celular não chegou. Você pode clicar em “Pular” e tentar de novo no build',
  '账号密码没问题 —— steamcmd 已经登录并记住了（{account}）':
    'Conta e senha corretas — o steamcmd fez login e lembrou ({account})',
  'steamcmd 用它以前缓存的令牌登录成功了（{account}）。你这次填的密码没被校验 —— 想真的验一次，先去设置里「删除登录凭证」':
    'O steamcmd entrou com um token salvo anteriormente ({account}). A senha que você digitou não foi verificada — para testá-la de verdade, use “Excluir credenciais de login” nas Configurações primeiro',
  'Steam 说密码不对（Invalid Password）。检查一下大小写，账号名不是邮箱':
    'A Steam recusou a senha (Invalid Password). Verifique maiúsculas e minúsculas; o nome da conta não é um e-mail',
  '一直在等你手机上确认，没等到。手机上打开 Steam App → 右下角盾牌图标里那条「确认登录」，点了它这就能过':
    'Aguardamos a confirmação no seu celular, mas ela não chegou. Abra o app Steam no celular → toque em “Confirmar login” no ícone de escudo do canto inferior direito e isto vai prosseguir',
  'Steam 要一个 Steam Guard 验证码（不是手机确认那种）—— 填到下面再点一次「完成」':
    'A Steam pede um código do Steam Guard (não é a confirmação no celular) — preencha abaixo e clique em “Concluir” novamente',
  'Steam 暂时限制了登录尝试（Rate Limit）。等几分钟再点一次':
    'A Steam limitou temporariamente as tentativas de login (Rate Limit). Aguarde alguns minutos e tente novamente',
  '找不到 steamcmd.exe —— 回上一步把 SDK 路径配对':
    'steamcmd.exe não encontrado — volte um passo e corrija a pasta do SDK',
  '账号名是空的': 'O nome da conta está vazio',
  '登录没成功，也没认出具体原因。点「跳过」先继续，构建时能看到 steamcmd 的原始输出':
    'O login não foi concluído e o motivo não foi reconhecido. Clique em “Pular” para continuar — a saída original do steamcmd aparecerá durante o build',

  // Phone confirmation (steamcmd waiting for token)
  'Steam 正在等你手机上点确认': 'A Steam está aguardando sua confirmação no celular',
  '拿出手机，打开': 'Pegue o celular e abra',
  '点右下角的': 'No canto inferior direito, toque no ',
  '盾牌图标': 'ícone de escudo',
  '，里面有一条「确认登录」': ', onde há uma solicitação “Confirmar login”',
  '点它。这边会自己继续，': 'Toque nela — este lado continua sozinho, ',
  '不用在这个窗口里做任何操作': 'você não precisa fazer nada nesta janela',

  // Steam Guard code
  'Steam Guard 验证码': 'Código do Steam Guard',
  '例如 K4F2B': 'Ex.: K4F2B',
  '在手机 Steam App 的「Steam 令牌」页，或者 Steam 发来的邮件里。填好点下面的「完成」。':
    'Está na página “Steam Guard” do app Steam no celular ou no e-mail que a Steam enviou. Preencha e clique em “Concluir” abaixo.'
}
