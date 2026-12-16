# 界面多语言（i18n）约定

Cream Pipe 支持 **17 种界面语言**，可在 设置 → 界面语言 里即时切换，默认「跟随系统」：

| 代码 | 语言 | 代码 | 语言 |
| --- | --- | --- | --- |
| `en` | English | `de` | Deutsch |
| `zh` | 简体中文（源语言） | `fr` | Français |
| `zh-TW` | 繁體中文 | `pl` | Polski |
| `ja` | 日本語 | `tr` | Türkçe |
| `ko` | 한국어 | `it` | Italiano |
| `ru` | Русский | `uk` | Українська |
| `es` | Español (Latinoamérica) | `th` | ไทย |
| `pt-BR` | Português (Brasil) | `vi` | Tiếng Việt |
|  |  | `id` | Bahasa Indonesia |

核心思路：**简体中文原文就是 key**。源码里保留中文，其他语言查各自词典；查不到先回退英文，再回退中文原文，不会出现空白。语言切换是响应式的，不需要刷新窗口；主进程（检查结果、上传状态、错误提示等）和渲染层共用同一套词典。

语言元数据（自称、`<html lang>`、Intl 标记、系统别名、复数写法）集中在 `src/shared/i18n/locales.js`。

## 怎么用

渲染层（`src/renderer/src/**`）：

```js
import { t, num, listSeparator } from '../i18n/index.js'   // components/ 下也是 ../i18n/index.js
```

```vue
<span>{{ t('上传中') }}</span>
<span :title="t('已上传 {n} 个文件', { n: 3 })"></span>
```

主进程（`src/main/*.js`，不含 i18n.js 自己）：

```js
import { t } from './i18n.js'
throw new Error(t('找不到 SteamSDK 目录：{path}', { path }))
```

- `t()` 读的是响应式的语言，切换语言后模板自己重画，**不需要**重新加载窗口。
- 主进程的 `t()` 在启动和保存设置时刷新，只用来生成「给界面看的文本」，不要用来做日志匹配或持久化 key。
- 语言切换由设置页的下拉框触发：`setLanguagePref()` 先换界面，再通过 `settings:save` 落盘，主进程收到后刷新自己的语言和窗口标题。

## 写法

| 需求 | 写法 |
| --- | --- |
| 普通文案 | `t('关闭')` |
| 插值 | `t('已上传（BuildID {id}）', { id: buildId })` |
| 复数 | 见下一节；键里带 `{n}` / `{count}` 时引擎自动按该语言 CLDR 规则选形 |
| 同句异译 | `t('关闭@@window')`、`t('关闭@@dialog')`（`@@` 后只用于区分 key，任何界面语言都会剥掉） |
| 数字千分位 | `num(value)` / `formatNumber(lang, value)`，跟随界面语言 |
| 列表分隔 | `listSeparator()`（中日用「、」，其他语言 `, `） |

**不要**写 ``t(`已上传 ${id}`)``——运行时拼出来的字符串查不到词典，检查器会报「动态拼接」。改成参数占位。

## 复数

键里含 `{n}` 或 `{count}` 时，按 `locales.js` 里该语言的 `plural` 类型写译文：

| 类型 | 语言 | 译文写法 |
| --- | --- | --- |
| `pipe` | en / es / pt-BR / fr / de / it | `'{n} file\|{n} files'` 两段式（单数段\|复数段）。不需要复数的句子直接写普通字符串 |
| `object` | ru / pl / uk | 必须写对象，包含 CLDR 全部类别 + `other`，如 `{ one: '{n} файл', few: '{n} файла', many: '{n} файлов', other: '{n} файла' }` |
| `none` | zh-TW / ja / ko / th / vi / id / tr | 数词后的名词不变化，直接写普通字符串；不要用 `\|` 或对象 |

- 圆括号里的数字等不需要单复数的，可写普通字符串（`object` 语言仍写对象，各形态可相同）。
- 每个复数形态都必须包含键里的全部占位符。
- 引擎按 CLDR `Intl.PluralRules` 选形：俄/乌 1、21… → `one`；2-4、22-24… → `few`；0、5-20、11-14… → `many`；波兰语 1 → `one`，2-4（除 12-14）→ `few`，其余 → `many`。
- 葡语（巴西）的 0 在 CLDR 里属于 `one`，但正确说法是复数（`0 arquivos`），引擎已特判。
- 带千分位的计数参数（如 `num()` 产生的 `1,234`）也能正确判断。
- 不是计数参数时，普通文案里的字面量 `|` 不会被拆开。

