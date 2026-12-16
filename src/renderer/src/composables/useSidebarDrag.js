import { ref, computed } from 'vue'
import {
  state,
  selectApp,
  setAppOrder,
  setFolderOrder,
  toggleFolder,
  assignAppFolder
} from '../store.js'

/**
 * 侧栏 Apps / 文件夹的拖动排序与归类。
 *
 * 从 Sidebar.vue 抽出来：卡片拖动（实时让位 + 跟随指针浮层 + 拖到文件夹上归类）、
 * 文件夹标题行拖动排序、点击与拖动的 350ms 防误触都在这里。
 * 列表 DOM 的查询仍然基于 Sidebar 传进来的 listEl。
 *
 * @param {{ listEl: import('vue').Ref<HTMLElement|null>, apps: import('vue').ComputedRef<Array<object>> }} ctx
 */
export function useSidebarDrag({ listEl, apps }) {
  // ---- Apps 文件夹 + 拖动排序：拖动中实时换位（FLIP）+ 跟随指针的浮层，拖到文件夹上即归类 ----
  const drag = ref({
    active: false,
    dir: '',
    fromFolder: '',
    dropFolder: null, // null = 不在文件夹上；'' = 未分类；其它 = 文件夹 id
    pointerId: -1,
    startX: 0,
    startY: 0,
    ghostX: 0,
    ghostY: 0,
    w: 0,
    h: 0,
    grabX: 0,
    grabY: 0,
    preview: []
  })
  let lastDragEndAt = 0

  const appMap = computed(() => new Map(apps.value.map((a) => [a.dirName, a])))
  const dragApp = computed(() => (drag.value.active ? appMap.value.get(drag.value.dir) || null : null))

  function folderOf(app) {
    const id = state.folderMap?.[app.dirName]
    return id && state.folders.some((f) => f.id === id) ? id : ''
  }

  /** 某个容器当前应显示的 App（拖动中的容器用 preview 顺序，实现实时让位） */
  function containerApps(folderId) {
    const base = apps.value.filter((a) => folderOf(a) === folderId)
    const d = drag.value
    if (d.active && d.fromFolder === folderId && d.preview.length) {
      const map = new Map(base.map((a) => [a.dirName, a]))
      const arr = d.preview.map((x) => map.get(x)).filter(Boolean)
      if (arr.length === base.length) return arr
    }
    return base
  }

  // ---- 文件夹拖动排序：拖标题行上下移动，实时让位，松手存 settings.folders 顺序 ----
  const folderDrag = ref({
    active: false,
    id: '',
    startY: 0,
    ghostTop: 0,
    ghostLeft: 0,
    ghostW: 0,
    grabY: 0,
    preview: []
  })
  let lastFolderDragEndAt = 0

  /** 拖动中按 preview 顺序显示文件夹；没拖动时就是 settings.folders 的顺序 */
  const orderedFolders = computed(() => {
    const d = folderDrag.value
    if (!d.active || !d.preview.length) return state.folders
    const map = new Map(state.folders.map((f) => [f.id, f]))
    const arr = d.preview.map((id) => map.get(id)).filter(Boolean)
    return arr.length === state.folders.length ? arr : state.folders
  })

  const folderGroups = computed(() =>
    orderedFolders.value.map((f) => ({ folder: f, items: containerApps(f.id) }))
  )
  const looseApps = computed(() => containerApps(''))
  const hasFolders = computed(() => state.folders.length > 0)

  const dragFolder = computed(() =>
    folderDrag.value.active
      ? state.folders.find((f) => f.id === folderDrag.value.id) || null
      : null
  )

  function folderBoxes() {
    return listEl.value ? [...listEl.value.querySelectorAll('[data-folder-box]')] : []
  }

  /** 指针落在第几个槽位前（按每个文件夹框的中线判断，返回插入下标） */
  function folderInsertionAt(clientY, excludeId) {
    const boxes = folderBoxes().filter((el) => el.dataset.folderBox !== excludeId)
    for (let i = 0; i < boxes.length; i++) {
      const r = boxes[i].getBoundingClientRect()
      if (clientY < r.top + r.height / 2) return i
    }
    return boxes.length
  }

  function onFolderPointerDown(e, folder) {
    if (e.button !== 0) return
    // 「调色 / 重命名 / 删除」按钮和重命名输入框不触发拖动
    if (e.target?.closest?.('button, input, [data-color-toggle]')) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pointerId = e.pointerId
    folderDrag.value = {
      active: false,
      id: folder.id,
      startY: e.clientY,
      ghostTop: rect.top,
      ghostLeft: rect.left,
      ghostW: rect.width,
      grabY: e.clientY - rect.top,
      preview: state.folders.map((f) => f.id)
    }
    const move = (ev) => {
      if (ev.pointerId !== pointerId) return
      const d = folderDrag.value
      if (!d.active) {
        if (Math.abs(ev.clientY - d.startY) < 4) return
        d.active = true
        d.preview = state.folders.map((f) => f.id)
      }
      d.ghostTop = ev.clientY - d.grabY
      const cur = d.preview.indexOf(d.id)
      // folderInsertionAt() 是在「不含被拖文件夹」的列表里算的插入位，所以直接就是最终下标，
      // 不能再按「含自己」的列表做 cur<target 的减一修正（否则最顶上的文件夹拖不下去）。
      let target = folderInsertionAt(ev.clientY, d.id)
      target = Math.max(0, Math.min(target, d.preview.length - 1))
      if (target !== cur) {
        const next = d.preview.filter((x) => x !== d.id)
        next.splice(target, 0, d.id)
        d.preview = next
      }
      ev.preventDefault()
    }
    const up = (ev) => {
      if (ev.pointerId !== pointerId) return
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      const d = folderDrag.value
      if (d.active) {
        lastFolderDragEndAt = Date.now()
        setFolderOrder(d.preview)
      }
      folderDrag.value = {
        active: false,
        id: '',
        startY: 0,
        ghostTop: 0,
        ghostLeft: 0,
        ghostW: 0,
        grabY: 0,
        preview: []
      }
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  function onFolderClick(id) {
    // 刚拖完的那一下 click 不要当成折叠/展开
    if (Date.now() - lastFolderDragEndAt < 350) return
    toggleFolder(id)
  }

  /** 拖动文件夹时所有文件夹都临时按「收起」渲染（列表更短、落点更清楚），松手后全部恢复原状态 */
  function folderLooksCollapsed(f) {
    if (!f) return false
    return !!f.collapsed || folderDrag.value.active
  }

  /** 渲染清单：文件夹（含子卡片）+ 未分类小标题 + 未分类卡片，交给 TransitionGroup 做 FLIP */
  const rows = computed(() => {
    const out = []
    for (const g of folderGroups.value) {
      out.push({ type: 'folder', key: 'f:' + g.folder.id, folder: g.folder, items: g.items })
    }
    // 没有未分类 App 时不占一行；拖动中仍显示，好让「拖出来」有落点
    if (hasFolders.value && (looseApps.value.length > 0 || drag.value.active)) {
      out.push({ type: 'loose-head', key: 'loose-head' })
    }
    for (const a of looseApps.value) out.push({ type: 'app', key: a.dirName, app: a })
    return out
  })

  function cardEls() {
    return listEl.value ? [...listEl.value.querySelectorAll('[data-dir]')] : []
  }
  function folderEls() {
    return listEl.value ? [...listEl.value.querySelectorAll('[data-folder-head]')] : []
  }

  /** 指针是否落在某个文件夹头上 */
  function folderAt(clientY) {
    for (const el of folderEls()) {
      const r = el.getBoundingClientRect()
      if (clientY >= r.top - 3 && clientY <= r.bottom + 3) return el.dataset.folderHead
    }
    return null
  }

  /** 在指定容器的卡片里算插入槽位（offsetTop 不受 FLIP transform 影响） */
  function insertionIn(folderId, clientY) {
    const list = listEl.value
    const base = list ? list.getBoundingClientRect().top - list.scrollTop : 0
    const cards = cardEls().filter((el) => (el.dataset.folder || '') === folderId)
    for (let i = 0; i < cards.length; i++) {
      const el = cards[i]
      if (clientY < base + el.offsetTop + el.offsetHeight / 2) return i
    }
    return cards.length
  }

  /** 指针落在哪个文件夹容器的矩形里（含空白区，卡片之间也能判定） */
  function folderBoxAt(clientY) {
    const list = listEl.value
    if (!list) return null
    for (const el of list.querySelectorAll('[data-folder-box]')) {
      const r = el.getBoundingClientRect()
      if (clientY >= r.top && clientY <= r.bottom) return el.dataset.folderBox
    }
    return null
  }

  /** 指针落在哪张卡上（返回它属于哪个容器、以及该容器里的插入槽位） */
  function containerAt(clientY) {
    for (const el of cardEls()) {
      const r = el.getBoundingClientRect()
      if (clientY >= r.top - 2 && clientY <= r.bottom + 2) {
        const folderId = el.dataset.folder || ''
        return { folderId, index: insertionIn(folderId, clientY) }
      }
    }
    // 卡片之间的空隙：算在所在文件夹容器里，槽位按 Y 推算
    const box = folderBoxAt(clientY)
    if (box !== null && box !== undefined) return { folderId: box, index: insertionIn(box, clientY) }
    return null
  }

  function onCardPointerDown(e, app) {
    if (e.button !== 0) return
    // 事件经 AppCard 透传，currentTarget 可能为空；退回按坐标找卡片根元素
    const rootEl = e.currentTarget?.getBoundingClientRect
      ? e.currentTarget
      : e.target?.closest?.('[data-dir]')
    if (!rootEl) return
    const rect = rootEl.getBoundingClientRect()
    const fromFolder = folderOf(app)
    drag.value = {
      active: false,
      dir: app.dirName,
      fromFolder,
      dropFolder: null,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      ghostX: rect.left,
      ghostY: rect.top,
      w: rect.width,
      h: rect.height,
      grabX: e.clientX - rect.left,
      grabY: e.clientY - rect.top,
      preview: []
    }
    const move = (ev) => {
      if (ev.pointerId !== drag.value.pointerId) return
      const d = drag.value
      if (!d.active) {
        if (Math.abs(ev.clientY - d.startY) < 4 && Math.abs(ev.clientX - d.startX) < 4) return
        d.active = true
        d.preview = apps.value.filter((a) => folderOf(a) === fromFolder).map((a) => a.dirName)
      }
      d.ghostX = ev.clientX - d.grabX
      d.ghostY = ev.clientY - d.grabY

      const overFolder = folderAt(ev.clientY)
      if (overFolder !== null) {
        // 指到文件夹头上才算「要放进去」；同容器时不提示
        d.dropFolder = overFolder === fromFolder ? null : overFolder
        if (overFolder !== fromFolder) d.preview = []
        ev.preventDefault()
        return
      }

      const hit = containerAt(ev.clientY)
      const container = hit ? hit.folderId : ''
      d.dropFolder = container === fromFolder ? null : container
      if (container === fromFolder) {
        const cur = d.preview.indexOf(d.dir)
        let target = hit ? hit.index : d.preview.length
        if (cur < target) target -= 1
        target = Math.max(0, Math.min(target, d.preview.length - 1))
        if (target !== cur) {
          const next = d.preview.filter((x) => x !== d.dir)
          next.splice(target, 0, d.dir)
          d.preview = next
        }
      } else {
        d.preview = []
      }
      ev.preventDefault()
    }
    const up = (ev) => {
      if (ev.pointerId !== drag.value.pointerId) return
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      const d = drag.value
      if (d.active) {
        lastDragEndAt = Date.now()
        const overHeader = folderAt(ev.clientY)
        const target = overHeader !== null ? overHeader : d.dropFolder
        if (target !== null && target !== d.fromFolder) {
          assignAppFolder(d.dir, target || null)
        } else if (d.preview.length) {
          // 同一容器内改顺序：按「文件夹顺序 + 未分类」重组全局顺序
          const next = []
          for (const f of state.folders) {
            const list =
              f.id === d.fromFolder
                ? d.preview
                : apps.value.filter((a) => folderOf(a) === f.id).map((a) => a.dirName)
            next.push(...list)
          }
          const loose =
            d.fromFolder === ''
              ? d.preview
              : apps.value.filter((a) => folderOf(a) === '').map((a) => a.dirName)
          next.push(...loose)
          if (next.join('|') !== apps.value.map((a) => a.dirName).join('|')) setAppOrder(next)
        }
      }
      drag.value = {
        active: false,
        dir: '',
        fromFolder: '',
        dropFolder: null,
        pointerId: -1,
        startX: 0,
        startY: 0,
        ghostX: 0,
        ghostY: 0,
        w: 0,
        h: 0,
        grabX: 0,
        grabY: 0,
        preview: []
      }
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  function onCardClick(app) {
    // 刚拖动完的那一下 click 不要当成「切换 App」
    if (Date.now() - lastDragEndAt < 350) return
    selectApp(app.dirName)
  }

  return {
    drag,
    folderDrag,
    dragApp,
    dragFolder,
    rows,
    looseApps,
    folderLooksCollapsed,
    onFolderPointerDown,
    onFolderClick,
    onCardPointerDown,
    onCardClick
  }
}
