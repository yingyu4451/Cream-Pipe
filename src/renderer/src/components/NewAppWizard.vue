<script setup>
import { computed, ref, onMounted, onBeforeUnmount, nextTick, watch } from 'vue'
import gsap from 'gsap'
import {
  state,
  closeWizard,
  submitWizard,
  selectApp,
  wizardAppIdChanged,
  wizardNameChanged,
  wizardTogglePlatform,
  wizardMovePlatform,
  wizardSetDepotId,
  wizardSetRoot,
  wizardPickRoot,
  wizardLookup,
  goSettings,
  selectedPicks,
  publicName
} from '../store.js'
import { ExternalLink, GripVertical, ListFilter, LoaderCircle, X, ChevronDown } from '@lucide/vue'
import { useDialogA11y } from '../composables/useDialogA11y.js'
import { t, listSeparator } from '../i18n/index.js'

const el = ref(null)
const nameInput = ref(null)
const lookedUp = ref('')
const resolvedName = ref('')

onMounted(() => {
  if (!el.value) return
  gsap.fromTo(el.value, { opacity: 0, y: 18, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: 'power3.out', clearProps: 'transform,opacity' })
  nextTick(() => nameInput.value?.focus())
})

const w = computed(() => state.wizard)

function requestClose() {
  if (w.value?.busy) return
  closeWizard()
}

useDialogA11y(
  el,
  () => {
    // 下拉列表开着时 Esc 先收起下拉，别直接关掉整个向导
    if (appPick.value.open) closeAppPick()
    else requestClose()
  },
  { isOpen: () => !!w.value }
)
const appIdOk = computed(() => /^\d+$/.test(String(w.value?.appId || '').trim()))
const picked = computed(() => (w.value ? selectedPicks(w.value) : []))

const knownApps = computed(() => {
  // 合并三处来源：密钥权限内的 App（英文名居多）、用过的 App（可能是中文名）、本地已有的 App 文件夹
  // 本地文件夹名大多是中文，这样输入「阿比亚」也能搜到。
  const byId = new Map()
  for (const a of state.knownApps || []) byId.set(String(a.appId), { ...a })
  for (const app of state.apps || []) {
    const id = String(app.appId || '')
    if (!/^\d+$/.test(id)) continue
    const localName = app.dirName || ''
    const prev = byId.get(id)
    if (prev) {
      if (!prev.localName) prev.localName = localName
      prev.local = true
    } else {
      byId.set(id, { appId: id, name: localName, localName, local: true, from: 'local' })
    }
  }
  // 本地已有的 App 排在最底下；其他保持原有顺序（后台权限内 / 用过的）
  return [...byId.values()].sort((a, b) => Number(!!a.local) - Number(!!b.local))
})

const canSubmit = computed(() => {
  const v = w.value
  if (!v || v.busy) return false
  if (!v.name.trim() || !appIdOk.value) return false
  if (!picked.value.length) return false
  // DepotID 从后台回来时是数字，统一 String() 再判
  const ids = picked.value.map((p) => String(p.depotId ?? '').trim())
  if (ids.some((x) => !/^\d+$/.test(x))) return false
  if (new Set(ids).size !== ids.length) return false
  return picked.value.every((p) => String(p.contentRoot ?? '').trim())
})

const depotIdDup = computed(() => {
  const ids = picked.value.map((p) => String(p.depotId ?? '').trim()).filter(Boolean)
  return ids.length !== new Set(ids).size
})

/* ---- AppID：快捷链接 + 已知 App 下拉 + 公开名称 ---- */

function openPartner() {
  const id = String(w.value?.appId || '').trim()
  const url = id ? `https://partner.steamgames.com/apps/${id}` : 'https://partner.steamgames.com/apps/'
  window.api.shell.openExternal(url)
}

/* ---- AppID 搜索下拉：密钥权限内 + 用过的 App，输入即筛 ---- */

const appIdRef = ref(null)
const appPick = ref({ open: false, active: -1 })

const filteredKnownApps = computed(() => {
  const q = String(w.value?.appId || '').trim().toLowerCase()
  const list = knownApps.value
  if (!q || !appPick.value.open) return list
  return list.filter(
    (a) =>
      String(a.appId).includes(q) ||
      String(a.name || '').toLowerCase().includes(q) ||
      String(a.localName || '').toLowerCase().includes(q)
  )
})