## 词典

- 英文在 `src/shared/i18n/en/`，按领域分 17 个文件；其余语言在 `src/shared/i18n/<code>/`，**文件名、key 集合与 en 同名文件逐一对齐**：

  `shell.js`、`workbench.js`、`workbench-panels.js`、`dialogs.js`、`dialogs-simple.js`、`settings.js`、`onboard.js`、`store.js`、`misc.js`、`main-core.js`、`main-sdk.js`、`main-tools.js`、`main-auth.js`、`main-misc.js`、`main-misc2.js`、`main-updater.js`、`builds.js`

- 每个文件 `export default { '中文 key': '译文' }`；键一律加引号。
- 同一条中文在多个领域文件里都出现时，每个文件都要写，且译文必须一致（`index.js` 合并时先加载的胜出并 `console.warn`，检查器会把不一致判错）。
- 新增文案：在代码里写 `t('中文原文')`，在 en 对应领域文件补英文，再把这条补进其他所有语言的同名文件；最后跑自检。
- 每种语言的 `index.js` 负责合并本目录的 17 个领域文件并导出默认词典；`src/shared/i18n/index.js` 静态引入全部词典，`DICTIONARIES` 就是界面可用的语言集合。
- 语言自称（`English`、`日本語`、`Русский` …）不随界面翻译，设置页下拉框直接显示 `LOCALES[].label`。

## 语言选择与系统匹配

- `settings.language` 存 `'auto'` 或规范语言代码（如 `zh-TW`、`pt-BR`）。
- `normalizePref()` 把旧设置、别名与系统标签收敛到规范值：`zh-CN` / `zh-Hans` / `zh-SG` → `zh`；`zh-TW` / `zh-HK` / `zh-MO` / `zh-Hant*` → `zh-TW`；`pt` / `pt-PT` → `pt-BR`；`es-*` → `es`；`en-GB` → `en`；`in` / `in-ID` → `id` 等。
- `resolveLang('auto', systemLocale)`：按系统语言匹配；同语种不同地区退到已有变体（如 `fr-CA` → `fr`）；完全不支持的语言（`nl`、`sv`、`ar` 等）回退英文；系统语言缺失时保持历史行为用中文。
- 设置页选择器用 `<select>` 列出「跟随系统」+ 17 种语言；`auto` 时标题旁显示 `跟随系统 → {当前语言自称}`。
- `<html lang>` 与 `Intl` 标记来自语言元数据（如 `es` → `es-419`、`zh-TW` → `zh-TW`）。

## 自检

```bash
node scripts/i18n-check.mjs                     # 源码迁移 + 全部语言
node scripts/i18n-check.mjs --lang ja --all     # 只看某语言的全部问题（写词典时用）
node scripts/i18n-check.mjs --lang en           # 只看英文
node scripts/i18n-check.mjs --dump src/renderer/src/components/TitleBar.vue
```

检查内容：

1. 源码里 `t()` 的 key 必须都在英文词典里；源码里除 `t()`/`problem()` 参数和注释外不该再有中文（行尾 `// i18n-ignore` 豁免整行）。
2. 每种语言的领域文件与 en 同名文件 key 完全一致；缺词条、多词条、缺文件、多文件都算错。
3. 译文格式：字符串或复数对象；占位符与 key 完全一致（每个形态都要有）；复数写法符合该语言（竖线两段 / 对象 / 不需要复数）。
4. 非 CJK 语言的译文里不能有中日韩汉字；日文/繁体中文里混入简体字、非 CJK 语言使用全角标点会提示。
5. 同语言内重复 key 的译文必须一致。

另有单元测试 `test/i18n.test.mjs`：语言清单、别名归一、系统语言匹配、各类复数取形、占位符与回退、数字/语言标记、各语言词典与英文 key 全量对齐。运行 `pnpm test`。

## 哪些中文**不要**翻

判断标准：这句话是「给人看的」，还是「给程序看的」。

- **给人看的** → 翻（界面文案、错误提示、toast、状态标签、title、placeholder）。
- **给程序看的** → 不翻，并加 `// i18n-ignore`：
  - 存进 `settings.json` 的值（`defaultBuildMode: 'preview'`、分支名、`depotMeta` 的 key、`appIdHistory` 的条目）；
  - 用作 Map/Set key 或参与 `===` 比较的身份字符串；
  - 用来匹配外部进程输出（steamcmd / build.ps1 的中文输出）的正则或子串。
