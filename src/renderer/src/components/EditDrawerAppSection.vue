<script setup>
import { ref, computed, onMounted } from 'vue'
import {
  state,
  closeDrawer,
  saveApp,
  openVdf,
  openDeleteDialog,
  renameApp,
  toast,
  ignoreProblem,
  restoreProblemThisRun
} from '../store.js'
import { t, problemId, problemLabel } from '../i18n/index.js'

/**
 * 编辑抽屉的 App 区块：改名、一行一条的标量字段内联编辑、已忽略提示恢复、打开 vdf / 删除 App。
 * 从 EditDrawer.vue 抽出来；抽屉头部、页脚、遮罩与转场仍由 EditDrawer.vue 负责。
 */
const detail = computed(() => state.detail)

/**
 * 已忽略的待处理提示 —— 从 App 头上搬到这里。
 * App 头上只留「还该当回事」的；忽略过的进这里，随时能恢复。
 */
const ignoredRows = computed(() => {
  const d = state.detail
  if (!d) return []
  const perm = new Set(d.problemsIgnored || [])
  const sess = new Set(state.sessionIgnored?.[d.dirName] || [])
  return (d.problems || [])
    .map((p) => {
      // id 是固定中文渲染（忽略状态按它记），label 跟着界面语言走
      const id = problemId(p)
      return { id, label: problemLabel(p), perm: perm.has(id), sess: sess.has(id) }
    })
    .filter((r) => r.perm || r.sess)
})

/** 删除整个 App 走单独的确认弹窗（二次点击确认） */
function askDeleteApp() {
  closeDrawer()
  openDeleteDialog()
}

const busy = ref(false)

/** 改名是独立动作（要动文件夹），不跟其它字段一起保存 */
const nameForm = ref('')
const renaming = ref(false)
const nameDirty = computed(() => {
  const d = detail.value
  if (!d) return false
  const v = nameForm.value.trim()
  return !!v && v !== d.dirName
})

async function doRename() {
  if (!nameDirty.value || renaming.value) return
  renaming.value = true
  try {
    const res = await renameApp(detail.value.dirName, nameForm.value.trim())
    if (res?.ok && res.changed) nameForm.value = res.dirName
    else if (res?.ok) toast(t('名字没变'))
  } finally {
    renaming.value = false
  }
}

/* ---- 一行一条：默认只读，点右边的按钮才进编辑态 ---- */

const editing = ref(null)
const editValue = ref('')

/** App 的标量字段 */
const appRows = computed(() => {
  const d = detail.value
  if (!d) return []
  return [
    {
      key: 'appId',
      label: 'AppID',
      value: d.appId || '',
      empty: t('未设置'),
      btn: t('修改'),
      tip: t('Steamworks 给这个 App 的唯一数字 ID；上传和读取后台都靠它'),
      mono: true,
      num: true
    },
    {
      key: 'desc',
      label: t('描述'),
      value: d.desc || '',
      empty: t('空'),
      btn: t('修改'),
      tip: t('构建描述，写在 app vdf 的 Desc 字段里，用来区分不同构建')
    },
    {
      key: 'contentRoot',
      label: t('项目文件夹'),
      value: d.contentRoot || '',
      empty: t('未设置'),
      btn: t('修改'),
      tip: t('项目文件夹：这个 App 各平台内容目录的父目录，Depot 默认放在它的平台子目录下'),
      mono: true,
      pick: true
    },
    {
      key: 'buildOutput',
      label: t('构建输出目录'),
      value: d.buildOutput || '',
      empty: t('默认'),
      btn: t('修改'),
      tip: t('构建输出目录：存放构建日志和分块缓存；每个 App 独立目录'),
      mono: true
    }
  ]
})

function sync() {
  if (!detail.value) return
  nameForm.value = detail.value.dirName || ''
}

function startEdit(key, current) {
  editing.value = key
  editValue.value = current || ''
  if (key === 'name') nameForm.value = current || ''
}

function cancelEdit() {
  editing.value = null
  editValue.value = ''
  sync()
}

async function commitEdit(key) {
  if (key === 'name') {
    await doRename()
    if (!nameDirty.value) editing.value = null
    return
  }
  const v = editValue.value.trim()
  if (key === 'appId' && !v) return toast(t('AppID 不能空'), 'bad')
  if (key === 'appId' && !/^\d+$/.test(v)) return toast(t('AppID 必须是数字'), 'bad')
  if (key === 'buildOutput' && !v) return toast(t('构建输出目录不能为空 —— 日志和构建缓存都放这儿'), 'bad')
  busy.value = true
  try {
    const res = await saveApp({ [key]: v })
    if (res?.ok === false) return
    editing.value = null
    sync()
  } finally {
    busy.value = false
  }
}

onMounted(() => {
  sync()
})

/* ---- 操作 ---- */

async function pickRoot() {
  const res = await window.api.settings.pickFolder(editValue.value)
  if (!res.ok) return
  editValue.value = res.path
}
</script>

