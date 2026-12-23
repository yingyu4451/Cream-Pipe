import { createApp } from 'vue'
import './style.css'
import { reveal, stagger, autoHeight } from './motion.js'
import { vTip } from './tooltip.js'

/**
 * preload 在加载页面时注入 window.api；App 在拿到它之后才动态加载，
 * 因为 store.js 在模块求值时就会读取 window.api。
 */
async function start() {
  if (!window.api) throw new Error('window.api is missing')
  const { default: App } = await import('./App.vue')
  const app = createApp(App)
  app.directive('reveal', reveal)
  app.directive('stagger', stagger)
  app.directive('auto-height', autoHeight)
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