- 主进程里**模块加载时**就求值的中文（模块顶部的常量表、`label:` 字段）别直接改成 `t()` —— 那时语言还没定。保留中文字段，在**返回给界面**的时候再 `t(item.label)`。
- 文件路径、日志原文、Steam 专有名词（AppID、Depot、SetLive、BuildID、vdf、steamcmd、ContentBuilder）保持原样。

## 待处理问题（problems）

`src/main/sdk.js` 的待处理问题不是字符串，而是 `{ key, params }`（`problem('中文模板', { … })`）：

- 显示：`problemLabel(p)`（跟着界面语言）。
- 身份：`problemId(p)`（永远中文渲染）—— `problemsIgnored` / `sessionIgnored` 的比较、`ignoreProblem(problemId(p))` 都用它，换语言不会让用户的忽略记录失效。

## 翻译风格

- 语气像原生 Steam 开发者工具：简短、直接、准确。按钮/标签 1–3 个词，句子保留完整操作指引。
- 术语统一：app / depot / build / branch / backend / manifest / content root / content folder / project folder / build script / Check config / Check files / Needs attention / suspicious files / Publish builds / Save protection / Clear achievements / Quick start / Workbench / Settings；其他语言使用各自对应的固定译法（见各语言词典）。
- 保留所有 `{占位符}`；标点换成本语言习惯（英文用 “ ” ’ — ...，俄语用 « » — …，法语用 « » 与不换行空格，中文/日文按各自全角标点）。
- 品牌名与专有名词不翻译：Cream Pipe、Steam、Steamworks、SteamPipe、steamcmd、Steam Guard、AppID、DepotID、BuildID、vdf、build.ps1、check.ps1、ContentBuilder、Web API、Publisher、GitHub、DPAPI、safeStorage。

## 长文案与布局（非中文语言）

英文、俄语、法语等用等宽拉丁字母，同样一句话通常比中文宽很多，翻译和组件要一起注意：

- **按钮用短译**：登录凭据卡片的「删除登录凭证」「登录 Steam」在非中文里用短版（`Delete credentials` / `Sign in`、`Anmeldedaten löschen` / `Anmelden` 等），API 密钥卡片的保存按钮也保持简短。不要再把这些按钮改回长句。
- **标签列不写死宽度**：`SettingsView` 的 SDK 检查列表、`AppHeader`、`DepotMatrix`、`EditDrawerAppSection`、`NewAppWizard` 平台表都用 `grid-cols-subgrid` + `max-content` 列，由最长译文决定列宽；不要改回 `w-28` / `w-22` 这类固定宽度。
- **成组的按钮不要被拆散**：`ConsoleLog` 工具栏、`HistoryView` 工具栏、`ActionBar` 右侧的「清空成就」用 `ml-auto` / 成组容器；放不下时整组换行并靠右，不会只剩一个按钮掉到下一行左侧。登录凭据卡片空间不够时才允许换行。
- **设置页双栏断点**是 `min-[1400px]`：再窄时每栏装不下一行按钮（登录、密钥），所以改成单栏。不要改回 `xl:`。
- 改完译文后，除了跑文案自检，最好在实际窗口里切到 `de` / `fr` / `ru` / `es` / `pl` / `vi` 看一眼设置页、工作台、编辑抽屉和新建 App 向导；至少要覆盖约 1400px 和 1120px 两个宽度。

## 新增一种语言

1. 在 `src/shared/i18n/locales.js` 加一条元数据（`code`、`label`、`htmlLang`、`intl`、`plural`、`cjk`、`aliases`），并在 `LANG_PREF` 自动生成后无需改别处。
2. 新建 `src/shared/i18n/<code>/`：从 en 复制 17 个领域文件并翻译，加同样结构的 `index.js`（合并 `MODULES` 并 `export default`）。
3. 在 `src/shared/i18n/index.js` 静态引入该目录的 `index.js`，加进 `DICTIONARIES`。
4. 运行 `node scripts/i18n-check.mjs --lang <code> --all`，把 `test/i18n.test.mjs` 里的语言种数断言改掉，跑 `pnpm test`。
5. 设置页语言列表由 `LOCALES` 自动生成；必要时更新 README 的语言说明。
