import { reactive, computed } from 'vue'

/* 构建输出控制台按 App 分开：每个 App 一份缓冲区，切走再切回来还在。
   没有选中 App 时（「全部检查配置」）落在 '__all__' 这一份。 */
const consoleBuckets = new Map()
export function bucketFor(dirName) {
  const key = dirName || '__all__'
  let b = consoleBuckets.get(key)
  if (!b) {
    b = { logs: [], lastExit: null }
    consoleBuckets.set(key, b)
  }
  return b
}
function consoleBucket() {
  return bucketFor(state.selectedDir)
}
/** 往某个 App 的输出缓冲区里写：构建跑着的时候用户可能已经切走，
 *  输出得回到它自己的窗口，不能塞进「当前选中」的那个。 */
export function pushLogTo(dirName, stream, line) {
  const b = bucketFor(dirName)
  b.logs.push({ stream, line, t: Date.now() })
  // 控制台上限，防止长时间构建把内存吃满
  if (b.logs.length > 4000) b.logs.splice(0, b.logs.length - 4000)
}


export const state = reactive({
  booted: false,
  bootError: null,

  settings: null,
  // 单个 Depot 是否参与上传：{ [dirName]: [depotId, ...] }，这里放「不上传」的
  // 清单；构建时主进程把它转成 STEAMSDK_SKIP_DEPOTS 传给 build.ps1。
  uploadOff: {},
  // 界面缩放：1 = 100%，主进程 setZoomFactor 后回填（值同时存 settings.zoomFactor）
  zoom: 1,
  // Apps 列表手动排序用的 dirName 顺序（存 settings.appOrder）；不在表里的排后面
  appOrder: [],
  // Apps 文件夹（存 settings.folders）= [{ id, name, collapsed }]；folderMap 是 App → 文件夹
  folders: [],
  folderMap: {},
  sdk: null,
  hasPassword: false,
  encryptionAvailable: false,

  apps: [],
  scanErrors: [],
  // 跨 App 的重复 AppID：[{ appId, apps: [dirName, ...] }]
  duplicates: [],
  scanning: false,
  selectedDir: null,
  detail: null,
  detailLoading: false,

  history: [],

  // 顶栏提示用：SDK 里的 build.ps1 / check.ps1 和工具自带的比，
  // 缺了 / 版本旧了 / 被改过 -> needsUpdate = true；点提示同步成自带版本。
  scriptUpdate: { needsUpdate: false, missing: [], stale: [] },

  view: 'workbench', // workbench | history | settings

  // 首次运行引导
  onboard: { open: false, step: 0, busy: false, error: null, candidates: [], manual: '', account: '', password: '', saved: '' },
  login: { ok: false, ready: false, error: null, steamcmd: null, saved: null, checkedAt: 0 },
  forget: { open: false, busy: false, data: null, result: null, error: null },

  running: false,
  runKind: null, // check | build
  runId: null,
  runStartedAt: null,
  runPreview: true,
  runLocal: false,
  // 构建输出：转发到「当前 App」自己的那份缓冲区（见文件顶部 consoleBucket）
  get logs() {
    return consoleBucket().logs
  },
  set logs(v) {
    consoleBucket().logs = v
  },
  prompt: null,
  get lastExit() {
    return consoleBucket().lastExit
  },
  set lastExit(v) {
    consoleBucket().lastExit = v
  },

  // 构建需要密码但本地没有时，界面弹出输入行：{ preview: boolean }
  askPassword: null,
  askPasswordError: null,
  /** 构建因为缺 Steam Guard 验证码失败时，在这里放 {preview, local}，界面据此弹输码框 */
  askGuard: null,
  runGuardCode: '',
  /**
   * 本次运行的目标 App：{ dirName, appId, appName }。
   * 跑的过程中用户可能切去别的 App —— 完成通知、上传标记都得按这个来，
   * 不能读「当前选中的是谁」。
   */
  runTarget: null,
  /** 登录测试期间主进程推过来的进度：{kind:'mobile'} = 等用户在手机上点确认 */
  loginWait: null,

  // 新建 App 向导
  wizard: null,
  // 编辑抽屉：{ kind:'app' } | { kind:'depot', depotFile }
  drawer: null,
  // 轻提示
  toast: null,
  // 正式上传成功后的跳转信息
  uploaded: null,
  // 删除 App 的确认弹窗
  deleteDialog: null,
  // 同步 Depot 的结果（有 Web API 密钥走密钥，没有就走 steamcmd + 已保存账号）
  verify: { busy: false, error: null, needsKey: false, data: null },
  // 「同步 Depot」弹窗是否打开；后台返回晚于关闭时，不会把弹窗重新顶出来
  verifyOpen: false,
  // 「后台构建 / 分支」面板：最近构建 + 各分支当前 BuildID
  buildPanel: { busy: false, error: null, data: null, appId: '' },
  // 「后台构建」弹窗：open = 是否打开；focus = 要直接进入「设为 live」步骤的 BuildID
  buildsDialog: { open: false, focus: '' },
  /**
   * 「本次忽略」的待处理项 —— 按 App 目录名分组，只存在内存里。
   * 重开应用就清空，所以它和永久忽略是两件事。
   */
  sessionIgnored: {},
  // 同步面板上勾了哪些后台 Depot 要加进来：{ [depotId]: true }
  syncPicks: {},
  syncAdding: false,
  // 新建 Depot 的侧边栏：{ platform, depotId, name, os, arch, language, contentRoot, exclusions, allowDup, busy, error }
  depotSlide: null,
  // Depot 矩阵当前选中的 tab
  activeDepot: null,
// 新建 App 向导的 AppID 下拉框数据
  knownApps: [],
  partnerAppCount: 0,
  // 密钥权限内的 App 列表还在后台加载（向导不能等它 —— 先把弹窗打开，列表后补）
  knownAppsLoading: false,
  // Steamworks 新建 Depot 的选项（系统 / 架构 / 语言）
  depotOptions: { os: [], arch: [], archByOs: {}, languages: [] },
  // scripts 根目录下游离的 vdf（不属于任何 App 文件夹）
  orphans: [],
  orphanDialog: null,
  // 检查文件
  preflight: { busy: false, error: null, data: null },
  // 检查文件：结果按 Depot 单独缓存（收起弹层不清，切 App 才清）
  preflightByDepot: {},
  // 本地内容服务器
  local: {
    running: false,
    serving: false,
    port: 80,
    url: '',
    installed: true,
    busy: false,
    devcfg: null,
    // 最近一次 local.status() 的结果：里面有 contentFiles / contentBytes，
    // 用来告诉用户「本地服务器里到底是空的还是有东西」
    status: null,
    /**
     * 「一次配好」的步骤表。本地服务器这条路要串起 5 件事，
     * 少做一件最后就是空 depot —— 所以把每一步的状态摆在面板上，
     * 哪一步没成一眼能看出来。
     */
    flow: {
      running: false,
      building: false,
      done: false,
      error: null,
      steps: [
        // 步骤名是显示用文案：state 里存中文，面板渲染时再 t(step.label) —— i18n-ignore
        { id: 'server', label: '启动内容服务器', state: 'idle', detail: '' }, // i18n-ignore
        { id: 'flag', label: '这个 App 标记成「先送本地」', state: 'idle', detail: '' }, // i18n-ignore
        { id: 'build', label: '跑一次构建，把内容写进服务器', state: 'idle', detail: '' }, // i18n-ignore
        { id: 'devcfg', label: '写 steam_dev.cfg', state: 'idle', detail: '' } // i18n-ignore
      ]
    },
    error: null
  },
  // 拖进来的文件夹 / 压缩包：{ over, busy, data, error }
  // over 是「正拖着东西悬在窗口上」，data 是分析结果
  drop: {
    over: false,
    busy: false,
    data: null,
    error: null,
    // 大包解压要几分钟，这段时间得让界面自己证明还活着
    startedAt: 0,
    progress: null,
    // 拖放窗口里的「读后台」：后台有、本地还没配的 Depot
    backend: {
      busy: false,
      done: false,
      error: '',
      needsCreds: false,
      appName: '',
      appId: '',
      via: '',
      depots: [],
      allDepots: [],
      platformsPending: false,
      platformsError: null
    }
  },
  // 清空成就弹窗：{ open, busy, error, done, appName, appId, message }
  clearAchievements: null,
  // 工具自身的更新（GitHub Releases）
  update: {
    current: '',
    repo: '',
    portable: false, // 便携版：更新下载完只打开文件夹，不自动装
    busy: false,
    checked: false,
    data: null, // checkUpdate 的返回值
    error: null,
    downloading: false,
    installing: false,
    got: 0,
    total: 0,
    incremental: false, // 装出来的版本能走 electron-updater 增量
    viaIncremental: false, // 这次下载实际走的是增量
    differential: null, // 增量是否真的成功（false = 退回整包）
    estimate: 0, // 差分日志算出来的「这次要下多少」
    fullSize: 0, // 整包多大
    ready: '' // 下载好的安装包路径
  }
})

/** 平台 id → 显示名（和主进程 vdf-edit.js 的 PLATFORMS 一一对应） */
export const PLATFORM_LABEL = {
  win64: 'Windows 64',
  win32: 'Windows 32',
  macos: 'macOS',
  linux: 'Linux',
  linuxarm64: 'Linux ARM64'
}

export const selectedApp = computed(() => state.apps.find((a) => a.dirName === state.selectedDir) || null)

export const canRun = computed(() => !state.running && !!state.detail && !state.detail.error)
