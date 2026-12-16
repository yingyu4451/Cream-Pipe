import { state } from './state.js'
import { api, joinPath } from './api.js'
import { t } from '../i18n/index.js'
import { toast } from './toast.js'
import { loadKnownApps } from './appMeta.js'
import { rescan } from './appData.js'
import { selectApp } from './apps.js'

/* ------------------------------------------------------------------ *
 *  新建 App 向导
 *  只在向导里创建 App 本身（app_*.vdf）；平台和 Depot 一律到 App 详情里新建。
 * ------------------------------------------------------------------ */

/**
 * 打开向导：**先把弹窗放出来**，数据后面补。
 * 以前这里 await 了 api.app.knownApps() —— 那一次要拉 Web API 的 App 列表，
 * 密钥慢的时候点「＋」要等十秒才弹窗，看起来像没响应。
 */
export function openWizard() {
  if (state.wizard) return
  state.wizard = {
    buildsRoot: state.settings?.buildsRoot || '',
    name: '',
    appId: '',
    desc: '',
    addExclusionSamples: false,
    busy: false,
    error: null
  }

  // 本地默认值（默认项目目录）—— IPC 很快，弹窗已经出来了
  api.app
    .defaults({ platform: 'win64' })
    .then((d) => {
      const w = state.wizard
      if (w) w.buildsRoot = d.buildsRoot || w.buildsRoot
    })
    .catch(() => {})

  // App 列表要拉网络，单独放后台，不挡弹窗
  void loadKnownApps()
}

export function closeWizard() {
  state.wizard = null
}

export function wizardAppIdChanged(appId) {
  const w = state.wizard
  if (!w) return
  w.appId = appId
}

export function wizardNameChanged(name) {
  const w = state.wizard
  if (!w) return
  w.name = name
}

export async function submitWizard() {
  const w = state.wizard
  if (!w || w.busy) return
  w.error = null
  w.busy = true
  try {
    const name = w.name.trim()
    const res = await api.app.create({
      name,
      appId: w.appId.trim(),
      desc: w.desc.trim(),
      addExclusionSamples: !!w.addExclusionSamples,
      // 项目文件夹：以后在 App 详情里新建 Depot 时，内容目录默认放在它下面的平台子目录。
      projectDir: w.buildsRoot ? joinPath(w.buildsRoot, name) : '',
      depots: []
    })
    if (!res.ok) {
      w.error = res.error
      return
    }
    state.wizard = null
    await rescan()
    await selectApp(res.dirName)
    toast(t('已创建 {name}', { name: res.dirName }))
  } finally {
    if (state.wizard) state.wizard.busy = false
  }
}
