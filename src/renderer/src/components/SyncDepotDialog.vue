<script setup>
import { computed, ref } from 'vue'
import { X, LoaderCircle, PackageSearch, RefreshCw, TriangleAlert } from '../icons.js'
import {
  state,
  verifyAgainstSteam,
  clearVerify,
  toggleSyncPick,
  syncPickAll,
  syncAddSelected,
  goSettings,
  openDepotSlide
} from '../store.js'
import { useDialogA11y } from '../composables/useDialogA11y.js'
import { useBackdropDismiss } from '../composables/useBackdropDismiss.js'
import EmptyState from './EmptyState.vue'
import { t } from '../i18n/index.js'
import { fmtSize } from '../format.js'

const el = ref(null)
const open = computed(
  () => state.verifyOpen && (state.verify.busy || !!state.verify.error || !!state.verify.data)
)
const vd = computed(() => state.verify.data || null)
const viaLabel = computed(() =>
  state.verify.via === 'steamcmd' ? t('steamcmd + 已保存的 Steam 账号') : 'Steamworks Web API'
)

/** 后台那个 App 下的 Depot（按 DepotID 排序） */
const steamDepots = computed(() =>
  [...(vd.value?.steamDepots || [])].sort((a, b) => Number(a.depotId || 0) - Number(b.depotId || 0))
)
const localIds = computed(() => new Set((state.detail?.depots || []).map((d) => String(d.id))))
const pickCount = computed(() => Object.keys(state.syncPicks).length)

function close() {
  clearVerify()
}

function openSettings() {
  close()
  goSettings()
}

function addUnknownDepot() {
  close()
  openDepotSlide()
}

useDialogA11y(el, close, { isOpen: () => open.value })
const { onBackdropClick } = useBackdropDismiss(close, { isOpen: () => open.value })
</script>

