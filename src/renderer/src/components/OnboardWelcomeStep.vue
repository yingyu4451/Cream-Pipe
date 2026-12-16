<script setup>
import { t } from '../i18n/index.js'
</script>

<template>
  <!-- ── 0 欢迎 ── -->
  <div class="flex items-center gap-3.5 mb-3">
    <svg viewBox="0 0 256 256" class="w-11 h-11 shrink-0">
      <defs>
        <linearGradient id="ob-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2f516e" />
          <stop offset="1" stop-color="#121a24" />
        </linearGradient>
      </defs>
      <rect width="256" height="256" rx="54" fill="url(#ob-bg)" />
      <rect x="3" y="3" width="250" height="250" rx="51" fill="none" stroke="#66c0f4" stroke-opacity=".3" />
      <path d="M119 40h18v110h-18z" fill="#eaf6ff" />
      <path d="M96 74h64l-32-52z" fill="#eaf6ff" />
      <path d="M128 118 186 152 128 186 70 152z" fill="#8fd4fa" />
      <path d="M70 152 128 186v50L70 202z" fill="#3f92c9" />
      <path d="M186 152 128 186v50l58-34z" fill="#245c8c" />
    </svg>
    <div>
      <h2 class="text-title font-semibold m-0">Cream Pipe</h2>
      <p class="text-label text-muted mt-1 mb-0">
        {{ t('一份 SDK 管所有 App / Depot / 版本，不用给每个版本复制一份 SDK。') }}
      </p>
    </div>
  </div>

  <div class="card-flat p-4 flex flex-col gap-2.5 mt-4">
    <div class="flex gap-2.5 text-body">
      <span class="text-accent shrink-0">①</span>
      <span class="text-muted"
        >{{ t('告诉它你的') }} <span class="text-ink">{{ t('SteamSDK 在哪') }}</span>{{ t('，它就能读到你配好的 App 和 Depot') }}</span
      >
    </div>
    <div class="flex gap-2.5 text-body">
      <span class="text-accent shrink-0">②</span>
      <span class="text-muted"
        >{{ t('填一次') }} <span class="text-ink">{{ t('Steam 账号') }}</span>{{ t('，之后检查配置、空跑、正式上传都在界面里点') }}</span
      >
    </div>
    <div class="flex gap-2.5 text-body">
      <span class="text-accent shrink-0">③</span>
      <span class="text-muted"
        >{{ t('一个 App 一个项目文件夹，下面按平台挂 Depot ——') }} <span class="text-ink">{{ t('一次构建全平台一起传') }}</span></span
      >
    </div>
  </div>
</template>
