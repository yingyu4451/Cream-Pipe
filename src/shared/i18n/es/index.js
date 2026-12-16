/**
 * Español (Latinoamérica) dictionary index — 模块划分与 src/shared/i18n/en 保持一致。
 * 新增/删除英文词条时，请在对应的领域文件里同步增删本语言的词条。
 */
import shell from './shell.js'
import workbench from './workbench.js'
import workbenchPanels from './workbench-panels.js'
import dialogs from './dialogs.js'
import dialogsSimple from './dialogs-simple.js'
import settings from './settings.js'
import onboard from './onboard.js'
import store from './store.js'
import misc from './misc.js'
import mainCore from './main-core.js'
import mainSdk from './main-sdk.js'
import mainTools from './main-tools.js'
import mainAuth from './main-auth.js'
import mainMisc from './main-misc.js'
import mainMisc2 from './main-misc2.js'
import mainUpdater from './main-updater.js'
import builds from './builds.js'

const MODULES = {
  'shell': shell,
  'workbench': workbench,
  'workbench-panels': workbenchPanels,
  'dialogs': dialogs,
  'dialogs-simple': dialogsSimple,
  'settings': settings,
  'onboard': onboard,
  'store': store,
  'misc': misc,
  'main-core': mainCore,
  'main-sdk': mainSdk,
  'main-tools': mainTools,
  'main-auth': mainAuth,
  'main-misc': mainMisc,
  'main-misc2': mainMisc2,
  'main-updater': mainUpdater,
  'builds': builds
}

/** 合并后的词典；同一条 key 在多个文件出现且译文不同时先加载的胜出并记入 conflicts */
export const dict = {}
export const source = {}
export const conflicts = []

for (const [name, mod] of Object.entries(MODULES)) {
  for (const [key, value] of Object.entries(mod || {})) {
    if (!key) continue
    if (Object.prototype.hasOwnProperty.call(dict, key)) {
      if (JSON.stringify(dict[key]) !== JSON.stringify(value)) conflicts.push({ key, kept: source[key], dropped: name, value })
      continue
    }
    dict[key] = value
    source[key] = name
  }
}

if (conflicts.length && typeof console !== 'undefined') {
  console.warn('[i18n] es 词条重复且不一致：', conflicts)
}

export default dict
