# Cream Pipe

面向 Steam 开发者的构建与发布桌面工具：用一个 SteamSDK 管理所有 App 和 Depot，在图形界面里完成配置检查、文件检查、预览上传、正式上传、分支和上线。支持 Windows / Linux / macOS。

[English](README.en.md)

![Cream Pipe 界面预览](docs/preview.png)

## 功能

- **多 App 与 Depot**：一个 SDK 管理所有本地 App；侧栏支持文件夹分类、拖动排序和颜色标记。新建 App 时自动生成 `app_*.vdf` 与 `depot_*.vdf`，项目文件夹按平台分 Depot；AppID 可从后台已知 App 或历史记录中选择，本地已有的 App 会置底且不可选。
- **项目文件夹**：新建 App 默认落在「项目文件夹默认创建位置\<App 名>\<平台>」下。默认位置留空，可在设置里指定；未设置时新建 App 需要手动选择各平台内容目录。每个 Depot 也可以单独设置内容目录，路径与脚本都能一键在资源管理器里定位。
- **拖拽导入**：把游戏文件夹或压缩包拖进窗口，自动识别平台、文件数量、体积与可疑文件，然后选择已有 Depot 或新建一个。支持 `.zip`、`.7z`、`.rar`、`.tar`、`.tar.gz` / `.tgz`、`.tar.xz` / `.txz`、`.tar.bz2` / `.tbz2`；内容会复制到项目文件夹对应的平台目录（复制前清空旧文件）。
- **检查与上传**：
  - **检查配置**：核对 VDF、Depot 引用、路径、AppID 冲突与配置完整性；
  - **检查文件**：检查当前 Depot 的非法文件名、长路径、大小写冲突、符号链接、空目录、`.DS_Store` 与可疑调试文件；
  - **预览上传**：完整试跑构建流程，不上传、不发布；
  - **正式上传**：二次点击确认后执行，支持中止、实时日志和按 App 保存的构建历史。
- **分支与生成版本上线**：分支面板用于选择 vdf 的 `SetLive` 分支（界面只提供非 `default` 分支，「不设分支」表示只生成不发布）。填写 Publisher 级别的 Steamworks Web API 密钥后，可以在「生成版本上线」面板读取后台构建、设为上线或回滚。
- **VDF 与凭据**：写回 VDF 采用行级替换，保留手写注释与排版；Steam 密码与 Web API 密钥使用系统安全存储加密保存（Windows 下为 DPAPI，网页版保存在服务器上）。未配置 Web API 密钥时，后台 Depot 列表会尝试通过 steamcmd 读取。
- **可自部署的网页版**：GitHub Actions 会产出 `Cream-Pipe-web-<版本>.tar.gz`（纯 Node 后端 + 静态前端），静态文件可交给 nginx、`/api/` 反向代理到 Node 后端；文件操作、steamcmd 构建和 Steamworks Web API 调用都在服务器进程里执行，Publisher 密钥保存在服务器端、不会下发到浏览器。部署步骤与 nginx 配置见 [网页版部署](docs/web-deployment.md)。
- **附加功能**：本地内容服务器（SDK 自带的 `ContentServer`）、清空本机当前账号在某个 App 下的成就、中文 / English 界面即时切换、更新检查与增量更新。

## 快速开始

1. 首次启动后，按引导选择 **SteamSDK 路径**（包含 `tools\ContentBuilder` 的目录）并登录 Steam 账号，也可以稍后在设置里完成。
2. 点侧栏右上角的 **＋** 新建 App：填写名称和 AppID，选择平台并确认内容目录；项目文件夹的默认位置可在设置里修改。
3. 把游戏文件夹或压缩包拖进窗口导入内容，或手动新建 Depot。
4. 依次运行 **检查配置** → **检查文件** → **预览上传**，确认无误后再 **正式上传**。
5. 需要上线或回滚时，在设置里填写 Web API 密钥，然后打开 **生成版本上线**。

## 设置