<template>
  <Teleport to="body">
    <Transition name="overlay">
      <div v-if="open" class="fixed inset-0 z-[60] grid place-items-center p-6 no-drag">
        <div class="absolute inset-0 bg-black/25" @click="onBackdropClick" />

        <div
          ref="el"
          v-auto-height
          role="dialog"
          aria-modal="true"
          aria-labelledby="sync-depot-title"
          class="relative card s-modal w-full max-w-[720px] max-h-[84vh] overflow-hidden flex flex-col"
        >
          <header class="px-5 pt-4 pb-3 border-b border-line flex items-start gap-3 shrink-0">
            <RefreshCw
              :size="18"
              :stroke-width="1.9"
              class="text-accent shrink-0 mt-0.5"
              :class="state.verify.busy ? 'animate-spin' : ''"
            />
            <div class="min-w-0 flex-1">
              <h2 id="sync-depot-title" class="text-title font-semibold m-0">{{ t('同步 Depot') }}</h2>
            </div>
            <button
              class="w-7 h-7 grid place-items-center rounded-btn text-faint hover:text-ink hover:bg-surface-3 transition-colors bg-transparent border-0 cursor-pointer shrink-0"
              :aria-label="t('关闭')"
              @click="close"
            >
              <X :size="16" :stroke-width="2" />
            </button>
          </header>

          <div class="p-5 flex flex-col gap-3 overflow-y-auto scroll-thin">
            <!-- 读取失败 -->
            <template v-if="state.verify.error">
              <div class="flex items-start gap-2.5 rounded-card border border-amber/30 bg-amber/6 px-3.5 py-3">
                <TriangleAlert :size="16" class="text-amber shrink-0 mt-0.5" />
                <div class="min-w-0 flex-1">
                  <div class="text-label font-semibold text-amber">{{ t('同步失败') }}</div>
                  <div class="mt-1 text-label text-muted leading-relaxed break-all">{{ state.verify.error }}</div>
                </div>
              </div>
              <div v-if="state.verify.needsKey" class="flex items-center gap-2 flex-wrap">
                <button class="btn btn-primary no-drag" @click="verifyAgainstSteam(null, 'steamcmd')">
                  {{ t('改用 steamcmd') }}
                </button>
              </div>
              <div v-else-if="state.verify.needsPassword" class="flex items-center gap-2 flex-wrap">
                <button class="btn btn-primary no-drag" @click="openSettings">
                  {{ t('去设置里填账号密码') }}
                </button>
              </div>
            </template>

            <!-- 读取中 -->
            <template v-else-if="state.verify.busy">
              <div class="flex items-center gap-2.5 text-label text-muted py-1.5">
                <LoaderCircle :size="16" class="text-accent animate-spin shrink-0" />
                <span>{{ t('正在读取后台 Depot…（走 steamcmd 时要 10–30 秒）') }}</span>
              </div>
            </template>

            <template v-else-if="vd">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="pill pill-idle">{{ viaLabel }}</span>
                <span class="text-micro text-faint">{{ t('后台 {n} 个 Depot', { n: steamDepots.length }) }}</span>
                <span v-if="vd.platformsPending" class="text-micro text-faint">{{ t('部分 Depot 的平台还在识别…') }}</span>
                <span v-else-if="vd.platformsError" class="text-micro text-amber" v-tip="vd.platformsError">
                  {{ t('有 Depot 的平台没认出来') }}
                </span>
              </div>

              <!-- 后台 Depot，勾选要加进来的 -->
              <div v-if="steamDepots.length" class="rounded-card border border-line overflow-hidden">
                <div class="flex items-center gap-2 px-3.5 py-2.5 border-b border-line-soft">
                  <span class="text-micro text-faint">{{ t('勾选要加进本地的') }}</span>
                  <button class="btn btn-sm px-2 no-drag" @click="syncPickAll(true)">{{ t('全选') }}</button>
                  <button class="btn btn-sm px-2 no-drag" @click="syncPickAll(false)">{{ t('全不选') }}</button>
                </div>

                <div class="divide-y divide-line-soft">
                  <div
                    v-for="d in steamDepots"
                    :key="d.depotId"
                    class="flex items-center gap-3 px-3.5 py-2.5 min-w-0"
                  >
                    <input
                      type="checkbox"
                      class="accent-accent w-3.5 h-3.5 shrink-0"
                      :checked="!!state.syncPicks[String(d.depotId)]"
                      :disabled="localIds.has(String(d.depotId)) || !d.platform"
                      @change="toggleSyncPick(d.depotId)"
                    />
                    <span class="text-label text-muted shrink-0 w-24 truncate">
                      {{ d.platformLabel || t('平台未知') }}
                    </span>
                    <span class="font-mono num text-label text-ink shrink-0">{{ d.depotId }}</span>
                    <span class="text-micro text-faint num shrink-0">{{ fmtSize(d.size) }}</span>
                    <span v-if="localIds.has(String(d.depotId))" class="ml-auto text-micro text-accent shrink-0">
                      {{ t('本地已有') }}
                    </span>
                    <button
                      v-else-if="!d.platform"
                      class="ml-auto btn btn-sm px-2 no-drag"
                      @click="addUnknownDepot"
                    >
                      {{ t('手动加') }}
                    </button>
                  </div>
                </div>
              </div>

              <EmptyState
                v-else
                compact
                :icon="PackageSearch"
                :title="t('后台还没有 Depot')"
                :hint="t('这个 App 在 Steamworks 后台一个 Depot 都没有，先在后台建一个再回来同步。')"
              />

              <div v-if="steamDepots.length" class="flex items-center gap-2 flex-wrap">
                <button
                  class="btn btn-primary btn-sm px-3 no-drag"
                  :disabled="!pickCount || state.syncAdding"
                  @click="syncAddSelected"
                >
                  {{ state.syncAdding ? t('添加中…') : t('添加选中的 {n} 个', { n: pickCount }) }}
                </button>
              </div>
            </template>
          </div>

          <footer class="px-5 py-3 border-t border-line flex items-center gap-2 shrink-0">
            <div class="flex-1" />
            <button class="btn" @click="close">{{ t('关闭') }}</button>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
