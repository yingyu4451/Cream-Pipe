import { app } from 'electron'
import path from 'node:path'
import {
  loadSettings,
  readRelayKey,
  saveApiKey,
  saveRelayKey,
  saveSettings,
  clearApiKey,
  clearRelayKey,
  normalizeRelayUrl,
  readWebApiAccess,
  readWebApiKeyState,
  readPassword
} from '../store.js'
import {
  readApp,
  readSteamAccounts,
  getPaths
} from '../sdk.js'
import {
  testKey,
  getPartnerApps,
  getAppDepotVersions,
  getAppBetas,
  getAppBuilds,
  setAppBuildLive,
  enrichDepotsWithBuilds,
  diffDepots,
  diffBranches,
  summarizeAppDepots,
  PLATFORM_LABEL
} from '../steamapi.js'
import { fetchAppDepotsViaSteamcmd } from '../steamcmdinfo.js'
import { createDepotPlatformService } from '../depot-platforms.js'
import { t } from '../i18n.js'
import { hasSteamcmdCachedLogin } from '../build-auth.js'

/**
 * `GetPartnerAppListForWebAPIKey` 是一次 20–40 KB 的网络请求，命中 10 分钟缓存。
 * 向导 / 同步 Depot / 密钥校验都要它 —— 每次点都现拉会让「新建 App」感觉卡住。
 */
const accessId = (access) => (typeof access === 'string' ? access : access?.identity || '')

let partnerAppsCache = { identity: '', at: 0, apps: [] }
let partnerAppsInflight = null
const PARTNER_APPS_TTL_MS = 10 * 60 * 1000

function invalidatePartnerAppsCache() {
  partnerAppsCache = { identity: '', at: 0, apps: [] }
  partnerAppsInflight = null
}

/** 命中且没过期就同步返回；否则返回 null（调用方可以决定要不要等） */
export function peekPartnerApps(access) {
  const id = accessId(access)
  if (!id) return null
  if (partnerAppsCache.identity === id && Date.now() - partnerAppsCache.at < PARTNER_APPS_TTL_MS) {
    return partnerAppsCache.apps
  }
  return null
}

export async function cachedPartnerApps(access) {
  const id = accessId(access)
  if (!id) return []
  const hit = peekPartnerApps(access)
  if (hit) return hit
  if (partnerAppsInflight?.identity === id) return partnerAppsInflight.promise
  const promise = getPartnerApps(access).then((apps) => {
    partnerAppsCache = { identity: id, at: Date.now(), apps }
    return apps
  })
  partnerAppsInflight = { identity: id, promise }
  const clear = () => {
    if (partnerAppsInflight?.promise === promise) partnerAppsInflight = null
  }
  promise.then(clear, clear)
  return promise
}

function partnerMetaFrom(apps, appId) {
  const known = (apps || []).find((a) => String(a.appid) === String(appId))
  return {
    appId: String(appId),
    appIdKnown: !!known,
    appName: known?.name || '',
    partnerAppCount: (apps || []).length
  }
}

/**
 * App 名字 / 是否在密钥权限内只用于界面提示，不能让它挡住 Depot 结果：
 * 缓存命中就同步给；没命中就后台拉，拉完发事件更新界面。
 */
function appMetaOrBackground(access, appId, sender, token) {
  const apps = peekPartnerApps(access)
  if (apps) return partnerMetaFrom(apps, appId)
  cachedPartnerApps(access)
    .then((list) => {
      if (sender && !sender.isDestroyed()) {
        sender.send('steam:appMeta', { ...partnerMetaFrom(list, appId), ...(token ? { token } : {}) })
      }
    })
    .catch(() => {
      /* 拉不到就保持无名字，不影响 Depot 列表 */
    })
  return { appId: String(appId), appIdKnown: null, appName: '', partnerAppCount: null }
}

/**
 * 用 steamcmd 的 app_info_print 读某个 App 的 depot 列表。
 * 这是「不是管理员、拿不到 partner 密钥」时唯一能读到后台真实 DepotID 的路子 ——
 * 复用他们上传构建用的那个账号（密码走应用已经存好的 DPAPI 凭据）。
 */
