export default {
  // Check for updates (GitHub Releases)
  '请求超时': 'Tempo esgotado na requisição',
  '连不上 GitHub：{message}': 'Não foi possível conectar ao GitHub: {message}',
  '仓库里还没有发布过 release。': 'Este repositório ainda não tem nenhuma release.',
  'GitHub 返回 {status}': 'O GitHub retornou {status}',
  'feed 里没找到 release 地址。': 'Nenhum endereço de release encontrado no feed.',
  '资产列表里没找到 .exe': 'Nenhum .exe encontrado na lista de arquivos',
  '没读到安装包地址（GitHub 的资产列表当时没返回）。过一会儿再点一次「检查更新」。':
    'Não foi possível obter o endereço do instalador (a lista de arquivos do GitHub não respondeu naquele momento). Aguarde um pouco e clique em “Verificar atualizações” novamente.',

  // Download installer
  '下载失败：{message}': 'Falha no download: {message}',
  '下载失败：GitHub 返回 {status}': 'Falha no download: o GitHub retornou {status}',
  '下载超时（20 秒内没连上）': 'Tempo esgotado no download (sem conexão em 20 segundos)',
  '下载不完整（{got}/{total} 字节）': 'Download incompleto ({got}/{total} bytes)',
  '写文件失败：{message}': 'Falha ao gravar o arquivo: {message}',
  '下载中断：{message}': 'Download interrompido: {message}',
  '下载超时（{seconds} 秒没有收到数据）': 'Tempo esgotado no download (sem dados por {seconds} segundos)',
  '当前没有在下载更新': 'Nenhuma atualização está sendo baixada no momento',

  // Install
  '安装包已经不在了，重新下载一次': 'O instalador não existe mais — baixe novamente',
  '起不来安装程序：{message}': 'Não foi possível iniciar o instalador: {message}',

  // Incremental update (electron-updater, diagnostics only)
  '缓存里没有旧安装包': 'Nenhum instalador antigo no cache',
  '旧块表 HTTP {status}': 'Blockmap antigo: HTTP {status}',
  '旧块表内容不像 blockmap': 'O blockmap antigo não parece um blockmap',
  '没读到 latest.yml 里的版本号': 'Não foi possível ler a versão no latest.yml'
}
