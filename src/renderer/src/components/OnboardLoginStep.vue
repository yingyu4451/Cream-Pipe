<script setup>
import { computed } from 'vue'
import { Check, LoaderCircle, TriangleAlert } from '../icons.js'
import { t } from '../i18n/index.js'

/**
 * 新手引导第 2 步：Steam 账号。
 * 登录检测状态机在 useOnboardFlow.js（父组件持有），这里只按传入的状态渲染，
 * 账号 / 密码草稿直接写回 state.onboard；Steam Guard 验证码通过 v-model 回传。
 */
const props = defineProps({
  o: { type: Object, required: true },
  machineLogin: { type: Object, default: null },
  machineChecking: { type: Boolean, default: false },
  alreadyIn: { type: Boolean, default: false },
  rowShow: { type: Boolean, default: false },
  rowTone: { type: String, default: '' },
  rowText: { type: String, default: '' },
  mobileWaiting: { type: Boolean, default: false },
  needGuard: { type: Boolean, default: false },
  guardCode: { type: String, default: '' }
})
const emit = defineEmits(['update:guardCode', 'next'])

const guardCode = computed({
  get: () => props.guardCode,
  set: (v) => emit('update:guardCode', v)
})
</script>

<template>
  <!-- ── 2 Steam 账号 ── -->
  <h2 class="text-title font-semibold m-0">{{ t('登录 Steam 账号') }}</h2>

  <!-- 一进来就查到已经登录过：直接给结论，不用再填一遍 -->
  <div
    v-if="alreadyIn"
    class="mt-3.5 rounded-card border border-success/30 bg-success/[0.07] px-3.5 py-3"
  >
    <div class="flex items-center gap-2 flex-wrap">
      <Check :size="15" class="shrink-0 text-success" />
      <span class="text-body font-semibold text-success">{{ t('已完成登录') }}</span>
      <span
        v-if="machineLogin?.steamcmd?.account"
        class="font-mono text-label text-muted"
      >
        {{ machineLogin.steamcmd.account }}
      </span>
    </div>
    <p class="mt-1.5 mb-0 text-label text-muted leading-relaxed">
      {{ t('steamcmd 里存着这个账号的登录令牌，构建不用再输密码。直接点「完成」就行。') }}
    </p>
  </div>

  <!-- 没登录过（或者用户要换账号）：才让人填 -->
  <template v-else>
  <p class="text-label text-muted mt-1.5 mb-0 leading-relaxed">
    <template v-if="machineChecking">{{ t('正在看这台机器登录过没有…') }}</template>
    <template v-else>
      {{ t('steamcmd 要用它上传构建，也用来读你后台配好的 Depot 列表。') }}
      <span class="text-ink">{{ t('不需要 Steamworks 管理员。') }}</span>
    </template>
  </p>

  <div class="mt-3.5 flex flex-col gap-3">
    <label class="flex flex-col gap-1.5">
      <span class="text-label text-muted">{{ t('账号名（不是邮箱）') }}</span>
      <input
        :value="o.account"
        :placeholder="t('例如 my_steam_login')"
        class="h-9 px-3 rounded-input bg-surface border border-line text-body outline-none focus:border-accent/50 placeholder:text-faint"
        @input="o.account = $event.target.value"
      />
    </label>
    <label class="flex flex-col gap-1.5">
      <span class="text-label text-muted">{{ t('密码') }}</span>
      <input
        :value="o.password"
        type="password"
        :placeholder="t('留空就先不存')"
        class="h-9 px-3 rounded-input bg-surface border border-line text-body outline-none focus:border-accent/50 placeholder:text-faint"
        @input="o.password = $event.target.value"
      />
    </label>
  </div>

  <p class="text-micro text-faint mt-2.5 mb-0 leading-relaxed">
    {{ t('密码用 Windows DPAPI 加密后存在本机，只有当前 Windows 用户能解 —— 不进命令行参数、不写进任何日志。不存也行，每次构建会问你要。') }}
  </p>

  <!-- 点「完成」之后才出现 —— 没查过就不替用户下结论。
       登录与否由主进程读 steamcmd 的 config.vdf 判断，不用用户自己打勾 -->
  <div
    v-if="rowShow"
    class="mt-3.5 rounded-card border px-3 py-2.5 flex items-start gap-2"
    :class="{
      'border-accent/34 bg-accent/7': rowTone === 'busy',
      'border-success/30 bg-success/[0.07]': rowTone === 'ok',
      'border-amber/28 bg-amber/6': rowTone === 'bad'
    }"
  >
    <LoaderCircle
      v-if="rowTone === 'busy'"
      :size="14"
      class="shrink-0 mt-0.5 text-accent drop-spin"
    />
    <Check v-else-if="rowTone === 'ok'" :size="14" class="shrink-0 mt-0.5 text-success" />
    <TriangleAlert v-else :size="14" class="shrink-0 mt-0.5 text-warn" />
    <span
      class="text-label leading-relaxed"
      :class="{
        'text-accent': rowTone === 'busy',
        'text-success': rowTone === 'ok',
        'text-warn': rowTone === 'bad'
      }"
    >
      {{ rowText }}
    </span>
  </div>

  <!-- 手机令牌：steamcmd 停在那儿等你点确认，什么都别输，去手机上点 -->
  <div
    v-if="mobileWaiting"
    class="mt-2.5 rounded-card border border-accent/34 bg-accent/7 px-3 py-2.5"
  >
    <div class="text-body text-accent font-semibold mb-1.5">
      {{ t('Steam 正在等你手机上点确认') }}
    </div>
    <ol class="m-0 pl-4 text-label text-muted leading-relaxed">
      <li>{{ t('拿出手机，打开') }} <strong class="text-ink">Steam App</strong></li>
      <li>
        {{ t('点右下角的') }}<strong class="text-ink">{{ t('盾牌图标') }}</strong>{{ t('，里面有一条「确认登录」') }}
      </li>
      <li>
        {{ t('点它。这边会自己继续，') }}<strong class="text-ink">{{ t('不用在这个窗口里做任何操作') }}</strong>
      </li>
    </ol>
  </div>

  <!-- 缺验证码时才出现。steamcmd 一次登录只要一个码，
       所以失败后清空，逼用户去拿新的那个 -->
  <div v-if="needGuard" class="mt-2.5">
    <label class="flex flex-col gap-1.5">
      <span class="text-label text-muted">{{ t('Steam Guard 验证码') }}</span>
      <input
        v-model="guardCode"
        :placeholder="t('例如 K4F2B')"
        autocomplete="one-time-code"
        class="h-9 px-3 rounded-input bg-surface border border-line text-body tracking-[0.18em] num outline-none focus:border-accent/45 placeholder:text-faint placeholder:tracking-normal"
        @keyup.enter="$emit('next')"
      />
    </label>
    <p class="mt-1.5 mb-0 text-micro text-faint leading-relaxed">
      {{ t('在手机 Steam App 的「Steam 令牌」页，或者 Steam 发来的邮件里。填好点下面的「完成」。') }}
    </p>
  </div>
  </template>
</template>
