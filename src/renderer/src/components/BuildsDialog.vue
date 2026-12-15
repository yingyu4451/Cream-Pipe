<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import gsap from 'gsap'
import { History, RefreshCw, LoaderCircle, X, Lock, TriangleAlert } from '@lucide/vue'
import {
  state,
  selectedApp,
  loadBuildPanel,
  setBuildLive,
  closeBuildsDialog,
  toast,
  goSettings
} from '../store.js'
import { useDialogA11y } from '../composables/useDialogA11y.js'
import EmptyState from './EmptyState.vue'
import { t } from '../i18n/index.js'
import { fmtTime, fmtSize } from '../format.js'

const el = ref(null)
const open = computed(() => !!state.buildsDialog?.open)
const appId = computed(() => String(state.detail?.appId || selectedApp.value?.appId || ''))

const panel = computed(() => state.buildPanel)
const matches = computed(() => !!appId.value && String(panel.value.appId) === appId.value)
const data = computed(() => (matches.value ? panel.value.data : null))
const loading = computed(() => matches.value && panel.value.busy)
const loadError = computed(() =>
  matches.value && !panel.value.busy && !panel.value.data ? panel.value.error || '' : ''
)
const builds = computed(() => {
  const list = [...(data.value?.builds || [])]
  return list.sort((a, b) => Number(b.buildid) - Number(a.buildid))
})
const betas = computed(() => data.value?.betas || [])
const buildsUnavailable = computed(() => !!data.value?.buildsUnavailable)
const latestId = computed(() => builds.value[0]?.buildid || '')

/** 后台分支当前各指向哪个 BuildID；public 永远补在第一位 */
const branchRows = computed(() => {
  const map = new Map()
  for (const b of betas.value) {
    const key = String(b.betakey || '')
    if (key) map.set(key, b)
  }
  if (!map.has('public')) map.set('public', { betakey: 'public', buildid: '', description: '' })
  const list = [map.get('public')]
  for (const [key, value] of map) {
    if (key !== 'public') list.push(value)
  }
  return list
})

/** 设 live 时可选的分支：后台分支 + public + 本机记过 / SetLive 用过的（私有分支可能读不到） */
const branchNames = computed(() => {
  const list = []
  const seen = new Set()
  const add = (name) => {
    const key = String(name || '').trim()
    if (!key || seen.has(key)) return
    seen.add(key)
    list.push(key)
  }
  add('public')
  for (const b of betas.value) add(b.betakey)
  add(state.detail?.setLive)
  const local = state.settings?.branches?.[String(appId.value)] || []
  for (const name of local) add(name)
  return list
})

function liveBranches(build) {
  const names = new Set()
  for (const b of betas.value) {
    if (String(b.buildid || '') === String(build.buildid)) names.add(String(b.betakey))
  }
  return [...names]
}

function branchLiveBuild(name) {
  const hit = betas.value.find((b) => String(b.betakey) === String(name))
  return hit ? String(hit.buildid || '') : ''
}

function buildDepotCount(build) {
  return (build.depots || []).length
}

function buildSize(build) {
  return (build.depots || []).reduce((sum, d) => sum + (Number(d.size) || 0), 0)
}

/* ---- 操作：把某个 Build 设为某个分支的 live ---- */

const busy = ref(false)
const selectedBuild = ref(null)
const selectedBranch = ref('')
const opError = ref('')
/** 等手机确认：{ buildid, branch, account, since, timedOut } */
const pending = ref(null)
let pollTimer = null
const POLL_MS = 4000
const PENDING_MAX_MS = 3 * 60 * 1000

function stopPoll() {
  if (pollTimer) clearTimeout(pollTimer)
  pollTimer = null
}

function defaultBranchFor(build) {
  const names = branchNames.value
  const alive = new Set(liveBranches(build))
  const setLive = String(state.detail?.setLive || '')
  if (setLive && names.includes(setLive) && !alive.has(setLive)) return setLive
  if (names.includes('public') && !alive.has('public')) return 'public'
  return names.find((name) => !alive.has(name)) || names[0] || ''
}

const alreadyLive = computed(() => {
  const build = selectedBuild.value
  const branch = selectedBranch.value
  if (!build || !branch) return false
  return branchLiveBuild(branch) === String(build.buildid)
})

function branchOptionLabel(name) {
  if (selectedBuild.value && branchLiveBuild(name) === String(selectedBuild.value.buildid)) {
    return name + ' · ' + t('已是 live')
  }
  return name
}

function pickBuild(build) {
  stopPoll()
  pending.value = null
  opError.value = ''
  selectedBuild.value = build
  selectedBranch.value = defaultBranchFor(build)
}

