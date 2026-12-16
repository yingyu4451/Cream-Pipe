<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import {
  boot,
  state,
  wireEvents,
  loadHistory,
  setDropOver,
  dropAnalyze,
  zoomStep,
  zoomReset,
  toast
} from './store.js'
import { t } from './i18n/index.js'
import TitleBar from './components/TitleBar.vue'
import Sidebar from './components/Sidebar.vue'
import WorkbenchView from './components/WorkbenchView.vue'
import HistoryView from './components/HistoryView.vue'
import SettingsView from './components/SettingsView.vue'
import NewAppWizard from './components/NewAppWizard.vue'
import NewDepotSlideover from './components/NewDepotSlideover.vue'
import EditDrawer from './components/EditDrawer.vue'
import DeleteAppDialog from './components/DeleteAppDialog.vue'
import AdoptOrphansDialog from './components/AdoptOrphansDialog.vue'
import ForgetDialog from './components/ForgetDialog.vue'
import DropDialog from './components/DropDialog.vue'
import ClearAchievementsDialog from './components/ClearAchievementsDialog.vue'
import BuildsDialog from './components/BuildsDialog.vue'
import SyncDepotDialog from './components/SyncDepotDialog.vue'
import OnboardGuide from './components/OnboardGuide.vue'
import WebFolderPicker from './components/WebFolderPicker.vue'
import TipLayer from './components/TipLayer.vue'
import { Upload } from './icons.js'
import { collectDroppedFolder } from './web-folder.js'

const views = {
  workbench: WorkbenchView,
  history: HistoryView,
  settings: SettingsView
}
const current = computed(() => views[state.view] || WorkbenchView)

/* 拖文件夹/压缩包进来。
 * 只认「从资源管理器拖进来的文件」（dataTransfer.types 里有 Files），
 * 不然后台那个平台行拖拽排序（text/plain）也会把这层浮层点亮。 */
let dragDepth = 0
/** 网页版拖入压缩包时，先上传到服务器再分析 */
const webUploading = ref(false)
/** 网页版上传中显示的文件名 / 文件夹进度 */
const webUploadInfo = ref(null)

function hasFiles(e) {
  const t = e.dataTransfer?.types
  return !!t && Array.from(t).includes('Files')
}

function onDragEnter(e) {
  if (!hasFiles(e)) return
  dragDepth++
  setDropOver(true)
}

function onDragOver(e) {
  if (!hasFiles(e)) return
  e.preventDefault()
  e.dataTransfer.dropEffect = 'copy'
}

function onDragLeave(e) {
  if (!hasFiles(e)) return
  dragDepth = Math.max(0, dragDepth - 1)
  if (dragDepth === 0) setDropOver(false)
}

async function onDrop(e) {
  if (!hasFiles(e)) return
  e.preventDefault()
  dragDepth = 0
  setDropOver(false)
  const item = e.dataTransfer?.items?.[0]
  const entry = item && typeof item.webkitGetAsEntry === 'function' ? item.webkitGetAsEntry() : null
  if (window.api?.isWeb && entry?.isDirectory) {
    if (typeof window.api?.drop?.uploadFolder !== 'function') {
      toast(t('网页版不支持直接拖入文件夹，请压缩成支持的压缩包后再拖入。'), 'bad')
      return
    }
    let p = ''
    webUploading.value = true
    webUploadInfo.value = { kind: 'folder', name: entry.name || '', done: 0, total: 0 }
    try {
      const folder = await collectDroppedFolder(entry)
      const info = { kind: 'folder', name: folder.name, done: 0, total: folder.files.length }
      webUploadInfo.value = info
      const r = await window.api.drop.uploadFolder(folder, (pr) => {
        webUploadInfo.value = { ...info, ...pr }
      })
      if (!r?.ok) {
        toast(r?.error || t('上传文件夹失败：{message}', { message: '' }), 'bad')
        return
      }
      p = r.path || ''
    } catch (e) {
      toast(t('上传文件夹失败：{message}', { message: e?.message || String(e) }), 'bad')
      return
    } finally {
      webUploading.value = false
      webUploadInfo.value = null
    }
    if (!p) {
      setDropOver(false)
      return
    }
    dropAnalyze(p)
    return
  }
  const file = e.dataTransfer?.files?.[0]
  if (!file) return
  // Electron 32 之后 File.path 没了
  let p = window.api?.drop?.pathFor(file) || ''
  // 浏览器拿不到本地绝对路径：把压缩包上传到服务器拿到服务器路径
  if (!p && typeof window.api?.drop?.upload === 'function') {
    webUploading.value = true
    webUploadInfo.value = { kind: 'archive', name: file.name }
    try {
      const r = await window.api.drop.upload(file)
      if (!r?.ok) {
        toast(r?.error || t('上传压缩包失败：{message}', { message: '' }), 'bad')
        return
      }
      p = r.path || ''
    } finally {
      webUploading.value = false
      webUploadInfo.value = null
    }
  }
  if (!p) {
    setDropOver(false)
    return
  }
  dropAnalyze(p)
}

