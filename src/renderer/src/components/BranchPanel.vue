<script setup>
import { computed, ref, watch } from 'vue'
import {
  state,
  setBranch,
  selectedApp,
  loadBuildPanel,
  toast
} from '../store.js'
import { RefreshCw } from '@lucide/vue'
import { t } from '../i18n/index.js'
import BranchManageDialog from './BranchManageDialog.vue'
import { branchLabel, branchKey } from '../branches.js'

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
    if (key === 'public') continue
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
    if (key && key !== 'public' && !map.has(key)) {
      map.set(key, { key, label: branchLabel(key), buildid: '', description: '', backend: false })
    }
  }
  const cur = branchKey(current.value)
  if (cur && cur !== 'public' && !map.has(cur)) {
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

async function apply(branch) {
  if (busy.value) return
  if (String(branch) === String(current.value)) return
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
    }
  } finally {
    busy.value = false
  }
}

watch(appId, () => {
  manageOpen.value = false
})
</script>

<template>
  <section class="card p-5 flex flex-col min-w-0" v-reveal="{ delay: 0.05 }">
    <header class="flex items-center gap-2 flex-wrap">
      <h2 class="font-semibold tracking-tight m-0">{{ t('分支') }}</h2>
      <span
        v-if="branchKey(current) === 'public'"
        class="pill pill-warn"
        :title="t('SetLive 设为 default 无效：Steam 会把它当作空，不自动发布到任何分支')"
      >
        {{ t('default 无效，Steam 会改为空') }}
      </span>
      <span class="ml-auto flex items-center gap-1.5 flex-wrap justify-end">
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
        class="btn btn-sm no-drag"
        :class="!current ? 'btn-branch-selected' : ''"
        :disabled="busy"
        :title="t('清空 SetLive：构建只生成，不自动设到任何分支（上传后用「后台构建」面板设 live）')"
        @click="apply('')"
      >
        {{ t('不设分支') }}
      </button>
      <button
        v-for="b in branches"
        :key="b.key"
        class="btn btn-sm no-drag"
        :class="b.key === branchKey(current) ? 'btn-branch-selected' : ''"
        :disabled="busy"
        :title="branchTitle(b)"
        @click="apply(b.key)"
      >
        {{ b.label }}
      </button>
    </div>

    <!-- 管理分支：合并后台 / 本机记录，只在本机增删 -->
    <BranchManageDialog :open="manageOpen" @close="manageOpen = false" />
  </section>
</template>
