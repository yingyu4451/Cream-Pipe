<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { Minus, Square, Copy, X } from '@lucide/vue'
import { state, goSettings, updateBuildScripts } from '../store.js'
import { t, listSeparator } from '../i18n/index.js'

const upd = computed(() => state.update?.data || null)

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
    <!-- 标记：和 scripts/make-icon.mjs 的 Cream Pipe 图标一致：
         深蓝圆角底 + 奶油色弯管（带法兰和开口）+ 三颗上升蒸汽。这里用矢量重画，22px 下不发糊。 -->
    <div class="flex items-center gap-2.5 no-drag">
      <svg viewBox="0 0 256 256" class="w-5 h-5 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="tb-logo-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#223b51" />
            <stop offset="1" stop-color="#0d1722" />
          </linearGradient>
          <linearGradient id="tb-logo-cream" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#fff5df" />
            <stop offset="0.55" stop-color="#e8c992" />
            <stop offset="1" stop-color="#cfa56c" />
          </linearGradient>
        </defs>
        <rect width="256" height="256" rx="54" fill="url(#tb-logo-bg)" />
        <path
          d="M 96 200 L 96 150 A 44 44 0 0 1 140 106 L 184 106"
          fill="none"
          stroke="url(#tb-logo-cream)"
          stroke-width="60"
          stroke-linecap="round"
        />
        <path d="M 79 160 L 79 194" stroke="#fff9ec" stroke-width="8" stroke-linecap="round" opacity="0.42" />
        <path d="M 144 89 L 164 89" stroke="#fff9ec" stroke-width="8" stroke-linecap="round" opacity="0.42" />
        <path d="M 84 150 A 56 56 0 0 1 140 94" fill="none" stroke="#fff9ec" stroke-width="7" stroke-linecap="round" opacity="0.38" />
        <rect x="54" y="191" width="84" height="18" rx="6" fill="#e5c58f" />
        <rect x="168" y="68" width="16" height="76" rx="6" fill="#dfbd87" />
        <ellipse cx="196" cy="106" rx="18" ry="31" fill="#d8b680" />
        <ellipse cx="197" cy="106" rx="10" ry="22" fill="#0f1c28" />
        <circle cx="203" cy="64" r="12" fill="#fbefd9" />
        <circle cx="217" cy="43" r="8" fill="#fbefd9" opacity="0.84" />
        <circle cx="227" cy="25" r="5" fill="#fbefd9" opacity="0.62" />
      </svg>
      <span class="s-brand whitespace-nowrap">Cream Pipe</span>
    </div>

    <div class="h-4 w-px bg-line" />

    <!-- SDK 路径完整显示：换行而不是省略号。顶栏高 44px 起、可自动长高 -->
    <div class="flex items-center gap-2 text-micro text-faint no-drag min-w-0">
      <span class="font-mono whitespace-normal break-all leading-[1.35]">{{ state.sdk?.sdkRoot || '—' }}</span>
    </div>

    <div class="ml-auto flex items-center gap-2 no-drag">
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
        :title="t('SDK 里的构建脚本和工具自带的版本不一致（{files}）。点这里同步成工具自带版本 —— 不更新的话，上传时「关掉某个 Depot」之类的开关可能不生效。', { files: staleNames })"
        :disabled="state.running"
        @click="updateBuildScripts()"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-amber" />
        {{ t('构建脚本需更新') }}
      </button>

      <!-- 有新版本就点一下，直接去设置页 -->
      <button
        v-if="upd?.hasUpdate"
        class="pill pill-warn no-drag cursor-pointer border-0"
        :title="t('有新版本，点开去设置里更新')"
        @click="goSettings()"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-amber" />
        {{ t('v{version} 可更新', { version: upd.latest }) }}
      </button>
    </div>

    <!-- 窗口按钮：和顶栏内容盒同高（44px），宽也 44px，hover 是正方形 -->
    <div class="self-stretch flex items-stretch no-drag">
      <button :class="WBTN" class="hover:bg-surface-3 hover:text-ink" :title="t('最小化')" @click="win.minimize()">
        <Minus :size="15" />
      </button>
      <button
        :class="WBTN"
        class="hover:bg-surface-3 hover:text-ink"
        :title="maximized ? t('向下还原') : t('最大化')"
        @click="win.maximize()"
      >
        <Copy v-if="maximized" :size="13" />
        <Square v-else :size="12" />
      </button>
      <button
        :class="WBTN"
        class="hover:bg-close hover:text-white"
        :title="t('关闭')"
        @click="win.close()"
      >
        <X :size="16" />
      </button>
    </div>
  </header>
</template>
