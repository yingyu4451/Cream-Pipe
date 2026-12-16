<script setup>
import { ref, onMounted } from 'vue'
import { ExternalLink } from '../icons.js'
import { refreshApiKeyState } from '../store.js'
import { t } from '../i18n/index.js'

/**
 * Steamworks Web API 密钥卡片：保存 / 清除 / 测试。
 * 从 SettingsView.vue 抽出来，自带密钥输入草稿、提示消息与测试状态。
 */
const apiKeyDraft = ref('')
const keyState = ref({ has: false, tail: '' })
const keyMsg = ref(null)
const testingKey = ref(false)

onMounted(async () => {
  keyState.value = await window.api.steam.keyState()
})

function flashKey(text, tone = 'ok') {
  keyMsg.value = { text, tone }
  setTimeout(() => (keyMsg.value = null), 6000)
}

async function saveKey() {
  const res = await window.api.steam.setKey(apiKeyDraft.value.trim())
  if (!res.ok) return flashKey(res.error, 'bad')
  apiKeyDraft.value = ''
  keyState.value = await window.api.steam.keyState()
  await refreshApiKeyState()
  flashKey(t('密钥已用 DPAPI 加密保存'))
}

async function clearKey() {
  await window.api.steam.clearKey()
  keyState.value = { has: false, tail: '' }
  await refreshApiKeyState()
  flashKey(t('已清除密钥'))
}

async function testKey() {
  testingKey.value = true
  try {
    const res = await window.api.steam.testKey()
    await refreshApiKeyState()
    if (!res.ok) {
      flashKey(
        res.status === 401 || res.status === 403
          ? t('密钥无效或权限不够（需要 Publisher 级别）')
          : res.error,
        'bad'
      )
      return
    }
    flashKey(t('密钥可用，能看到 {n} 个 App', { n: res.count }))
  } finally {
    testingKey.value = false
  }
}

function openExternal(url) {
  window.api.shell.openExternal(url)
}
</script>

<template>
  <!-- Steamworks Web API -->
  <section class="card p-5" v-reveal="{ delay: 0.06 }">
    <div class="flex items-center gap-2 flex-wrap">
      <h2 class="font-semibold m-0">{{ t('Steamworks Web API 密钥') }}</h2>
      <span class="pill" :class="keyState.has ? 'pill-idle' : ''">
        {{ keyState.has ? t('已保存 ····{tail}', { tail: keyState.tail }) : t('未保存') }}
      </span>
    </div>

    <div class="mt-3 flex gap-2 flex-wrap">
      <input
        v-model="apiKeyDraft"
        type="password"
        :placeholder="t('32 位十六进制 Publisher 密钥')"
        class="flex-1 min-w-[140px] h-9 px-3 rounded-input bg-surface border border-line text-body font-mono outline-none focus:border-accent/45 placeholder:text-faint"
      />
      <button class="btn btn-sm no-drag shrink-0" :disabled="!apiKeyDraft.trim()" @click="saveKey">{{ t('加密保存') }}</button>
      <button class="btn btn-sm no-drag shrink-0" :disabled="!keyState.has" @click="clearKey">{{ t('清除') }}</button>
    </div>

    <div class="mt-2.5 flex items-center gap-2 flex-wrap">
      <button class="btn btn-sm no-drag" :disabled="!keyState.has || testingKey" @click="testKey">
        {{ testingKey ? t('测试中…') : t('测试密钥') }}
      </button>
      <button
        class="btn btn-sm no-drag"
        @click="openExternal('https://partner.steamgames.com/apps/webapikeys')"
      >
        <ExternalLink :size="13" :stroke-width="1.9" />
        {{ t('获取密钥') }}
      </button>
      <span v-if="keyMsg" class="text-label" :class="keyMsg.tone === 'bad' ? 'text-danger' : 'text-accent'">
        {{ keyMsg.text }}
      </span>
    </div>
  </section>
</template>
