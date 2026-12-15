# Cream Pipe 1.5.0

发布日期：2026-12-15

## 新功能

- 新增 Linux 独立命令行脚本（不改动现有 Windows 脚本）：
  - `resources/scripts/linux/build.mjs`：对应 `build.ps1`，支持构建/正式上传、`--preview`、`--local`、跳过 Depot、环境变量密码与 Steam Guard 码；
  - `resources/scripts/linux/check.mjs`：对应 `check.ps1`，离线检查 VDF、Depot 引用、ContentRoot、FileExclusion 和疑似调试文件；
  - 两者只依赖 Node.js 18+，不依赖 PowerShell；详细用法见 `resources/scripts/linux/README.md`。
  - 目前是独立命令行脚本，Linux 图形界面打包尚未提供。

## 改进

- 默认 **SDK 路径** 与 **项目文件夹默认创建位置** 改为留空：新用户由首次运行引导或设置页自行选择，不再假设 `D:\SteamSDK` / `D:\SteamBuilds`。未设置时相关操作会安全提示，新建 App 向导需要先选择内容目录；已有配置里保存的路径不变。
- 设置页移除「更新日志」入口，并删除应用内更新日志弹窗与对应词条；Release Notes 统一由 `docs/release-notes/` 维护。
- README（中/英文）重写，更新 Cream Pipe 仓库地址与发布说明流程。
- GitHub 仓库更名为 Cream-Pipe，并补充仓库 About 描述与 Topics。

## 修复

- 修复 Windows PowerShell 5.1 下拖入 `.zip` 解压失败的问题：之前 `Expand-Archive -Force` 会报 `Cannot find an overload for "ExtractToDirectory" and the argument count: "3"`，现改用 .NET `ZipFile.ExtractToDirectory`，PS 5.1 与 PS 7 均可用；
- 修复拖拽解压中文错误信息的输出编码和 UTF-8 多字节分片问题；
- 修复 `scripts/make-installer-art.ps1` 缺少 UTF-8 BOM 导致 Windows PowerShell 5.1 解析失败的问题；
- `steam-console` 临时 PowerShell 脚本补充 UTF-8 输出设置。

## 下载

- 安装版（支持自动更新）：`Cream-Pipe-1.5.0-setup.exe`
- 便携版（免安装，更新时手动替换）：`Cream-Pipe-1.5.0-portable.exe`

**Full Changelog**: https://github.com/yingyu4451/Cream-Pipe/compare/v1.4.0...v1.5.0
