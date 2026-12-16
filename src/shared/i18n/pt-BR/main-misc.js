export default {
  // steam-console.js: local Steam console / clear achievements
  'Steam 没在运行。先打开 Steam 客户端再试。': 'A Steam não está em execução. Abra o cliente Steam e tente novamente.',
  '找不到 Steam 的安装路径（注册表里没有）。': 'Não foi possível encontrar a pasta de instalação da Steam (não está no registro).',
  '没找到 Steam 主窗口。先把 Steam 主界面打开，再试一次。':
    'A janela principal da Steam não foi encontrada. Abra a janela principal da Steam e tente novamente.',
  '切不到 Steam 窗口（可能被别的窗口挡住了）。再试一次。':
    'Não foi possível trazer a janela da Steam para frente (talvez outra janela esteja cobrindo). Tente novamente.',
  '打不开 Steam 控制台页面。': 'Não foi possível abrir a página do console da Steam.',
  '读不到 Steam 窗口的位置。再试一次。': 'Não foi possível ler a posição da janela da Steam. Tente novamente.',
  '点不到 Steam 控制台的输入框（窗口可能在屏幕外）。把 Steam 窗口拖回屏幕里再试。':
    'Não foi possível clicar na caixa de entrada do console da Steam (a janela pode estar fora da tela). Arraste a janela da Steam de volta para a tela e tente novamente.',
  '切到 Steam 后焦点又被别的窗口抢走了。等别的程序安静下来再试一次。':
    'Depois de ir para a Steam, o foco foi roubado por outra janela. Aguarde os outros programas pararem e tente novamente.',
  '模拟键盘输入失败。': 'Falha ao simular a entrada de teclado.',
  '没等到 Steam 控制台的返回。确认 Steam 已登录，然后重试。':
    'O console da Steam não respondeu. Confirme que a Steam está logada e tente novamente.',
  '清空失败，Steam 返回了未知错误。': 'Falha ao limpar: a Steam retornou um erro desconhecido.',
  '这个 App 的构建脚本里没有可用的 AppID。': 'O script de build deste app não tem um AppID utilizável.',
  '写临时脚本失败：{error}': 'Falha ao gravar o script temporário: {error}',
  '清空失败：没拿到 Steam 的返回（{error}）。': 'Falha ao limpar: nenhuma resposta da Steam ({error}).',
  '清空失败：没拿到 Steam 的返回。': 'Falha ao limpar: nenhuma resposta da Steam.',
  '{msg}（当前前台窗口是「{window}」）': '{msg} (a janela em primeiro plano é “{window}”)',
  'Steam 返回「清空失败」。确认这个账号拥有该 App，并且已经登录 Steam。':
    'A Steam retornou “falha ao limpar”. Confirme que esta conta é proprietária do app e está conectada à Steam.',

  // steamapi.js: partner Web API errors and fallback hints
  '还没有配置 Web API 密钥': 'Nenhuma chave da Web API configurada ainda',
  '请求超时（{seconds}s）：{endpoint}': 'Tempo esgotado na requisição ({seconds}s): {endpoint}',
  '网络错误：{error}': 'Erro de rede: {error}',
  '密钥被拒绝（{status}）。三种常见原因：① 密钥打错或已作废；② 这个密钥不是从 Steamworks 后台「用户与权限 → API 密钥」签发的；③ 密钥没有这个 App 的权限。':
  'Chave recusada ({status}). Três causas comuns: ① a chave foi digitada errada ou revogada; ② a chave não foi emitida em “Usuários e permissões → Chaves de API” do backend do Steamworks; ③ a chave não tem permissão para este app.',
  'HTTP {status}：{body}': 'HTTP {status}: {body}',
  '返回的不是 JSON：{body}': 'A resposta não é JSON: {body}',
  'depot {id} 后台没有': 'depot {id} ausente no backend',
  '本地脚本 {file} 写的是 depot {id}（{platform}），但后台 AppID {appId} 下不存在这个 Depot。要么 DepotID 写错了，要么这个 Depot 还没在后台建。':
    'O script local {file} declara o depot {id} ({platform}), mas o app {appId} não tem esse depot no backend. Ou o DepotID está errado, ou o depot ainda não foi criado no backend.',
  'depot {id} 后台还没有任何 Manifest': 'depot {id} ainda não tem nenhum manifesto no backend',
  '后台存在这个 Depot（{name}），但从来没传过内容。':
    'Este depot existe no backend ({name}), mas nenhum conteúdo foi enviado.',
  '后台存在这个 Depot，但从来没传过内容。':
    'Este depot existe no backend, mas nenhum conteúdo foi enviado.',
  'depot {id} 匹配': 'depot {id} correspondente',
  '本地：{local}　后台：{remote}{os}{branch}{build}':
    'Local: {local} · Backend: {remote}{os}{branch}{build}',
  '分支 {branch}': 'branch {branch}',
  '未命名': 'Sem nome',
  '注意：后台这个 Depot 的 Manifest 标的是 {remote}，本地脚本写的是 {local}。平台对不上通常意味着 DepotID 串了。':
    'Atenção: o manifesto deste depot no backend está marcado como {remote}, mas o script local diz {local}. Divergência de plataforma geralmente significa que o DepotID está trocado.',
  '后台多了 depot {id}': 'depot {id} existe só no backend',
  '后台 AppID {appId} 下有 depot {id}（{name}），本地脚本里没有 —— 这次构建不会更新它。要一起传就在 Depot 矩阵里加上。':
    'O app {appId} tem o depot {id} ({name}) no backend, mas não no script local — este build não o atualizará. Adicione-o à matriz de depots para enviá-lo também.',
  '后台 AppID {appId} 下有 depot {id}，本地脚本里没有 —— 这次构建不会更新它。要一起传就在 Depot 矩阵里加上。':
    'O app {appId} tem o depot {id} no backend, mas não no script local — este build não o atualizará. Adicione-o à matriz de depots para enviá-lo também.',
  '分支 {branch} 后台不存在': 'branch {branch} ausente no backend',
  '本地历史里有这个分支名，但后台读不到。SetLive 写错分支名会静默失败，先确认后台建过它。':
    'O histórico local tem este nome de branch, mas o backend não o encontra. O SetLive falha silenciosamente com um nome errado, então confirme primeiro se o branch foi criado no backend.',
  '分支 {branch} 存在': 'branch {branch} existe',
  'Steamworks 后台的 beta 分支': 'Branch beta no backend do Steamworks',

  // steamcmdinfo.js: reading appinfo via steamcmd
  '无法启动 steamcmd：{error}': 'Não foi possível iniciar o steamcmd: {error}',
  'steamcmd 超时（{seconds} 秒）。可能是登录卡住了 —— 密码不对、或者账号开了两步验证需要验证码。':
    'steamcmd atingiu o tempo limite ({seconds} s). O login pode estar travado — senha errada ou conta com verificação em duas etapas pedindo código.',
  'steamcmd 启动失败：{error}': 'Falha ao iniciar o steamcmd: {error}',
  '找不到 steamcmd：{path}': 'steamcmd não encontrado: {path}',
  'AppID 必须是数字': 'O AppID deve ser um número',
  'steamcmd 登录失败。检查账号密码；如果账号开了 Steam Guard，这个功能用不了（steamcmd 拿不到验证码）—— 可以改从 Web API 密钥读。':
    'Falha no login do steamcmd. Verifique conta e senha; se a conta tiver Steam Guard ativado, este recurso não funciona (o steamcmd não recebe o código) — use uma chave da Web API como alternativa.',
  'steamcmd 没有返回 AppID {id} 的任何内容。\n{output}':
    'O steamcmd não retornou nada para o AppID {id}.\n{output}',
  'steamcmd 读不到 AppID {id} 的信息（返回了空块）。两种可能：\n  ① 这个 AppID 不存在或写错了；\n  ② 当前 steamcmd 账号没有这个 App 的权限 —— 用上传构建的那个账号登录才行。':
    'O steamcmd não conseguiu ler as informações do AppID {id} (retornou um bloco vazio). Duas possibilidades:\n  ① este AppID não existe ou está errado;\n  ② a conta atual do steamcmd não tem permissão para este app — faça login com a conta usada para enviar builds.',
  'steamcmd 读不到 AppID {id} 的信息（返回了空块）。两种可能：\n  ① 这个 AppID 不存在或写错了；\n  ② 当前 steamcmd 账号没有这个 App 的权限 —— 用上传构建的那个账号登录才行（现在用的是 anonymous，只能看已公开的 App）。':
    'O steamcmd não conseguiu ler as informações do AppID {id} (retornou um bloco vazio). Duas possibilidades:\n  ① este AppID não existe ou está errado;\n  ② a conta atual do steamcmd não tem permissão para este app — faça login com a conta usada para enviar builds (no momento está usando anonymous, que só vê apps públicos).',

  // ptyconsole.js: built-in login console
  'node-pty 没有加载成功（预编译产物缺失），只能用外置登录窗口':
    'O node-pty não carregou (binário pré-compilado ausente); só a janela de login externa está disponível',
  '没有找到 steamcmd.exe': 'steamcmd.exe não encontrado',
  '启动伪终端失败：{error}': 'Falha ao iniciar o pseudoterminal: {error}',
  '会话已结束': 'A sessão foi encerrada'
}
