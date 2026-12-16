<script setup>
import { ref } from 'vue'
import {
  webFolderPicker,
  browseWebFolder,
  upWebFolder,
  refreshWebFolder,
  confirmWebFolderPick,
  cancelWebFolderPick
} from '../stores/webFolderPicker.js'
import { useDialogA11y } from '../composables/useDialogA11y.js'
import { Folder, FolderOpen, X, LoaderCircle } from '../icons.js'
import { t } from '../i18n/index.js'

const el = ref(null)
useDialogA11y(el, cancelWebFolderPick, { isOpen: () => webFolderPicker.open })
</script>

<template>
  <Transition name="overlay">
    <div v-if="webFolderPicker.open" class="fixed inset-0 z-[70] grid place-items-center p-6">
      <div class="absolute inset-0 bg-black/35" @click="cancelWebFolderPick" />

      <div
        ref="el"
        role="dialog"
        aria-modal="true"
        aria-labelledby="web-folder-title"
        class="relative card s-modal w-full max-w-[680px] max-h-[86vh] flex flex-col overflow-hidden"
      >
        <header class="px-5 h-14 border-b border-line flex items-center gap-2.5 shrink-0">
          <FolderOpen :size="18" :stroke-width="1.9" class="text-accent shrink-0" />
          <h2 id="web-folder-title" class="text-title font-semibold m-0">
            {{ t('选择服务器上的文件夹') }}
          </h2>
          <button
            class="ml-auto w-7 h-7 grid place-items-center rounded-input text-faint hover:text-ink hover:bg-surface-2 transition-colors bg-transparent border-0 cursor-pointer"
            :aria-label="t('取消')"
            @click="cancelWebFolderPick"
          >
            <X :size="16" :stroke-width="2" />
          </button>
        </header>

        <div class="px-5 py-3 border-b border-line flex flex-col gap-2 shrink-0">
          <div class="flex items-center gap-2">
            <button
              class="btn btn-sm shrink-0"
              :disabled="!webFolderPicker.parent || webFolderPicker.loading"
              @click="upWebFolder"
            >
              {{ t('上一级') }}
            </button>
            <div
              class="flex-1 min-w-0 h-9 px-3 rounded-input bg-surface border border-line text-label font-mono text-muted flex items-center"
              v-tip="webFolderPicker.current"
            >
              <span class="min-w-0 truncate">{{ webFolderPicker.current || '—' }}</span>
            </div>
          </div>

          <div v-if="webFolderPicker.roots.length" class="flex items-center gap-1.5 flex-wrap">
            <button
              v-for="root in webFolderPicker.roots"
              :key="root.path"
              class="chip"
              :class="webFolderPicker.current === root.path ? 'chip-on' : ''"
              :disabled="webFolderPicker.loading"
              @click="browseWebFolder(root.path)"
            >
              {{ root.label || root.path }}
            </button>
          </div>

          <div
            v-if="webFolderPicker.error"
            class="rounded-card border border-danger/24 bg-danger/6 px-3 py-2 text-label text-danger flex items-center gap-2 flex-wrap"
          >
            <span class="min-w-0 break-all">{{ webFolderPicker.error }}</span>
            <button class="btn btn-sm shrink-0 ml-auto" :disabled="webFolderPicker.loading" @click="refreshWebFolder">
              {{ t('重试') }}
            </button>
          </div>
        </div>

        <div class="flex-1 min-h-0 overflow-y-auto scroll-thin p-2">
          <div
            v-if="webFolderPicker.loading"
            class="px-3 py-5 flex items-center gap-2 text-label text-faint"
          >
            <LoaderCircle :size="15" :stroke-width="2" class="animate-spin shrink-0" />
            {{ t('读取中…') }}
          </div>
          <template v-else>
            <button
              v-for="dir in webFolderPicker.entries"
              :key="dir.path"
              class="w-full flex items-center gap-2 px-3 py-2 rounded-card border-0 bg-transparent text-left text-body text-muted hover:bg-surface-2 hover:text-ink cursor-pointer"
              :title="dir.path"
              @click="browseWebFolder(dir.path)"
            >
              <Folder :size="16" :stroke-width="1.8" class="text-cta-cyan shrink-0" />
              <span class="min-w-0 truncate">{{ dir.name }}</span>
            </button>
            <div
              v-if="!webFolderPicker.entries.length && !webFolderPicker.error"
              class="px-3 py-5 text-label text-faint text-center"
            >
              {{ t('没有子文件夹') }}
            </div>
          </template>
        </div>

        <footer class="px-5 py-3.5 border-t border-line flex items-center gap-2 shrink-0">
          <button class="btn" @click="cancelWebFolderPick">{{ t('取消') }}</button>
          <div class="flex-1" />
          <button
            class="btn btn-primary"
            :disabled="!webFolderPicker.current || webFolderPicker.loading"
            @click="confirmWebFolderPick"
          >
            {{ t('选择当前文件夹') }}
          </button>
        </footer>
      </div>
    </div>
  </Transition>
</template>
