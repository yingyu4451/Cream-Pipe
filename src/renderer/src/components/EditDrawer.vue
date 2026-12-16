<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import gsap from 'gsap'
import { state, closeDrawer } from '../store.js'
import { X } from '@lucide/vue'
import { useDialogA11y } from '../composables/useDialogA11y.js'
import { useBackdropDismiss } from '../composables/useBackdropDismiss.js'
import { t } from '../i18n/index.js'
import EditDrawerAppSection from './EditDrawerAppSection.vue'
import EditDrawerDepotSection from './EditDrawerDepotSection.vue'

const el = ref(null)
/** Depot 区块的实例引用：页脚的「保存」要调用它的 submit() */
const depotSection = ref(null)
/** Depot 保存 / 删除中的状态（由 EditDrawerDepotSection 通过 v-model:busy 回传） */
const depotBusy = ref(false)

const detail = computed(() => state.detail)
const drawer = computed(() => state.drawer)

useDialogA11y(el, closeDrawer, { isOpen: () => !!drawer.value })
const { onBackdropClick } = useBackdropDismiss(closeDrawer, { isOpen: () => !!drawer.value })
const isDepot = computed(() => drawer.value?.kind === 'depot')

const depot = computed(() =>
  isDepot.value ? detail.value?.depots?.find((d) => d.file === drawer.value.depotFile) : null
)

/** Depot 平台选项：跟抽离前一样在抽屉组件挂载时拉一次，供 EditDrawerDepotSection 使用 */
const platforms = ref([])

onMounted(async () => {
  const d = await window.api.app.defaults({ platform: 'win64' })
  platforms.value = d.platforms
  if (el.value) {
    gsap.fromTo(el.value, { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.32, ease: 'power3.out', clearProps: 'transform,opacity' })
  }
})

watch(() => state.selectedDir, () => (state.drawer = null))

// 抽屉关掉后清掉残留的 busy，避免下次打开页脚按钮还是禁用态
watch(
  () => state.drawer,
  (v) => {
    if (!v) depotBusy.value = false
  }
)

function submitDepot() {
  depotSection.value?.submit()
}
</script>

<template>
  <Transition name="overlay">
  <div v-if="drawer" class="fixed inset-0 z-40 flex justify-end">
    <div class="absolute inset-0 bg-black/25" @click="onBackdropClick" />

    <aside
      ref="el"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-drawer-title"
      class="overlay-drawer relative w-125 max-w-[92vw] h-full bg-surface border-l border-line flex flex-col min-h-0"
    >
      <header class="px-5 py-4 border-b border-line flex items-center gap-3 shrink-0">
        <div>
          <h2 id="edit-drawer-title" class="text-title font-semibold m-0">
            {{ isDepot ? t('编辑 Depot {id}', { id: depot?.id ?? '' }) : t('编辑 App') }}
          </h2>
          <div class="mt-1 text-micro font-mono text-faint break-all max-w-90">
            {{ isDepot ? drawer.depotFile : detail?.appFile }}
          </div>
        </div>
        <button
          class="ml-auto w-7 h-7 grid place-items-center rounded-btn text-faint hover:text-ink hover:bg-surface-3 transition-colors bg-transparent border-0 cursor-pointer"
          @click="closeDrawer"
        >
          <X :size="16" :stroke-width="2" />
        </button>
      </header>

      <div class="flex-1 min-h-0 overflow-y-auto scroll-thin p-5 flex flex-col gap-4">
        <EditDrawerAppSection v-if="!isDepot" />
        <EditDrawerDepotSection
          v-else
          ref="depotSection"
          v-model:busy="depotBusy"
          :platforms="platforms"
        />
      </div>

      <footer class="px-5 py-4 border-t border-line flex items-center gap-2 shrink-0">
        <div class="flex-1" />
        <template v-if="isDepot">
          <button class="btn no-drag" @click="closeDrawer">{{ t('取消') }}</button>
          <button class="btn btn-primary no-drag" :disabled="depotBusy" @click="submitDepot">
            {{ depotBusy ? t('保存中…') : t('保存') }}
          </button>
        </template>
        <button v-else class="btn no-drag" @click="closeDrawer">{{ t('关闭') }}</button>
      </footer>
    </aside>
  </div>
  </Transition>
</template>
