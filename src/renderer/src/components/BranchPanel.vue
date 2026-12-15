<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import {
  state,
  setBranch,
  selectedApp,
  loadBuildPanel,
  openBuildsDialog,
  toast
} from '../store.js'
import { RefreshCw, Plus } from '@lucide/vue'
import { t } from '../i18n/index.js'
import BranchManageDialog from './BranchManageDialog.vue'
import { branchLabel, branchKey } from '../branches.js'

const creating = ref(false)
const draft = ref('')
const inputEl = ref(null)
const busy = ref(false)
const manageOpen = ref(false)

const appId = computed(() => state.detail?.appId || selectedApp.value?.appId)
const current = computed(() => state.detail?.setLive || '')
const hasKey = computed(() => !!state.hasApiKey)

/** 上次从后台读到的分支（设置里缓存），切 App 时先显示它，不用等网络 */
function cachedBetasFor(id) {
  const cache = state.settings?.branchCache?.[String(id || '')]
  return Array.isArray(cache) ? cache : []
}

/** 后台分支（GetAppBetas）；当前构建面板还没返回时先用缓存，避免每次切 App 都像“新增” */
const backendBetas = computed(() => {
  const p = state.buildPanel
  if (p.data && String(p.data.appId) === String(appId.value)) {
    return (p.data.betas || []).filter((b) => b.betakey)
  }
  return cachedBetasFor(appId.value).filter((b) => b.betakey)
})

const backendBusy = computed(() => {
  const p = state.buildPanel
  return p.busy && String(p.appId) === String(appId.value)
})

/** 本机记过的分支（写过的都记一份，后台没权限时也能点回来） */
const localKnown = computed(() => {
  const key = String(appId.value || 'unknown')
  return state.settings?.branches?.[key] || []
})

/** 合并：后台分支在前，本机独有的补在后面；当前 SetLive 一定在列表里 */
const branches = computed(() => {
  const map = new Map()
  for (const b of backendBetas.value) {
    const key = branchKey(b.betakey)
    map.set(key, {
      key,
      label: branchLabel(key),
      buildid: b.buildid || '',
      description: b.description || '',
      backend: true
    })
  }
  for (const k of localKnown.value) {
    const key = branchKey(k)
    if (key && !map.has(key)) {
      map.set(key, { key, label: branchLabel(key), buildid: '', description: '', backend: false })
    }
  }
  const cur = branchKey(current.value)
  if (cur && !map.has(cur)) {
    map.set(cur, { key: cur, label: branchLabel(cur), buildid: '', description: '', backend: false })
  }
  return [...map.values()]
})

/** 后台当前 BuildID 只放 tooltip，按钮上保持干净（用户不喜欢冗余文字） */
function branchTitle(b) {
  if (b.backend && b.buildid) {
    const desc = b.description ? ` · ${b.description}` : ''
    return t('后台 BuildID {id}{desc}', { id: b.buildid, desc })
  }
  return b.backend ? t('后台分支（Web API）') : t('本机记下的分支')
}

function toggleCreating() {
  creating.value = !creating.value
  if (creating.value) {
    draft.value = current.value || ''
    nextTick(() => inputEl.value?.focus())
  }
}

async function apply(branch) {
  if (busy.value) return
  if (String(branch) === String(current.value)) {
    creating.value = false
    return
  }
  busy.value = true
  try {
    const res = await setBranch(branch)
    if (!res.ok) {
      toast(res.error || t('写入失败'), 'bad')
    } else {
      toast(
        branch
          ? t('SetLive 已切成 "{branch}"', { branch: branchLabel(branch) })
          : t('已清空 SetLive：构建只生成，不自动设到任何分支')
      )
      creating.value = false
      draft.value = ''
    }
  } finally {
    busy.value = false
  }
}

function confirmNew() {
  const v = draft.value.trim()
  if (!v) return
  apply(v)
}

watch(appId, () => {
  creating.value = false
  draft.value = ''
  manageOpen.value = false
})
</script>

<template>
  <section class="card p-5 flex flex-col min-w-0" v-reveal="{ delay: 0.05 }">
    <header class="flex items-center gap-2 flex-wrap">
      <h2 class="font-semibold tracking-tight m-0">{{ t('分支') }}</h2>
      <span
        class="pill"
        :class="current ? 'pill-warn' : 'pill-idle'"
        :title="current ? `SetLive = ${current}` : t('SetLive 为空：构建只生成，不会自动切到任何分支')"
      >
        {{ current || t('未设置') }}
      </span>
      <span class="ml-auto flex items-center gap-1.5 flex-wrap justify-end">
        <button
          class="btn btn-sm"
          :disabled="!appId"
          :title="t('查看后台最近构建，设 live 或回滚')"
          @click="openBuildsDialog()"
        >
          {{ t('后台构建') }}
        </button>
        <button
          class="btn btn-sm"
          :class="creating ? 'border-accent text-accent' : ''"
          :title="t('新建一个 beta 分支：只写本地 vdf 的 SetLive，后台还要在 Steamworks 里配')"
          @click="toggleCreating"
        >
          <Plus :size="13" :stroke-width="2" />
          {{ t('新建分支') }}
        </button>
        <button
          class="btn btn-sm"
          :disabled="!appId"
          :title="t('管理本机记录的分支；后台分支只读')"
          @click="manageOpen = true"
        >
          {{ t('管理分支') }}
        </button>
        <button
          v-if="hasKey"
          class="btn btn-sm px-2"
          :disabled="backendBusy || !appId"
          :title="t('从后台刷新分支（Web API GetAppBetas）')"
          @click="loadBuildPanel(true)"
        >
          <RefreshCw :size="13" :stroke-width="1.9" :class="backendBusy ? 'animate-spin' : ''" />
        </button>
      </span>
    </header>

    <div class="mt-3 flex flex-wrap items-center gap-1.5" role="group" :aria-label="t('分支')">
      <button
        v-for="b in branches"
        :key="b.key"
        class="btn btn-sm no-drag"
        :class="b.key === branchKey(current) ? 'btn-selected' : ''"
        :disabled="busy"
        :title="branchTitle(b)"
        @click="apply(b.key)"
      >
        {{ b.label }}
      </button>
      <button
        class="btn btn-sm no-drag"
        :class="!current ? 'btn-selected' : ''"
        :disabled="busy"
        :title="t('清空 SetLive：构建只生成，不自动设到任何分支（上传后用「后台构建」面板设 live）')"
        @click="apply('')"
      >
        {{ t('不设分支') }}
      </button>
    </div>

    <div v-if="creating" class="mt-3 flex gap-2">
      <input
        ref="inputEl"
        v-model="draft"
        type="text"
        :placeholder="t('新分支名，例如 qa / internal')"
        class="flex-1 h-8 px-3 rounded-input bg-surface border border-line text-body text-ink placeholder:text-faint outline-none focus:border-accent/45 transition-colors"
        @keydown.enter="confirmNew"
        @keydown.esc="creating = false"
      />
      <button class="btn btn-sm px-3" :disabled="busy || !draft.trim()" @click="confirmNew">{{ t('写入') }}</button>
      <button class="btn btn-sm px-2" :disabled="busy" @click="creating = false">{{ t('取消') }}</button>
    </div>

    <!-- 管理分支：合并后台 / 本机记录，只在本机增删 -->
    <BranchManageDialog :open="manageOpen" @close="manageOpen = false" />
  </section>
</template>
