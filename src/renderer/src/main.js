import { createApp } from 'vue'
import './style.css'
import { reveal, stagger } from './motion.js'
import { vTip } from './tooltip.js'

/**
 * 桌面版由 preload 注入 window.api；网页版没有 preload，
 * 先从 /api/info 取得服务端信息并装上 HTTP/SSE 传输层，再加载 App。
 * 必须动态 import App：store.js 在模块求值时就要读 window.api。
 */
async function start() {
  if (!window.api) {
    const { createWebApi } = await import('./web-api.js')
    window.api = await createWebApi()
  }
  const { default: App } = await import('./App.vue')
  const app = createApp(App)
  app.directive('reveal', reveal)
  app.directive('stagger', stagger)
  app.directive('tip', vTip)
  app.mount('#app')

  // 窗口标题两种语言都一样，直接写常量：主进程 createWindow 的 title 与这里保持一致，
  // 页面自己的 <title> 会盖掉主进程那个，所以两边都得是同一个字符串。
  document.title = 'Cream Pipe'
}

start().catch((e) => {
  console.error(e)
  document.body.textContent = 'Cream Pipe: ' + (e?.message || e)
})
