import { contextBridge, ipcRenderer, webUtils } from 'electron'
import { createApi } from '../shared/api-client.js'

/**
 * 桌面版传输层：Electron IPC。API 形状由 shared/api-client.js 定义。
 */
const api = createApi({
  platform: process.platform,
  invoke: (channel, ...args) => ipcRenderer.invoke(channel, ...args),
  subscribe: (channel, handler) => {
    const listener = (_e, payload) => handler(payload)
    ipcRenderer.on(channel, listener)
    return () => ipcRenderer.removeListener(channel, listener)
  },
  pathFor: (file) => {
    try {
      return webUtils.getPathForFile(file)
    } catch {
      return ''
    }
  }
})

contextBridge.exposeInMainWorld('api', api)
