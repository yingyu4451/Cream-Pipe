import { state } from './state.js'
import { api } from './api.js'
import { t } from '../i18n/index.js'
import { toast } from './toast.js'
import { reloadDetail } from './appData.js'
import { runBuild } from './run.js'

/* ------------------------------------------------------------------ *
 *  本地内容服务器
 * ------------------------------------------------------------------ */

export async function loadLocalStatus() {
  try {
    const st = await api.local.status()
    if (st?.ok) {
      state.local = {
        ...state.local,
        ...st,
        // 原样留一份，面板要用 contentFiles / contentBytes
        status: st,
        busy: false,
        devcfg: state.local.devcfg
      }
    }
  } catch {
    /* 主进程没起来也无所谓 */
  }
  return state.local
}

export async function loadLocalDevCfg() {
  try {
    state.local.devcfg = await api.local.devcfg(state.local.port || 80)
  } catch (e) {
    state.local.devcfg = { ok: false, error: e.message }
  }
  return state.local.devcfg
}

export async function startLocalServer() {
  state.local.busy = true
  state.local.error = null
  const r = await api.local
    .start(state.local.port || 80)
    .catch((e) => ({ ok: false, error: e.message }))
  state.local.busy = false
  if (!r.ok) {
    state.local.error = r.error
    toast(r.error || t('启动失败'), 'bad')
    return r
  }
  await loadLocalStatus()
  toast(t('本地内容服务器已启动：{url}', { url: state.local.url }))
  return r
}

export async function stopLocalServer() {
  state.local.busy = true
  await api.local.stop().catch(() => null)
  state.local.busy = false
  await loadLocalStatus()
  toast(t('本地内容服务器已停'))
}

export async function openLocalServer() {
  const r = await api.local.open().catch((e) => ({ ok: false, error: e.message }))
  if (!r.ok) toast(r.error || t('打不开'), 'bad')
  return r
}

export async function enableLocalDevCfg() {
  const r = await api.local
    .enableDevcfg(state.local.port || 80)
    .catch((e) => ({ ok: false, error: e.message }))
  if (!r.ok) {
    toast(r.error || t('写不了 steam_dev.cfg'), 'bad')
    return r
  }
  await loadLocalDevCfg()
  toast(t('已写入 {file}{backup}', { file: r.file, backup: r.backedUp ? t('（原文件备份成 .bak）') : '' }))
  return r
}

/* ------------------------------------------------------------------ *
 *  「一次配好」—— 把这条路上的 5 件事串成一个按钮
 * ------------------------------------------------------------------ */

function flowStep(id) {
  return (state.local.flow.steps || []).find((s) => s.id === id)
}

export function setStep(id, st, detail = '') {
  const s = flowStep(id)
  if (s) {
    s.state = st
    s.detail = detail
  }
}

/** 把流程重置成「还没开始」，其它面板按钮也能调 */
export function resetLocalFlow() {
  const f = state.local.flow
  f.running = false
  f.building = false
  f.done = false
  f.error = null
  for (const s of f.steps) {
    s.state = 'idle'
    s.detail = ''
  }
}

/**
 * 起服务器 + 标记 App + 写 steam_dev.cfg + 跑一次本地构建。
 *
 * 顺序是有讲究的：服务器必须先起来（否则构建写进去也没人服务），
 * 标记必须在构建之前（"Local" 那行是构建时读的），
 * steam_dev.cfg 什么时候写都行，所以放最后。
 *
 * 80 端口常被占（本机上就有别的进程监听 80），所以起不来会自动换 8099 再试一次 ——
 * 「一次就成功」主要就靠这个。
 */
export async function runLocalSetup() {
  const dir = state.selectedDir
  const f = state.local.flow
  if (!dir || f.running) return { ok: false }

  f.running = true
  f.done = false
  f.error = null
  state.local.error = null
  for (const s of f.steps) {
    s.state = 'idle'
    s.detail = ''
  }

  const fail = (stepId, msg) => {
    setStep(stepId, 'fail', msg)
    f.error = msg
    f.running = false
    toast(msg, 'bad')
    return { ok: false, error: msg }
  }

  /* 1. 服务器 —— 端口被占就自动换一个 */
  setStep('server', 'doing')
  const wanted = state.local.port || 80
  let r = await api.local.start(wanted).catch((e) => ({ ok: false, error: e.message }))
  if (!r.ok && wanted !== 8099) {
    r = await api.local.start(8099).catch((e) => ({ ok: false, error: e.message }))
    if (r.ok) state.local.port = 8099
  }
  if (!r.ok) return fail('server', r.error || t('内容服务器起不来'))
  await loadLocalStatus()
  setStep('server', 'done', `127.0.0.1:${state.local.port}`)

  /* 2. 让这个 App 的构建走本地 */
  setStep('flag', 'doing')
  const u = await api.app.update(dir, { local: true }).catch((e) => ({ ok: false, error: e.message }))
  if (u && u.ok === false) return fail('flag', u.error || t('写不进 vdf'))
  await reloadDetail()
  setStep('flag', 'done')

  /* 3. steam_dev.cfg —— 已经配好就跳过 */
  setStep('devcfg', 'doing')
  await loadLocalDevCfg()
  const cfg = state.local.devcfg
  if (!cfg?.ok) {
    setStep('devcfg', 'fail', cfg?.error || '找不到 Steam 目录') // i18n-ignore
  } else if (cfg.has) {
    setStep('devcfg', 'done', '之前就配好了') // i18n-ignore
  } else {
    const w = await api.local.enableDevcfg(state.local.port).catch((e) => ({ ok: false, error: e.message }))
    if (w.ok) {
      await loadLocalDevCfg()
      setStep('devcfg', 'done', w.backedUp ? '已写入（原文件备份成 .bak）' : '已写入') // i18n-ignore
    } else {
      setStep('devcfg', 'fail', w.error || '写不了') // i18n-ignore
    }
  }

  /* 4. 跑构建 —— 这一步是异步的，退出码在 onExit 里回收 */
  setStep('build', 'doing', '构建进行中，看下面的输出') // i18n-ignore
  f.building = true
  await runBuild({ preview: false, local: true })

  if (!state.running) {
    // 没起来（多半是缺密码）—— 让密码提示接管，流程先停在这
    f.building = false
    if (state.askPassword) {
      setStep('build', 'idle', '等着你填密码') // i18n-ignore
      f.running = false
      return { ok: false, needsPassword: true }
    }
    return fail('build', t('构建没能启动'))
  }

  // 构建跑起来了，running 保持 true，等 onExit 收尾
  return { ok: true, started: true }
}
