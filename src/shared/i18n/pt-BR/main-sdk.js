export default {
  // Pending problems (sdk.js collectProblems)
  'app vdf 里没有 AppID': 'Não há AppID no app vdf',
  'app vdf 和 depot 脚本里都没有 ContentRoot':
    'Não há ContentRoot no app vdf nem nos scripts de depot',
  '项目文件夹不存在：{path}': 'A pasta do projeto não existe: {path}',
  'Depot {a} 和 {b} 的内容目录是同一个：{root}':
    'Os depots {a} e {b} usam a mesma pasta de conteúdo: {root}',
  'Depot {outer} 的内容目录 {outerRoot} 套着 Depot {inner} 的 {innerRoot} —— 构建时会把对方的文件一起传上去':
    'A pasta de conteúdo {outerRoot} do depot {outer} contém a {innerRoot} do depot {inner} — o build enviaria os arquivos dos dois',
  'Depot {id} 上传的是 {root}，不在项目文件夹 {base} 里':
    'O depot {id} envia {root}, que está fora da pasta do projeto {base}',
  'app vdf 花括号不配对：{open} 个 { / {close} 个 }':
    'Chaves desbalanceadas no app vdf: {open} abertas / {close} fechadas',
  'Depot {id} 引用的脚本不存在：{file}': 'O script referenciado pelo depot {id} não existe: {file}',
  'DepotID 不一致：app 写 {app}，{file} 写 {depot}':
    'DepotID divergente: o app diz {app} e {file} diz {depot}',
  '{file} 缺少 FileMapping 块': '{file} não tem bloco FileMapping',
  '{file}：还有 {n} 个疑似调试文件会被上传':
    '{file}: {n} arquivo de depuração suspeito ainda será enviado|{file}: {n} arquivos de depuração suspeitos ainda serão enviados',

  // sdk.js: scan / adopt / read
  '未知': 'Desconhecido',
  '找不到目录 {dir}': 'Pasta não encontrada: {dir}',
  '目录 {dir} 里没有 app_*.vdf': 'Não há app_*.vdf em {dir}',
  '读取失败 {path}': 'Falha ao ler {path}',
  'scripts 目录不存在：{path}': 'A pasta scripts não existe: {path}',
  'scripts 根目录下没有游离的 vdf 文件': 'Não há arquivos vdf soltos na raiz de scripts',
  '已经存在同名的 App：{name}': 'Já existe um app com este nome: {name}',
  '根目录下有 {n} 个 app_*.vdf，一次只能收一个（先手动挑一个）':
    'A raiz tem {n} arquivo app_*.vdf — mova um por vez (escolha um manualmente primeiro)|A raiz tem {n} arquivos app_*.vdf — mova um por vez (escolha um manualmente primeiro)',
  '没有可收拢的文件': 'Nenhum arquivo para mover',
  '建目录失败：{message}': 'Falha ao criar a pasta: {message}',
  '搬文件失败：{message}': 'Falha ao mover os arquivos: {message}',
  '文件已搬好，但 app vdf 里的引用没改成功：{message}':
    'Arquivos movidos, mas as referências no app vdf não foram atualizadas: {message}',
  '拒绝访问 scripts 之外的路径：{path}': 'Acesso negado a caminho fora de scripts: {path}',
  '项目文件夹是空的': 'A pasta do projeto está vazia',

  // sdk.js: depot add/remove/edit
  '找不到 depot 脚本 {file}': 'Script de depot não encontrado: {file}',
  '{file} 不存在': '{file} não existe',
  'DepotID 必须是数字': 'O DepotID deve ser um número',
  'app 脚本里找不到 depot 映射行，文件已改名但引用没更新':
    'Nenhuma linha de mapeamento de depot no script do app — o arquivo foi renomeado, mas a referência não foi atualizada',
  'Depot {id} 已经在这个 App 里了': 'O depot {id} já está neste app',
  '这个 App 已经有 {platform} 的 Depot 了': 'Este app já tem um depot para {platform}',
  '文件已存在：{file}': 'O arquivo já existe: {file}',
  'app 脚本里找不到 Depots 块，已回滚': 'Nenhum bloco Depots no script do app — alteração revertida',
  '找不到 depot {file}': 'Depot não encontrado: {file}',
  'app 脚本里找不到这行 depot 映射': 'Essa linha de mapeamento de depot não foi encontrada no script do app',

  // sdk.js: app name validation / create / rename / delete
  '名字不能为空': 'O nome não pode ficar vazio',
  '名字不能以下划线开头（_ 开头的目录会被扫描跳过）':
    'O nome não pode começar com sublinhado (pastas que começam com _ são ignoradas na verificação)',
  '名字里不能有 \\ / : * ? " < > | 这几个字符':
    'O nome não pode conter estes caracteres: \\ / : * ? " < > |',
  '名字里不能有控制字符': 'O nome não pode conter caracteres de controle',
  '名字里只能用字母、数字、下划线、点、横线、空格、括号或中文':
    'Use apenas letras, números, sublinhado, ponto, hífen, espaço, parênteses ou caracteres chineses',
  '名字不合法': 'Nome inválido',
  '名字太长了（最多 64 字）': 'O nome é muito longo (máximo de 64 caracteres)',
  '找不到 {name}': 'Não foi possível encontrar {name}',
  '重命名失败：{message}': 'Falha ao renomear: {message}',
  'AppID 必须是数字': 'O AppID deve ser um número',
  'DepotID 重复：{id}': 'DepotID repetido: {id}',
  '同一个 App 里 {platform} 只能有一个 Depot': 'Só é permitido um depot para {platform} por app',
  '创建失败：{message}': 'Falha ao criar: {message}',
  '这个 depot 没有设置内容目录': 'Este depot não tem pasta de conteúdo definida',
  '删除脚本目录失败：{message}': 'Falha ao excluir a pasta de scripts: {message}',

  // sdk.js: build history / logs
  '…（仅显示最后 {kb} KB）…': '...(mostrando apenas os últimos {kb} KB)...',
  '读取日志失败：{message}': 'Falha ao ler o log: {message}',

  // store.js
  'DepotID 不能为空': 'O DepotID não pode ficar vazio',
  '缺少 App 名或问题内容': 'Faltam o nome do app ou o texto do problema',
  '系统不支持安全存储（safeStorage 不可用），密码不会被保存':
    'Este sistema não oferece armazenamento seguro (safeStorage indisponível); a senha não será salva',
  '系统不支持安全存储（safeStorage 不可用），密钥不会被保存':
    'Este sistema não oferece armazenamento seguro (safeStorage indisponível); a chave não será salva',
  'Web API 密钥应该是 32 位十六进制字符': 'A chave da Web API deve ter 32 caracteres hexadecimais'
}
