import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { state, setFolderColor, setFolderAlpha, folderAlphaOf } from '../store.js'

/**
 * 侧栏文件夹调色弹窗的状态与自绘 HSV 拾色器。
 *
 * 从 Sidebar.vue 抽出来：弹窗内容渲染在 SidebarFolderColorPop.vue，
 * 这里只管「哪个文件夹的弹窗开着、弹在哪、拖动拾色器时怎么回写文件夹颜色」。
 */
export function useSidebarFolderColor() {
  /** 文件夹主色：没设置时用主题蓝 */
  function folderColor(f) {
    return f?.color || 'var(--color-accent)'
  }
  function folderColorHex(f) {
    const c = f?.color || ''
    return /^#[0-9a-f]{6}$/i.test(c) ? c : '#66c0f4'
  }

  const colorPopoverFolder = ref('')
  const colorPopoverPos = ref({ top: 0, left: 0 })
  const pickHsv = ref({ h: 0.56, s: 0.58, v: 0.96 })
  const pickAlpha = ref(0.4)
  const pickTarget = ref('')
  const pickColor = computed(() => hsvToHex(pickHsv.value.h, pickHsv.value.s, pickHsv.value.v))
  const pickHueColor = computed(() => `hsl(${Math.round(pickHsv.value.h * 360)}, 100%, 50%)`)

  function clamp01(n) {
    return Math.min(1, Math.max(0, n))
  }
  function hexToRgb(hex) {
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex || '')
    if (!m) return { r: 102, g: 192, b: 244 }
    return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) }
  }
  function rgbToHsv(r, g, b) {
    r /= 255
    g /= 255
    b /= 255
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    const d = max - min
    let h = 0
    if (d) {
      if (max === r) h = ((g - b) / d) % 6
      else if (max === g) h = (b - r) / d + 2
      else h = (r - g) / d + 4
      h /= 6
      if (h < 0) h += 1
    }
    return { h, s: max === 0 ? 0 : d / max, v: max }
  }
  function hsvToHex(h, s, v) {
    const f = (n) => {
      const k = (n + h * 6) % 6
      const c = v - v * s * Math.max(0, Math.min(k, 4 - k, 1))
      return Math.round(c * 255).toString(16).padStart(2, '0')
    }
    return '#' + f(5) + f(3) + f(1)
  }
  function hexToHsv(hex) {
    const { r, g, b } = hexToRgb(hex)
    return rgbToHsv(r, g, b)
  }
  function syncPick(f) {
    const { h, s, v } = hexToHsv(folderColorHex(f))
    pickHsv.value = { h, s, v }
    pickAlpha.value = folderAlphaOf(f)
    pickTarget.value = f.id
  }
  function applyPick() {
    if (!pickTarget.value) return
    setFolderColor(pickTarget.value, pickColor.value)
    setFolderAlpha(pickTarget.value, pickAlpha.value)
  }

  /** 拾色面板（饱和度/明度）变化：由弹窗组件算出 s/v 后回传 */
  function onPickSv({ s, v }) {
    pickHsv.value = { ...pickHsv.value, s, v }
    applyPick()
  }
  /** 色相滑杆：值为 0–360 度 */
  function onPickHue(h) {
    pickHsv.value = { ...pickHsv.value, h }
    applyPick()
  }
  /** 透明度滑杆：值为 0–1 */
  function onPickAlpha(a) {
    pickAlpha.value = a
    applyPick()
  }

  function toggleColorPopover(id, event) {
    if (colorPopoverFolder.value === id) {
      closeColorPopover()
      return
    }
    const r = event && event.currentTarget ? event.currentTarget.getBoundingClientRect() : null
    if (r) {
      const width = 236
      const height = 224
      const gap = 10
      let left = r.right + gap
      if (left + width > window.innerWidth - 8) left = r.left - width - gap
      left = Math.min(Math.max(8, left), window.innerWidth - width - 8)
      const top = Math.min(Math.max(8, r.top - 12), window.innerHeight - height - 8)
      colorPopoverPos.value = { top, left }
    }
    const target = state.folders.find((f) => f.id === id)
    if (target) syncPick(target)
    colorPopoverFolder.value = id
  }
  function closeColorPopover() {
    colorPopoverFolder.value = ''
  }
  function onColorPopoverPointerDown(e) {
    if (!colorPopoverFolder.value) return
    const t = e.target
    if (t && t.closest && (t.closest('.folder-color-pop') || t.closest('[data-color-toggle]'))) return
    closeColorPopover()
  }
  function onColorPopoverKey(e) {
    if (e.key === 'Escape') closeColorPopover()
  }
  onMounted(() => {
    window.addEventListener('pointerdown', onColorPopoverPointerDown, true)
    window.addEventListener('keydown', onColorPopoverKey)
  })
  onBeforeUnmount(() => {
    window.removeEventListener('pointerdown', onColorPopoverPointerDown, true)
    window.removeEventListener('keydown', onColorPopoverKey)
  })
  function resetFolderLook(id) {
    setFolderColor(id, '')
    setFolderAlpha(id, 0.4)
    colorPopoverFolder.value = ''
  }

  return {
    colorPopoverFolder,
    colorPopoverPos,
    pickHsv,
    pickAlpha,
    pickColor,
    pickHueColor,
    folderColor,
    toggleColorPopover,
    closeColorPopover,
    onPickSv,
    onPickHue,
    onPickAlpha,
    resetFolderLook
  }
}
