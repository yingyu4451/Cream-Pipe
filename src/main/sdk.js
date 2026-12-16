/**
 * SDK 层公共入口（facade）。
 *
 * 实现已按职责拆到以下模块，这里只做显式再导出，保证对外公开的 33 个具名函数
 * 名称、签名与行为和拆分前完全一致：
 *
 *   sdk-paths.js    路径 / 定位 / 边界检查 / 默认目录
 *   sdk-steam.js    steamcmd 登录态与账号读取
 *   sdk-detect.js   SDK 状态体检与自动探测
 *   sdk-glob.js     FileExclusion 通配符匹配
 *   sdk-content.js  目录遍历与内容体检
 *   sdk-problems.js 待处理问题计算
 *   sdk-validate.js App 命名校验 / DepotID 建议
 *   sdk-text.js     VDF 文本容错读取与字面量匹配
 *   sdk-apps.js     App / Depot 读取与导入前校验
 *   sdk-write.js    App / Depot 新建、修改、删除、改名
 *   sdk-roots.js    Depot 内容目录重排
 *   sdk-scan.js     App 扫描、游离 vdf 扫描与收拢
 *   sdk-delete.js   App 删除
 *   sdk-history.js  构建历史与日志读取
 */

export { getPaths, resolveDepotPath, defaultContentRoot, defaultProjectDir } from './sdk-paths.js'

export { readSteamLogin, readSteamAccounts } from './sdk-steam.js'

export { sdkStatus, detectSdkRoots } from './sdk-detect.js'

export { globMatch } from './sdk-glob.js'

export { analyzeContent } from './sdk-content.js'

export {
  readAppProjectDir,
  readAppDepotRefs,
  precheckDropDepot,
  readApp
} from './sdk-apps.js'

export {
  scanApps,
  scanOrphans,
  adoptOrphans,
  cleanupPreviewArtifacts
} from './sdk-scan.js'

export { syncDepotRoots } from './sdk-roots.js'

export { suggestDepotId, validateAppName } from './sdk-validate.js'

export {
  updateAppFields,
  updateDepotFields,
  addDepot,
  removeDepot,
  renameApp,
  createApp,
  ensureDepotContentDir,
  setAppBranch
} from './sdk-write.js'

export { describeDelete, deleteApp } from './sdk-delete.js'

export { listHistory, readLog } from './sdk-history.js'
