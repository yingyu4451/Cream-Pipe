import { reactive } from 'vue'
import { t } from '../i18n/index.js'

/** 网页版专用的服务器目录浏览器：走同源 /api/fs/list，返回服务器上的目录列表 */
export const webFolderPicker = reactive({
  open: false,
  loading: false,
  error: '',
  current: '',
  parent: '',
  roots: [],
  entries: []
})

let resolvePick = null
let lastRequested = ''
let seq = 0

async function load(target) {
  const mySeq = ++seq
  lastRequested = String(target || '')
  webFolderPicker.loading = true
  webFolderPicker.error = ''
  try {
    const res = await fetch('/api/fs/list?path=' + encodeURIComponent(lastRequested), {
      credentials: 'same-origin',
      cache: 'no-store'
    })
    let data = null
    try {
      data = await res.json()
    } catch {
      /* 非 JSON 响应 */
    }
    if (mySeq !== seq) return
    if (!res.ok || !data?.ok) {
      webFolderPicker.error = t('读不了这个路径') + (data?.error ? `: ${data.error}` : '')
      return
    }
    webFolderPicker.current = data.path || ''
    webFolderPicker.parent = data.parent || ''
    webFolderPicker.roots = Array.isArray(data.roots) ? data.roots : []
    webFolderPicker.entries = Array.isArray(data.entries) ? data.entries : []
  } catch (e) {
    if (mySeq === seq) {
      webFolderPicker.error = t('连接服务器失败：{message}', { message: e?.message || String(e) })
    }
  } finally {
    if (mySeq === seq) webFolderPicker.loading = false
  }
}

export function pickServerFolder(initialPath = '') {
  return new Promise((resolve) => {
    if (resolvePick) {
      const previous = resolvePick
      resolvePick = null
      previous({ ok: false })
    }
    resolvePick = resolve
    webFolderPicker.open = true
    webFolderPicker.loading = false
    webFolderPicker.error = ''
    webFolderPicker.current = ''
    webFolderPicker.parent = ''
    webFolderPicker.roots = []
    webFolderPicker.entries = []
    void load(initialPath)
  })
}

export function browseWebFolder(target) {
  return load(target || '')
}

export function upWebFolder() {
  if (webFolderPicker.parent) return load(webFolderPicker.parent)
}

export function refreshWebFolder() {
  return load(webFolderPicker.current || lastRequested)
}

export function confirmWebFolderPick() {
  if (!webFolderPicker.current || webFolderPicker.loading) return
  const done = resolvePick
  resolvePick = null
  webFolderPicker.open = false
  done?.({ ok: true, path: webFolderPicker.current })
}

export function cancelWebFolderPick() {
  const done = resolvePick
  resolvePick = null
  webFolderPicker.open = false
  seq++
  webFolderPicker.loading = false
  done?.({ ok: false })
}
