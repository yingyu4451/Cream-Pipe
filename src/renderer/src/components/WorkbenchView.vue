<script setup>
import { computed } from 'vue'
import { state, openOrphanDialog } from '../store.js'
import { t } from '../i18n/index.js'
import AppHeader from './AppHeader.vue'
import ActionBar from './ActionBar.vue'
import DepotMatrix from './DepotMatrix.vue'
import BranchPanel from './BranchPanel.vue'
import ConsoleLog from './ConsoleLog.vue'
import EmptyState from './EmptyState.vue'
import { MousePointerClick, TriangleAlert } from '@lucide/vue'

const detail = computed(() => state.detail)

</script>

<template>
  <div class="p-5 flex flex-col gap-6 min-w-0 min-h-full">
    <!-- scripts 根目录下有游离的 vdf：它们不属于任何 App，列表里看不见 -->
    <div
      v-if="state.orphans.length"
      class="card p-4 border-amber/30 bg-amber/45"
      v-reveal
    >
      <div class="flex items-start gap-3">
        <TriangleAlert :size="20" :stroke-width="1.9" class="shrink-0 text-amber mt-0.5" />
        <div class="min-w-0 flex-1">
          <div class="text-body text-amber font-normal">
            {{ t('scripts 根目录下有 {n} 个 vdf 没有被任何 App 管着', { n: state.orphans.length }) }}
          </div>
          <div class="mt-2 flex flex-col gap-0.5">
            <div
              v-for="o in state.orphans"
              :key="o.file"
              class="font-mono text-micro text-muted break-all"
            >
              {{ o.file }}
              <span class="text-faint">
                · {{ o.kind === 'app' ? t('app，AppID {id}', { id: o.appId || '?' }) : `depot ${o.depotId || '?'}` }}
                · {{ o.bytes }} B
              </span>
            </div>
          </div>

          <button class="btn no-drag mt-2.5" @click="openOrphanDialog">{{ t('收进一个 App 文件夹') }}</button>
        </div>
      </div>
    </div>

    <!-- 切 App 时淡出淡入。只动 opacity / transform，不碰布局尺寸，
         所以不会像早期那些面板一样把整页顶得跳一下。 -->
    <Transition name="appswitch" mode="out-in">
      <!-- 没选 App -->
      <div v-if="!detail && !state.detailLoading" key="__none" class="card p-6" v-reveal>
        <EmptyState
          :icon="MousePointerClick"
          :title="t('左侧选一个 App')"
          :hint="t('还没有 App 就点左栏的「＋」加一个；已有的点一下，就能开始检查、空跑或正式上传。')"
        />
      </div>

      <div v-else-if="detail" :key="state.selectedDir" class="flex flex-col gap-4 min-w-0 grow">
        <AppHeader />
        <ActionBar />

      <!-- 左边分支在上、Depot 在下，右边构建输出：右列用 absolute 铺满左列的高度，
           这样行高只由左列决定，日志再多也只会在卡片内部滚动，不会把两列撑高。 -->
      <div class="grid grid-cols-2 gap-4 min-w-0 grow">
        <div class="flex flex-col gap-4 min-w-0 min-h-80">
          <BranchPanel />
          <DepotMatrix :depots="detail.depots || []" />
        </div>
        <div class="relative min-w-0">
          <div class="absolute inset-0 flex flex-col min-h-0">
            <ConsoleLog class="flex-1 min-h-0" />
          </div>
        </div>
      </div>
      </div>

      <!-- 加载中 -->
      <div v-else key="__loading" class="card p-10 grid place-items-center text-muted text-body">
        <div class="flex items-center gap-3">
          <div class="w-5 h-5 rounded-full border-2 border-line border-t-accent animate-spin" />
          {{ t('正在读取 {dir}…', { dir: state.selectedDir }) }}
        </div>
      </div>
    </Transition>
  </div>
</template>
