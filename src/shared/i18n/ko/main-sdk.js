/**
 * 메인 프로세스 SDK 계층: src/main/sdk.js, src/main/store.js
 */
export default {
  // --- 확인 필요 문제 (sdk.js collectProblems) ---
  'app vdf 里没有 AppID': 'app vdf에 AppID가 없습니다',
  'app vdf 和 depot 脚本里都没有 ContentRoot':
    'app vdf와 depot 스크립트 어디에도 ContentRoot가 없습니다',
  '项目文件夹不存在：{path}': '프로젝트 폴더가 존재하지 않습니다: {path}',
  'Depot {a} 和 {b} 的内容目录是同一个：{root}':
    'Depot {a}, {b}의 콘텐츠 폴더가 같습니다: {root}',
  'Depot {outer} 的内容目录 {outerRoot} 套着 Depot {inner} 的 {innerRoot} —— 构建时会把对方的文件一起传上去':
    'Depot {outer}의 콘텐츠 폴더 {outerRoot} 안에 Depot {inner}의 {innerRoot} 경로가 포함되어 있습니다 — 빌드 시 상대의 파일까지 함께 업로드됩니다',
  'Depot {id} 上传的是 {root}，不在项目文件夹 {base} 里':
    'Depot {id}가 업로드하는 {root} 경로가 프로젝트 폴더 {base} 밖에 있습니다',
  'app vdf 花括号不配对：{open} 个 { / {close} 个 }':
    'app vdf의 중괄호가 짝이 맞지 않습니다: 여는 중괄호 {open}개 / 닫는 중괄호 {close}개',
  'Depot {id} 引用的脚本不存在：{file}': 'Depot {id}이(가) 참조하는 스크립트가 없습니다: {file}',
  'DepotID 不一致：app 写 {app}，{file} 写 {depot}':
    'DepotID 불일치: app의 값은 {app}, {file}의 값은 {depot}',
  '{file} 缺少 FileMapping 块': '{file}에 FileMapping 블록이 없습니다',
  '{file}：还有 {n} 个疑似调试文件会被上传':
    '{file}: 의심스러운 디버그 파일 {n}개가 업로드됩니다',

  // --- sdk.js: 스캔 / 모으기 / 읽기 ---
  '未知': '알 수 없음',
  '找不到目录 {dir}': '폴더를 찾을 수 없습니다: {dir}',
  '目录 {dir} 里没有 app_*.vdf': '{dir} 폴더에 app_*.vdf가 없습니다',
  '读取失败 {path}': '읽기 실패: {path}',
  'scripts 目录不存在：{path}': 'scripts 폴더가 존재하지 않습니다: {path}',
  'scripts 根目录下没有游离的 vdf 文件': 'scripts 루트에 떠도는 vdf 파일이 없습니다',
  '已经存在同名的 App：{name}': '같은 이름의 앱이 이미 있습니다: {name}',
  '根目录下有 {n} 个 app_*.vdf，一次只能收一个（先手动挑一个）':
    '루트에 app_*.vdf가 {n}개 있습니다. 한 번에 하나씩만 모을 수 있습니다 (먼저 직접 하나를 선택하십시오)',
  '没有可收拢的文件': '모을 파일이 없습니다',
  '建目录失败：{message}': '폴더 생성 실패: {message}',
  '搬文件失败：{message}': '파일 이동 실패: {message}',
  '文件已搬好，但 app vdf 里的引用没改成功：{message}':
    '파일은 옮겼지만 app vdf의 참조를 변경하지 못했습니다: {message}',
  '拒绝访问 scripts 之外的路径：{path}': 'scripts 밖의 경로 접근을 거부했습니다: {path}',
  '项目文件夹是空的': '프로젝트 폴더가 비어 있습니다',

  // --- sdk.js: depot 추가/삭제/수정 ---
  '找不到 depot 脚本 {file}': 'depot 스크립트를 찾을 수 없습니다: {file}',
  '{file} 不存在': '{file}이(가) 존재하지 않습니다',
  'DepotID 必须是数字': 'DepotID는 숫자여야 합니다',
  'app 脚本里找不到 depot 映射行，文件已改名但引用没更新':
    'app 스크립트에서 depot 매핑 줄을 찾지 못해 파일은 이름이 바뀌었지만 참조가 업데이트되지 않았습니다',
  'Depot {id} 已经在这个 App 里了': 'Depot {id}이(가) 이미 이 앱에 있습니다',
  '这个 App 已经有 {platform} 的 Depot 了': '이 앱에는 이미 {platform} Depot이 있습니다',
  '文件已存在：{file}': '파일이 이미 존재합니다: {file}',
  'app 脚本里找不到 Depots 块，已回滚': 'app 스크립트에서 Depots 블록을 찾지 못해 롤백했습니다',
  '找不到 depot {file}': 'depot {file}을(를) 찾을 수 없습니다',
  'app 脚本里找不到这行 depot 映射': 'app 스크립트에서 이 depot 매핑 줄을 찾을 수 없습니다',

  // --- sdk.js: 앱 이름 검증 / 생성 / 이름 변경 / 삭제 ---
  '名字不能为空': '이름은 비어 있을 수 없습니다',
  '名字不能以下划线开头（_ 开头的目录会被扫描跳过）':
    '이름은 밑줄로 시작할 수 없습니다 (_로 시작하는 폴더는 스캔에서 건너뜁니다)',
  '名字里不能有 \\ / : * ? " < > | 这几个字符':
    '이름에 \\ / : * ? " < > | 문자는 사용할 수 없습니다',
  '名字里不能有控制字符': '이름에 제어 문자를 사용할 수 없습니다',
  '名字里只能用字母、数字、下划线、点、横线、空格、括号或中文':
    '이름에는 영문자, 숫자, 밑줄, 점, 하이픈, 공백, 괄호, 한자만 사용할 수 있습니다',
  '名字不合法': '잘못된 이름입니다',
  '名字太长了（最多 64 字）': '이름이 너무 깁니다 (최대 64자)',
  '找不到 {name}': '{name}을(를) 찾을 수 없습니다',
  '重命名失败：{message}': '이름 변경 실패: {message}',
  'AppID 必须是数字': 'AppID는 숫자여야 합니다',
  'DepotID 重复：{id}': 'DepotID 중복: {id}',
  '同一个 App 里 {platform} 只能有一个 Depot': '같은 앱에는 {platform} Depot을 하나만 둘 수 있습니다',
  '创建失败：{message}': '생성 실패: {message}',
  '这个 depot 没有设置内容目录': '이 depot에는 콘텐츠 폴더가 설정되지 않았습니다',
  '删除脚本目录失败：{message}': '스크립트 폴더 삭제 실패: {message}',

  // --- sdk.js: 빌드 기록 / 로그 ---
  '…（仅显示最后 {kb} KB）…': '… (마지막 {kb} KB만 표시)…',
  '读取日志失败：{message}': '로그 읽기 실패: {message}',

  // --- store.js ---
  'DepotID 不能为空': 'DepotID는 비어 있을 수 없습니다',
  '缺少 App 名或问题内容': '앱 이름 또는 문제 내용이 없습니다',
  '系统不支持安全存储（safeStorage 不可用），密码不会被保存':
    '이 시스템은 보안 저장을 지원하지 않습니다 (safeStorage 사용 불가). 비밀번호가 저장되지 않습니다',
  '系统不支持安全存储（safeStorage 不可用），密钥不会被保存':
    '이 시스템은 보안 저장을 지원하지 않습니다 (safeStorage 사용 불가). 키가 저장되지 않습니다',
  'Web API 密钥应该是 32 位十六进制字符': 'Web API 키는 32자리 16진수 문자여야 합니다'
}
