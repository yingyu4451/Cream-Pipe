<script setup>
import { ref, computed, onMounted } from 'vue'
import { ExternalLink } from '../icons.js'
import { refreshApiKeyState } from '../store.js'
import { t } from '../i18n/index.js'

/**
 * Steamworks Web API 卡片：本地密钥 / 服务器中转两个选项卡。
 * 本地模式保存 Publisher 密钥直连 Steam；中转模式只保存服务器地址和
 * 服务器下发的访问密钥，Steamworks 密钥由中转服务器保存。
 */
const apiKeyDraft = ref('')
const relayUrlDraft = ref('')
const relayKeyDraft = ref('')
const mode = ref('local')
const keyState = ref({
  mode: 'local',
  has: false,
  local: { has: false, tail: '' },
  relay: { has: false, ready: false, tail: '', url: '' }
})
const keyMsg = ref(null)
const testingKey = ref(false)

function applyState(st) {
  if (!st) return
  keyState.value = {
    ...keyState.value,
    ...st,
    local: { ...keyState.value.local, ...(st.local || {}) },
    relay: { ...keyState.value.relay, ...(st.relay || {}) }
  }
  if (st.mode === 'local' || st.mode === 'relay') mode.value = st.mode
  if (st.relay && typeof st.relay.url === 'string') relayUrlDraft.value = st.relay.url
  if (st.relay && !st.relay.has) relayKeyDraft.value = ''
}

async function loadKeyState() {
  const st = await window.api.steam.keyState()
  applyState(st)
  return st
}

onMounted(loadKeyState)

