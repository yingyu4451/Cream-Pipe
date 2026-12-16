export default {
  // preflight.js: file check issue titles / bodies / suggestions
  '…还有 {n} 个': '...e mais {n}',
  '这个 Depot 没有内容目录': 'Este depot não tem pasta de conteúdo',
  '配置里写的内容目录不存在：{path}': 'A pasta de conteúdo configurada não existe: {path}',
  '(空)': '(vazio)',
  '把游戏构建输出到这个目录，或者在「编辑」里改成现有目录。没有内容目录就没法检查文件，也没法上传。':
    'Gere o build do jogo nesta pasta ou altere para uma pasta existente em “Editar”. Sem pasta de conteúdo não é possível verificar arquivos nem enviar.',
  '文件名里有 Windows 不允许的字符': 'Há nomes de arquivo com caracteres não permitidos no Windows',
  '文件名不能带 < > : " | ? *，Steam 打包会直接失败。改名后重新检查；不想改名就把这些文件加到 Depot 的排除规则里。':
    'Nomes de arquivo não podem conter < > : " ? * nem o caractere pipe — o empacotamento da Steam falha direto. Renomeie e verifique novamente; ou adicione esses arquivos às regras de exclusão do depot.',
  '文件路径太长（超过 {max} 个字符）': 'Caminho de arquivo muito longo (mais de {max} caracteres)',
  '{n} 字符：{path}': '{n} caractere: {path}|{n} caracteres: {path}',
  '超过 {max} 个字符，玩家在 Windows 上解压会失败。把目录层级缩短一层，或者换个更浅的目录。':
    'Mais de {max} caracteres — os jogadores terão falha ao extrair no Windows. Reduza um nível de pastas ou mova para uma pasta mais rasa.',
  '单个文件/文件夹名太长（超过 {max} 个字符）': 'Nome de arquivo/pasta muito longo (mais de {max} caracteres)',
  '改短这个名字后重新检查。': 'Encurte este nome e verifique novamente.',
  '有文件只是大小写不同': 'Há arquivos que diferem apenas em maiúsculas/minúsculas',
  'Steam 区分大小写，但玩家在 Windows 上下载会撞成同一个文件，只剩一个。删掉或改名其中一个。':
    'A Steam diferencia maiúsculas de minúsculas, mas no Windows os arquivos colidem e só um sobrevive. Exclua ou renomeie um deles.',
  '有快捷方式式的文件（符号链接）': 'Há arquivos do tipo atalho (links simbólicos)',
  'Steam 上传时不保留符号链接，玩家下载到的可能是坏的或空文件。建议删掉或换成真实文件（macOS .app 里的符号链接属正常结构，已自动忽略）。':
    'A Steam não mantém links simbólicos no envio, então os jogadores podem receber arquivos quebrados ou vazios. Recomenda-se excluí-los ou substituí-los por arquivos reais (links simbólicos dentro de um .app do macOS são estrutura normal e já foram ignorados).',
  '有 macOS 自动生成的垃圾文件': 'Há arquivos de lixo gerados automaticamente pelo macOS',
  '{n} 个，例如：{list}': '{n} encontrado, ex.: {list}|{n} encontrados, ex.: {list}',
  '像 .DS_Store、._xxx、__MACOSX 这些是 macOS 顺手生成的，不属于游戏文件。在 Depot 的排除规则里加上 .DS_Store / ._* / __MACOSX 就能挡掉。':
    'Arquivos como .DS_Store, ._xxx e __MACOSX são criados pelo macOS e não fazem parte do jogo. Adicione .DS_Store / ._* / __MACOSX às regras de exclusão do depot para bloqueá-los.',
  'macOS 程序包不完整（找不到可执行文件）': 'Pacote de app do macOS incompleto (executável não encontrado)',
  '{path}（{n} 个文件，没有 Contents/MacOS 可执行文件）':
    '{path} ({n} arquivo, sem executável em Contents/MacOS)|{path} ({n} arquivos, sem executável em Contents/MacOS)',
  '确认这两个 .app 是完整的 macOS 程序，或者从 Depot 里去把它们排除掉。':
    'Confirme se estes .app são aplicativos macOS completos ou exclua-os do depot.',
  'macOS 程序包会按目录结构上传': 'Pacotes de app do macOS são enviados com a estrutura de pastas',
  '{name}（{n} 个文件{sym}）': '{name} ({n} arquivo{sym})|{name} ({n} arquivos{sym})',
  '，含 {n} 个符号链接': ', com {n} link simbólico|, com {n} links simbólicos',
  'App 的启动方式在 Steamworks 后台的「安装 → 启动选项」里指定（可写 Game.app/Contents/MacOS/Game）；现在的 SteamPipe 直接认 .app 目录，不需要再用 ContentPrep（Valve 已标记为废弃）。':
    'A forma de iniciar o app é definida em “Instalação → Opções de inicialização” no backend do Steamworks (pode ser Game.app/Contents/MacOS/Game); o SteamPipe atual reconhece a pasta .app diretamente, sem precisar do ContentPrep (marcado como obsoleto pela Valve).',
  '有不会被上传的空目录': 'Há pastas vazias que não serão enviadas',
  '{n} 个：{list}': '{n} encontrada: {list}|{n} encontradas: {list}',
  'Steam 只上传文件，空目录不会出现在玩家那边。这条只是说明，不影响上传，可以忽略。':
    'A Steam envia apenas arquivos; pastas vazias não chegam aos jogadores. Este aviso é apenas informativo, não afeta o envio e pode ser ignorado.',
  '这个 Depot 的脚本文件不存在': 'O arquivo de script deste depot não existe',
  'app 的 vdf 里引用了这个 depot 脚本，但 scripts 目录里没有它。补上脚本，或者从 app vdf 里删掉这一行。':
    'O vdf do app referencia este script de depot, mas ele não está na pasta scripts. Adicione o script de volta ou remova essa linha do vdf do app.',
  '找不到 Depot {id}': 'Depot {id} não encontrado',
  // List separator
  '、': ', ',

  // dropzone.js: drag in zip / folder
  '根下有 .app bundle': '.app bundle na raiz',
  '有 UnityPlayer 的 .dylib': '.dylib do UnityPlayer encontrado',
  '有 UnityPlayer.so': 'UnityPlayer.so encontrado',
  '有可执行的 {name}': 'executável {name} encontrado',
  '有 UnityPlayer.dll': 'UnityPlayer.dll encontrado',
  '有 {name}': '{name} encontrado',
  '有 *_Data 目录': 'pasta *_Data encontrada',
  'Unity 构建（*_Data 目录）': 'Build Unity (pasta *_Data)',
  '{n} 个 .app bundle': '{n} .app bundle|{n} .app bundles',
  '文件夹名里有「{name}」': 'O nome da pasta contém “{name}”',
  '不支持的压缩格式：{ext}': 'Formato de arquivo compactado não suportado: {ext}',
  'RAR 解压组件不可用': 'Componente de extração de RAR indisponível',
  '压缩包里的文件太多，无法导入': 'Há arquivos demais no arquivo compactado para importar',
  '解压超时': 'Tempo esgotado na extração',
  '正在解压…': 'Extraindo...',
  '解压失败': 'Falha na extração',
  '没拿到路径': 'Nenhum caminho recebido',
  '找不到：{path}': 'Não encontrado: {path}',
  '读不了：{message}': 'Não é possível ler: {message}',
  '正在统计文件…': 'Contando arquivos...',
  '只能拖文件夹或者压缩包': 'Arraste uma pasta ou um arquivo compactado',
  '{name} 不是压缩包。拖文件夹，或者支持的压缩包。':
    '{name} não é um arquivo compactado. Arraste uma pasta ou um formato suportado.',
  '解压失败：{message}': 'Falha na extração: {message}',
  '没拿到要放进去的项目平台目录 —— 先在界面上选一个项目文件夹':
    'Pasta de plataforma do projeto não definida — selecione primeiro uma pasta do projeto na interface',
  '系统 + 架构组合出来是 {os}，和选的 {platform} 不一致':
    'Sistema + arquitetura resultam em {os}, que não corresponde à plataforma selecionada {platform}',
  '找不到要导入的文件夹：{path}': 'Pasta a importar não encontrada: {path}',
  '新建 Depot 失败': 'Falha ao criar o depot',
  '更新 Depot 内容目录失败': 'Falha ao atualizar a pasta de conteúdo do depot',
  '这个 App 还没有项目文件夹，先在「编辑」里设置再导入':
    'Este app ainda não tem pasta do projeto — defina em “Editar” antes de importar',
  '项目文件夹是整个磁盘的根目录，拒绝清空：{path}':
    'A pasta do projeto é a raiz de uma unidade; recusando limpar: {path}',
  '只能导入到项目文件夹下的平台子目录，拒绝清空：{path}':
    'A importação só pode ir para uma subpasta de plataforma dentro da pasta do projeto; recusando limpar: {path}',
  '不能清空整个磁盘：{path}': 'Não é permitido limpar uma unidade inteira: {path}',
  '不能清空构建根目录：{path}': 'Não é permitido limpar a raiz de builds: {path}',
  '源文件夹包含了目标内容目录，不能先清空再导入：{src} → {dest}':
    'A pasta de origem contém a pasta de conteúdo de destino; não é possível limpar antes de importar: {src} → {dest}',
  '要导入的文件夹是空的，没有清空目标目录':
    'A pasta a importar está vazia; a pasta de conteúdo de destino não foi limpa',
  '读不了要导入的文件夹：{message}': 'Não é possível ler a pasta a importar: {message}',
  '目标内容目录不可用：{message}': 'A pasta de conteúdo de destino não está utilizável: {message}',
  '准备导入暂存目录失败：{message}': 'Falha ao preparar a pasta temporária de importação: {message}',
  '清空内容目录失败：{message}（可能有文件被占用，关掉占用它的程序再试）':
    'Falha ao limpar a pasta de conteúdo: {message} (talvez um arquivo esteja em uso — feche o programa que o usa e tente novamente)',
  '复制失败：{message}（旧文件已清空，重新导入一次即可）':
    'Falha ao copiar: {message} (os arquivos antigos foram limpos; importe novamente para concluir)',

  // vdf-edit.js: depot language fallback
  '所有语言': 'Todos os idiomas',

  // vdf-edit.js: architecture labels
  '64 位': '64 bits',
  '32 位': '32 bits'
}
