/**
 * 网页版传输层：与桌面版共用同一个 API 形状，底层换成同源 HTTP + SSE。
 *
 * 浏览器只和部署 Cream Pipe 的服务器通信；Steamworks Web API 由服务器进程调用，
 * API 密钥不会下发到浏览器。只读/写面板的操作都在服务器上执行。
 */
import { createApi } from '../../shared/api-client.js'
import { t } from './i18n/index.js'

const CLAMP_ZOOM = (n) => Math.min(1.5, Math.max(0.8, Math.round(Number(n) * 100) / 100 || 1))

export async function createWebApi() {
  let info
  try {
    const res = await fetch('/api/info', { credentials: 'same-origin' })
    if (!res.ok) throw new Error('HTTP ' + res.status)
    info = await res.json()
  } catch (e) {
    throw new Error(t('连接服务器失败：{message}', { message: e?.message || String(e) }))
  }

  const listeners = new Map()
  let eventAbort = null

  function dispatch(channel, payload) {
    const set = listeners.get(channel)
    if (!set) return
    for (const handler of [...set]) {
      try {
        handler(payload)
      } catch (e) {
        console.error('[web] event handler failed:', channel, e)
      }
    }
  }

  async function connectEvents() {
    if (eventAbort || !listeners.size) return
    const ac = new AbortController()
    eventAbort = ac
    try {
      const res = await fetch('/api/events', {
        credentials: 'same-origin',
        headers: { Accept: 'text/event-stream' },
        signal: ac.signal,
        cache: 'no-store'
      })
      if (!res.ok || !res.body) throw new Error('HTTP ' + res.status)
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buf = ''
      for (;;) {
        const { value, done } = await reader.read()
        if (done) break
        buf += decoder.decode(value, { stream: true })
        let idx
        while ((idx = buf.indexOf('\n\n')) >= 0) {
          const block = buf.slice(0, idx)
          buf = buf.slice(idx + 2)
          let data = ''
          for (const line of block.split('\n')) {
            if (line.startsWith('data:')) data += line.slice(5).trimStart()
          }
          if (!data) continue
          try {
            const msg = JSON.parse(data)
            if (msg?.channel) dispatch(msg.channel, msg.payload)
          } catch {
            /* 坏的一帧忽略 */
          }
        }
      }
    } catch {
      /* 断线后统一重连 */
    }
    if (eventAbort === ac) eventAbort = null
    if (listeners.size) setTimeout(connectEvents, 2000)
  }

  function subscribe(channel, handler) {
    let set = listeners.get(channel)
    if (!set) {
      set = new Set()
      listeners.set(channel, set)
    }
    set.add(handler)
    connectEvents()
    return () => {
      const s = listeners.get(channel)
      if (!s) return
      s.delete(handler)
      if (!s.size) listeners.delete(channel)
    }
  }

  async function rawInvoke(channel, ...args) {
    let res
    try {
      res = await fetch('/api/invoke', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channel, args })
      })
    } catch (e) {
      throw new Error(t('连接服务器失败：{message}', { message: e?.message || String(e) }))
    }
    let data = null
    try {
      data = await res.json()
    } catch {
      /* 不是 JSON */
    }
    if (res.status === 401) throw new Error(t('未授权：请刷新页面重新登录'))
    if (!res.ok || !data?.ok) {
      throw new Error(data?.error || t('请求失败（HTTP {status}）', { status: res.status }))
    }
    return data.result
  }

  async function invoke(channel, ...args) {
    /* ---- 只在浏览器里处理的通道 ---- */
    if (channel === 'sdk:pickFolder') {
      const { pickServerFolder } = await import('./stores/webFolderPicker.js')
      return pickServerFolder(args[0] || '')
    }
    if (channel === 'shell:openExternal') {
      const url = String(args[0] || '')
      if (!/^https?:\/\//i.test(url)) return { ok: false, error: t('只允许打开 http/https') }
      window.open(url, '_blank', 'noopener,noreferrer')
      return { ok: true }
    }
    if (channel === 'shell:openPath' || channel === 'app:openVdf') {
      return {
        ok: false,
        error: t('网页版无法直接打开服务器上的文件路径，请复制路径后手动访问。')
      }
    }
    if (channel === 'local:open') {
      return {
        ok: false,
        error: t('网页版无法打开服务器上的浏览器，请手动访问上面的地址。')
      }
    }
    if (channel === 'run:login') {
      return { ok: false, error: t('网页版无法打开服务器上的终端窗口，请使用内置登录控制台。') }
    }
    if (channel === 'notify') return { ok: true }
    if (channel.startsWith('win:')) {
      if (channel === 'win:state') return { ok: true, maximized: false }
      return { ok: true }
    }
    if (channel === 'ui:zoom') {
      const zoom = CLAMP_ZOOM(args[0])
      document.documentElement.style.zoom = String(zoom)
      try {
        await rawInvoke('settings:save', { zoomFactor: zoom })
      } catch {
        /* 缩放生效即可，保存失败下次刷新会回到旧值 */
      }
      return { ok: true, zoomFactor: zoom }
    }
    if (channel.startsWith('update:')) {
      if (channel === 'update:info') {
        return {
          ok: true,
          current: info.version || '',
          repo: 'yingyu4451/Cream-Pipe',
          portable: false,
          incremental: false
        }
      }
      return { ok: false, error: t('网页版不支持自动更新，请更新服务器上的程序。') }
    }
    return rawInvoke(channel, ...args)
  }

  async function uploadDrop(file) {
    const name = file?.name || 'upload.bin'
    let res
    try {
      res = await fetch('/api/drop-upload?name=' + encodeURIComponent(name), {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/octet-stream' },
        body: file
      })
    } catch (e) {
      return { ok: false, error: t('上传压缩包失败：{message}', { message: e?.message || String(e) }) }
    }
    let data = null
    try {
      data = await res.json()
    } catch {
      /* 不是 JSON */
    }
    if (!res.ok || !data?.ok) {
      return {
        ok: false,
        error: data?.error || t('上传压缩包失败：{message}', { message: 'HTTP ' + res.status })
      }
    }
    return data
  }

  async function uploadFolder(folder, onProgress) {
    const name = folder?.name || 'folder'
    const files = Array.isArray(folder?.files) ? folder.files : []
    let res
    try {
      res = await fetch('/api/drop-folder/start', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name })
      })
    } catch (e) {
      return { ok: false, error: t('上传文件夹失败：{message}', { message: e?.message || String(e) }) }
    }
    let startData = null
    try {
      startData = await res.json()
    } catch {
      /* 不是 JSON */
    }
    if (!res.ok || !startData?.ok || !startData.id) {
      return {
        ok: false,
        error: t('上传文件夹失败：{message}', { message: startData?.error || 'HTTP ' + res.status })
      }
    }

    const uploadId = startData.id
    const rootPath = startData.path || ''
    const total = files.length
    let next = 0
    let done = 0
    let uploadedBytes = 0
    let failure = ''

    async function worker() {
      while (!failure) {
        const index = next++
        if (index >= total) return
        const item = files[index]
        let fileRes
        try {
          fileRes = await fetch(
            '/api/drop-folder/file?id=' +
              encodeURIComponent(uploadId) +
              '&path=' +
              // 上传目录里保留根文件夹名，分析后的名字才是用户拖进来的文件夹名
              encodeURIComponent(`${startData.name || 'folder'}/${item.path || ''}`),
            {
              method: 'POST',
              credentials: 'same-origin',
              headers: { 'Content-Type': 'application/octet-stream' },
              body: item.file
            }
          )
        } catch (e) {
          failure = e?.message || String(e)
          return
        }
        let data = null
        try {
          data = await fileRes.json()
        } catch {
          /* 不是 JSON */
        }
        if (!fileRes.ok || !data?.ok) {
          failure = data?.error || 'HTTP ' + fileRes.status
          return
        }
        done++
        uploadedBytes += item.file?.size || 0
        onProgress?.({ done, total, bytes: uploadedBytes, name })
      }
    }

    const workers = Math.max(1, Math.min(4, total))
    await Promise.all(Array.from({ length: workers }, () => worker()))
    if (failure) {
      return { ok: false, error: t('上传文件夹失败：{message}', { message: failure }) }
    }
    return { ok: true, path: rootPath }
  }

  return createApi({
    platform: info.platform || 'win32',
    isWeb: true,
    invoke,
    subscribe,
    pathFor: () => '',
    uploadDrop,
    uploadFolder
  })
}
