<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { state, saveDepot, deleteDepot, openVdf, toast } from '../store.js'
import { X } from '../icons.js'
import { t } from '../i18n/index.js'

/**
 * 编辑抽屉的 Depot 区块：DepotID / 平台 / 内容目录、FileExclusion 与 FileProperties(userconfig)
 * 列表编辑、二次确认删除 Depot。
 *
 * 从 EditDrawer.vue 抽出来；抽屉页脚的「保存」通过 defineExpose 的 submit() 触发，
 * 保存/删除中的 busy 状态用 v-model:busy 回传，让页脚按钮的禁用与文案保持一致。
 */
defineProps({
  busy: { type: Boolean, default: false },
  /** 平台选项由父组件启动时拉一次（与抽离前一致，打开抽屉时不用再等 IPC） */
  platforms: { type: Array, default: () => [] }
})
const emit = defineEmits(['update:busy'])

function setBusy(v) {
  emit('update:busy', v)
}

const detail = computed(() => state.detail)
const drawer = computed(() => state.drawer)

const depot = computed(() => {
  const d = drawer.value
  if (d?.kind !== 'depot') return null
  return detail.value?.depots?.find((x) => x.file === d.depotFile) || null
})

/* ---- 本地草稿 ---- */

const depotForm = ref({ depotId: '', platform: 'win64', contentRoot: '', exclusions: [], userConfig: [] })
const newRule = ref('')
const newUserConfig = ref('')

function sync() {
  if (!detail.value) return
  if (depot.value) {
    depotForm.value = {
      depotId: depot.value.id || '',
      platform: depot.value.platformId || 'win64',
      contentRoot: depot.value.contentRoot || '',
      exclusions: [...(depot.value.exclusions || [])],
      userConfig: [...(depot.value.userConfig || [])]
    }
  }
}

onMounted(() => {
  sync()
})

watch(() => drawer.value?.depotFile, sync)

/* ---- 操作 ---- */

async function pickRoot() {
  const res = await window.api.settings.pickFolder(depotForm.value.contentRoot)
  if (!res.ok) return
  depotForm.value.contentRoot = res.path
}

async function submit() {
  setBusy(true)
  try {
    const res = await saveDepot(drawer.value.depotFile, {
      depotId: depotForm.value.depotId.trim(),
      platform: depotForm.value.platform,
      contentRoot: depotForm.value.contentRoot.trim(),
      exclusions: depotForm.value.exclusions.map((s) => s.trim()).filter(Boolean),
      userConfig: depotForm.value.userConfig.map((s) => s.trim()).filter(Boolean)
    })
    // 保存失败时保留用户刚填的草稿，不要 sync() 覆盖掉
    if (res?.ok === false) return
    sync()
  } finally {
    setBusy(false)
  }
}

function addRule() {
  const v = newRule.value.trim()
  if (!v) return
  if (depotForm.value.exclusions.includes(v)) return toast(t('这条规则已经有了'), 'bad')
  depotForm.value.exclusions.push(v)
  newRule.value = ''
}

function removeRule(i) {
  depotForm.value.exclusions.splice(i, 1)
}

function addUserConfig() {
  const v = newUserConfig.value.trim().replace(/\\/g, '/')
  if (!v) return
  if (depotForm.value.userConfig.includes(v)) return toast(t('这条已经有了'), 'bad')
  depotForm.value.userConfig.push(v)
  newUserConfig.value = ''
}

function removeUserConfig(i) {
  depotForm.value.userConfig.splice(i, 1)
}

/* 删 Depot 也是二次点击：第一次上膛，5 秒内再点一次才真删 */
const depotArmed = ref(false)
const depotLeft = ref(0)
let depotTick = null
let depotArmedAt = 0

function depotDisarm() {
  depotArmed.value = false
  depotLeft.value = 0
  clearInterval(depotTick)
  depotTick = null
}

function doDelete() {
  if (!depotArmed.value) {
    depotArmed.value = true
    depotArmedAt = Date.now()
    depotLeft.value = 5
    clearInterval(depotTick)
    depotTick = setInterval(() => {
      depotLeft.value -= 1
      if (depotLeft.value <= 0) depotDisarm()
    }, 1000)
    return
  }
  // 双击的第二次 click 间隔太短，不算“确认”
  if (Date.now() - depotArmedAt < 350) return
  depotDisarm()
  setBusy(true)
  deleteDepot(drawer.value.depotFile).finally(() => {
    setBusy(false)
  })
}

onUnmounted(depotDisarm)

watch(
  () => state.drawer,
  (v) => {
    if (!v) depotDisarm()
  }
)

defineExpose({ submit })
</script>

