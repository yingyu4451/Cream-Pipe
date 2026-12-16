/**
 * 图标统一入口：组件继续按语义名引用，底层全部由 Iconify 渲染。
 * 实际使用的 Iconify 图标 ID 集中在 icons.json；离线数据由 scripts/update-icons.mjs 生成。
 */
import { defineComponent, h } from 'vue'
import { Icon, addCollection } from '@iconify/vue'
import iconMap from './icons.json'
import { iconCollections } from './icon-data.js'

for (const collection of iconCollections) addCollection(collection)

/**
 * 生成与旧图标组件兼容的包装组件：保留 size / stroke-width 的调用写法。
 * stroke-width 只是兼容旧模板；Iconify 图标使用各自图标集设计的笔画。
 */
function createIcon(componentName, icon) {
  return defineComponent({
    name: `Icon_${componentName}`,
    inheritAttrs: false,
    props: {
      size: { type: [Number, String], default: 24 },
      strokeWidth: { type: [Number, String], default: undefined }
    },
    setup(props, { attrs }) {
      return () =>
        h(Icon, {
          ...attrs,
          icon,
          width: props.size,
          height: props.size
        })
    }
  })
}

const icons = Object.fromEntries(
  Object.entries(iconMap).map(([name, icon]) => [name, createIcon(name, icon)])
)

export const {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CloudOff,
  BackendDepot,
  CloudUpload,
  Download,
  ExternalLink,
  Eye,
  File,
  FileCheck,
  FileClock,
  FileCog,
  FileSearch,
  Folder,
  FolderClosed,
  FolderOpen,
  FolderPlus,
  GitBranch,
  GripVertical,
  History,
  KeyRemove,
  LayoutDashboard,
  LoaderCircle,
  Lock,
  Minus,
  MousePointerClick,
  OpenInApp,
  Package,
  PackageSearch,
  Palette,
  Pencil,
  Plus,
  RefreshCw,
  Rocket,
  Settings,
  ShieldAlert,
  ShieldOff,
  SquareArrowOutUpRight,
  Terminal,
  Trash2,
  TriangleAlert,
  Trophy,
  TrophyOff,
  Upload,
  WindowClose,
  WindowMaximize,
  WindowMinimize,
  WindowRestore,
  Wrench,
  X
} = icons
