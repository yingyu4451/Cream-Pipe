import { shell } from 'electron'
import path from 'node:path'
import {
  loadSettings,
  saveSettings,
  setDepotMeta,
  readDepotMeta,
  rememberAppId,
  rememberBranch,
  setIgnoredProblem,
  readWebApiAccess
} from '../store.js'
import {
  scanApps,
  readApp,
  setAppBranch,
  createApp,
  renameApp,
  updateAppFields,
  updateDepotFields,
  addDepot,
  removeDepot,
  ensureDepotContentDir,
  syncDepotRoots,
  describeDelete,
  deleteApp,
  scanOrphans,
  adoptOrphans,
  suggestDepotId,
  defaultContentRoot,
  resolveDepotPath
} from '../sdk.js'
import {
  PLATFORMS,
  DEPOT_OS,
  DEPOT_ARCH,
  DEPOT_ARCH_BY_OS,
  DEPOT_LANGUAGES
} from '../vdf-edit.js'
import { preflightApp } from '../preflight.js'
import { t } from '../i18n.js'
import { cachedPartnerApps } from './steam.js'

export function register(ctx) {
  const { handleIpc } = ctx

  /* ---- 改 vdf ---- */
  handleIpc('vdf:setBranch', (_e, { dirName, branch }) => {
    const res = setAppBranch(dirName, branch, loadSettings())
    if (res.ok && branch) rememberBranch(readApp(dirName, loadSettings()).appId, branch)
    return res
  })

  /* ---- 新建 / 编辑 App 与 Depot ---- */
  handleIpc('app:defaults', (_e, { appId, name, platform = 'win64' } = {}) => {
    const s = loadSettings()
    return {
      platforms: PLATFORMS,
      depotOs: DEPOT_OS,
      depotArch: DEPOT_ARCH,
      // 每个 OS 下能选的架构，渲染层用它过滤掉不存在的选项
      depotArchByOs: DEPOT_ARCH_BY_OS,
      depotLanguages: DEPOT_LANGUAGES,
      suggestedDepotId: suggestDepotId(appId),
      suggestedContentRoot: defaultContentRoot(name || t('<App名>'), platform, s),
      buildsRoot: s.buildsRoot
    }
  })

  /** 存/读后台那几项 Depot 元数据（名称/语言/系统/架构），vdf 里没有这些字段 */
  handleIpc('meta:setDepot', (_e, { depotId, meta } = {}) =>
    setDepotMeta(depotId, meta || {})
  )
  handleIpc('meta:allDepots', () => readDepotMeta())

  /** 记住用过的 AppID，给新建 App 的下拉框用 */
  handleIpc('meta:rememberAppId', (_e, { appId, name } = {}) =>
    rememberAppId(appId, name)
  )

  /**
   * 公开的 App 名称查询 —— store.steampowered.com 的 appdetails 不需要密钥，
   * 未发布的 App（只要建过商店页）也能查到名字。查不到不算错误。
   */
  handleIpc('app:publicName', async (_e, { appId } = {}) => {
    const id = String(appId || '').trim()
    if (!/^\d+$/.test(id)) return { ok: false, error: t('AppID 必须是数字') }
    try {
      const url = `https://store.steampowered.com/api/appdetails?appids=${id}&filters=basic&l=schinese`
      const res = await fetch(url, { signal: AbortSignal.timeout(12000) })
      if (!res.ok) return { ok: false, error: `HTTP ${res.status}` }
      const json = await res.json()
      const entry = json?.[id]
      if (!entry?.success) return { ok: true, found: false }
      return { ok: true, found: true, name: entry.data?.name || '' }
    } catch (e) {
      return { ok: false, error: e.name === 'TimeoutError' ? t('查询超时') : e.message }
    }
  })

  /**
   * 「已知的 App」下拉框的数据源。
   *
   * 只用 appIdHistory：那是用户真填过、而且从 Steam 查回了真实产品名的 AppID。
   * 以前把 scripts\ 下本地建出来的 App 也算进来，可那些名字是「我们给他起的文件夹名」，
   * 不是 Steam 上的产品名 —— 列在「已知的 App」里只会让人以为后台真有这么一个 App。
   * 本地有对应脚本的，只挂一个 local 标记当装饰。
   */
  handleIpc('app:knownApps', async () => {
    const s = loadSettings()
    const localIds = new Set((scanApps(s).apps || []).map((a) => String(a.appId)))

    // 用过的（读到过真实产品名的）—— 没密钥时这是唯一能拿到的列表
    const map = new Map()
    for (const h of s.appIdHistory || []) {
      const appId = String((h && h.appId) || '').trim()
      const name = String((h && h.name) || '').trim()
      if (/^\d+$/.test(appId) && name) map.set(appId, { appId, name, from: 'used' })
    }

    // 有发布商密钥时补上密钥权限范围内的**全部** App ——
    // 这是唯一能完整枚举的办法，普通账号拿不到这种密钥。
    let partnerCount = 0
    const access = await readWebApiAccess()
    if (access.available) {
      try {
        const list = await cachedPartnerApps(access)
        partnerCount = list.length
        for (const a of list) {
          const appId = String(a.appid || '').trim()
          if (!/^\d+$/.test(appId)) continue
          const prev = map.get(appId)
          map.set(appId, {
            appId,
            name: String(a.name || '').trim() || prev?.name || `App ${appId}`,
            from: prev ? 'both' : 'partner'
          })
        }
      } catch {
        /* 密钥失效/限流时静默降级，只用「用过的」那份 */
      }
    }

    return {
      apps: [...map.values()]
        .sort((a, b) => Number(b.appId) - Number(a.appId))
        .map((a) => ({ ...a, local: localIds.has(a.appId) })),
      partnerCount
    }
  })

  handleIpc('app:create', (_e, spec) => {
    const s = loadSettings()
    const input = spec || {}
    const res = createApp(input, s)
    if (res.ok) {
      const map = { ...(s.exclusionExamples || {}) }
      if (input.addExclusionSamples) map[res.dirName] = true
      else delete map[res.dirName]
      saveSettings({ exclusionExamples: map })
    }
    return res
  })
  handleIpc('app:update', (_e, { dirName, patch } = {}) => {
    const p = { ...(patch || {}) }
    // local: true = 用 SDK 自带的本地内容服务器；渲染层不该知道它在哪
    if (p.local === true) {
      p.local = path.join(loadSettings().sdkRoot, 'tools', 'ContentServer', 'htdocs')
    } else if (p.local === false) {
      p.local = ''
    }
    return updateAppFields(dirName, p, loadSettings())
  })
  handleIpc('app:updateDepot', (_e, { dirName, depotFile, patch }) =>
    updateDepotFields(dirName, depotFile, patch || {}, loadSettings())
  )
  handleIpc('app:addDepot', (_e, { dirName, spec }) =>
    addDepot(dirName, spec || {}, loadSettings())
  )
  handleIpc('app:removeDepot', (_e, { dirName, depotFile }) =>
    removeDepot(dirName, depotFile, loadSettings())
  )

  /** 改 App 名字 = 连 scripts 下的文件夹一起改 */
  handleIpc('app:rename', (_e, { dirName, newName }) => {
    const s = loadSettings()
    const res = renameApp(dirName, newName, s)
    if (res.ok && res.changed) {
      // 按目录名存的设置（是否上传 / 忽略的问题 / 文件夹归属 / 排序）都要跟着改名走，
      // 否则新名字读不到旧记录：关掉上传的 Depot 会被重新上传、App 还会掉出文件夹。
      const oldName = dirName
      const newDir = res.dirName
      const patch = {}
      if (s.lastApp === oldName) patch.lastApp = newDir
      const moveArrayMap = (map) => {
        if (!map || !Object.prototype.hasOwnProperty.call(map, oldName)) return null
        const next = { ...map }
        const oldList = Array.isArray(next[oldName]) ? next[oldName] : []
        const newList = Array.isArray(next[newDir]) ? next[newDir] : []
        next[newDir] = [...new Set([...oldList.map(String), ...newList.map(String)])]
        delete next[oldName]
        return next
      }
      const uploadOff = moveArrayMap(s.uploadOff)
      if (uploadOff) patch.uploadOff = uploadOff
      const ignoredProblemsMap = (() => {
        if (!s.ignoredProblems || !Object.prototype.hasOwnProperty.call(s.ignoredProblems, oldName)) return null
        const next = { ...s.ignoredProblems }
        const oldList = Array.isArray(next[oldName]) ? next[oldName] : []
        const newList = Array.isArray(next[newDir]) ? next[newDir] : []
        next[newDir] = [...new Set([...oldList, ...newList])]
        delete next[oldName]
        return next
      })()
      if (ignoredProblemsMap) patch.ignoredProblems = ignoredProblemsMap
      if (s.folderMap && Object.prototype.hasOwnProperty.call(s.folderMap, oldName)) {
        const next = { ...s.folderMap }
        next[newDir] = next[oldName]
        delete next[oldName]
        patch.folderMap = next
      }
      if (s.exclusionExamples && Object.prototype.hasOwnProperty.call(s.exclusionExamples, oldName)) {
        const next = { ...s.exclusionExamples }
        next[newDir] = next[oldName]
        delete next[oldName]
        patch.exclusionExamples = next
      }
      if (Array.isArray(s.appOrder) && s.appOrder.includes(oldName)) {
        patch.appOrder = s.appOrder.map((x) => (x === oldName ? newDir : x))
      }
      if (Object.keys(patch).length) saveSettings(patch)
      // 分支历史是按 AppID 存的，改名不影响
    }
    return res
  })

  /* ---- scripts 根目录下的游离 vdf ---- */
  handleIpc('app:orphans', () => scanOrphans(loadSettings()))

  handleIpc('app:adoptOrphans', (_e, { name } = {}) =>
    adoptOrphans({ name }, loadSettings())
  )

  /** 给早先建的 App 补建内容目录 */
  handleIpc('app:ensureContentDir', (_e, { dirName, depotFile }) =>
    ensureDepotContentDir(dirName, depotFile, loadSettings())
  )

  /** 各 Depot 的内容目录按项目文件夹重排（项目文件夹\win64、\macos …） */
  handleIpc('app:syncDepotRoots', (_e, { dirName, projectDir } = {}) =>
    syncDepotRoots(dirName, projectDir, loadSettings())
  )

  /* ---- 待处理清单里「本次忽略」 ---- */
  handleIpc('app:ignoreProblem', (_e, { dirName, text, on } = {}) => {
    const res = setIgnoredProblem(dirName, text, on !== false)
    if (!res.ok) return res
    return { ...res, app: readApp(dirName, loadSettings()) }
  })

  /* ---- 单个 Depot 是否参与上传 ---- */
  // 不改 vdf（不动用户脚本），工具侧记一份「不上传清单」，构建时通过
  // STEAMSDK_SKIP_DEPOTS 传给 build.ps1，由它在临时 app vdf 里注释掉这些 depot。
  handleIpc('app:setDepotUpload', (_e, { dirName, depotId, enabled } = {}) => {
    const dir = String(dirName || '').trim()
    const id = String(depotId || '').trim()
    if (!dir || !/^\d+$/.test(id)) return { ok: false, error: t('参数不对') }
    const s = loadSettings()
    const map = { ...(s.uploadOff || {}) }
    const list = new Set((Array.isArray(map[dir]) ? map[dir] : []).map(String))
    if (enabled) list.delete(id)
    else list.add(id)
    if (list.size) map[dir] = [...list]
    else delete map[dir]
    const saved = saveSettings({ uploadOff: map })
    if (saved?.ok === false) return saved
    return { ok: true, uploadOff: map[dir] || [] }
  })

  /* ---- 删除 App ---- */
  handleIpc('app:previewDelete', (_e, { dirName }) => describeDelete(dirName, loadSettings()))
  handleIpc('app:delete', (_e, { dirName, deleteContent } = {}) => {
    const s = loadSettings()
    // depotMeta 是按 depotId 存的，删完脚本就读不到了 —— 先把 id 记下来
    const depotIds = (readApp(dirName, s)?.depots || []).map((d) => String(d.id))
    const res = deleteApp(dirName, { deleteContent: !!deleteContent }, s)
    if (res.ok) {
      // 顺手把这个 App 的分支历史和 depot 属性清掉，免得设置文件里越积越多
      const branches = { ...(s.branches || {}) }
      if (res.appId && branches[res.appId]) {
        delete branches[res.appId]
      }
      const depotMeta = { ...(s.depotMeta || {}) }
      for (const id of depotIds) delete depotMeta[id]
      // 按目录名存的设置也一起清掉，免得以后新建同名 App 继承旧设置
      const uploadOff = { ...(s.uploadOff || {}) }
      delete uploadOff[dirName]
      const ignoredProblems = { ...(s.ignoredProblems || {}) }
      delete ignoredProblems[dirName]
      const folderMap = { ...(s.folderMap || {}) }
      delete folderMap[dirName]
      const exclusionExamples = { ...(s.exclusionExamples || {}) }
      delete exclusionExamples[dirName]
      saveSettings({
        branches,
        depotMeta,
        ...(s.lastApp === dirName ? { lastApp: null } : {}),
        uploadOff,
        ignoredProblems,
        folderMap,
        exclusionExamples,
        ...(Array.isArray(s.appOrder)
          ? { appOrder: s.appOrder.filter((x) => x !== dirName) }
          : {})
      })
    }
    return res
  })

  /** 用系统默认编辑器打开 vdf（想手改的时候一步到位） */
  handleIpc('app:openVdf', async (_e, { dirName, depotFile } = {}) => {
    try {
      const app = readApp(dirName, loadSettings())
      if (app.error) return { ok: false, error: app.error }
      const target = depotFile ? resolveDepotPath(app.dir, depotFile) : app.appPath
      const err = await shell.openPath(target)
      return err ? { ok: false, error: err } : { ok: true, path: target }
    } catch (e) {
      return { ok: false, error: e.message }
    }
  })

  /* ---- 上传前预检（按 Depot 单独检查） ---- */
  handleIpc('app:preflight', (_e, { dirName, depotId } = {}) => {
    try {
      return preflightApp(dirName, loadSettings(), { depotId })
    } catch (e) {
      return { ok: false, error: e.message }
    }
  })
}