function cancelOp() {
  stopPoll()
  pending.value = null
  selectedBuild.value = null
  selectedBranch.value = ''
  opError.value = ''
}

function close() {
  cancelOp()
  closeBuildsDialog()
}

const pendingText = computed(() => {
  const p = pending.value
  if (!p) return ''
  if (p.timedOut) return t('等了很久还没确认 —— 手机确认后点「刷新」')
  return p.account
    ? t('已发送手机确认，请用 {account} 的 Steam 手机 App 确认', { account: p.account })
    : t('已发送手机确认，请在 Steam 手机 App 里确认')
})

const footerHint = computed(() => {
  if (!state.hasApiKey || !data.value || buildsUnavailable.value) return ''
  return builds.value.length ? t('共 {n} 条构建记录', { n: builds.value.length }) : ''
})

/** 查一次分支指向，确认手机那边点了没有 */
async function checkPendingOnce() {
  const p = pending.value
  if (!p) return false
  let ok = false
  try {
    const r = await window.api.steam.betas(appId.value)
    if (r?.ok) {
      const hit = (r.betas || []).find((b) => String(b.betakey) === String(p.branch))
      ok = !!hit && String(hit.buildid) === String(p.buildid)
    }
  } catch {
    /* 网络抖动：下一轮再查 */
  }
  if (pending.value !== p) return false
  if (!ok) return false
  pending.value = null
  toast(t('Build {id} 已设为 {branch} 的 live', { id: p.buildid, branch: p.branch }))
  selectedBuild.value = null
  selectedBranch.value = ''
  await loadBuildPanel(true)
  return true
}

async function pollPending() {
  pollTimer = null
  const p = pending.value
  if (!p || p.timedOut || !open.value) return
  const ok = await checkPendingOnce()
  if (ok) return
  if (!pending.value || pending.value !== p || !open.value) return
  if (Date.now() - p.since >= PENDING_MAX_MS) {
    pending.value = { ...p, timedOut: true }
    return
  }
  pollTimer = setTimeout(pollPending, POLL_MS)
}

async function confirmSetLive() {
  const build = selectedBuild.value
  const branch = selectedBranch.value
  if (!build || !branch || busy.value || alreadyLive.value) return
  busy.value = true
  opError.value = ''
  try {
    const res = await setBuildLive(build.buildid, branch)
    if (!res?.ok) {
      opError.value = res?.error || t('设置 live 失败')
      return
    }
    if (res.pending) {
      stopPoll()
      selectedBuild.value = null
      selectedBranch.value = ''
      pending.value = {
        buildid: String(build.buildid),
        branch,
        account: res.account || '',
        since: Date.now(),
        timedOut: false
      }
      pollTimer = setTimeout(pollPending, POLL_MS)
      return
    }
    toast(t('Build {id} 已设为 {branch} 的 live', { id: build.buildid, branch }))
    selectedBuild.value = null
    selectedBranch.value = ''
    await loadBuildPanel(true)
  } finally {
    busy.value = false
  }
}

async function refreshPending() {
  const p = pending.value
  if (!p) return
  stopPoll()
  const ok = await checkPendingOnce()
  if (ok || pending.value !== p) return
  if (p.timedOut) pending.value = { ...p, since: Date.now(), timedOut: false }
  await loadBuildPanel(true)
  if (pending.value) pollTimer = setTimeout(pollPending, POLL_MS)
}

async function refresh() {
  if (!appId.value || loading.value || busy.value) return
  opError.value = ''
  await loadBuildPanel(true)
}

function openSettings() {
  close()
  goSettings()
}

function openBuildsPage() {
  if (appId.value) {
    window.api.shell.openExternal(`https://partner.steamgames.com/apps/builds/${appId.value}`)
  }
}

function preselect(focusId) {
  if (!focusId || selectedBuild.value || pending.value) return
  const hit = builds.value.find((b) => String(b.buildid) === String(focusId))
  if (hit) pickBuild(hit)
}

useDialogA11y(el, close, { isOpen: () => open.value })

watch(open, async (isOpen) => {
  if (!isOpen) {
    cancelOp()
    return
  }
  cancelOp()
  await nextTick()
  if (el.value) {
    gsap.fromTo(
      el.value,
      { opacity: 0, y: 16, scale: 0.985 },
      { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: 'power3.out', clearProps: 'transform,opacity' }
    )
  }
  if (!appId.value || !state.hasApiKey) return
  await loadBuildPanel(true)
  if (open.value) preselect(String(state.buildsDialog?.focus || ''))
})