const knownStatus = computed(() => {
  if (state.knownAppsLoading) return t('正在从密钥拉取权限内的 App…')
  if (state.hasApiKey && state.partnerAppCount) return t('已拉取 {n} 个 App（Web API 密钥）', { n: state.partnerAppCount })
  if (knownApps.value.length) return t('用过的 App {n} 个', { n: knownApps.value.length })
  return t('还没有记录')
})

const appIdKnown = computed(() => {
  const id = String(w.value?.appId || '').trim()
  return !id || knownApps.value.some((a) => String(a.appId) === id)
})

function pickKnownApp(a) {
  if (!a || a.local) return
  wizardAppIdChanged(String(a.appId ?? ''))
  closeAppPick()
  resolveName()
}

function onAppIdInput(value) {
  wizardAppIdChanged(value)
  appPick.value = { open: true, active: -1 }
}

function onAppIdFocus() {
  appPick.value = { open: true, active: -1 }
}

function closeAppPick() {
  appPick.value = { open: false, active: -1 }
}

/** 上下键跳到下一个可点击的 App；本地已有的条目禁用且跳过 */
function nextEnabledAppIndex(from, delta) {
  const list = filteredKnownApps.value
  if (!list.length) return -1
  const start = from < 0 ? (delta > 0 ? -1 : list.length) : from
  for (let step = 1; step <= list.length; step++) {
    const idx = ((start + delta * step) % list.length + list.length) % list.length
    if (!list[idx].local) return idx
  }
  return -1
}

function onAppIdKey(e) {
  const list = filteredKnownApps.value
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    appPick.value.open = true
    const delta = e.key === 'ArrowDown' ? 1 : -1
    appPick.value.active = nextEnabledAppIndex(appPick.value.active, delta)
    return
  }
  if (e.key === 'Enter') {
    const active = list[appPick.value.active]
    if (appPick.value.open && appPick.value.active >= 0 && active && !active.local) {
      e.preventDefault()
      pickKnownApp(active)
      return
    }
    return
  }
  if (e.key === 'Escape' && appPick.value.open) {
    e.stopPropagation()
    closeAppPick()
  }
}

/** store.steampowered.com 的名称查询不需要密钥，用来确认没填错 AppID */
async function resolveName() {
  const id = String(w.value?.appId || '').trim()
  if (!appIdOk.value) {
    resolvedName.value = ''
    return
  }
  // 只认「游戏名」：密钥权限内的后台名 / 商店公开名。本地文件夹名不是游戏名，只做最后兜底。
  const backend = knownApps.value.find((a) => String(a.appId) === id && a.from !== 'local')
  if (backend?.name) {
    resolvedName.value = backend.name
    return
  }
  const localOnly = knownApps.value.find((a) => String(a.appId) === id)
  resolvedName.value = ''
  const n = await publicName(id)
  if (String(w.value?.appId || '').trim() !== id) return
  resolvedName.value = n || localOnly?.localName || ''
}

// 权限 App 列表是异步拉的：先手填 AppID、列表后到时再补一次名字
watch(
  () => state.knownApps,
  () => resolveName()
)

const lk = computed(() => w.value?.lookup || null)

function onAppIdBlur() {
  // 点下拉选项时先 blur：延迟关，保证 mousedown 能选中
  setTimeout(closeAppPick, 150)
  resolveName()
}

function doLookup(via) {
  lookedUp.value = String(w.value?.appId || '').trim()
  wizardLookup(via === 'steamcmd' ? 'steamcmd' : undefined)
}

/** 后台 depot 读回来会直接填进平台行，这里不再保留列表 */

/* ---- 平台行拖拽排序：用指针事件，不用 HTML5 拖放 ----
 * draggable 会触发系统级拖动（鼠标带「移动/复制」光标），窗口里看着像在拖文件。
 * 从上到下的次序就是 DepotID +1 的次序；拖到哪一行就立刻换到哪一行（实时预览）。 */

const dragId = ref('')

function startDrag(id, e) {
  if (e.button !== 0) return
  dragId.value = id
  e.preventDefault()
  window.addEventListener('pointermove', onDragMove)
  window.addEventListener('pointerup', endDrag)
  window.addEventListener('pointercancel', endDrag)
}

function onDragMove(e) {
  if (!dragId.value) return
  const row = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-plat-id]')
  const id = row?.dataset?.platId
  if (id && id !== dragId.value) wizardMovePlatform(dragId.value, id)
}

