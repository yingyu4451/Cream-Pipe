export default {
  // Main process: SetAppBuildLive
  'BuildID 必须是数字': 'O BuildID deve ser um número',
  '分支名不能为空': 'O nome do branch não pode ficar vazio',
  '上线需要 Steamworks Web API 密钥（发布商密钥）。请先到「设置」里填写。':
  'Publicar requer uma chave da Web API do Steamworks (chave de publisher). Adicione uma primeiro em Configurações.',
  'Steam 要确认账号的 SteamID，但这台机器上没有读到登录过的 Steam 账号。请先在「设置」里登录一次 Steam。':
    'A Steam precisa do SteamID da conta para confirmar, mas nenhuma conta Steam conectada foi encontrada nesta máquina. Faça login na Steam uma vez em Configurações primeiro.',

  // store.js
  '这个 App 没有可用的 AppID': 'Este app não tem um AppID utilizável',
  '上线失败': 'Falha ao publicar o build',
  'Build {id} 已上线到 {branch}': 'Build {id} publicado em {branch}',

  // BuildsDialog.vue
  '生成版本上线': 'Publicar builds',
  '从后台刷新构建和分支': 'Atualizar builds e branches do backend',
  '需要 Steamworks Web API 密钥': 'Requer chave da Web API do Steamworks',
  '查看生成版本并上线需要 Publisher 级别的 Web API 密钥；先到设置里填上。':
  'Ver builds e publicá-los requer uma chave da Web API de nível Publisher; adicione uma primeiro nas Configurações.',
  '正在读取生成版本…': 'Lendo builds...',
  '当前密钥读不到构建历史': 'A chave atual não consegue ler o histórico de builds',
  '检查密钥权限，或在后台网页查看构建。':
    'Verifique as permissões da chave ou veja os builds no site do Steamworks.',
  '后台还没有构建记录': 'Ainda não há builds no backend',
  '这个 build 当前已上线到该分支': 'Este build está publicado neste branch no momento',
  '上线': 'Publicar',
  '去设置': 'Ir para Configurações',
  '最新': 'Mais recente',
  '确认后这里会自动更新；也可以先关掉，稍后再看':
    'Isto será atualizado automaticamente após a confirmação; você também pode fechar e ver depois',
  '把 Build {id} 上线到': 'Publicar o Build {id} em',
  '已上线': 'já publicado',
  '这个 build 已经上线到该分支': 'Este build já está publicado nesse branch',
  '提交中…': 'Enviando...',
  '共 {n} 条构建记录': '{n} registro de build|{n} registros de build',
  '等了很久还没确认 —— 手机确认后点「刷新」':
    'A confirmação demora — aprove no celular e clique em “Atualizar”',
  '已发送手机确认，请用 {account} 的 Steam 手机 App 确认':
    'Confirmação enviada — aprove no app Steam do celular da conta {account}',
  '已发送手机确认，请在 Steam 手机 App 里确认':
    'Confirmação enviada — aprove no app Steam do celular',

  // Entry point (BranchPanel)
  '查看生成版本并上线 / 回滚': 'Ver builds; publicar ou fazer rollback'
}
