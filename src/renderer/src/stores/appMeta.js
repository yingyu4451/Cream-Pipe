import { state } from './state.js'
import { api } from './api.js'

/* ------------------------------------------------------------------ *
 *  已知 App 列表 / 公开名称查询
 * ------------------------------------------------------------------ */

export async function loadKnownApps() {
  state.knownAppsLoading = true
  try {
    const r = await api.app.knownApps()
    state.knownApps = Array.isArray(r) ? r : r?.apps || []
    state.partnerAppCount = r?.partnerCount || 0
  } catch {
    state.knownApps = []
    state.partnerAppCount = 0
  } finally {
    state.knownAppsLoading = false
  }
  return state.knownApps
}

/** store.steampowered.com 的名称查询，不需要密钥 */
export async function publicName(appId) {
  const id = String(appId || '').trim()
  if (!/^\d+$/.test(id)) return null
  try {
    const r = await api.app.publicName(id)
    if (r?.ok && r.found) {
      await api.meta.rememberAppId(id, r.name)
      return r.name
    }
  } catch {
    /* 查不到不算错 */
  }
  return null
}