watch(builds, (list) => {
  if (!open.value) return
  preselect(String(state.buildsDialog?.focus || ''))
})

// 切 App 时收起弹窗：数据已经不是这一份了
watch(appId, (now, before) => {
  if (open.value && String(now) !== String(before)) close()
})

onBeforeUnmount(stopPoll)
</script>

<template>
  <Teleport to="body">
    <Transition name="overlay">
      <div v-if="open" class="fixed inset-0 z-[60] grid place-items-center p-6 no-drag">
        <div class="absolute inset-0 bg-black/25" @click="close" />

        <div
          ref="el"
          role="dialog"
          aria-modal="true"
          aria-labelledby="builds-dialog-title"
          class="relative card s-modal w-full max-w-[780px] h-[600px] max-h-[86vh] overflow-hidden flex flex-col"
        >
          <header class="px-5 pt-4 pb-3 border-b border-line flex items-start gap-3 shrink-0">
            <History :size="18" class="text-accent shrink-0 mt-0.5" />
            <div class="min-w-0 flex-1">
              <h2 id="builds-dialog-title" class="text-title font-semibold m-0">{{ t('后台构建') }}</h2>
              <p class="mt-1 mb-0 text-label text-faint truncate">
                {{ appId ? `AppID ${appId}` : t('还没选 App') }}
              </p>
            </div>
            <button
              class="btn btn-sm shrink-0"
              :disabled="!appId || !state.hasApiKey || loading || busy"
              :title="t('从后台刷新构建和分支')"
              @click="refresh"
            >
              <RefreshCw :size="13" :stroke-width="1.9" :class="loading ? 'animate-spin' : ''" />
              {{ t('刷新') }}
            </button>
            <button
              class="w-7 h-7 grid place-items-center rounded-btn text-faint hover:text-ink hover:bg-surface-3 transition-colors bg-transparent border-0 cursor-pointer shrink-0"
              :aria-label="t('关闭')"
              @click="close"
            >
              <X :size="16" :stroke-width="2" />
            </button>
          </header>

          <!-- 没有 Web API 密钥 -->
          <div v-if="!state.hasApiKey" class="flex-1 min-h-0 grid place-items-center p-8">
            <EmptyState
              :icon="Lock"
              :title="t('需要 Steamworks Web API 密钥')"
              :hint="t('查看后台构建、设置 live 需要 Publisher 级别的 Web API 密钥；先到设置里填上。')"
            >
              <button class="btn btn-primary" @click="openSettings">{{ t('去设置') }}</button>
              <button class="btn" @click="openBuildsPage">{{ t('打开构建页') }}</button>
            </EmptyState>
          </div>

          <!-- 读取失败 -->
          <div v-else-if="loadError" class="flex-1 min-h-0 grid place-items-center p-8">
            <EmptyState :icon="TriangleAlert" :title="t('读取失败')" :hint="loadError">
              <button class="btn" @click="refresh">{{ t('重试') }}</button>
              <button class="btn" @click="openBuildsPage">{{ t('打开构建页') }}</button>
            </EmptyState>
          </div>

          <!-- 首次读取中 -->
          <div v-else-if="!data && loading" class="flex-1 min-h-0 grid place-items-center">
            <div class="flex items-center gap-2.5 text-label text-muted">
              <LoaderCircle :size="16" class="text-accent animate-spin" />
              {{ t('正在读取后台构建…') }}
            </div>
          </div>

          <template v-else>
            <!-- 每个分支现在指向哪个 BuildID -->
            <div
              v-if="data"
              class="px-5 py-2.5 border-b border-line flex items-center gap-2 flex-wrap shrink-0"
            >
              <span class="text-micro text-faint shrink-0">{{ t('分支指向') }}</span>
              <span
                v-for="b in branchRows"
                :key="b.betakey"
                class="pill pill-idle font-mono max-w-full truncate"
                :title="b.description || ''"
              >
                {{ b.betakey }} → {{ b.buildid || '—' }}
              </span>
            </div>

            <div
              v-if="opError"
              role="alert"
              class="px-5 py-2 border-b border-danger/25 bg-danger/6 text-label text-danger flex items-start gap-2 shrink-0"
            >
              <span class="min-w-0 flex-1 break-all leading-relaxed">{{ opError }}</span>
              <button class="link-btn shrink-0" @click="opError = ''">{{ t('关闭') }}</button>
            </div>

            <!-- 构建列表 / 空态 -->
            <div v-if="!data" class="flex-1 min-h-0"></div>
            <div
              v-else-if="buildsUnavailable || !builds.length"
              class="flex-1 min-h-0 grid place-items-center p-6"
            >
              <EmptyState
                :icon="History"
                :title="buildsUnavailable ? t('当前密钥读不到构建历史') : t('后台还没有构建记录')"
                :hint="buildsUnavailable ? t('检查密钥权限，或在后台网页查看构建。') : ''"
              >
                <button class="btn" @click="openBuildsPage">{{ t('打开构建页') }}</button>
              </EmptyState>
            </div>
            <div v-else class="flex-1 min-h-0 overflow-y-auto scroll-thin divide-y divide-line">
              <div
                v-for="b in builds"
                :key="b.buildid"
                class="px-5 py-3 flex items-start gap-3 transition-colors"
                :class="selectedBuild?.buildid === b.buildid ? 'bg-accent/[0.06]' : ''"
              >
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="font-mono text-body text-ink num">{{ b.buildid }}</span>
                    <span v-if="String(b.buildid) === String(latestId)" class="pill pill-idle">
                      {{ t('最新') }}
                    </span>
                    <span
                      v-for="br in liveBranches(b)"
                      :key="br"
                      class="pill pill-ok"
                      :title="t('这个 build 当前是该分支的 live')"
                    >
                      live · {{ br }}
                    </span>
                  </div>
                  <div v-if="b.description" class="mt-1 text-label text-muted break-all">
                    {{ b.description }}
                  </div>
                  <div class="mt-1 text-micro text-faint num flex items-center gap-2 flex-wrap">
                    <span>{{ fmtTime(b.timeupdated) }}</span>
                    <template v-if="buildDepotCount(b)">
                      <span>·</span>
                      <span>{{ t('{n} 个 Depot', { n: buildDepotCount(b) }) }}</span>
                    </template>
                    <template v-if="buildSize(b)">
                      <span>·</span>
                      <span>{{ fmtSize(buildSize(b)) }}</span>
                    </template>
                  </div>
                </div>
                <button
                  class="btn btn-sm shrink-0"
                  :disabled="busy || !!pending"
                  @click="pickBuild(b)"
                >
                  {{ t('设为 live') }}
                </button>
              </div>
            </div>
          </template>

          <footer class="px-5 h-[72px] shrink-0 border-t border-line flex items-center gap-2">
            <!-- 等手机确认 -->
            <template v-if="pending">
              <LoaderCircle
                v-if="!pending.timedOut"
                :size="15"
                class="text-amber animate-spin shrink-0"
              />
              <div class="min-w-0 flex-1">
                <div
                  class="text-label truncate"
                  :class="pending.timedOut ? 'text-muted' : 'text-amber'"
                  :title="pendingText"
                >
                  {{ pendingText }}
                </div>
                <div class="text-micro text-faint truncate">
                  {{ t('确认后这里会自动更新；也可以先关掉，稍后再看') }}
                </div>
              </div>
              <button class="btn btn-sm shrink-0" @click="refreshPending">{{ t('刷新') }}</button>
              <button class="btn btn-sm shrink-0" @click="close">{{ t('关闭') }}</button>
            </template>

            <!-- 选分支并确认 -->
            <template v-else-if="selectedBuild">
              <span class="text-label text-muted shrink-0">
                {{ t('把 Build {id} 设为', { id: selectedBuild.buildid }) }}
              </span>
              <select
                v-model="selectedBranch"
                :aria-label="t('分支')"
                class="h-8 px-2.5 min-w-0 flex-1 max-w-56 rounded-input bg-surface border border-line text-body outline-none focus:border-accent/45"
              >
                <option v-for="name in branchNames" :key="name" :value="name">
                  {{ branchOptionLabel(name) }}
                </option>
              </select>
              <button
                class="btn btn-primary btn-sm shrink-0"
                :disabled="busy || !selectedBranch || alreadyLive"
                :title="alreadyLive ? t('这个 build 已经是该分支的 live') : ''"
                @click="confirmSetLive"
              >
                {{ busy ? t('提交中…') : t('设为 live') }}
              </button>
              <button class="btn btn-sm shrink-0" :disabled="busy" @click="cancelOp">
                {{ t('取消') }}
              </button>
            </template>

            <!-- 默认态 -->
            <template v-else>
              <span class="text-label text-faint min-w-0 truncate">{{ footerHint }}</span>
              <div class="flex-1" />
              <button
                v-if="state.hasApiKey && data && !buildsUnavailable && builds.length"
                class="btn btn-sm shrink-0"
                @click="openBuildsPage"
              >
                {{ t('打开构建页') }}
              </button>
              <button class="btn btn-sm shrink-0" @click="close">{{ t('关闭') }}</button>
            </template>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
