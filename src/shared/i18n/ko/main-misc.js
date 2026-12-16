/**
 * 메인 프로세스 기타 도구 모듈: localserver / steamapi / steam-console / steamcmdinfo /
 * forget / scripts / runner / ptyconsole
 */
export default {
  /* ---------------- steam-console.js: 로컬 Steam 콘솔 / 도전 과제 초기화 ---------------- */
  'Steam 没在运行。先打开 Steam 客户端再试。': 'Steam이 실행 중이 아닙니다. Steam 클라이언트를 먼저 연 뒤 다시 시도하십시오.',
  '找不到 Steam 的安装路径（注册表里没有）。': 'Steam 설치 경로를 찾을 수 없습니다 (레지스트리에 없음).',
  '没找到 Steam 主窗口。先把 Steam 主界面打开，再试一次。':
    'Steam 메인 창을 찾지 못했습니다. Steam 기본 화면을 먼저 연 뒤 다시 시도하십시오.',
  '切不到 Steam 窗口（可能被别的窗口挡住了）。再试一次。':
    'Steam 창으로 전환할 수 없습니다 (다른 창에 가려져 있을 수 있음). 다시 시도하십시오.',
  '打不开 Steam 控制台页面。': 'Steam 콘솔 페이지를 열 수 없습니다.',
  '读不到 Steam 窗口的位置。再试一次。': 'Steam 창 위치를 읽을 수 없습니다. 다시 시도하십시오.',
  '点不到 Steam 控制台的输入框（窗口可能在屏幕外）。把 Steam 窗口拖回屏幕里再试。':
    'Steam 콘솔 입력란을 클릭할 수 없습니다 (창이 화면 밖에 있을 수 있음). Steam 창을 화면 안으로 끌어온 뒤 다시 시도하십시오.',
  '切到 Steam 后焦点又被别的窗口抢走了。等别的程序安静下来再试一次。':
    'Steam으로 전환한 직후 다른 창에 포커스를 빼앗겼습니다. 다른 프로그램이 조용해진 뒤 다시 시도하십시오.',
  '模拟键盘输入失败。': '키보드 입력 시뮬레이션에 실패했습니다.',
  '没等到 Steam 控制台的返回。确认 Steam 已登录，然后重试。':
    'Steam 콘솔의 응답을 받지 못했습니다. Steam에 로그인되어 있는지 확인한 뒤 다시 시도하십시오.',
  '清空失败，Steam 返回了未知错误。': '초기화 실패: Steam이 알 수 없는 오류를 반환했습니다.',
  '这个 App 的构建脚本里没有可用的 AppID。': '이 앱의 빌드 스크립트에 사용할 수 있는 AppID가 없습니다.',
  '写临时脚本失败：{error}': '임시 스크립트 작성 실패: {error}',
  '清空失败：没拿到 Steam 的返回（{error}）。': '초기화 실패: Steam의 응답을 받지 못했습니다 ({error}).',
  '清空失败：没拿到 Steam 的返回。': '초기화 실패: Steam의 응답을 받지 못했습니다.',
  '{msg}（当前前台窗口是「{window}」）': '{msg} (현재 포그라운드 창은 “{window}”)',
  'Steam 返回「清空失败」。确认这个账号拥有该 App，并且已经登录 Steam。':
    'Steam이 “초기화 실패”를 반환했습니다. 이 계정이 해당 앱을 보유하고 있으며 Steam에 로그인되어 있는지 확인하십시오.',

  /* ---------------- steamapi.js: 파트너 Web API 오류와 대체 안내 ---------------- */
  '还没有配置 Web API 密钥': 'Web API 키가 아직 설정되지 않았습니다',
  '请求超时（{seconds}s）：{endpoint}': '요청 시간 초과 ({seconds}s): {endpoint}',
  '网络错误：{error}': '네트워크 오류: {error}',
  '密钥被拒绝（{status}）。三种常见原因：① 密钥打错或已作废；② 这个密钥不是从 Steamworks 后台「用户与权限 → API 密钥」签发的；③ 密钥没有这个 App 的权限。':
    '키가 거부되었습니다 ({status}). 흔한 원인 세 가지: ① 키를 잘못 입력했거나 폐기됨, ② Steamworks 백엔드의 “사용자 및 권한 → API 키”에서 발급된 키가 아님, ③ 키에 이 앱의 권한이 없음.',
  'HTTP {status}：{body}': 'HTTP {status}: {body}',
  '返回的不是 JSON：{body}': 'JSON이 아닌 응답: {body}',
  'depot {id} 后台没有': 'depot {id}이(가) 백엔드에 없음',
  '本地脚本 {file} 写的是 depot {id}（{platform}），但后台 AppID {appId} 下不存在这个 Depot。要么 DepotID 写错了，要么这个 Depot 还没在后台建。':
    '로컬 스크립트 {file}은(는) depot {id}({platform})를 선언하지만 백엔드 AppID {appId} 아래에 그런 Depot이 없습니다. DepotID를 잘못 썼거나 아직 백엔드에 만들지 않았습니다.',
  'depot {id} 后台还没有任何 Manifest': 'depot {id}의 매니페스트가 백엔드에 아직 없습니다',
  '后台存在这个 Depot（{name}），但从来没传过内容。':
    '백엔드에 이 Depot({name})이 있지만 한 번도 콘텐츠를 업로드한 적이 없습니다.',
  '后台存在这个 Depot，但从来没传过内容。':
    '백엔드에 이 Depot이 있지만 한 번도 콘텐츠를 업로드한 적이 없습니다.',
  'depot {id} 匹配': 'depot {id} 일치',
  '本地：{local}　后台：{remote}{os}{branch}{build}':
    '로컬: {local} · 백엔드: {remote}{os}{branch}{build}',
  '分支 {branch}': '브랜치 {branch}',
  '未命名': '이름 없음',
  '注意：后台这个 Depot 的 Manifest 标的是 {remote}，本地脚本写的是 {local}。平台对不上通常意味着 DepotID 串了。':
    '주의: 백엔드 이 Depot의 매니페스트는 {remote}로 표시되어 있지만 로컬 스크립트는 {local}로 적혀 있습니다. 플랫폼이 맞지 않으면 보통 DepotID가 뒤바뀐 것입니다.',
  '后台多了 depot {id}': '백엔드에만 depot {id} 있음',
  '后台 AppID {appId} 下有 depot {id}（{name}），本地脚本里没有 —— 这次构建不会更新它。要一起传就在 Depot 矩阵里加上。':
    '백엔드 AppID {appId} 아래에 depot {id}({name}) 항목이 있지만 로컬 스크립트에 없습니다 — 이번 빌드에서는 업데이트되지 않습니다. 함께 업로드하려면 Depot 매트릭스에 추가하십시오.',
  '后台 AppID {appId} 下有 depot {id}，本地脚本里没有 —— 这次构建不会更新它。要一起传就在 Depot 矩阵里加上。':
    '백엔드 AppID {appId} 아래에 depot {id} 항목이 있지만 로컬 스크립트에 없습니다 — 이번 빌드에서는 업데이트되지 않습니다. 함께 업로드하려면 Depot 매트릭스에 추가하십시오.',
  '分支 {branch} 后台不存在': '브랜치 {branch}이(가) 백엔드에 없음',
  '本地历史里有这个分支名，但后台读不到。SetLive 写错分支名会静默失败，先确认后台建过它。':
    '로컬 기록에 이 브랜치 이름이 있지만 백엔드에서는 읽을 수 없습니다. SetLive는 브랜치 이름을 잘못 쓰면 조용히 실패하므로 백엔드에 브랜치가 있는지 먼저 확인하십시오.',
  '分支 {branch} 存在': '브랜치 {branch} 있음',
  'Steamworks 后台的 beta 分支': 'Steamworks 백엔드의 베타 브랜치',

  /* ---------------- steamcmdinfo.js: steamcmd로 appinfo 읽기 ---------------- */
  '无法启动 steamcmd：{error}': 'steamcmd를 시작할 수 없습니다: {error}',
  'steamcmd 超时（{seconds} 秒）。可能是登录卡住了 —— 密码不对、或者账号开了两步验证需要验证码。':
    'steamcmd 시간 초과 ({seconds}초). 로그인이 멈췄을 수 있습니다 — 비밀번호가 틀렸거나 계정에 2단계 인증이 켜져 있어 인증 코드가 필요합니다.',
  'steamcmd 启动失败：{error}': 'steamcmd 시작 실패: {error}',
  '找不到 steamcmd：{path}': 'steamcmd를 찾을 수 없습니다: {path}',
  'AppID 必须是数字': 'AppID는 숫자여야 합니다',
  'steamcmd 登录失败。检查账号密码；如果账号开了 Steam Guard，这个功能用不了（steamcmd 拿不到验证码）—— 可以改从 Web API 密钥读。':
    'steamcmd 로그인 실패. 계정과 비밀번호를 확인하십시오. 계정에 Steam Guard가 켜져 있으면 이 기능을 사용할 수 없습니다 (steamcmd가 인증 코드를 받을 수 없음) — 대신 Web API 키로 읽을 수 있습니다.',
  'steamcmd 没有返回 AppID {id} 的任何内容。\n{output}':
    'steamcmd가 AppID {id}에 대한 내용을 전혀 반환하지 않았습니다.\n{output}',
  'steamcmd 读不到 AppID {id} 的信息（返回了空块）。两种可能：\n  ① 这个 AppID 不存在或写错了；\n  ② 当前 steamcmd 账号没有这个 App 的权限 —— 用上传构建的那个账号登录才行。':
    'steamcmd가 AppID {id}의 정보를 읽지 못했습니다 (빈 블록 반환). 두 가지 가능성:\n  ① 이 AppID가 존재하지 않거나 잘못 입력됨,\n  ② 현재 steamcmd 계정에 이 앱의 권한이 없음 — 빌드 업로드에 쓰는 계정으로 로그인해야 합니다.',
  'steamcmd 读不到 AppID {id} 的信息（返回了空块）。两种可能：\n  ① 这个 AppID 不存在或写错了；\n  ② 当前 steamcmd 账号没有这个 App 的权限 —— 用上传构建的那个账号登录才行（现在用的是 anonymous，只能看已公开的 App）。':
    'steamcmd가 AppID {id}의 정보를 읽지 못했습니다 (빈 블록 반환). 두 가지 가능성:\n  ① 이 AppID가 존재하지 않거나 잘못 입력됨,\n  ② 현재 steamcmd 계정에 이 앱의 권한이 없음 — 빌드 업로드에 쓰는 계정으로 로그인해야 합니다 (현재는 anonymous를 사용 중이어 공개된 앱만 볼 수 있습니다).',

  /* ---------------- ptyconsole.js: 내장 로그인 콘솔 ---------------- */
  'node-pty 没有加载成功（预编译产物缺失），只能用外置登录窗口':
    'node-pty를 불러오지 못했습니다 (미리 빌드된 바이너리 누락). 외부 로그인 창만 사용할 수 있습니다',
  '没有找到 steamcmd.exe': 'steamcmd.exe를 찾을 수 없습니다',
  '启动伪终端失败：{error}': '의사 터미널 시작 실패: {error}',
  '会话已结束': '세션이 종료되었습니다'
}
