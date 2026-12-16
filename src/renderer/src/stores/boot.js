import { state } from './state.js'
import { api } from './api.js'
import { applyLanguage } from '../i18n/index.js'
import { rescan } from './appData.js'
import { refreshScriptUpdate, selectApp } from './apps.js'
import { loadUpdateInfo, checkUpdateNow } from './update.js'

/* ------------------------------------------------------------------ *
 *  启动
 * ------------------------------------------------------------------ */

export async function boot() {
  try {
    const [s, status] = await Promise.all([api.settings.get(), api.sdk.status()])
    // 界面语言要在第一屏之前定下来，免得中文闪一下再变英文
    applyLanguage(s.settings, s.systemLocale)
    state.settings = s.settings
    state.uploadOff = { ...(s.settings?.uploadOff || {}) }
    state.appOrder = Array.isArray(s.settings?.appOrder) ? s.settings.appOrder.map(String) : []
  state.folders = Array.isArray(s.settings?.folders)
    ? s.settings.folders
        .filter((f) => f && f.id)
        .map((f) => ({
          id: String(f.id),
          name: String(f.name || '未命名'), // i18n-ignore 文件夹名要存进 settings.json
          collapsed: !!f.collapsed,
          color: String(f.color || ''),
          colorAlpha: Number(f.colorAlpha) || 0
        }))
    : []
  state.folderMap =
    s.settings?.folderMap && typeof s.settings.folderMap === 'object'
      ? { ...s.settings.folderMap }
      : {}
    state.zoom = Number(s.settings?.zoomFactor) || 1
    if (api.isWeb) document.documentElement.style.zoom = String(state.zoom)
    state.hasPassword = s.hasPassword
    state.encryptionAvailable = s.encryptionAvailable
    state.sdk = status
    await refreshScriptUpdate()
    await rescan()
    const ks = await api.steam.keyState().catch(() => ({ has: false }))
    state.hasApiKey = !!ks?.has
    if (!state.selectedDir && state.apps.length) {
      await selectApp(state.apps[0].dirName)
    }
    state.booted = true
  } catch (e) {
    state.bootError = e.message
    state.booted = true
  }
  // 没走过引导（或者上次点了跳过但被清了）就弹一次
  if (!state.settings?.onboarded) {
    state.onboard.open = true
    state.onboard.manual = state.settings?.sdkRoot || ''
  }
  // 更新检查不挡启动：先让界面出来，再悄悄问一次 GitHub。
  // quiet = true 表示「没网 / 没发布过 release」这种情况不弹错误，只在设置页里留一句话。
  loadUpdateInfo().then(() => {
    if (!api.isWeb) checkUpdateNow(true)
  })
}
