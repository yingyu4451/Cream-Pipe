<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { state, goSettings, updateBuildScripts } from '../store.js'
import { t, listSeparator } from '../i18n/index.js'

const upd = computed(() => state.update?.data || null)
const isWeb = window.api.isWeb === true

/** 构建脚本哪几个要同步：中文用「、」分隔，英文用逗号 */
const staleNames = computed(() =>
  [...(state.scriptUpdate?.missing || []), ...(state.scriptUpdate?.stale || [])].join(listSeparator())
)

/* ---- 自己画的窗口按钮 ----
 * 用 frame:false + 这套按钮，而不是系统的 titleBarOverlay：
 * 系统那三个的高度/配色/hover 都不归我们管，跟 44px 的顶栏对不齐。 */
const maximized = ref(false)
let off = null

onMounted(async () => {
  if (isWeb) return
  const r = await window.api.win.state().catch(() => null)
  if (r?.ok) maximized.value = !!r.maximized
  off = window.api.win.onMaximized((v) => (maximized.value = v))
})

onBeforeUnmount(() => {
  if (typeof off === 'function') off()
})

/* 窗口按钮：顶栏内容盒 44px（min-height 45 含 1px 下边框），按钮 44×44 正方。
 * 按钮必须跟着容器走（h-full），不能用固定 h —— 否则按钮高度会和容器差 1px，
 * 右边再出现长方形高亮。 */
const WBTN = 'h-full w-11 grid place-items-center bg-transparent border-0 cursor-pointer text-muted transition-colors'

/* 一定要在这里先把 window.api.win 取出来再用。
 * 模板里的 `window` 不是全局那个：Vue 编译 <script setup> 的模板时会把
 * window.api.win.maximize() 编成 _ctx.window.api.win.maximize()，而 _ctx 上没有
 * window，点下去就是 TypeError，还被 Vue 吞进 console —— 表现就是「按钮点了没反应」。 */
const win = window.api.win
</script>

<template>
  <header
    class="drag s-header shrink-0 flex items-center gap-3 pl-4"
  >
    <!-- 标记：和 scripts/make-icon.mjs 画的是同一个图形（Steam 蓝底 + 立方体 + 上传箭头）。
         这里用矢量重画而不是贴 build/icon.png —— 22px 下位图会糊。 -->
    <div class="flex items-center gap-2.5 no-drag">
      <svg viewBox="0 0 256 256" class="w-5 h-5 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="tb-logo-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#2f516e" />
            <stop offset="1" stop-color="#121a24" />
          </linearGradient>
        </defs>
        <rect width="256" height="256" rx="54" fill="url(#tb-logo-bg)" />
        <rect x="119" y="40" width="18" height="110" fill="#eaf6ff" />
        <polygon points="96,74 160,74 128,22" fill="#eaf6ff" />
        <polygon points="128,118 186,152 128,186 70,152" fill="#8fd4fa" />
        <polygon points="70,152 128,186 128,236 70,202" fill="#3f92c9" />
        <polygon points="186,152 128,186 128,236 186,202" fill="#245c8c" />
      </svg>
      <span class="s-brand whitespace-nowrap">Cream Pipe</span>
    </div>

    <div class="h-4 w-px bg-line" />

    <!-- SDK 路径完整显示：换行而不是省略号。顶栏高 44px 起、可自动长高 -->
    <div class="flex items-center gap-2 text-micro text-faint no-drag min-w-0">
      <span class="font-mono whitespace-normal break-all leading-[1.35]">{{ state.sdk?.sdkRoot || '—' }}</span>
    </div>

    <div class="ml-auto flex items-center gap-2 no-drag">
      <span v-if="isWeb" class="pill pill-idle">Web</span>
      <!-- 正在跑 -->
      <Transition
        enter-active-class="transition duration-200"
        enter-from-class="opacity-0 translate-x-1"
        leave-active-class="transition duration-150"
        leave-to-class="opacity-0"
      >
        <div
          v-if="state.running"
          class="flex items-center gap-2 h-6 px-2 rounded-tag bg-accent/10 border border-accent/28"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span class="text-label text-accent font-normal">
            {{ state.runKind === 'check' ? t('检查配置中') : state.runPreview ? t('预览中') : t('上传中') }}
          </span>
        </div>
      </Transition>

      <!-- SDK 里的构建脚本旧了/缺了/被改过：点一下同步成工具自带版本 -->
      <button
        v-if="state.scriptUpdate?.needsUpdate"
        class="pill pill-warn no-drag cursor-pointer border-0"
        v-tip="t('SDK 里的构建脚本和工具自带的版本不一致（{files}）。点这里同步成工具自带版本 —— 不更新的话，上传时「关掉某个 Depot」之类的开关可能不生效。', { files: staleNames })"
        :disabled="state.running"
        @click="updateBuildScripts()"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-amber" />
        {{ t('构建脚本需更新') }}
      </button>

      <!-- 有新版本就点一下，直接去设置页 -->
      <button
        v-if="upd?.hasUpdate && !isWeb"
        class="pill pill-warn no-drag cursor-pointer border-0"
        v-tip="t('有新版本，点开去设置里更新')"
        @click="goSettings()"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-amber" />
        {{ t('v{version} 可更新', { version: upd.latest }) }}
      </button>
    </div>

    <!-- 窗口按钮：和顶栏内容盒同高（44px），宽也 44px，hover 是正方形 -->
    <div v-if="!isWeb" class="self-stretch flex items-stretch no-drag">
      <button :class="WBTN" class="hover:bg-surface-3 hover:text-ink" v-tip="t('最小化')" @click="win.minimize()">
        <!-- 窗口控制保持 Windows 标准字形；Tabler 没有对应的窗口还原/关闭组合，这里内联最小 SVG。 -->
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
          <path d="M20 14H4v-4h16" />
        </svg>
      </button>
      <button
        :class="WBTN"
        class="hover:bg-surface-3 hover:text-ink"
        v-tip="maximized ? t('向下还原') : t('最大化')"
        @click="win.maximize()"
      >
          <svg v-if="maximized" viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">
            <path d="M4 8h4V4h12v12h-4v4H4zm12 0v6h2V6h-8v2zM6 12v6h8v-6z" />
          </svg>
          <svg v-else viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true">
            <path d="M4 4h16v16H4zm2 4v10h12V8z" />
          </svg>
      </button>
      <button
        :class="WBTN"
        class="hover:bg-close hover:text-white"
        v-tip="t('关闭')"
        @click="win.close()"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M13.46 12L19 17.54V19h-1.46L12 13.46L6.46 19H5v-1.46L10.54 12L5 6.46V5h1.46L12 10.54L17.54 5H19v1.46z" />
        </svg>
      </button>
    </div>
  </header>
</template>
