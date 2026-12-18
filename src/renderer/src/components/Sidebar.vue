<script setup>
import { ref, watch, computed, nextTick } from 'vue'
import {
  LayoutDashboard,
  History,
  Settings,
  RefreshCw,
  Plus,
  FolderPlus,
  FolderClosed,
  FolderOpen,
  Pencil,
  Trash2,
  Palette,
  GripVertical,
  Check
} from '../icons.js'
import {
  state,
  rescan,
  openWizard,
  createFolder,
  renameFolder,
  toggleFolder,
  deleteFolder,
  folderAlphaOf
} from '../store.js'
import { t } from '../i18n/index.js'
import { useListStagger } from '../motion.js'
import { useSidebarDrag } from '../composables/useSidebarDrag.js'
import { useSidebarFolderColor } from '../composables/useSidebarFolderColor.js'
import EmptyState from './EmptyState.vue'
import AppCard from './AppCard.vue'
import SidebarFolderColorPop from './SidebarFolderColorPop.vue'

const listEl = ref(null)
const { run } = useListStagger(listEl, (el) => el.dataset.dir)

watch(
  () => state.apps.map((a) => a.dirName).join('|'),
  () => run(),
  { immediate: true }
)

// label 存的是中文 key，模板里用 t(n.label) 现翻（切语言才会跟着重渲染）
const nav = [
  { id: 'workbench', label: '工作台', icon: LayoutDashboard }, // i18n-ignore
  { id: 'history', label: '构建历史', icon: History }, // i18n-ignore
  { id: 'settings', label: '设置', icon: Settings } // i18n-ignore
]

const appCount = computed(() => state.apps.length)

/**
 * 显示顺序：settings.appOrder 里有的按它的顺序排，没记录的（新 App）排最后，
 * 同类内保持扫描返回的顺序。拖动排序只改这个表，不动磁盘。
 */
const apps = computed(() => {
  const rank = new Map((state.appOrder || []).map((d, i) => [d, i]))
  return [...state.apps]
    .map((a, i) => ({ a, i }))
    .sort((x, y) => {
      const rx = rank.has(x.a.dirName) ? rank.get(x.a.dirName) : Number.MAX_SAFE_INTEGER
      const ry = rank.has(y.a.dirName) ? rank.get(y.a.dirName) : Number.MAX_SAFE_INTEGER
      return rx - ry || x.i - y.i
    })
    .map((o) => o.a)
})

// ---- Apps 卡片 / 文件夹拖动排序、实时让位、浮层与归类 ----
const {
  drag,
  folderDrag,
  dragApp,
  dragFolder,
  rows,
  looseApps,
  folderLooksCollapsed,
  onFolderPointerDown,
  onFolderClick,
  onCardPointerDown,
  onCardClick
} = useSidebarDrag({ listEl, apps })

// ---- 文件夹颜色：调色弹窗状态、自绘拾色器、行内恢复默认 ----
const {
  colorPopoverFolder,
  colorPopoverPos,
  pickHsv,
  pickAlpha,
  pickColor,
  pickHueColor,
  folderColor,
  toggleColorPopover,
  onPickSv,
  onPickHue,
  onPickAlpha,
  resetFolderLook
} = useSidebarFolderColor()

// ---- 文件夹的新建 / 重命名（内联输入，不用弹窗） ----
const creatingFolder = ref(false)
const folderName = ref('')
const folderInput = ref(null)
const editingFolder = ref('')
const editName = ref('')

function beginCreateFolder() {
  creatingFolder.value = true
  folderName.value = ''
  nextTick(() => folderInput.value?.focus())
}
function confirmCreateFolder() {
  if (!creatingFolder.value) return
  const name = folderName.value.trim()
  creatingFolder.value = false
  folderName.value = ''
  if (name) createFolder(name)
}
function cancelCreateFolder() {
  creatingFolder.value = false
  folderName.value = ''
}
function beginRenameFolder(f) {
  creatingFolder.value = false
  editingFolder.value = f.id
  editName.value = f.name
  nextTick(() => {
    const el = listEl.value?.querySelector('input[data-edit-folder]')
    el?.focus()
    el?.select()
  })
}
function confirmRenameFolder() {
  if (!editingFolder.value) return
  renameFolder(editingFolder.value, editName.value)
  editingFolder.value = ''
}
function cancelRenameFolder() {
  editingFolder.value = ''
}