function endDrag() {
  dragId.value = ''
  window.removeEventListener('pointermove', onDragMove)
  window.removeEventListener('pointerup', endDrag)
  window.removeEventListener('pointercancel', endDrag)
}

onBeforeUnmount(endDrag)

/* ---- AppID 撞车：本地已经有 App 用这个 AppID ---- */

const appIdConflict = computed(() => {
  const id = String(w.value?.appId || '').trim()
  if (!/^\d+$/.test(id)) return []
  return (state.apps || []).filter((a) => String(a.appId) === id).map((a) => a.dirName)
})

function goExisting() {
  const dir = appIdConflict.value[0]
  closeWizard()
  if (dir) selectApp(dir)
}

</script>

<template>
  <Transition name="overlay">
  <div v-if="w" class="fixed inset-0 z-50 grid place-items-center p-6">
    <div class="absolute inset-0 bg-black/25" />

    <div ref="el" role="dialog" aria-modal="true" aria-labelledby="new-app-title" class="relative card s-modal w-full max-w-165 max-h-[88vh] overflow-y-auto scroll-thin no-drag">
      <header class="px-6 h-14 border-b border-line flex items-center gap-3">
        <h2 id="new-app-title" class="text-title font-semibold m-0">{{ t('新建 App') }}</h2>
        <button
          class="ml-auto w-7 h-7 grid place-items-center rounded-input text-faint hover:text-ink hover:bg-surface-2 transition-colors bg-transparent border-0 cursor-pointer"
          @click="requestClose"
        >
          <X :size="16" :stroke-width="2" />
        </button>
      </header>

      <div class="p-6 flex flex-col gap-4">
        <!-- 名字 -->
        <label class="flex flex-col gap-1.5">
          <span class="text-label text-muted">{{ t('App 名字') }}</span>
          <input
            ref="nameInput"
            :value="w.name"
            :placeholder="t('例如 MyGame')"
            class="h-9 px-3 rounded-input bg-surface border border-line text-body outline-none focus:border-accent/45 placeholder:text-faint"
            @input="wizardNameChanged($event.target.value)"
          />
        </label>

        <!-- AppID -->
        <div class="flex flex-col gap-1.5">
          <span class="text-label text-muted">AppID</span>
          <div class="flex items-center gap-2">
            <div class="relative flex-1 min-w-0">
              <div
                class="flex items-center gap-1 h-9 pr-1 rounded-input bg-surface border transition-colors focus-within:border-accent/45"
                :class="w.appId && !appIdOk ? 'border-danger/55' : 'border-line'"
              >
                <input
                  ref="appIdRef"
                  :value="w.appId"
                  :placeholder="t('例如 1234560；输入可搜索已知 App')"
                  role="combobox"
                  aria-autocomplete="list"
                  :aria-expanded="appPick.open"
                  aria-controls="app-pick-list"
                  class="input-embedded flex-1 min-w-0 h-full pl-3 text-body num outline-none placeholder:text-faint"
                  @input="onAppIdInput($event.target.value)"
                  @focus="onAppIdFocus"
                  @blur="onAppIdBlur"
                  @keydown="onAppIdKey"
                  @keyup.enter="doLookup"
                />
                <button
                  type="button"
                  class="h-7 min-w-7 px-1.5 shrink-0 flex items-center justify-end gap-1 rounded-btn text-faint hover:text-ink hover:bg-surface-3 transition-colors bg-transparent border-0 cursor-pointer"
                  :title="t('展开已知 App 列表')"
                  @mousedown.prevent
                  @click="onAppIdFocus()"
                >
                  <!-- 游戏名和下拉箭头是同一个点击区域，输入框始终占满剩余宽度 -->
                  <span v-if="resolvedName" class="whitespace-nowrap text-label" :title="resolvedName">
                    {{ resolvedName }}
                  </span>
                  <ChevronDown :size="14" :stroke-width="2" class="shrink-0" />
                </button>
              </div>

              <div
                v-if="appPick.open"
                id="app-pick-list"
                role="listbox"
                :aria-label="t('已知 App')"
                class="absolute left-0 right-0 top-full mt-1 z-30 max-h-60 overflow-y-auto scroll-thin rounded-card border border-line bg-surface-2 py-1 shadow-modal"
              >
              <div v-if="!filteredKnownApps.length" class="px-3 py-2 text-label text-faint">
                {{ t('没有匹配的 App —— 可以继续手填 AppID') }}
              </div>
              <button
                v-for="(a, i) in filteredKnownApps"
                :key="a.appId"
                type="button"
                role="option"
                :aria-selected="i === appPick.active"
                :disabled="a.local"
                :title="a.local ? t('本地已有，不能再创建') : undefined"
                class="w-full px-3 py-1.5 text-left flex items-center gap-2 min-w-0 border-0 bg-transparent"
                :class="
                  a.local
                    ? 'opacity-45 cursor-not-allowed'
                    : i === appPick.active
                      ? 'bg-surface-3 cursor-pointer'
                      : 'hover:bg-surface-3/60 cursor-pointer'
                "
                @mousedown.prevent="pickKnownApp(a)"
              >
                <span class="num text-label text-accent shrink-0">{{ a.appId }}</span>
                <span class="text-label text-muted truncate">{{ a.name || t('（没有名字）') }}</span>
                <span
                  v-if="a.localName && a.localName !== a.name"
                  class="text-micro text-faint truncate"
                  :title="t('本地文件夹：{name}', { name: a.localName })"
                >
                  {{ a.localName }}
                </span>
                <span v-if="a.local" class="ml-auto shrink-0 text-micro text-faint">{{ t('本地已有') }}</span>
              </button>
              <div class="px-3 py-1.5 mt-1 border-t border-line-soft text-micro text-faint">
                {{ knownStatus }} · {{ t('↑↓ 选择，Enter 填入') }}
              </div>
              </div>
            </div>
            <button class="btn no-drag shrink-0" style="height: 36px" @click="openPartner">
              <ExternalLink :size="13" :stroke-width="2" class="mr-1" />
              {{ t('后台') }}
            </button>
          </div>

          <span v-if="appIdOk && !appIdKnown" class="text-micro text-amber">
            {{ t('AppID 不在密钥权限内 —— 还能继续建，但「读后台 Depot」「同步 Depot」会 403。') }}
          </span>

          <div
            v-if="appIdConflict.length"
            class="rounded-card border border-amber/26 bg-amber/6 px-3 py-2 flex items-center gap-2 flex-wrap"
          >
            <span class="text-label text-amber">
              {{ t('AppID {id} 已经被本地 App「{names}」用了 —— 再建一个就是两个本地 App 指着同一个 Steam App，构建会传到同一处。', { id: w.appId, names: appIdConflict.join(listSeparator()) }) }}
            </span>
            <button class="btn btn-sm px-2 " @click="goExisting">{{ t('改用它') }}</button>
          </div>
        </div>

        <!-- 描述 -->
        <label class="flex flex-col gap-1.5">
          <span class="text-label text-muted">{{ t('描述') }}</span>
          <input
            :value="w.desc"
            :placeholder="t('例如 MyGame 正式版')"
            class="w-full h-9 px-3 rounded-input bg-surface border border-line text-body outline-none focus:border-accent/45 placeholder:text-faint"
            @input="w.desc = $event.target.value"
          />
        </label>

        <!-- 平台 -->
        <div class="flex flex-col gap-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-label text-muted">{{ t('平台') }}</span>
            <button
              class="ml-auto btn btn-sm no-drag"
              :disabled="!appIdOk || lk?.busy"
              @click="doLookup"
            >
              <LoaderCircle
                v-if="lk?.busy"
                :size="14"
                :stroke-width="1.9"
                class="mr-1.5 animate-spin"
              />
              <ListFilter v-else :size="14" :stroke-width="1.8" class="mr-1.5" />
              {{ lk?.busy ? t('读取中…') : t('读后台 Depot') }}
            </button>
          </div>

          <!-- 读后台出错：原因 + 快捷处理 -->
          <div
            v-if="lk?.error"
            class="rounded-card border px-3.5 py-2.5 text-label leading-relaxed"
            :class="
              lk.needsKey || lk.needsPassword
                ? 'border-amber/26 bg-amber/6 text-amber'
                : 'border-danger/24 bg-danger/6 text-danger'
            "
          >
            <div class="whitespace-pre-wrap">{{ lk.error }}</div>
            <div v-if="lk.needsKey || lk.needsPassword" class="mt-2 flex items-center gap-2 flex-wrap">
              <button class="btn btn-sm px-2.5 " @click="closeWizard(); goSettings()">{{ t('去设置里配') }}</button>
              <button
                v-if="!state.hasApiKey"
                class="btn btn-sm px-2.5 "
                :disabled="lk.busy"
                @click="doLookup('steamcmd')"
              >
                {{ t('用 steamcmd 再试一次') }}
              </button>
            </div>
          </div>

          <div v-if="lk?.awaitingPlatforms" class="flex items-center gap-1.5 text-micro text-faint">
            <LoaderCircle :size="12" :stroke-width="2" class="animate-spin" />
            {{ t('已读到 {n} 个 Depot，正在补平台信息…', { n: lk.pendingCount || 0 }) }}
          </div>

          <div class="rounded-card border border-line overflow-hidden">
            <div
              class="grid grid-cols-[14px_18px_96px_108px_1fr_62px] items-center gap-2 px-3 h-10 text-micro text-muted tracking-wider uppercase"
            >
              <span />
              <span />
              <span>{{ t('平台 ↑↓') }}</span>
              <span>DepotID</span>
              <span>{{ t('内容目录') }}</span>
              <span />
            </div>

            <TransitionGroup name="plat">
              <div
                v-for="p in w.platforms"
                :key="p.id"
                :data-plat-id="p.id"
                class="grid grid-cols-[14px_18px_96px_108px_1fr_62px] items-center gap-2 px-3 h-10 border-t border-line-soft transition-colors"
                :class="[
                  w.picks[p.id].on ? 'bg-accent/35' : '',
                  dragId === p.id ? 'bg-accent/9 opacity-60' : ''
                ]"
              >
                <span
                  class="cursor-grab active:cursor-grabbing text-faint hover:text-muted select-none grid place-items-center touch-none"
                  :title="t('拖动排序：从上到下就是 DepotID +1、+2… 的顺序')"
                  @pointerdown="startDrag(p.id, $event)"
                >
                <GripVertical :size="12" :stroke-width="2" />
              </span>
              <input
                type="checkbox"
                :checked="w.picks[p.id].on"
                class="accent-accent w-3.5 h-3.5"
                @change="wizardTogglePlatform(p.id)"
              />
              <label
                class="text-label cursor-pointer select-none truncate"
                :class="w.picks[p.id].on ? 'text-ink' : 'text-faint'"
                @click="wizardTogglePlatform(p.id)"
              >
                {{ p.label }}
              </label>
              <input
                :value="w.picks[p.id].depotId"
                :disabled="!w.picks[p.id].on"
                placeholder="AppID+1"
                class="h-7 px-2 rounded-input bg-surface border border-line text-label num outline-none focus:border-accent/45 placeholder:text-faint disabled:opacity-35 disabled:cursor-not-allowed"
                @input="wizardSetDepotId(p.id, $event.target.value)"
              />
              <input
                :value="w.picks[p.id].contentRoot"
                :disabled="!w.picks[p.id].on"
                class="h-7 px-2 rounded-input bg-surface border border-line text-micro font-mono outline-none focus:border-accent/45 disabled:opacity-35 disabled:cursor-not-allowed"
                @input="wizardSetRoot(p.id, $event.target.value)"
              />
              <button
                class="btn btn-sm px-2 "
                :disabled="!w.picks[p.id].on"
                @click="wizardPickRoot(p.id)"
              >
                {{ t('选择…') }}
              </button>
              </div>
            </TransitionGroup>
          </div>

        </div>

        <div v-if="depotIdDup" class="text-label text-danger">
          {{ t('DepotID 有重复 —— 同一个 App 下每个 DepotID 必须不一样。') }}
        </div>

        <div
          v-if="w.error"
          class="rounded-card border border-danger/24 bg-danger/6 px-3.5 py-2.5 text-label text-danger"
        >
          {{ w.error }}
        </div>
      </div>

      <footer class="px-6 py-4 border-t border-line flex items-center gap-2">
        <div class="flex-1" />
        <button class="btn" :disabled="w.busy" @click="requestClose">{{ t('取消') }}</button>
        <button class="btn btn-primary" :disabled="!canSubmit" @click="submitWizard">
          {{ w.busy ? t('创建中…') : t('创建（{n} 个 Depot）', { n: picked.length }) }}
        </button>
      </footer>
    </div>
  </div>
  </Transition>
</template>