<template>
  <!-- ============ App ============ -->
  <!-- 一行一条：平时只读，点右边的按钮才进编辑态。
       标签列用 subgrid 由最长的译文决定宽度，长语言不会把标签挤成两三行。 -->
  <div
    class="card-flat grid grid-cols-[max-content_minmax(0,1fr)_max-content] items-center gap-x-2"
  >
    <div class="col-span-3 grid grid-cols-subgrid items-center gap-x-2 min-w-0 px-3 py-2.5">
      <span
        class="whitespace-nowrap text-label text-faint"
        v-tip="t('App 名字：scripts 下的文件夹名，改名会连同文件夹一起重命名')"
      >{{ t('App 名字') }}</span>
      <template v-if="editing !== 'name'">
        <span
          class="min-w-0 truncate text-body"
          v-tip="t('App 名字：scripts 下的文件夹名，改名会连同文件夹一起重命名')"
        >{{ detail?.dirName }}</span>
        <button
          class="link-btn no-drag shrink-0"
          @click="startEdit('name', detail?.dirName)"
        >
          {{ t('改名') }}
        </button>
      </template>
      <template v-else>
        <div class="col-span-2 flex flex-wrap items-center gap-2 min-w-0">
          <input
            v-model="nameForm"
            class="flex-1 min-w-[120px] h-9 px-2.5 rounded-input bg-surface border border-line text-body outline-none focus:border-accent/45"
            @keyup.enter="doRename"
          />
          <button
            class="btn btn-sm px-2.5 no-drag shrink-0"
            :disabled="!nameDirty || renaming"
            @click="doRename"
          >
            {{ renaming ? t('改名中…') : t('确定') }}
          </button>
          <button class="btn btn-sm px-2.5 no-drag shrink-0" @click="cancelEdit">{{ t('取消') }}</button>
        </div>
      </template>
    </div>
    <div
      v-if="editing === 'name' && nameDirty"
      class="col-span-3 px-3 pb-2.5 text-micro text-faint leading-relaxed"
    >
      {{ t('会把') }} <span class="font-mono">scripts\{{ detail?.dirName }}</span> {{ t('整个文件夹改成') }}
      <span class="font-mono">scripts\{{ nameForm.trim() }}</span>{{ t('，脚本文件跟着重命名。内容目录') }}<strong class="text-muted">{{ t('不动') }}</strong>{{ t('。') }}
    </div>

    <div
      v-for="row in appRows"
      :key="row.key"
      class="col-span-3 grid grid-cols-subgrid items-center gap-x-2 min-w-0 border-t border-line px-3 py-2.5"
    >
      <span class="whitespace-nowrap text-label text-faint" v-tip="row.tip">{{ row.label }}</span>
      <template v-if="editing !== row.key">
        <span
          class="min-w-0 text-body"
          :class="[row.mono ? 'font-mono break-all' : '', row.value ? 'text-ink' : 'text-faint']"
          v-tip="row.tip"
          >{{ row.value || row.empty }}</span
        >
        <button class="link-btn no-drag shrink-0" @click="startEdit(row.key, row.value)">
          {{ row.btn }}
        </button>
      </template>
      <template v-else>
        <div class="col-span-2 flex flex-wrap items-center gap-2 min-w-0">
          <input
            v-model="editValue"
            :placeholder="row.placeholder || ''"
            class="flex-1 min-w-[120px] h-9 px-2.5 rounded-input bg-surface border border-line text-body outline-none focus:border-accent/45 placeholder:text-faint"
            :class="[row.mono ? 'font-mono' : '', row.num ? 'num' : '']"
            @keyup.enter="commitEdit(row.key)"
          />
          <button v-if="row.pick" class="btn btn-sm px-2.5 no-drag shrink-0" @click="pickRoot">
            {{ t('选择…') }}
          </button>
          <button
            class="btn btn-sm px-2.5 no-drag shrink-0"
            :disabled="busy"
            @click="commitEdit(row.key)"
          >
            {{ t('保存') }}
          </button>
          <button class="btn btn-sm px-2.5 no-drag shrink-0" @click="cancelEdit">{{ t('取消') }}</button>
        </div>
      </template>
    </div>
  </div>

  <!-- 已忽略的提示：App 头上不再显示它们，来这里恢复 -->
  <div v-if="ignoredRows.length" class="pt-3 border-t border-line">
    <div class="flex items-center gap-2 mb-2">
      <span class="text-label font-semibold text-muted">{{ t('已忽略的提示') }}</span>
      <span class="text-micro text-faint num">{{ t('{n} 条', { n: ignoredRows.length }) }}</span>
    </div>
    <div class="flex flex-col gap-1.5">
      <div v-for="(r, i) in ignoredRows" :key="i" class="flex items-start gap-2">
        <span class="text-label leading-relaxed min-w-0 flex-1 text-faint">{{ r.label }}</span>
        <span class="text-micro shrink-0 text-faint pt-0.5">
          {{ r.perm ? t('永久忽略') : t('本次忽略') }}
        </span>
        <button
          class="link-btn shrink-0"
          v-tip="t('恢复之后会重新出现在 App 头上的待处理里')"
          @click="r.perm ? ignoreProblem(r.id, false) : restoreProblemThisRun(r.id)"
        >
          {{ t('恢复提示') }}
        </button>
      </div>
    </div>
  </div>

  <div class="pt-3 border-t border-line flex items-center gap-2 flex-wrap">
    <button class="btn no-drag" @click="openVdf(null)">{{ t('用系统编辑器打开') }}</button>
    <button class="btn btn-danger no-drag ml-auto" @click="askDeleteApp">{{ t('删除APP') }}</button>
  </div>
</template>
