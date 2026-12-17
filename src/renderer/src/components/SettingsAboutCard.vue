<script setup>
import { computed, ref } from 'vue'
import { ExternalLink, BookOpen, SquareArrowOutUpRight, Users } from '../icons.js'
import {
  state,
  checkUpdateNow,
  downloadUpdateNow,
  installUpdateNow,
  cancelUpdateDownload,
  openReleases
} from '../store.js'
import { t } from '../i18n/index.js'
import SettingsDeveloperDialog from './SettingsDeveloperDialog.vue'

/**
 * 关于 & 更新卡片：版本号、检查更新、下载/安装进度、文档与仓库外链。
 * 从 SettingsView.vue 抽出来。
 */
const u = computed(() => state.update)
const developerOpen = ref(false)

const pct = computed(() => {
  const { got, total } = u.value
  if (!total) return 0
  return Math.min(100, Math.round((got / total) * 100))
})

function fmtSize(n) {
  const b = Number(n) || 0
  if (!b) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  let i = 0
  let v = b
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024
    i++
  }
  return `${v.toFixed(i === 0 ? 0 : 1)} ${units[i]}`
}

function fmtDate(iso) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function openExternal(url) {
  window.api.shell.openExternal(url)
}
</script>

<template>
  <!-- 关于 & 更新 -->
  <section class="card p-5" v-reveal="{ delay: 0.08 }">
    <div class="flex items-center gap-2.5 flex-wrap">
      <h2 class="font-semibold m-0">{{ t('关于') }}</h2>
      <span class="pill">{{ u.current ? `v${u.current}` : t('读取版本中…') }}</span>
      <span v-if="u.data?.hasUpdate" class="pill pill-warn">{{ t('有新版本 v{version}', { version: u.data.latest }) }}</span>
      <span v-else-if="u.checked && u.data" class="pill pill-ok">{{ t('已是最新') }}</span>
      <button
        class="ml-auto btn btn-sm px-2.5  no-drag"
        :disabled="u.busy || u.downloading || u.installing"
        @click="checkUpdateNow()"
      >
        {{ u.busy ? t('检查中…') : t('检查更新') }}
      </button>
    </div>

    <div v-if="u.error" class="mt-2.5 text-label text-amber">{{ u.error }}</div>

    <div
      v-if="u.data?.hasUpdate"
      class="mt-3 rounded-card border border-amber/30 bg-amber/6 p-3"
    >
      <div class="text-label text-muted">
        {{ t('新版本') }} <b>v{{ u.data.latest }}</b>{{ t('（当前 v{current}）', { current: u.current }) }}<template v-if="u.data.publishedAt">
          · {{ fmtDate(u.data.publishedAt) }}</template
        >
      </div>

      <pre
        v-if="u.data.notes"
        class="mt-2 mb-0 text-micro text-muted whitespace-pre-wrap max-h-[150px] overflow-y-auto scroll-thin font-sans"
        >{{ u.data.notes }}</pre
      >

      <div v-if="u.downloading" class="mt-2.5">
        <div class="h-1.5 rounded-full bg-surface-2 overflow-hidden">
          <div class="h-full bg-accent transition-[width] duration-150" :style="{ width: pct + '%' }" />
        </div>
        <div class="mt-1.5 text-micro text-faint num">
          <template v-if="u.viaIncremental && u.estimate && (!u.total || u.total <= u.estimate * 1.2)">
            {{ t('增量下载') }} · {{ fmtSize(u.got) }} / {{ fmtSize(u.total || u.estimate)
            }}<template v-if="u.fullSize">{{ t('（全量 {size}）', { size: fmtSize(u.fullSize) }) }}</template> · {{ pct }}%
          </template>
          <template v-else>
            {{ fmtSize(u.got) }} / {{ u.total ? fmtSize(u.total) : t('未知大小') }} · {{ pct }}%
          </template>
        </div>
      </div>

      <div class="mt-2.5 flex items-center gap-2 flex-wrap">
        <button
          v-if="!u.ready"
          class="btn btn-primary px-3  no-drag"
          :disabled="u.downloading || u.installing || !(u.data.asset || u.incremental)"
          v-tip="
            u.data.asset || u.incremental
              ? t('下载新版安装包；装在系统里的版本会走增量下载')
              : t('GitHub 这次没返回 release 的资产列表（刚发版时偶尔会这样）。过一会儿再点一次「检查更新」就有了，或者点「在 GitHub 上看」手动下载。')
          "
          @click="downloadUpdateNow()"
        >
          {{ u.downloading ? t('下载中…') : u.data.asset || u.incremental ? t('下载更新') : t('没读到安装包') }}
        </button>
        <button
          v-if="u.downloading"
          class="btn px-3  no-drag"
          @click="cancelUpdateDownload()"
        >
          {{ t('取消下载') }}
        </button>
        <button
          v-if="u.ready"
          class="btn btn-primary px-3  no-drag"
          :disabled="u.installing || state.running"
          @click="installUpdateNow()"
        >
          {{ u.installing ? t('正在安装…') : u.portable ? t('打开下载位置') : t('重启并安装') }}
        </button>
        <button class="btn px-3  no-drag" @click="openReleases()">
          <ExternalLink :size="13" :stroke-width="1.9" />
          {{ t('在 GitHub 上看') }}
        </button>
      </div>

      <div v-if="!u.ready && !u.data.asset && !u.incremental" class="mt-2 text-micro text-faint">
        {{ t('这次没读到 release 的安装包列表（刚发版时偶尔会这样）。过一会儿再点「检查更新」，或者点「在 GitHub 上看」手动下载。') }}
      </div>
      <div v-if="u.ready && u.portable" class="mt-2 text-micro text-faint">
        {{ t('便携版没有安装目录，也覆盖不了正在运行的自己。') }}
        {{ t('点「打开下载位置」，关掉工具，用新版替换掉你那个 exe 就行。') }}
      </div>
      <div v-else-if="u.ready" class="mt-2 text-micro text-faint">
        {{ u.viaIncremental && u.differential ? t('增量包已经下好了（只下了改动的部分）。') : t('安装包已经下好了。') }}
        {{ t('点「重启并安装」会关掉工具、起安装程序。') }}
      </div>
    </div>

    <div class="mt-3.5 flex gap-2 flex-wrap">
      <button class="btn no-drag" @click="openExternal('https://partner.steamgames.com/doc/sdk/uploading')">
        <BookOpen :size="13" :stroke-width="1.9" />
        {{ t('SteamPipe 文档') }}
      </button>
      <button class="btn no-drag" @click="openExternal('https://partner.steamgames.com/apps/builds')">
        <SquareArrowOutUpRight :size="13" :stroke-width="1.9" />
        {{ t('Steamworks 构建页') }}
      </button>
      <button class="btn no-drag" @click="openReleases()">
        <ExternalLink :size="13" :stroke-width="1.9" />
        {{ t('GitHub 仓库') }}
      </button>
      <button class="btn no-drag" @click="developerOpen = true">
        <Users :size="13" :stroke-width="1.9" />
        {{ t('开发者信息') }}
      </button>
    </div>
  </section>

  <SettingsDeveloperDialog :open="developerOpen" @close="developerOpen = false" />
</template>