// ---- 文件夹删除二次确认（行内状态，不弹新窗口） ----
const pendingDeleteFolder = ref('')

function folderBoxStyle(f) {
  const over = drag.active && drag.dropFolder === f.id
  if (over) return { borderColor: 'var(--color-accent)', background: 'rgba(102,192,244,0.14)' }
  const c = f?.color
  if (!c) return {}
  // 只让描边和图标变色，背景保持和未设置颜色时一致
  return { borderColor: `color-mix(in srgb, ${c} ${Math.round(folderAlphaOf(f) * 100)}%, transparent)` }
}
// 标题行底色跟随文件夹颜色：亮度越高，底色越明显（10%–38%）
function folderHeadStyle(f) {
  const c = f?.color
  if (!c) return {}
  const pct = Math.max(10, Math.min(38, Math.round(folderAlphaOf(f) * 55)))
  return { '--folder-head-tint': `color-mix(in srgb, ${c} ${pct}%, transparent)` }
}
function askDeleteFolder(id) {
  pendingDeleteFolder.value = pendingDeleteFolder.value === id ? '' : id
}
function cancelDeleteFolder() {
  pendingDeleteFolder.value = ''
}
function doDeleteFolder(id) {
  pendingDeleteFolder.value = ''
  deleteFolder(id)
}
</script>

