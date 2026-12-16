import {
  loadSettings,
  saveSettings,
  encryptionAvailable,
  readPassword,
  setOnboarded
} from '../store.js'
import { setLanguage, systemLocale } from '../i18n.js'
import { autoInstallScripts } from './sdk.js'
import { windowTitle } from './window.js'

export function register(ctx) {
  const { handleIpc } = ctx
  const getMainWindow = ctx.getMainWindow

  /* ---- 设置 ---- */
  handleIpc('settings:get', async () => {
    const encryptionOk = await encryptionAvailable()
    return {
      settings: loadSettings(),
      encryptionAvailable: encryptionOk,
      // 文件存在不等于能解密（旧版迁移留下的密文会解不开）；这里必须实际读一次
      hasPassword: encryptionOk ? !!(await readPassword()) : false,
      // 渲染层要自己判断 auto 解析成什么语言，主进程只提供系统语言
      systemLocale: systemLocale()
    }
  })

  handleIpc('settings:save', (_e, patch) => {
    const saved = saveSettings(patch || {})
    // 换了 SDK 路径就顺手补一次构建脚本：干净机器上 SDK 里本来就没有这两个
    // 工具自带文件，不补的话换完路径设置页立刻两行红字。
    if (saved?.ok && patch && Object.prototype.hasOwnProperty.call(patch, 'sdkRoot')) {
      autoInstallScripts(saved.settings || loadSettings())
    }
    // 语言是即时生效的：主进程的 t() 立刻换语言，窗口标题跟着改；
    // 渲染层自己也知道新语言，不用等主进程回话。
    if (saved?.ok && patch && Object.prototype.hasOwnProperty.call(patch, 'language')) {
      setLanguage(saved.settings?.language)
      const mainWindow = getMainWindow()
      if (mainWindow && !mainWindow.isDestroyed()) mainWindow.setTitle(windowTitle())
    }
    return saved
  })
  handleIpc('settings:onboarded', (_e, on) => setOnboarded(on))
}