/* 界面缩放快捷键：Ctrl + = / - / 0（主键盘和小键盘的 + - 都覆盖） */
function onZoomKey(e) {
  if (!(e.ctrlKey || e.metaKey) || e.altKey) return
  if (e.key === '=' || e.key === '+') {
    e.preventDefault()
    zoomStep(1)
  } else if (e.key === '-' || e.key === '_') {
    e.preventDefault()
    zoomStep(-1)
  } else if (e.key === '0') {
    e.preventDefault()
    zoomReset()
  }
}

onMounted(async () => {
  window.addEventListener('dragenter', onDragEnter)
  window.addEventListener('dragover', onDragOver)
  window.addEventListener('dragleave', onDragLeave)
  window.addEventListener('drop', onDrop)
  window.addEventListener('keydown', onZoomKey)

  wireEvents()
  await boot()
  await loadHistory()
})

onUnmounted(() => {
  window.removeEventListener('dragenter', onDragEnter)
  window.removeEventListener('dragover', onDragOver)
  window.removeEventListener('dragleave', onDragLeave)
  window.removeEventListener('drop', onDrop)
  window.removeEventListener('keydown', onZoomKey)
})

/* 视图切换：淡出 + 轻微位移，比直接硬切有方向感 */
function onEnter(el, done) {
  gsap.fromTo(
    el,
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out', onComplete: done }
  )
}
function onLeave(el, done) {
  gsap.to(el, { opacity: 0, y: -6, duration: 0.18, ease: 'power2.in', onComplete: done })
}
</script>