| 项 | 说明 |
|---|---|
| SDK 路径 | 包含 `tools\ContentBuilder` 的目录，例如 `D:\SteamSDK`；首次使用需自行选择 |
| 项目文件夹默认创建位置 | 新建 App 时项目文件夹的父目录；默认留空，需要自行选择 |
| Steam 账号 / 密码 | 用于 steamcmd 登录；账号名不是邮箱，密码可选并加密保存 |
| Steamworks Web API 密钥 | Publisher 级别，用于读取后台生成版本和上线 / 回滚；本机加密保存 |
| 界面语言 | 中文 / English / 跟随系统 |
| 界面缩放 | 80%–150% |
| 本地内容服务器 | 使用 SDK 的 `ContentServer` 做本地测试；端口可在设置里调整 |

## 常见问题

**检查配置 / 检查文件失败？**
确认 SDK 路径指向包含 `tools\ContentBuilder` 的目录；缺少 `builder\steamcmd.exe` 时先运行一次 steamcmd 让它完成自更新。设置页会列出缺失的文件。

**`build.ps1` / `check.ps1` 显示红色？**
这两个脚本随 Cream Pipe 提供，官方 SDK 中没有。启动、切换 SDK 路径或执行检查 / 上传前会自动补齐；目录不可写时，在设置页点「安装/修复脚本」。

**为什么没有 `default` 分支？**
Steam 的 `SetLive` 不接受 `default`；上线已发布 App 的默认分支请使用「生成版本上线」，并在 Steam 手机 App 确认。

**拖入压缩包没反应？**
支持 `.zip`、`.7z`、`.rar`、`.tar`、`.tar.gz` / `.tgz`、`.tar.xz` / `.txz`、`.tar.bz2` / `.tbz2`；带密码的压缩包暂不支持。网页版只能直接拖入压缩包（会先上传到服务器），文件夹请先压缩再拖入。

**待处理提示 Depot 不在项目文件夹里？**
该 Depot 的 `contentroot` 指向了项目文件夹之外。如果是故意的，可在待处理里忽略；否则编辑 Depot 修改内容目录，或使用「各 Depot 按项目文件夹重排」。

## 已知限制

- 清空成就目前只支持 Windows（依赖 Windows 的 Steam 窗口自动化）。
- Linux / macOS 的自动更新不会覆盖自身，会下载对应安装包并打开其所在位置，需要手动安装。
- 后台 Depot 的删除、重命名等管理操作仍需在 Steamworks 网页完成。

## 开发

Vue 3 + Electron + Tailwind CSS v4 + GSAP，图标使用 [Lucide](https://lucide.dev)，构建用 electron-vite，打包用 electron-builder。

```powershell
pnpm install
pnpm dev             # 开发
pnpm web             # 构建后以纯 Node 网页后端启动（127.0.0.1:8787）
pnpm web:bundle      # 构建可部署的网页版压缩包 release/Cream-Pipe-web-<版本>.tar.gz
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
| `updater.js` | 更新检查与增量更新 |

Windows 版使用随包的 `build.ps1` / `check.ps1`；Linux / macOS 使用 `resources/scripts/linux/build.mjs` 与 `check.mjs`（由 Electron 内置 Node 运行）。这些脚本也可以脱离桌面程序，用 Node.js 18+ 独立从命令行运行，参数与环境变量见 [resources/scripts/linux/README.md](resources/scripts/linux/README.md)。

### 发布版本

1. 修改 `package.json` 的 `version`；
2. 在 `docs/release-notes/release-notes-<version>.md` 写完整 Release Notes；
3. 提交并推送 `main`，创建并推送 `vX.Y.Z` 标签；GitHub Actions 会在 Windows / Linux / macOS 构建全部产物并创建或更新 Release。

## 链接

- 仓库：[yingyu4451/Cream-Pipe](https://github.com/yingyu4451/Cream-Pipe)
- 问题反馈：[Issues](https://github.com/yingyu4451/Cream-Pipe/issues)

## About

Cream Pipe 是独立第三方工具，与 Valve 没有关联，也不是 Valve 或 Steam 官方产品。Steam、SteamPipe、Steamworks 等名称与标识归 Valve 所有。
