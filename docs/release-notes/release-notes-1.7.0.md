# Cream Pipe 1.7.0

发布日期：2026-12-16

## 新增：可自部署的网页版（Node + nginx）

- GitHub Actions 新增网页部署版构建，产出 `Cream-Pipe-web-1.7.0.tar.gz`，同时作为 Actions Artifact 和 Release 资产上传。
- 部署包由纯 Node 后端和静态前端组成，不再需要 Electron：nginx 等反向代理可托管 `out/renderer`，将 `/api/` 代理到 `node server/web.cjs --host 127.0.0.1 --port 8787`。
- 也可以直接在服务器运行 Node 后端，让它同时提供静态页面和 `/api/`；包内附带 `deploy/nginx.conf.example` 与 `deploy/cream-pipe-web.service` 示例。
- 浏览器只访问同源 `/api/`；SteamSDK 操作、steamcmd 构建和 Steamworks Web API 调用都在服务器端执行，Publisher 密钥不会下发到浏览器。
- 支持 Basic Auth、服务器端 AES-256-GCM 加密保存凭据、压缩包拖拽上传；部署与 HTTPS 配置见 `docs/web-deployment.md`。
- 桌面程序不再提供 `--web` 入口，网页版统一由纯 Node 启动器（`pnpm web`）和网页部署包启动。

## 新增：更多压缩包格式

- 拖拽导入新增支持 `.7z`、`.rar`、`.tar`、`.tar.gz` / `.tgz`、`.tar.xz` / `.txz`、`.tar.bz2` / `.tbz2`，原有 `.zip` 继续支持。
- 压缩包内容会按所选平台复制到项目内容目录；网页版拖入的压缩包会先上传到服务器临时目录，导入后自动清理。

## 图标与界面

- 图标库切换为 Tabler Icons（`@tabler/icons-vue`）；窗口最小化、最大化、还原和关闭改为 Windows 风格内联 SVG。
- 重新选择部分按钮图标：删除登录凭证用 `IconKeyOff`，检查文件用 `IconFileCheck`，读后台 Depot 用 `IconCloudDataConnection`，清空成就用 `IconTrophyOff`。
- 侧栏没有 App 时的空状态移到 App 列表顶部。
- README 精简：删除发布版本和链接章节，中英文 README 统一使用不含中文的英文界面预览图。

## 依赖与工程

- 项目依赖更新到最新版本（Electron 45.7.0、Vue 3.5.47、Vite 8.4.3 等）。
- 全面重构：拆分主进程 IPC 处理器、渲染层 store、SDK 与归档模块以及大型 Vue 组件；合并重复的 CSS 主题层。
- 新增 91 项单元测试与 GitHub Actions 测试任务（单元测试 + 中英文词条检查），Release 发布依赖测试通过。
- 清理 pnpm 过期版本白名单和不再引用的旧截图。

## 下载

- Windows：`Cream-Pipe-1.7.0-setup.exe` / `Cream-Pipe-1.7.0-portable.exe`
- Linux：`Cream-Pipe-1.7.0-linux-x86_64.AppImage` / `Cream-Pipe-1.7.0-linux-amd64.deb`
- macOS：`Cream-Pipe-1.7.0-mac-x64.dmg` / `Cream-Pipe-1.7.0-mac-arm64.dmg`
- 网页部署包：`Cream-Pipe-web-1.7.0.tar.gz`（需要服务器安装 Node.js 20+）

**Full Changelog**: https://github.com/yingyu4451/Cream-Pipe/compare/v1.6.2...v1.7.0