async function viaSteamcmd(appId, settings) {
  const p = getPaths(settings)
  if (!p.steamcmd) return { ok: false, error: t('还没设置 SDK 路径') }
  const username = String(settings.account || '').trim()
  if (!username) {
    return {
      ok: false,
      error: t('还没有配置 Steam 账号名（设置 → 账号）'),
      needsPassword: true
    }
  }
  const password = await readPassword()
  const cachedLogin = hasSteamcmdCachedLogin(settings)
  if (!password && !cachedLogin) {
    return {
      ok: false,
      needsPassword: true,
      error: t('需要 Steam 账号 {account} 的密码才能用 steamcmd 查后台 Depot（设置里没存密码）', {
        account: username
      })
    }
  }

  try {
    const r = await fetchAppDepotsViaSteamcmd({
      appId,
      steamcmd: p.steamcmd,
      username,
      password,
      cwd: p.builderDir
    })
    if (!r.ok) return r
    // steamcmd 那边解析出来的字段名跟 Web API 一样（depotid / oslist / maxsize…），
    // 必须过同一个 summarizeAppDepots —— 不然向导拿到的是 depotid，
    // 界面读的是 depotId， DepotID 那一列会静默变成空白。
    return {
      ok: true,
      via: 'steamcmd',
      appId: r.appId,
      appIdKnown: true,
      appName: r.appName || '',
      anonymous: !!r.anonymous,
      depots: summarizeAppDepots(r.depots),
      // 原始结构留着，给「与后台对账」用 —— diffDepots 读的是 manifests 数组，
      // 而 summarizeAppDepots 只挑了一个代表 manifest 出来。
      rawDepots: r.depots,
      // app_info_print 的 manifests 以**分支名**为键（public / prerelease…），
      // 所以分支列表能直接推出来，不需要 Web API 的 GetAppBetas。
      betas: steamBranchesFrom(r.depots)
    }
  } catch (e) {
    return { ok: false, error: t('steamcmd 查询失败：{message}', { message: e.message }) }
  }
}

/**
 * Web API 的 GetAppDepotVersions 只回 DepotID，不带平台（publisher 密钥看不到 oslist）。
 * 平台只能靠 steamcmd 的 app_info_print 补：
 *   - 平台表持久化到 userData（7 天内直接复用；重启后也在）；
 *   - resolveDepotPlatforms 先同步返回当前已知结果，缺平台的由 depotPlatforms 在后台补齐并发事件；
 *   - 补不到的 depot 10 分钟内不重复跑 steamcmd。
 */
const depotPlatforms = createDepotPlatformService({
  cacheFile: () => path.join(app.getPath('userData'), 'depot-platforms.json'),
  fetchPlatforms: (appId, settings) => viaSteamcmd(appId, settings),
  onResult: (sender, payload) => {
    if (sender && !sender.isDestroyed()) sender.send('steam:depotPlatforms', payload)
  },
  t
})

/** 立即用缓存补平台；缺的交给后台 steamcmd，不在这里等 */
function resolveDepotPlatforms(appId, settings, steamDepots, sender, token) {
  const { list, pendingCount } = depotPlatforms.resolve(appId, settings, steamDepots, sender, token ? { token } : null)
  return {
    depots: list,
    platformsPending: pendingCount > 0,
    platformsPendingCount: pendingCount
  }
}

/** 从 app_info_print 的 depot manifests 里推出这个 App 有哪些分支（public / beta…）。 */
function steamBranchesFrom(depots = []) {
  const keys = new Set()
  for (const d of depots || []) {
    for (const m of d.manifests || []) if (m.branch) keys.add(String(m.branch))
  }
  return [...keys].map((betakey) => ({ betakey, description: '', buildid: '' }))
}

/**
 * 用 steamcmd 读到的数据组装「与后台对账」的结果。
 *
 * 比 Web API 少两样，界面上要**明说读不到**，不能装作是空的：
 *   ① 「这个密钥名下的 App 列表」—— 那是 Web API 才有的，所以判断不了 AppID 是否在权限内；
 *   ② 构建历史 —— app_info_print 只给每个 depot 当前的 manifest，没有历史列表。
 * 分支列表反而有：app_info_print 的 manifests 以分支名为键，能直接推出来。
 */
