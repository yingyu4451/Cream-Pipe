# Cream Pipe 1.10.0

发布日期：2026-12-18

## 新增

- 新建 App 时可选勾选「为新 Depot 添加 FileExclusion 阻挡示例」。勾选后，之后为这个 App 新建的每个 Depot 会按平台预填常用示例规则（`*.pdb`、`*.log`、`*.ps1`、`steam_appid.txt`、`*BurstDebugInformation_DoNotShip\*` 等；macOS 补充 `*.dSYM\*` 与 `*.sym`，Linux 补充 `*.debug` 与 `*.sym`），仍可在 Depot 编辑里自由增删。
- 选中 App 并停留约 0.9 秒后，若已配置 Web API，会静默预热该 App 的后台 Depot 平台信息；快速切换 App 不会触发，减少后续读取和导入时的等待。

## 正式上传后的结果提示

- 上传前选了分支且上传成功：明确提示「已自动上线到“分支”」，不再固定提示去后台上线；有 Web API 时会二次核对分支指向，只有后台确认仍指向旧构建时才显示警告。
- 没有设置分支的上传按正常成功提示，不再使用警告色，也不默认引导用户点击需要 Web API 密钥的工具内「上线」；是否上线由用户自行决定。
- 上传结束但日志里没有 BuildID 时，不再显示成功横幅，提示去 Steamworks 后台确认。
- Windows 与 macOS/Linux 构建脚本在 `SetLive` 存在时改为输出该分支，不再固定输出去后台设上线的提示；随包脚本版本升到 v5 / v4，启动时会自动更新 SDK 中未修改的旧脚本。
- 上传结果横幅在窄窗口和 150% 缩放下按钮整组换行；相关提示与系统通知同步支持 17 种界面语言。

## 修复

- 侧栏拖动 App 排序时，临时隐藏的原卡片不再接收指针事件，不会再触发 hover 或悬浮提示；松手后排序与归类照常生效。
- 删除 App 时勾选「同时删除内容目录和项目文件夹」，会一并删除位于 `buildsRoot` 内的项目文件夹及其剩余文件；不在 `buildsRoot` 内的目录仍会跳过并标明原因。

## 开源协议

- 项目采用 MIT License，新增根目录 `LICENSE`；安装包与 Web API 中转服务器部署包都会随附协议文件，README 中英文补充协议说明。

## 其他

- GitHub Actions 缓存 Electron 与 electron-builder 下载产物。
- 单元测试 126 项全部通过，17 种语言词条检查全部通过。

## 下载

- Windows：`Cream-Pipe-1.10.0-setup.exe` / `Cream-Pipe-1.10.0-portable.exe`
- Linux：`Cream-Pipe-1.10.0-linux-x86_64.AppImage` / `Cream-Pipe-1.10.0-linux-amd64.deb`
- macOS：`Cream-Pipe-1.10.0-mac-x64.dmg` / `Cream-Pipe-1.10.0-mac-x64.zip` / `Cream-Pipe-1.10.0-mac-arm64.dmg` / `Cream-Pipe-1.10.0-mac-arm64.zip`
- Web API 中转服务器部署包：`Cream-Pipe-relay-1.10.0.tar.gz`（需要 Node.js 20+）

**Full Changelog**: https://github.com/yingyu4451/Cream-Pipe/compare/v1.9.0...v1.10.0
