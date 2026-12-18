<script setup>
import { ref, computed } from 'vue'
import { state, loadHistory } from '../store.js'
import { fmtSize, fmtTime } from '../format.js'
import { FolderOpen, FileClock, FileSearch } from '../icons.js'
import EmptyState from './EmptyState.vue'
import { t } from '../i18n/index.js'

const selected = ref(null)
const content = ref('')
const loading = ref(false)
const filter = ref('')
// '__all__' = 所有 App 的构建（保底不丢），其余是某个 App 自己的那份
const appFilter = ref('__all__')

/** 主进程写的固定分组名（output 下的「最近」），参与排序/筛选，不能翻 */
const RECENT_GROUP = '最近' // i18n-ignore 分组身份串，翻了就匹配不上

/** 分组显示名：只翻「最近」这个固定分组，App 名保持原样 */
function groupLabel(group) {
  return group === RECENT_GROUP ? t(RECENT_GROUP) : group
}

/** output 下每个 App 一个目录，group 就是 App 名；「最近」排在最前面 */
const groups = computed(() => {
  const map = new Map()
  for (const h of state.history) {
    if (!map.has(h.group)) map.set(h.group, [])
    map.get(h.group).push(h)
  }
  return [...map.entries()].sort((a, b) => (a[0] === RECENT_GROUP ? -1 : b[0] === RECENT_GROUP ? 1 : 0))
})

const shown = computed(() => {
  const q = filter.value.trim().toLowerCase()
  return state.history.filter((h) => {
    if (appFilter.value !== '__all__' && h.group !== appFilter.value) return false
    return q ? h.name.toLowerCase().includes(q) : true
  })
})

const shownGroups = computed(() => {
  const map = new Map()
  for (const h of shown.value) {
    if (!map.has(h.group)) map.set(h.group, [])
    map.get(h.group).push(h)
  }
  return [...map.entries()]
})

async function open(item) {
  selected.value = item
  loading.value = true
  const res = await window.api.sdk.log(item.file)
  if (selected.value !== item) return
  content.value = res.ok ? res.text : t('读取失败：{error}', { error: res.error })
  loading.value = false
}

async function refresh() {
  await loadHistory()
  const current = selected.value && state.history.find((h) => h.file === selected.value.file)
  if (current) {
    open(current)
  } else {
    selected.value = null
    content.value = ''
    loading.value = false
  }
}

/** 切换分组时清掉不属于当前分组的选中日志，右侧内容与文件夹按钮跟着分组走 */
function setAppFilter(group) {
  if (appFilter.value === group) return
  appFilter.value = group
  if (group !== '__all__' && selected.value && selected.value.group !== group) {
    selected.value = null
    content.value = ''
    loading.value = false
  }
}

function dirOf(file) {
  return file ? String(file).replace(/[\\/][^\\/]*$/, '') : ''
}

/**
 * 「构建文件夹」跟随当前选中日志；没选日志时跟随当前分组，
 * 「全部」则打开 output 根目录 —— 不再固定落到最新一条日志所在的 App。
 */
const buildDir = computed(() => {
  const activeSelected =
    selected.value && (appFilter.value === '__all__' || selected.value.group === appFilter.value)
      ? selected.value
      : null
  if (activeSelected) return dirOf(activeSelected.file)
  if (appFilter.value !== '__all__') {
    const hit = state.history.find((h) => h.group === appFilter.value)
    return hit ? dirOf(hit.file) : ''
  }
  const any = state.history[0]
  if (!any) return ''
  const dir = dirOf(any.file)
  // 「最近」的日志直接在 output 根目录；其余在 output\<分组> 下，再向上一级
  return any.group === RECENT_GROUP ? dir : dirOf(dir)
})

function openBuildDir() {
  if (buildDir.value) window.api.shell.openPath(buildDir.value)
}

</script>