<template>
  <!-- ============ Depot ============ -->
  <div class="grid grid-cols-2 gap-3">
    <label class="flex flex-col gap-1.5">
      <span class="text-label text-muted">DepotID</span>
      <input
        v-model="depotForm.depotId"
        class="h-9 px-3 rounded-input bg-surface border border-line text-body num outline-none focus:border-accent/45"
      />
    </label>
    <label class="flex flex-col gap-1.5">
      <span class="text-label text-muted">{{ t('平台') }}</span>
      <select
        v-model="depotForm.platform"
        class="h-9 px-3 rounded-input bg-surface border border-line text-body outline-none focus:border-accent/45"
      >
        <option v-for="p in platforms" :key="p.id" :value="p.id">{{ p.label }}</option>
      </select>
    </label>
  </div>
  <span class="text-micro text-faint -mt-2">
    {{ t('改 DepotID 或平台会自动重命名脚本文件，并同步 app 脚本里的引用。') }}
  </span>

  <label class="flex flex-col gap-1.5">
    <span class="text-label text-muted">{{ t('内容目录') }}</span>
    <div class="flex items-center gap-2">
      <input
        v-model="depotForm.contentRoot"
        class="flex-1 h-9 px-3 rounded-input bg-surface border border-line text-label font-mono outline-none focus:border-accent/45"
      />
      <button class="btn btn-field no-drag" @click="pickRoot">{{ t('选择…') }}</button>
    </div>
  </label>

  <!-- FileExclusion -->
  <div class="flex flex-col gap-2">
    <div class="flex items-center gap-2">
      <span class="text-label text-muted">{{ t('FileExclusion（{n} 条）', { n: depotForm.exclusions.length }) }}</span>
    </div>

    <div class="card-flat divide-y divide-line max-h-65 overflow-y-auto scroll-thin">
      <div
        v-for="(rule, i) in depotForm.exclusions"
        :key="i"
        class="flex items-center gap-2 px-2.5 py-1.5 group"
      >
        <input
          v-model="depotForm.exclusions[i]"
          class="flex-1 bg-transparent border-0 outline-none text-label font-mono text-accent"
        />
        <button
          class="w-6 h-6 grid place-items-center rounded-card text-faint opacity-0 group-hover:opacity-100 hover:text-danger hover:bg-danger/10 transition-all bg-transparent border-0 cursor-pointer"
          @click="removeRule(i)"
        >
          <X :size="14" :stroke-width="2" />
        </button>
      </div>
      <div v-if="!depotForm.exclusions.length" class="px-3 py-3 text-label text-faint">
        {{ t('没有任何排除规则 —— 内容目录里的日志、符号文件都会被传上去。') }}
      </div>
    </div>

    <div class="flex items-center gap-2">
      <input
        v-model="newRule"
        :placeholder="t('加一条，例如 *.pdb 或 logs\\*')"
        class="flex-1 h-9 px-3 rounded-input bg-surface border border-line text-label font-mono outline-none focus:border-accent/45 placeholder:text-faint"
        @keydown.enter="addRule"
      />
      <button class="btn btn-field no-drag" :disabled="!newRule.trim()" @click="addRule">{{ t('添加') }}</button>
    </div>
  </div>

  <!-- FileProperties / userconfig -->
  <div class="flex flex-col gap-2">
    <div class="flex items-center gap-2">
      <span class="text-label text-muted">
        {{ t('FileProperties / userconfig（{n} 条）', { n: depotForm.userConfig.length }) }}
      </span>
      <span
        class="pill pill-idle"
        v-tip="t('玩家运行时会改的文件：Steam 首次安装时放一份，之后升级不再覆盖')"
      >
        {{ t('保护存档') }}
      </span>
    </div>

    <div class="card-flat divide-y divide-line max-h-50 overflow-y-auto scroll-thin">
      <div
        v-for="(row, i) in depotForm.userConfig"
        :key="'uc' + i"
        class="flex items-center gap-2 px-2.5 py-1.5 group"
      >
        <input
          v-model="depotForm.userConfig[i]"
          placeholder="MyGame_Data/Progress/Progress_0.PBProg"
          class="flex-1 min-w-0 bg-transparent border-0 outline-none text-label font-mono text-accent placeholder:text-faint"
        />
        <button
          class="w-6 h-6 grid place-items-center rounded-card text-faint opacity-0 group-hover:opacity-100 hover:text-danger hover:bg-danger/10 transition-all bg-transparent border-0 cursor-pointer shrink-0"
          @click="removeUserConfig(i)"
        >
          <X :size="14" :stroke-width="2" />
        </button>
      </div>
      <div v-if="!depotForm.userConfig.length" class="px-3 py-3 text-label text-faint">
        {{ t('没有标记为玩家数据的文件 —— 玩家存档在升级时会被覆盖掉。') }}
      </div>
    </div>

    <div class="flex items-center gap-2">
      <input
        v-model="newUserConfig"
        :placeholder="t('相对内容目录，例如 MyGame_Data/Progress')"
        class="flex-1 h-9 px-3 rounded-input bg-surface border border-line text-label font-mono outline-none focus:border-accent/45 placeholder:text-faint"
        @keydown.enter="addUserConfig"
      />
      <button class="btn btn-field no-drag" :disabled="!newUserConfig.trim()" @click="addUserConfig">
        {{ t('添加') }}
      </button>
    </div>
  </div>

  <div class="pt-3 border-t border-line flex items-center gap-2 flex-wrap">
    <button class="btn no-drag" @click="openVdf(drawer.depotFile)">{{ t('用系统编辑器打开') }}</button>
    <button
      class="btn no-drag ml-auto"
      :class="depotArmed ? 'btn-danger-solid' : 'btn-danger'"
      :disabled="busy"
      @click="doDelete"
    >
      {{ depotArmed ? t('确认删除 Depot（{n}）', { n: depotLeft }) : t('删除depot') }}
    </button>
  </div>
  <div v-if="depotArmed" class="mt-2 text-micro text-danger leading-relaxed">
    {{ t('会删掉文件 {file}，并从 app 脚本里移除引用。', { file: drawer.depotFile }) }}
    {{ t('Steam 上已经传过的 depot 不受影响。5 秒内再点一次才真删。') }}
  </div>
</template>