const activeHas = computed(() =>
  mode.value === 'relay' ? !!keyState.value.relay?.ready : !!keyState.value.local?.has
)
const activeTail = computed(() =>
  mode.value === 'relay' ? keyState.value.relay?.tail || '' : keyState.value.local?.tail || ''
)
const relayKeyPlaceholder = computed(() =>
  keyState.value.relay?.has ? t('已保存，留空则不修改') : t('服务器访问密钥')
)
const canOpenAdmin = computed(() => /^https?:\/\//i.test(relayUrlDraft.value.trim()))

function flashKey(text, tone = 'ok') {
  keyMsg.value = { text, tone }
  setTimeout(() => (keyMsg.value = null), 6000)
}

async function switchMode(next) {
  if (mode.value === next || testingKey.value) return
  mode.value = next
  keyMsg.value = null
  try {
    const st = await window.api.steam.setMode(next)
    if (st) applyState(st)
    await refreshApiKeyState()
  } catch (e) {
    flashKey(e?.message || String(e), 'bad')
  }
}

async function saveKey() {
  const res = await window.api.steam.setKey(apiKeyDraft.value.trim())
  if (!res.ok) return flashKey(res.error, 'bad')
  apiKeyDraft.value = ''
  applyState(await window.api.steam.keyState())
  await refreshApiKeyState()
  flashKey(t('密钥已用 DPAPI 加密保存'))
}

async function clearKey() {
  await window.api.steam.clearKey()
  applyState(await window.api.steam.keyState())
  await refreshApiKeyState()
  flashKey(t('已清除密钥'))
}

async function saveRelay() {
  const res = await window.api.steam.setRelay({
    url: relayUrlDraft.value.trim(),
    key: relayKeyDraft.value.trim()
  })
  if (!res?.ok) return flashKey(res?.error || '', 'bad')
  relayKeyDraft.value = ''
  applyState(res)
  await refreshApiKeyState()
  flashKey(t('服务器配置已保存'))
}

async function clearRelay() {
  const res = await window.api.steam.clearRelay()
  if (!res?.ok) return flashKey(res?.error || '', 'bad')
  relayKeyDraft.value = ''
  applyState(res)
  await refreshApiKeyState()
  flashKey(t('已清除服务器配置'))
}

async function testKey() {
  testingKey.value = true
  try {
    const res = await window.api.steam.testKey()
    await refreshApiKeyState()
    if (!res.ok) {
      const publisherRejected = (res.status === 401 || res.status === 403) && mode.value === 'local'
      flashKey(
        publisherRejected ? t('密钥无效或权限不够（需要 Publisher 级别）') : res.error,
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

function openServerAdmin() {
  const url = relayUrlDraft.value.trim()
  if (/^https?:\/\//i.test(url)) openExternal(url)
}
</script>

<template>
  <!-- Steamworks Web API -->
  <section class="card p-5" v-reveal="{ delay: 0.06 }">
    <div class="flex items-center gap-2 flex-wrap">
      <h2 class="font-semibold m-0">{{ t('Steamworks Web API 密钥') }}</h2>
      <span class="pill" :class="activeHas ? 'pill-idle' : ''">
        {{ activeHas ? t('已保存 ····{tail}', { tail: activeTail }) : t('未保存') }}
      </span>
    </div>

    <div class="mt-3 flex items-center gap-1.5 flex-wrap" role="tablist">
      <button
        type="button"
        role="tab"
        class="chip mode-tab"
        :class="mode === 'local' ? 'chip-on' : ''"
        :aria-selected="mode === 'local'"
        @click="switchMode('local')"
      >
        {{ t('本地密钥') }}
      </button>
      <button
        type="button"
        role="tab"
        class="chip mode-tab"
        :class="mode === 'relay' ? 'chip-on' : ''"
        :aria-selected="mode === 'relay'"
        @click="switchMode('relay')"
      >
        {{ t('服务器中转') }}
      </button>
    </div>

    <template v-if="mode === 'local'">
      <div class="mt-3 flex items-center gap-2 flex-wrap">
        <input
          v-model="apiKeyDraft"
          type="password"
          autocomplete="off"
          :placeholder="t('32 位十六进制 Publisher 密钥')"
          class="flex-1 min-w-[140px] h-9 px-3 rounded-input bg-surface border border-line text-body font-mono outline-none focus:border-accent/45 placeholder:text-faint"
        />
        <button class="btn btn-field no-drag shrink-0" :disabled="!apiKeyDraft.trim()" @click="saveKey">{{ t('加密保存') }}</button>
        <button class="btn btn-field no-drag shrink-0" :disabled="!keyState.local?.has" @click="clearKey">{{ t('清除') }}</button>
      </div>

      <div class="mt-2.5 flex items-center gap-2 flex-wrap">
        <button class="btn btn-field no-drag" :disabled="!keyState.local?.has || testingKey" @click="testKey">
          {{ testingKey ? t('测试中…') : t('测试密钥') }}
        </button>
        <button
          class="btn btn-field no-drag"
          @click="openExternal('https://partner.steamgames.com/apps/webapikeys')"
        >
          <ExternalLink :size="13" :stroke-width="1.9" />
          {{ t('获取密钥') }}
        </button>
      </div>
    </template>

    <template v-else>
      <div class="mt-3 flex flex-col gap-2.5">
        <label class="flex flex-col gap-1.5">
          <span class="text-label text-muted">{{ t('服务器地址') }}</span>
          <input
            v-model="relayUrlDraft"
            type="url"
            spellcheck="false"
            autocomplete="off"
            placeholder="https://example.com"
            class="w-full h-9 px-3 rounded-input bg-surface border border-line text-body font-mono outline-none focus:border-accent/45 placeholder:text-faint"
          />
        </label>

        <label class="flex flex-col gap-1.5">
          <span class="text-label text-muted">{{ t('服务器访问密钥') }}</span>
          <input
            v-model="relayKeyDraft"
            type="password"
            autocomplete="off"
            :placeholder="relayKeyPlaceholder"
            class="w-full h-9 px-3 rounded-input bg-surface border border-line text-body font-mono outline-none focus:border-accent/45 placeholder:text-faint"
          />
        </label>

        <div class="flex items-center gap-2 flex-wrap">
          <button class="btn btn-field no-drag shrink-0" @click="saveRelay">{{ t('保存') }}</button>
          <button
            class="btn btn-field no-drag shrink-0"
            :disabled="!keyState.relay?.has && !keyState.relay?.url"
            @click="clearRelay"
          >
            {{ t('清除') }}
          </button>
          <button class="btn btn-field no-drag shrink-0" :disabled="!activeHas || testingKey" @click="testKey">
            {{ testingKey ? t('测试中…') : t('测试连接') }}
          </button>
          <button class="btn btn-field no-drag shrink-0" :disabled="!canOpenAdmin" @click="openServerAdmin">
            <ExternalLink :size="13" :stroke-width="1.9" />
            {{ t('打开服务器管理页') }}
          </button>
        </div>
      </div>
    </template>

    <div v-if="keyMsg" class="mt-2.5 text-label" :class="keyMsg.tone === 'bad' ? 'text-danger' : 'text-accent'">
      {{ keyMsg.text }}
    </div>
  </section>
</template>