<template>
    <aside class="w-66 shrink-0 s-sidebar flex flex-col min-h-0">
    <!-- 视图切换 -->
    <nav class="p-3 flex flex-col gap-1" v-stagger="{ each: 0.04 }">
      <button
        v-for="n in nav"
        :key="n.id"
        class="s-nav-item group"
        :class="state.view === n.id ? 'is-active' : ''"
        :title="t(n.label)"
        @click="state.view = n.id"
      >
        <component :is="n.icon" :size="16" :stroke-width="1.8" class="shrink-0" />
        <span class="min-w-0 flex-1 truncate">{{ t(n.label) }}</span>
      </button>
    </nav>

    <div class="h-px bg-line mx-3" />

    <!-- App 列表（头部 pb 与列表 gap 一致：1.5 = 6px，保证第一个条目上边距与文件夹之间一致） -->
    <div class="px-3 pt-3 pb-1.5 flex items-center gap-2">
      <span class="text-micro font-semibold tracking-wider text-faint uppercase">Apps</span>
      <span class="num text-micro text-faint">{{ appCount }}</span>
      <button
        class="ml-auto w-7 h-7 grid place-items-center rounded-btn text-faint hover:text-accent hover:bg-surface-2 transition-colors cursor-pointer border-0 bg-transparent"
        v-tip="t('新建文件夹（把 App 拖进去分类）')"
        :aria-label="t('新建文件夹')"
        @click="beginCreateFolder"
      >
        <FolderPlus :size="14" :stroke-width="2" />
      </button>
      <button
        class="w-7 h-7 grid place-items-center rounded-btn text-faint hover:text-accent hover:bg-surface-2 transition-colors cursor-pointer border-0 bg-transparent"
        v-tip="t('重新扫描 scripts 目录')"
        :aria-label="t('重新扫描 scripts 目录')"
        @click="rescan"
      >
        <RefreshCw
          :size="14"
          :stroke-width="2"
          :class="state.scanning && 'animate-spin'"
        />
      </button>
      <button
        class="w-7 h-7 grid place-items-center rounded-btn text-faint hover:text-accent hover:bg-surface-2 transition-colors cursor-pointer border-0 bg-transparent"
        v-tip="t('新建 App（Demo / 正式版 / 新平台）')"
        :aria-label="t('新建 App')"
        @click="openWizard"
      >
        <Plus :size="14" :stroke-width="2.2" />
      </button>
    </div>

    <div ref="listEl" class="relative flex-1 min-h-0 overflow-y-auto scroll-thin px-3 pb-3">
      <!-- 没有 App 时直接把空状态放在列表最上面（不要被 flex-1 推到最底下） -->
      <div v-if="!state.apps.length && !state.scanning" class="pt-1">
        <EmptyState compact :icon="FolderPlus" :title="t('还没有 App')" :hint="t('点右上角 + 新建一个，或把游戏文件夹拖进窗口。')" />
      </div>

      <!-- 新建文件夹：内联输入 -->
      <div
        v-if="creatingFolder"
        class="mb-2 flex items-center gap-1.5 h-9 px-2.5 rounded-card border-[1.5px] border-accent/60 bg-accent/10"
      >
        <FolderClosed :size="14" class="shrink-0 text-accent" :stroke-width="1.9" />
        <input
          ref="folderInput"
          v-model="folderName"
          class="input-embedded flex-1 min-w-0 h-7 outline-none text-body text-ink"
          :placeholder="t('文件夹名称')"
          @keydown.enter.prevent="confirmCreateFolder"
          @keydown.esc.prevent="cancelCreateFolder"
          @blur="confirmCreateFolder"
        />
        <button
          type="button"
          class="shrink-0 w-7 h-7 grid place-items-center rounded-btn border-0 bg-accent/25 text-ink cursor-pointer hover:bg-accent/40 transition-colors"
          v-tip="t('创建')"
          :aria-label="t('创建')"
          @mousedown.prevent
          @click="confirmCreateFolder"
        >
          <Check :size="14" :stroke-width="2.2" />
        </button>
      </div>

      <TransitionGroup
        name="app-reorder"
        tag="div"
        class="flex flex-col gap-2"
        :class="drag.active ? 'cursor-grabbing' : ''"
      >
        <!-- 文件夹：容器包住子卡片，展开/折叠用 grid-rows 过渡 -->
        <template v-for="row in rows" :key="row.key">
          <div
            v-if="row.type === 'folder'"
            :key="row.key"
            :data-folder-box="row.folder.id"
            class="rounded-card folder-box border relative transition-colors"
            :class="[
              drag.active && drag.dropFolder === row.folder.id ? '' : 'border-line/70 bg-black/18',
              folderDrag.active && folderDrag.id === row.folder.id ? 'opacity-45' : ''
            ]"
            :style="folderBoxStyle(row.folder)"
          >
            <div
              :data-folder-head="row.folder.id"
              class="folder-head group relative flex items-center gap-1.5 h-9 px-2.5 py-1 select-none"
              :class="[
                drag.active
                  ? 'cursor-copy is-dragging'
                  : folderDrag.active && folderDrag.id === row.folder.id
                    ? 'cursor-grabbing'
                    : 'cursor-grab',
                !drag.active && !folderDrag.active && !row.folder.collapsed ? 'is-open' : '',
                drag.active && drag.dropFolder === row.folder.id ? 'bg-accent/12' : ''
              ]"
              :style="folderHeadStyle(row.folder)"
              role="button"
              tabindex="0"
              :aria-expanded="!folderLooksCollapsed(row.folder)"
              v-tip="t('{action}「{name}」；拖动标题行可排序；把 App 拖到这里分类', { action: row.folder.collapsed ? t('展开') : t('折叠'), name: row.folder.name })"
              @pointerdown="(e) => onFolderPointerDown(e, row.folder)"
              @click="onFolderClick(row.folder.id)"
              @keydown.enter.prevent="toggleFolder(row.folder.id)"
              @keydown.space.prevent="toggleFolder(row.folder.id)"
            >
              <FolderOpen
                v-if="!folderLooksCollapsed(row.folder)"
                :size="14"
                class="shrink-0"
                :style="{ color: folderColor(row.folder) }"
                :stroke-width="2.1"
              />
              <FolderClosed
                v-else
                :size="14"
                class="shrink-0"
                :style="{ color: folderColor(row.folder) }"
                :stroke-width="1.9"
              />
              <div
                v-if="editingFolder === row.folder.id"
                class="flex items-center gap-1.5 flex-1 min-w-0"
                @click.stop
              >
                <input
                  v-model="editName"
                  data-edit-folder="1"
                  class="input-embedded flex-1 min-w-0 h-7 outline-none text-body text-ink"
                  @keydown.enter.prevent="confirmRenameFolder"
                  @keydown.esc.prevent="cancelRenameFolder"
                  @blur="confirmRenameFolder"
                />
                <button
                  type="button"
                  class="shrink-0 w-7 h-7 grid place-items-center rounded-btn border-0 bg-accent/25 text-ink cursor-pointer hover:bg-accent/40 transition-colors"
                  v-tip="t('保存')"
                  :aria-label="t('保存')"
                  @mousedown.prevent
                  @click.stop="confirmRenameFolder"
                >
                  <Check :size="14" :stroke-width="2.2" />
                </button>
              </div>
              <template v-else>
                <span class="text-body font-normal truncate">{{ row.folder.name }}</span>
                <span class="num text-micro text-faint">{{ row.items.length }}</span>
                <span
                  v-if="pendingDeleteFolder === row.folder.id"
                  class="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1 rounded-btn bg-black/80 px-1.5 py-0.5"
                  @click.stop
                >
                  <button
                    class="text-micro text-faint hover:text-ink bg-transparent border-0 cursor-pointer px-1"
                    @click="cancelDeleteFolder"
                  >
                    {{ t('取消') }}
                  </button>
                  <button
                    class="text-micro text-danger hover:text-ink bg-transparent border-0 cursor-pointer px-1 font-semibold"
                    v-tip="t('删除文件夹（里面的 App 回到未分类，App 本身不受影响）')"
                    @click="doDeleteFolder(row.folder.id)"
                  >
                    {{ t('删除') }}
                  </button>
                </span>
                <span
                  v-else
                  class="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5 rounded-btn bg-gradient-to-l from-black/70 via-black/55 to-transparent pl-3 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <button
                    class="w-6 h-6 grid place-items-center rounded-btn text-faint hover:text-ink hover:bg-surface-3 border-0 bg-transparent cursor-pointer"
                    v-tip="t('调色：颜色与边框亮度')"
                    data-color-toggle="1"
                    @click.stop="toggleColorPopover(row.folder.id, $event)"
                  >
                    <Palette :size="12" :stroke-width="2" />
                  </button>
                  <button
                    class="w-6 h-6 grid place-items-center rounded-btn text-faint hover:text-ink hover:bg-surface-3 border-0 bg-transparent cursor-pointer"
                    v-tip="t('重命名文件夹')"
                    @click.stop="beginRenameFolder(row.folder)"
                  >
                    <Pencil :size="12" :stroke-width="2" />
                  </button>
                  <button
                    class="w-6 h-6 grid place-items-center rounded-btn text-faint hover:text-danger hover:bg-danger/14 border-0 bg-transparent cursor-pointer"
                    v-tip="t('删除文件夹（会先确认；里面的 App 回到未分类）')"
                    @click.stop="askDeleteFolder(row.folder.id)"
                  >
                    <Trash2 :size="12" :stroke-width="2" />
                  </button>
                </span>
              </template>
            </div>

            <div class="folder-body" :class="folderLooksCollapsed(row.folder) ? 'is-collapsed' : ''">
              <div class="folder-inner">
                <div class="flex flex-col gap-2 p-2 pt-1.5">
                  <AppCard
                    v-for="app in row.items"
                    :key="app.dirName"
                    :app="app"
                    :folder="row.folder.id"
                    :selected="state.selectedDir === app.dirName"
                    :dimmed="drag.active && drag.dir === app.dirName"
                    :dragging="drag.active"
                    @pointerdown="(e) => onCardPointerDown(e, app)"
                    @click="onCardClick(app)"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- 未分类小标题（有文件夹时才显示，也作为拖出文件夹的落点） -->
          <div
            v-else-if="row.type === 'loose-head'"
            :key="row.key"
            data-folder-head=""
            class="flex items-center gap-1.5 h-6 px-1 mt-1 text-micro text-faint select-none"
            :class="drag.active && drag.dropFolder === '' ? 'text-accent' : ''"
          >
            <span class="tracking-wider uppercase">{{ t('未分类') }}</span>
            <span class="num">{{ looseApps.length }}</span>
            <span class="ml-auto text-faint/70">{{ drag.active ? t('拖到这里移出文件夹') : '' }}</span>
          </div>

          <!-- 未分类的 App 卡片 -->
          <AppCard
            v-else
            :key="row.key"
            :app="row.app"
            folder=""
            :selected="state.selectedDir === row.app.dirName"
            :dimmed="drag.active && drag.dir === row.app.dirName"
            :dragging="drag.active"
            @pointerdown="(e) => onCardPointerDown(e, row.app)"
            @click="onCardClick(row.app)"
          />
        </template>

      </TransitionGroup>
    </div>

    <!-- 拖动时跟随指针的浮层（原卡片留在列表里占位并透明） -->
    <div
      v-if="drag.active && dragApp"
      class="fixed z-[60] pointer-events-none rounded-card border border-accent bg-surface-3 px-3 py-2.5 shadow-pop"
      :style="{ left: drag.ghostX + 'px', top: drag.ghostY + 'px', width: drag.w + 'px' }"
    >
      <div class="flex items-center gap-2 min-w-0">
        <span class="text-body font-normal truncate text-ink">{{ dragApp.dirName }}</span>
        <GripVertical class="ml-auto shrink-0 text-faint/70" :size="12" :stroke-width="2" />
      </div>
    </div>

    <!-- 拖动文件夹时跟随指针的浮层（原文件夹留在列表里占位并变淡） -->
    <div
      v-if="folderDrag.active && dragFolder"
      class="fixed z-[60] pointer-events-none rounded-card border border-accent bg-surface-3 px-2.5 py-2 shadow-pop"
      :style="{
        left: folderDrag.ghostLeft + 'px',
        top: folderDrag.ghostTop + 'px',
        width: folderDrag.ghostW + 'px'
      }"
    >
      <div class="flex items-center gap-2 min-w-0">
        <FolderOpen
          v-if="!folderLooksCollapsed(dragFolder)"
          :size="14"
          class="shrink-0"
          :style="{ color: folderColor(dragFolder) }"
          :stroke-width="2.1"
        />
        <FolderClosed
          v-else
          :size="14"
          class="shrink-0"
          :style="{ color: folderColor(dragFolder) }"
          :stroke-width="1.9"
        />
        <span class="text-body font-normal truncate text-ink">{{ dragFolder.name }}</span>
        <GripVertical class="ml-auto shrink-0 text-faint/70" :size="12" :stroke-width="2" />
      </div>
    </div>

    <!-- 调色弹窗：自绘拾色器（饱和度/明度 + 色相 + 透明度） -->
    <SidebarFolderColorPop
      v-if="colorPopoverFolder"
      :pos="colorPopoverPos"
      :hsv="pickHsv"
      :alpha="pickAlpha"
      :color="pickColor"
      :hue-color="pickHueColor"
      @sv="onPickSv"
      @hue="onPickHue"
      @alpha="onPickAlpha"
      @reset="resetFolderLook(colorPopoverFolder)"
    />

    <div v-if="state.scanErrors?.length" class="px-3 pb-3 flex flex-col gap-1">
        <div
          v-for="(e, i) in state.scanErrors"
          :key="i"
          class="text-micro text-danger/80 bg-danger/7 border border-danger/20 rounded-btn px-2.5 py-2"
        >
          {{ e.error }}
        </div>
      </div>
  </aside>
</template>
