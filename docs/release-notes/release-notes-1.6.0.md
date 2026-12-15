# Cream Pipe 1.6.0

发布日期：2026-12-15

## 新增：Linux 与 macOS 发行包

本次开始，Release 除了 Windows 安装版和便携版，还提供：

- **Linux x64**
  - `Cream-Pipe-1.6.0-linux-x86_64.AppImage`
  - `Cream-Pipe-1.6.0-linux-amd64.deb`
- **macOS**
  - `Cream-Pipe-1.6.0-mac-x64.dmg` / `Cream-Pipe-1.6.0-mac-x64.zip`（Intel）
  - `Cream-Pipe-1.6.0-mac-arm64.dmg` / `Cream-Pipe-1.6.0-mac-arm64.zip`（Apple Silicon）
- **Windows**
  - `Cream-Pipe-1.6.0-setup.exe`
  - `Cream-Pipe-1.6.0-portable.exe`

macOS 包目前没有 Apple 开发者签名和公证：首次打开请在 Finder 里右键应用 →「打开」；也可以先解压对应的 zip。Linux AppImage 需要先 `chmod +x`。

## 跨平台运行支持

- Windows 版继续使用 `build.ps1` / `check.ps1`，脚本和原有行为保持不变；
- Linux / macOS 版使用随包提供的 Node 脚本（`build.mjs` / `check.mjs`），由 Electron 内置的 Node 执行，不依赖 PowerShell；初次配置 SDK 时会自动安装到 ContentBuilder；
- SDK 路径、构建脚本名、steamcmd 位置按平台自动识别：Windows 用 `builder\steamcmd.exe`，Linux 用 `builder_linux/steamcmd`，macOS 用 `builder_osx/steamcmd`；
- Linux / macOS 支持拖拽 `.zip` 解压（调用系统 `unzip`）、按平台拼接项目和内容目录路径；
- 更新检查在 Linux / macOS 上会选择对应平台的安装包，并打开下载位置供手动安装；
- GitHub Actions 现在会在 Windows、Linux、macOS 三个平台同时构建，并把全部产物上传到同一个 Release。

## 已知限制

- 清空成就目前只支持 Windows（依赖 Windows 的 Steam 窗口自动化）；
- Linux / macOS 的自动更新不会覆盖自身，需要手动替换/安装下载下来的包；
- macOS 构建未签名、未公证；Linux 上如无可用终端程序，请使用内置登录控制台或设置页的密码登录。

## 下载

- Windows：`Cream-Pipe-1.6.0-setup.exe` / `Cream-Pipe-1.6.0-portable.exe`
- Linux：`Cream-Pipe-1.6.0-linux-x86_64.AppImage` / `Cream-Pipe-1.6.0-linux-amd64.deb`
- macOS：`Cream-Pipe-1.6.0-mac-x64.dmg`（Intel）/ `Cream-Pipe-1.6.0-mac-arm64.dmg`（Apple Silicon）

**Full Changelog**: https://github.com/yingyu4451/Cream-Pipe/compare/v1.5.0...v1.6.0