<template>
  <div class="h-full flex flex-col relative z-10">
    <TitleBar />

    <div class="flex-1 flex min-h-0">
      <Sidebar />

      <main class="flex-1 min-w-0 min-h-0 relative">
        <!-- 启动失败 -->
        <div v-if="state.booted && state.bootError" class="p-8">
          <div class="card p-6 border-danger/35">
            <div class="text-lead font-semibold text-danger mb-2">{{ t('启动失败') }}</div>
            <div class="text-body text-muted">{{ state.bootError }}</div>
          </div>
        </div>

        <!-- 首次加载骨架 -->
        <div v-else-if="!state.booted" class="h-full grid place-items-center">
          <div class="flex flex-col items-center gap-3 text-muted text-body">
            <div
              class="w-7 h-7 rounded-full border-2 border-line border-t-accent animate-spin"
            />
            {{ t('正在读取 SDK…') }}
          </div>
        </div>

        <Transition v-else mode="out-in" :css="false" @enter="onEnter" @leave="onLeave">
          <!--
            滚动容器必须是这个「单一根节点」的 div。
            视图组件内部是 v-if / v-else 片段（多根节点），Vue 不会把外部传入的
            class 自动继承下去，所以直接给 <component> 加 class 是无效的。
          -->
          <div
            :key="state.view"
            class="h-full min-h-0 overflow-y-auto overflow-x-hidden scroll-thin"
          >
            <component :is="current" />
          </div>
        </Transition>
      </main>
    </div>

    <!-- 全局浮层 -->
    <NewAppWizard />
    <NewDepotSlideover />
    <EditDrawer />
    <DeleteAppDialog />
    <AdoptOrphansDialog />
    <ForgetDialog />
    <DropDialog />
    <ClearAchievementsDialog />
    <BuildsDialog />
    <SyncDepotDialog />
    <OnboardGuide />
    <WebFolderPicker />

    <!-- 悬浮说明：全局唯一，Teleport 到 body，浮在弹窗之上 -->
    <TipLayer />

    <!-- 拖着东西悬在窗口上 -->
    <Transition
      enter-active-class="transition duration-150"
      enter-from-class="opacity-0"
      leave-active-class="transition duration-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="state.drop.over && !state.drop.data"
        class="fixed inset-0 z-[58] grid place-items-center pointer-events-none"
      >
        <div class="absolute inset-3 rounded-card border-2 border-dashed border-accent/50 bg-black/70 backdrop-blur-sm" />
        <div class="relative flex flex-col items-center gap-2 text-accent pointer-events-none">
          <Upload :size="32" :stroke-width="1.8" />
          <div class="text-body font-semibold">
            {{ t('松手就分析') }}
          </div>
          <div class="text-label text-muted">
            {{ t('文件夹或压缩包') }}
          </div>
        </div>
      </div>
    </Transition>

    <!-- 网页版：压缩包上传到服务器 -->
    <Transition
      enter-active-class="transition duration-150"
      enter-from-class="opacity-0"
      leave-active-class="transition duration-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="webUploading"
        class="fixed inset-0 z-[58] grid place-items-center pointer-events-none"
      >
        <div class="absolute inset-3 rounded-card border-2 border-dashed border-accent/50 bg-black/70 backdrop-blur-sm" />
        <div class="relative flex flex-col items-center gap-2 text-accent pointer-events-none">
          <Upload :size="32" :stroke-width="1.8" class="animate-pulse" />
          <div class="text-body font-semibold">
            {{
              webUploadInfo?.kind === 'folder'
                ? t('正在上传文件夹…')
                : t('正在上传压缩包…')
            }}
          </div>
          <div
            v-if="webUploadInfo?.name"
            class="text-label text-muted max-w-[70vw] truncate"
          >
            {{ webUploadInfo.name }}
            <template v-if="webUploadInfo.kind === 'folder' && webUploadInfo.total">
              · {{ webUploadInfo.done }} / {{ webUploadInfo.total }}
            </template>
          </div>
        </div>
      </div>
    </Transition>

    <!--
      提示条必须 Teleport 到 body 并压在其它浮层之上：
      好几个弹窗（生成版本上线 / 分支管理 / Depot 同步）本身也 Teleport 到了 body，
      留在 #app 的 z-10 层里会被它们盖住，「再点一次空白处关闭窗口」就会藏在弹窗底下。
      z-[400] 高于弹窗（≤80）和悬浮说明（300）。
    -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200"
        enter-from-class="opacity-0 -translate-y-2"
        leave-active-class="transition duration-150"
        leave-to-class="opacity-0 -translate-y-1"
      >
        <div
          v-if="state.toast"
          class="fixed top-14 left-1/2 -translate-x-1/2 z-[400] px-4 py-2.5 rounded-card border text-body shadow-2xl max-w-[80vw] truncate"
          :class="
            state.toast.tone === 'bad'
              ? 'border-danger/30 bg-danger/12 text-danger'
              : 'border-accent/30 bg-surface-2 text-accent'
          "
        >
          {{ state.toast.text }}
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
