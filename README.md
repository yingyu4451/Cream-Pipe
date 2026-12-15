# Cream Pipe

把 SteamSDK 自带那套老旧的 `steamcmd` / SteamPipe 上传流程，做成一款更现代、更顺手的桌面工具。

Cream Pipe 是一个面向 Steam 开发者的 Windows / Linux / macOS 桌面应用：一份 SteamSDK 管理所有 App 和 Depot，在图形界面里完成配置、检查、预览、上传和上线。

[English](README.en.md)

## 下载

- [最新版本](https://github.com/yingyu4451/Cream-Pipe/releases/latest)
- Windows 安装版：`Cream-Pipe-x.y.z-setup.exe`，支持自动更新，默认安装到 `D:\Cream Pipe`
- Windows 便携版：`Cream-Pipe-x.y.z-portable.exe`，解压即用，更新时手动替换
- Linux x64：`Cream-Pipe-x.y.z-linux-x86_64.AppImage` 和 `Cream-Pipe-x.y.z-linux-amd64.deb`
- macOS：`Cream-Pipe-x.y.z-mac-x64.dmg` / `Cream-Pipe-x.y.z-mac-arm64.dmg`（另有对应 zip）
- macOS 包目前未签名、未公证，首次打开请在 Finder 里右键 → 打开；Linux AppImage 需要先 `chmod +x`
- 从旧版 SteamSDK Tool 升级：首次以打包版启动时，会把 `%APPDATA%\steamsdk-tool` 里的设置、账号、密钥和 Depot 平台缓存迁移到 `%APPDATA%\cream-pipe`；旧目录保留作备份

## 它解决什么问题

用 SteamPipe 上传构建，官方给的是 `steamcmd` 和一堆 `.vdf` 文件。Cream Pipe 把这些收进一个界面：

- 一个项目有 Demo / Playtest / 正式版时，不用给每个 App 复制一份 SDK；
- Windows、macOS、Linux 等平台分别用不同的 Depot，一次构建统一上传；
- 不用反复查后台 DepotID、翻构建日志或手改 VDF；
- 上传前能检查配置、分析真正会上传的文件；
- 上传后可以在界面里查看生成版本、设为上线或回滚。

## 主要功能

### 多 App、多 Depot

- 一个 SteamSDK 管理所有本地 App；侧栏支持文件夹分类、拖动排序和颜色标记；
- 新建 App：填名称、AppID、选择平台，工具自动生成 `app_*.vdf` 和 `depot_*.vdf`；
- 一个 App 一个项目文件夹，下面按平台分 Depot；
- AppID 支持读取后台已知 App 和搜索；**本地已有的 App 会置底且不可点击**，避免重复绑定。

### 项目文件夹

- 新建 App 时默认在 `项目文件夹默认创建位置\<App 名>\<平台>` 生成内容目录；
- 默认位置留空，由你在 **设置 → 项目文件夹默认创建位置** 选择（例如 `D:\SteamBuilds`）；未设置时新建 App 需要手动选择各平台的内容目录；
- 在每个 Depot 的「内容目录」里也可以单独指定路径；
- 路径和脚本都能点开资源管理器定位。

### 拖拽导入游戏内容

把**游戏文件夹或 `.zip` 压缩包**拖进窗口：

1. 自动识别平台、文件数量、体积、可疑文件；
2. 选择目标 Depot，或直接新建一个 Depot；
3. 内容复制进 `项目文件夹\<平台>` 目录，并在复制前清空该目录中的旧文件；
4. 只支持 `.zip`；`.7z` / `.rar` 需要先手动解压。

### 检查与上传

- **检查配置**：检查 VDF、Depot 引用、路径、AppID 冲突和配置完整性；
- **检查文件**：检查非法文件名、长路径、大小写冲突、符号链接、空目录、`.DS_Store`、可疑调试文件等；
- **预览上传**：完整试跑构建流程，不上传、不发布，用来确认配置和排除规则；
- **正式上传**：二次点击确认后真正上传；支持中止、实时日志和按 App 分开的构建历史；
- 设置页可安装/修复工具自带的 `build.ps1` / `check.ps1`，它们随工具放进 SDK 的 `tools\ContentBuilder`，命令行也能直接复用。

### 分支与生成版本上线

- 分支面板用于选择 vdf 的 `SetLive` 分支；界面中文统一称为「分支」，**不会提供 `default` 分支**（Steam 的 `SetLive` 不接受 `default`）；
- 「不设分支」表示只生成构建，不自动发布到分支；
- **生成版本上线**面板可读取后台生成版本，并执行设为上线 / 回滚；
  - 读取生成版本和设为上线需要 Publisher 级别的 Steamworks Web API 密钥；
  - 已发布 App 的 `default` 分支上线需要在 Steam 手机 App 确认。

### VDF 与凭据

- 写回 VDF 走的是**行级替换**，保留你手写的注释和原有排版；
- Steam 密码和 Web API 密钥都用 Windows DPAPI 加密保存在本机，只有当前 Windows 用户能解密；
- 不需要 Steamworks 管理员权限；后台 Depot 列表在未配置 Web API 密钥时会尝试走 steamcmd 读取。

### 其他

- 本地内容服务器：用 SDK 自带的 `ContentServer` 做不上传的本地测试；
- 清空成就：让本机 Steam 客户端重置当前账号在该 App 下的成就与统计；
- 中文 / English 界面，可跟随系统并即时切换；
- 更新检查与增量更新；
- 所有打开外部浏览器的按钮都带图标。

## 快速开始

1. 下载并运行 `Cream-Pipe-x.y.z-setup.exe`（或使用便携版）；
2. 首次运行的引导会帮你确认 **SteamSDK 路径** 和 **Steam 账号**，可以跳过；
3. 点侧栏右上角的 **＋** 新建 App：填写名称和 AppID，选择平台并确认内容目录；默认项目文件夹位置可在设置里改；
4. 把游戏文件夹或 `.zip` 拖进窗口导入 Depot，或在「新建 Depot」里手动创建；
5. 依次执行 **检查配置** → **检查文件** → **预览上传**，确认没问题后再 **正式上传**；
6. 需要上线或回滚时，在设置里填写 Web API 密钥，然后打开 **生成版本上线**。

## 设置项

| 项 | 说明 |
|---|---|
| SDK 路径 | 包含 `tools\ContentBuilder` 的目录，例如 `D:\SteamSDK`；首次使用需自行选择 |
| 项目文件夹默认创建位置 | 新建 App 时项目文件夹的父目录；默认留空，需要你自行选择 |
| Steam 账号 / 密码 | 用于 steamcmd 登录；账号名不是邮箱，密码可选并加密保存 |
| Steamworks Web API 密钥 | Publisher 级别，用于读取后台生成版本和上线/回滚；加密保存在本机 |
| 界面语言 | 中文 / English / 跟随系统 |
| 界面缩放 | 80%–150% |
| 本地内容服务器 | 使用 SDK 的 `ContentServer` 做本地测试；默认端口可在设置里调整 |

## 常见问题

**检查配置 / 检查文件失败？**
先确认设置里的 SDK 路径指向包含 `tools\ContentBuilder` 的目录；`builder\steamcmd.exe` 不存在时先运行一次 steamcmd 让它自更新。设置页会标出缺少的文件。

**`build.ps1` / `check.ps1` 显示红色？**
这两个脚本是工具自带的（官方 SDK 里没有），随安装包提供。工具启动、切换 SDK 路径或执行检查/上传前会自动安装缺失的脚本；如果目录不可写，可在设置页点「安装/修复脚本」。

**为什么没有 `default` 分支？**
Steam 的 `SetLive` 不接受 `default`；需要把已发布 App 上线到默认分支时，用「生成版本上线」面板选择 `public`/`default` 并由 Steam 手机 App 确认。

**拖入压缩包没反应？**
目前只支持 `.zip`；`.7z` 和 `.rar` 请先手动解压成文件夹再拖入。

**待处理里提示 Depot 不在项目文件夹里？**
说明该 Depot 的 `contentroot` 指向了项目文件夹以外。如果是故意的，可在待处理里忽略；否则在 Depot 编辑里修改内容目录，或使用「各 Depot 按项目文件夹重排」。

## 已知限制

- 提供 Windows x64、Linux x64（AppImage / deb）和 macOS x64 / arm64（dmg / zip）；macOS 包未签名未公证；
- 清空成就目前只支持 Windows（依赖 Windows 的 Steam 窗口自动化）；
- Linux / macOS 的自动更新不覆盖自身，会下载对应安装包并打开下载位置，需要手动替换/安装；
- `SetLive` 不能设为 `default`；
- `FileExclusion` 不会排除空目录；
- 拖拽导入只支持 `.zip`；
- 后台 Depot 的删除、重命名等管理操作仍需要去 Steamworks 网页完成；
- 部分后台操作依赖 Steamworks Web API 密钥，已发布 App 的 `default` 上线需要在 Steam 手机 App 确认。

## 技术栈与开发

Vue 3 + Electron + Tailwind CSS v4 + GSAP，图标使用 [Lucide](https://lucide.dev)，构建用 electron-vite，打包用 electron-builder。

```powershell
pnpm install
pnpm dev             # 开发
pnpm build           # 构建到 out/
pnpm build:unpacked  # 生成 release/win-unpacked/Cream Pipe.exe
pnpm dist            # 安装版 + 便携版
pnpm dist:portable   # 仅便携版
pnpm dist:win        # Windows（安装版 + 便携版）
pnpm dist:mac        # macOS（dmg + zip，x64 + arm64）
pnpm dist:linux      # Linux（AppImage + deb）
```

国内网络可设置：

```powershell
$env:ELECTRON_MIRROR='https://npmmirror.com/mirrors/electron/'
$env:ELECTRON_BUILDER_BINARIES_MIRROR='https://npmmirror.com/mirrors/electron-builder-binaries/'
```

主进程代码在 `src/main/`：

| 文件 | 作用 |
|---|---|
| `index.js` | 主进程入口与 IPC |
| `vdf.js` / `vdf-edit.js` | VDF 读取、行级写回与模板生成 |
| `sdk.js` | App / Depot 增删改查、扫描、路径与问题检查 |
| `steamapi.js` | Steamworks Web API |
| `steamcmdinfo.js` | steamcmd `+app_info_print` 解析 |
| `preflight.js` | 上传前文件检查 |
| `dropzone.js` | 文件夹 / zip 拖放导入 |
| `runner.js` | PowerShell / steamcmd 进程输出流 |
| `scripts.js` | 随包 `build.ps1` / `check.ps1` 的安装与检查 |
| `store.js` | 设置与凭据持久化 |
| `updater.js` | GitHub Releases 更新检查与增量更新 |

### 发布版本

1. 修改 `package.json` 的 `version`；
2. 在 `docs/release-notes/release-notes-<version>.md` 写上完整 Release Notes（工作流会优先使用它，没有才自动生成）；
3. 提交并推送 `main`，创建并推送 `vX.Y.Z` 标签；GitHub Actions 会在 Windows / Linux / macOS 三个平台构建全部产物并自动创建/更新 Release。

### Linux / macOS 脚本

Windows 版的 `build.ps1` / `check.ps1` 保持不动；Linux / macOS 使用随包提供的 Node 脚本（Electron 内置 Node 运行，不依赖 PowerShell）：

- `resources/scripts/linux/build.mjs`：对应构建/上传流程；
- `resources/scripts/linux/check.mjs`：对应配置与内容检查。

这些脚本也可以脱离桌面程序独立从命令行运行（需要 Node.js 18+）。用法、参数和环境变量见 [resources/scripts/linux/README.md](resources/scripts/linux/README.md)。

## 反馈与链接

- 仓库：[yingyu4451/Cream-Pipe](https://github.com/yingyu4451/Cream-Pipe)
- 问题反馈：[Issues](https://github.com/yingyu4451/Cream-Pipe/issues)
- 发布版本：[Releases](https://github.com/yingyu4451/Cream-Pipe/releases)

## About

Cream Pipe 是一个独立第三方工具，**不是 Valve 或 Steam 官方产品**，与 Valve 没有关联。它旨在把 SteamSDK 自带的 `steamcmd` / SteamPipe 上传工具包装成一个更现代、更便捷的桌面图形界面。Steam、SteamPipe、Steamworks 等名称与标识归 Valve 所有。