function buildSteamVerify(app, steamy, settings, webError = '') {
  const raw = steamy.rawDepots || []
  return {
    ok: true,
    via: 'steamcmd',
    webError,
    anonymous: !!steamy.anonymous,
    appId: String(app.appId),
    appName: steamy.appName || '',
    appIdKnown: true,
    partnerAppCount: 0,
    // 界面读的是归一化之后的字段（depotId / platform / manifestId …），
    // 原始解析结构里叫 depotid / oslist / manifests[].manifestid。
    // 这里必须过一道 summarizeAppDepots —— 少这一道，DepotID 那一列会静默变空白。
    steamDepots: summarizeAppDepots(raw),
    betas: steamy.betas || [],
    builds: [],
    buildsUnavailable: true,
    // diffDepots 要的是原始结构（它自己会去翻 manifests），别喂归一化后的
    depotDiff: diffDepots(app, { depots: raw }),
    branchDiff: diffBranches(
      (settings.branches || {})[String(app.appId)] || [],
      { betas: steamy.betas || [] }
    )
  }
}

export function register(ctx) {
  const { handleIpc } = ctx

  /* ---- Steamworks Web API ---- */
  handleIpc('api:setMode', async (_e, { mode } = {}) => {
    const m = mode === 'relay' ? 'relay' : 'local'
    saveSettings({ webApiMode: m })
    invalidatePartnerAppsCache()
    return readWebApiKeyState()
  })
  handleIpc('api:setKey', async (_e, key) => {
    const res = await saveApiKey(key)
    if (res.ok) saveSettings({ webApiMode: 'local' })
    invalidatePartnerAppsCache()
    return res
  })
  handleIpc('api:clearKey', () => {
    invalidatePartnerAppsCache()
    return clearApiKey()
  })
  handleIpc('api:setRelay', async (_e, { url, key } = {}) => {
    const cleanUrl = normalizeRelayUrl(url)
    if (!cleanUrl) return { ok: false, error: t('服务器地址格式不正确') }
    const cleanKey = String(key || '').trim()
    if (cleanKey) {
      const kr = await saveRelayKey(cleanKey)
      if (!kr.ok) return kr
    } else if (!(await readRelayKey())) {
      return { ok: false, error: t('请输入服务器访问密钥') }
    }
    saveSettings({ webApiMode: 'relay', webApiRelayUrl: cleanUrl })
    invalidatePartnerAppsCache()
    return { ok: true, ...(await readWebApiKeyState()) }
  })
  handleIpc('api:clearRelay', async () => {
    clearRelayKey()
    saveSettings({ webApiMode: 'local', webApiRelayUrl: '' })
    invalidatePartnerAppsCache()
    return { ok: true, ...(await readWebApiKeyState()) }
  })
  handleIpc('api:keyState', async () => readWebApiKeyState())
  handleIpc('api:testKey', async () => {
    const access = await readWebApiAccess()
    if (!access.available) {
      return {
        ok: false,
        error: access.mode === 'relay' ? t('还没有配置 Web API 中转服务器') : t('还没有配置 Web API 密钥')
      }
    }
    try {
      const r = await testKey(access)
      // 顺手暖上缓存：向导打开时就不用再等一次网络
      partnerAppsCache = { identity: access.identity, at: Date.now(), apps: r.apps }
      return { ok: true, count: r.count, sample: r.apps.slice(0, 40) }
    } catch (e) {
      return { ok: false, error: e.message, status: e.status || 0 }
    }
  })

  /**
   * 新建 App 向导用：只填了 AppID 的情况下，把后台这个 App 下已经配好的
   * Depot 全列出来（含平台、体积），好让向导直接填而不是靠猜 AppID+1。
   *
   * 两条路，按可用性自动选：
   *   1. Web API 密钥（partner 级）—— 快，不用登录，但**只有管理员能拿到密钥**
   *   2. steamcmd 的 app_info_print —— 用上传构建的那个账号，合作方普通成员也能用
   * 两条路的结果都过 `summarizeAppDepots()`，所以向导那边看到的形状是一样的。
   */
  handleIpc('api:appDepots', async (_e, { appId, via, token } = {}) => {
    const id = String(appId ?? '').trim()
    if (!/^\d+$/.test(id)) return { ok: false, error: t('AppID 必须是数字') }

    const s = loadSettings()
    const access = await readWebApiAccess()
    // via='steamcmd' 强制走第二条；否则有密钥就用密钥
    const useWeb = via === 'steamcmd' ? false : access.available

    if (useWeb) {
      try {
        // 注意：getPartnerApps（权限内全部 App 的列表）只用于显示名字/权限提示，
        // 不放在这里阻塞 Depot 结果 —— 它首次要 1～2 秒。
        const [depotRes, buildsRes, betasRes] = await Promise.all([
          getAppDepotVersions(access, id),
          getAppBuilds(access, id, 5),
          getAppBetas(access, id)
        ])
        // GetAppDepotVersions 对 publisher 密钥常只回 DepotID，Manifest 得从构建记录补
        const depots = enrichDepotsWithBuilds(depotRes, buildsRes, betasRes)
        const meta = appMetaOrBackground(access, id, _e.sender, token)
        // 平台：先套持久化缓存；没平台的交给后台 steamcmd，结果经事件再补
        const platformed = resolveDepotPlatforms(id, s, summarizeAppDepots(depots.depots), _e.sender, token)
        return {
          ok: true,
          via: 'webapi',
          appId: id,
          appIdKnown: meta.appIdKnown,
          appName: meta.appName,
          depots: platformed.depots,
          platformsPending: platformed.platformsPending,
          platformsPendingCount: platformed.platformsPendingCount,
          appMetaPending: meta.appIdKnown === null,
          builds: buildsRes.builds,
          betas: betasRes.betas
        }
      } catch (e) {
        // 密钥被拒（403）不该直接失败 —— 退回 steamcmd 再试一次
        const steamy = await viaSteamcmd(id, s)
        if (steamy.ok) return { ...steamy, webError: e.message }
        return { ok: false, error: e.message, status: e.status || 0, via: 'webapi' }
      }
    }

    const r = await viaSteamcmd(id, s)
    if (r.ok) return r
    // 没密钥也没密码时，把「该去哪配」讲清楚，别只说失败
    if (r.needsPassword && !access.available) {
      return {
        ...r,
        error:
          `${r.error}\n\n` +
          t(
            '想在向导里直接读后台 Depot，二选一：\n  • 在「设置」里保存 Steam 账号密码（用上传构建的那个账号），或者\n  • 找管理员要一个 Steamworks Web API 密钥，填在「设置」里。'
          )
      }
    }
    return r
  })

  /**
   * 选中 App 后的静默预热：只查 Depot 列表并补齐平台，不取构建/分支，也不改界面。
   * 本地 vdf 已经知道平台的 Depot 交给 localPlatforms 带进来，只让 steamcmd 查缺的那几个。
   */
  handleIpc('api:prefetchDepotPlatforms', async (_e, { appId, localPlatforms } = {}) => {
    const id = String(appId ?? '').trim()
    if (!/^\d+$/.test(id)) return { ok: false }
    const s = loadSettings()
    const access = await readWebApiAccess()
    // 没有 Web API 访问时预热会直接起 steamcmd；不做，留给真正导入时再查
    if (!access.available) return { ok: true, skipped: true }
    try {
      const r = await getAppDepotVersions(access, id)
      const local = localPlatforms && typeof localPlatforms === 'object' ? localPlatforms : {}
      const list = summarizeAppDepots(r.depots || []).map((d) => {
        if (d.platform) return d
        const platform = String(local[String(d.depotId)] || '')
        return platform ? { ...d, platform, platformLabel: PLATFORM_LABEL[platform] || platform } : d
      })
      resolveDepotPlatforms(id, s, list, _e.sender, null)
      return { ok: true }
    } catch (e) {
      return { ok: false, error: e.message }
    }
  })

  /**
   * 拿后台的真实数据校验本地 vdf。
   * 这是「本地读不到的东西」唯一的真相来源：本地脚本只能说明你想传什么，
   * 后台才说明这个 App 下到底有哪些 Depot、哪些分支。
   *
   * 跟向导里的「读取后台 Depot」一样是两条路：有 Web API 密钥就用密钥，
   * 没有（或密钥被拒）就走 steamcmd + 已保存的 Steam 账号 —— 所以**不需要管理员**。
   */
  handleIpc('api:verifyApp', async (_e, { dirName, via, token } = {}) => {
    const s = loadSettings()
    const app = readApp(dirName, s)
    if (app.error) return { ok: false, error: app.error }
    if (!app.appId) return { ok: false, error: t('这个 App 没有 AppID，没法查后台') }

    const access = await readWebApiAccess()
    const useWeb = via === 'steamcmd' ? false : access.available

    if (useWeb) {
      try {
        const [depotRes, betasRes, buildsRes] = await Promise.all([
          getAppDepotVersions(access, app.appId),
          getAppBetas(access, app.appId),
          getAppBuilds(access, app.appId, 5)
        ])
        // 同上：publisher 密钥拿到的 depot 只有 ID，Manifest 从构建记录回填
        const depots = enrichDepotsWithBuilds(depotRes, buildsRes, betasRes)
        const meta = appMetaOrBackground(access, app.appId, _e.sender, token)
        // 平台：GetAppDepotVersions 不告诉平台，用本地 vdf 里已配的 depot 平台补上
        const localPlatform = {}
        for (const d of app.depots || []) localPlatform[String(d.id)] = d.platform || ''
        const platformed = resolveDepotPlatforms(
          app.appId,
          s,
          summarizeAppDepots(depots.depots).map((d) => {
            if (d.platform) return d
            const plat = localPlatform[String(d.depotId)] || ''
            return { ...d, platform: plat, platformLabel: plat ? PLATFORM_LABEL[plat] || plat : '' }
          }),
          _e.sender,
          token
        )

        return {
          ok: true,
          via: 'webapi',
          appId: String(app.appId),
          appName: meta.appName,
          appIdKnown: meta.appIdKnown,
          partnerAppCount: meta.partnerAppCount,
          appMetaPending: meta.appIdKnown === null,
          steamDepots: platformed.depots,
          platformsPending: platformed.platformsPending,
          platformsPendingCount: platformed.platformsPendingCount,
          betas: betasRes.betas,
          builds: buildsRes.builds,
          depotDiff: diffDepots(app, depots),
          branchDiff: diffBranches((s.branches || {})[String(app.appId)] || [], betasRes)
        }
      } catch (e) {
        // 密钥被拒（403）不该直接失败 —— 退回 steamcmd 再试一次
        const steamy = await viaSteamcmd(app.appId, s)
        if (steamy.ok) return buildSteamVerify(app, steamy, s, e.message)
        return { ok: false, error: e.message, status: e.status || 0, via: 'webapi' }
      }
    }

    const steamy = await viaSteamcmd(app.appId, s)
    if (!steamy.ok) return steamy
    return buildSteamVerify(app, steamy, s)
  })

  /**
   * 「后台构建 / 分支」面板：最近的构建记录 + 每个分支现在指向的 BuildID。
   * 有 Web API 密钥走密钥；没有（或密钥被拒）退回 steamcmd —— 只能读到分支，没有构建历史。
   */
  handleIpc('api:builds', async (_e, { appId: rawId, via } = {}) => {
    const id = String(rawId ?? '').trim()
    if (!/^\d+$/.test(id)) return { ok: false, error: t('AppID 必须是数字') }

    const s = loadSettings()
    const access = await readWebApiAccess()
    const useWeb = via === 'steamcmd' ? false : access.available

    if (useWeb) {
      try {
        const [buildsRes, betasRes, depotRes] = await Promise.all([
          getAppBuilds(access, id, 20),
          getAppBetas(access, id),
          getAppDepotVersions(access, id)
        ])
        const depots = enrichDepotsWithBuilds(depotRes, buildsRes, betasRes)
        return {
          ok: true,
          via: 'webapi',
          appId: id,
          builds: buildsRes.builds,
          betas: betasRes.betas,
          steamDepots: summarizeAppDepots(depots.depots)
        }
      } catch (e) {
        const steamy = await viaSteamcmd(id, s)
        if (steamy.ok) {
          return {
            ok: true,
            via: 'steamcmd',
            appId: id,
            builds: [],
            buildsUnavailable: true,
            betas: steamy.betas || [],
            steamDepots: summarizeAppDepots(steamy.depots || []),
            webError: e.message
          }
        }
        return { ok: false, error: e.message, status: e.status || 0, via: 'webapi' }
      }
    }

    const steamy = await viaSteamcmd(id, s)
    if (!steamy.ok) return steamy
    return {
      ok: true,
      via: 'steamcmd',
      appId: id,
      builds: [],
      buildsUnavailable: true,
      betas: steamy.betas || [],
      steamDepots: summarizeAppDepots(steamy.depots || [])
    }
  })

  /** 轻量分支查询：设 live 后轮询手机确认结果用，不重复拉构建历史 / Depot。 */
  handleIpc('api:betas', async (_e, { appId: rawId } = {}) => {
    const id = String(rawId ?? '').trim()
    if (!/^\d+$/.test(id)) return { ok: false, error: t('AppID 必须是数字') }
    const access = await readWebApiAccess()
    if (!access.available) {
      return {
        ok: false,
        needsKey: true,
        error: access.mode === 'relay' ? t('还没有配置 Web API 中转服务器') : t('还没有配置 Web API 密钥')
      }
    }
    try {
      const r = await getAppBetas(access, id)
      return { ok: true, betas: r.betas || [] }
    } catch (e) {
      return { ok: false, error: e?.message || String(e), status: e?.status || 0 }
    }
  })

  /**
   * 把某个构建设为某个分支的 live（SetAppBuildLive v2）。
   *
   * 默认分支传 'public'。已发布 App 的 public 分支需要确认账号的 SteamID
   * （从 steamcmd 的 config.vdf 里读上次登录的账号），该账号会在 Steam 手机 App
   * 收到确认，此时 Steam 返回 201；测试版分支通常直接生效（200）。
   */
  handleIpc('api:setBuildLive', async (_e, { appId: rawId, buildId: rawBuild, branch: rawBranch } = {}) => {
    const id = String(rawId ?? '').trim()
    const buildId = String(rawBuild ?? '').trim()
    const branch = String(rawBranch ?? '').trim()
    if (!/^\d+$/.test(id)) return { ok: false, error: t('AppID 必须是数字') }
    if (!/^\d+$/.test(buildId)) return { ok: false, error: t('BuildID 必须是数字') }
    if (!branch) return { ok: false, error: t('分支名不能为空') }

    const access = await readWebApiAccess()
    if (!access.available) {
      return {
        ok: false,
        needsKey: true,
        error:
          access.mode === 'relay'
            ? t('还没有配置 Web API 中转服务器')
            : t('上线需要 Steamworks Web API 密钥（发布商密钥）。请先到「设置」里填写。')
      }
    }

    const s = loadSettings()
    const accounts = readSteamAccounts(s)
    const preferred = String(s.account || '').toLowerCase()
    const sc =
      accounts.find((a) => a.account.toLowerCase() === preferred) ||
      accounts[0] ||
      { account: '', steamId: '' }
    try {
      const r = await setAppBuildLive(access, {
        appid: id,
        buildid: buildId,
        betakey: branch,
        // 默认分支可能需要在手机上确认；beta 分支直接生效，不带确认账号
        steamid: branch === 'public' ? sc.steamId || '' : ''
      })
      return { ok: true, pending: !!r.pending, status: r.status, account: sc.account || '' }
    } catch (e) {
      let error = e?.message || String(e)
      if (!sc.steamId && /steamid/i.test(error)) {
        error = t('Steam 要确认账号的 SteamID，但这台机器上没有读到登录过的 Steam 账号。请先在「设置」里登录一次 Steam。')
      }
      return { ok: false, error, status: e?.status || 0 }
    }
  })
}