<template>
  <div class="p-5 flex flex-col gap-6 h-full min-h-0">
    <div class="flex items-center gap-x-3 gap-y-2 flex-wrap">
      <h1 class="text-display font-semibold tracking-tight m-0 text-ink">{{ t('构建历史') }}</h1>
      <span class="text-label text-faint">
        <span class="font-mono">ContentBuilder\output\</span> {{ t('下的所有构建日志') }}
      </span>
      <!-- 筛选和两个按钮成组：放不下时整组换到下一行并靠右，不会只剩「刷新」掉在下一行左边 -->
      <div class="ml-auto flex items-center justify-end gap-2 flex-wrap min-w-0">
        <input
          v-model="filter"
          :placeholder="t('筛选文件名')"
          class="h-9 w-50 shrink-0 px-3 rounded-input bg-surface border border-line text-body outline-none focus:border-accent/45 placeholder:text-faint"
        />
        <button class="btn no-drag shrink-0" :disabled="!buildDir" v-tip="t('在资源管理器里打开构建文件夹')" @click="openBuildDir">
          <FolderOpen :size="14" :stroke-width="1.9" />
          {{ t('构建文件夹') }}
        </button>
        <button class="btn no-drag shrink-0" @click="refresh">{{ t('刷新') }}</button>
      </div>
    </div>

    <!-- 全部 / 每个 App 一份 -->
    <div class="flex items-center gap-1.5 flex-wrap">
      <button
        class="chip"
        :class="appFilter === '__all__' ? 'chip-on' : ''"
        @click="setAppFilter('__all__')"
      >
        {{ t('全部') }}
        <span class="num text-faint">{{ state.history.length }}</span>
      </button>
      <button
        v-for="[group, items] in groups"
        :key="group"
        class="chip"
        :class="appFilter === group ? 'chip-on' : ''"
        @click="setAppFilter(group)"
      >
        {{ groupLabel(group) }}
        <span class="num text-faint">{{ items.length }}</span>
      </button>
    </div>

    <div class="grid grid-cols-[330px_1fr] gap-4 flex-1 min-h-0">
      <!-- 列表 -->
      <div class="card overflow-y-auto scroll-thin min-h-0 min-w-0" v-reveal>
        <div v-for="[group, items] in shownGroups" :key="group" class="p-2.5">
          <div class="px-2 py-1.5 text-micro font-semibold tracking-wider text-faint uppercase">
            {{ groupLabel(group) }}
          </div>
          <button
            v-for="h in items"
            :key="h.file"
            class="w-full text-left px-2.5 py-2 rounded-card transition-colors cursor-pointer border-0 bg-transparent"
            :class="
              selected?.file === h.file
                ? 'bg-accent/7 ring-1 ring-accent/30'
                : 'hover:bg-surface-2'
            "
            @click="open(h)"
          >
            <div class="text-body font-normal truncate">{{ h.name }}</div>
            <div class="mt-1 flex items-center justify-between gap-2 text-micro text-faint num">
              <span>{{ fmtTime(h.mtime) }}</span>
              <span>{{ fmtSize(h.size) }}</span>
            </div>
          </button>
        </div>

        <div v-if="!shown.length" class="p-4">
          <EmptyState
            compact
            :icon="FileClock"
            :title="t('还没有构建日志')"
            :hint="t('跑一次「检查配置」或「预览上传」，日志会落在 output 目录并出现在这里。')"
          />
        </div>
      </div>

      <!-- 内容 -->
      <div class="card overflow-hidden flex flex-col min-h-0 min-w-0" v-reveal="{ delay: 0.04 }">
        <header class="px-4 py-2.5 border-b border-line flex items-center gap-3 shrink-0">
          <span class="text-body font-normal truncate">
            {{ selected?.name || t('选一个日志') }}
          </span>
          <span v-if="selected" class="text-micro text-faint font-mono break-all ml-auto" v-tip="selected.file">
            {{ selected.file }}
          </span>
        </header>
        <div class="flex-1 min-h-0 overflow-auto scroll-thin bg-surface-2 p-4">
          <Transition name="fade-fast" mode="out-in">
            <div v-if="loading" key="loading" class="text-label text-faint">{{ t('读取中…') }}</div>
            <pre
              v-else-if="content"
              key="content"
              class="m-0 text-label leading-[1.7] font-mono text-muted whitespace-pre-wrap break-all select-text cursor-text"
              >{{ content }}</pre
            >
            <div v-else key="empty" class="h-full grid place-items-center">
              <EmptyState
                :icon="FileSearch"
                :title="t('选一个日志看内容')"
                :hint="t('左边列表里点一下文件名；这里会显示明文，可以全选复制。')"
              />
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </div>
</template>
