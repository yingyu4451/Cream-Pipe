# Cream Pipe 1.9.0

发布日期：2026-12-16

## 新增：Web API 中转服务器

- 桌面端「Steamworks Web API 密钥」新增 **本地密钥** 与 **服务器中转** 两种模式，可随时切换。
- 服务器中转模式下，Publisher Web API 密钥只保存在服务器端；桌面端只保存服务器下发的访问密钥，请求经中转服务器按白名单转发到 Steam。
- 新增中转服务器部署包 `Cream-Pipe-relay-1.9.0.tar.gz`：自带管理页与纯 Node 服务，可配置/测试 Publisher 密钥、查看和重新生成访问密钥，并附带 systemd 与 nginx 配置示例。
- 白名单仅代理 App 列表、Depot 版本、分支、后台构建与设为上线等接口。
- **移除原来的完整网页部署版**，不再发布 `Cream-Pipe-web-*.tar.gz`；中转服务器不访问本机 SDK、项目目录或构建。

## 修复：更名迁移后的登录与凭据问题

- 修复 1.4.0 从 SteamSDK Tool 更名为 Cream Pipe 后，自动迁移把旧 `credentials.bin` 复制到新数据目录、但新目录加密密钥不同导致密码无法解密的问题。
- 迁移现在只带明文设置与 Depot 平台缓存，不再复制无法解密的密码、Web API 密钥和 `Local State`。
- 已迁移过旧数据的用户，启动时会自动检查加密文件：读不出来的会改名备份为 `*.unreadable-<时间>`，并清除「已保存」标记；「已保存」状态改为以实际能否解密为准。
- 没有保存密码、但 `steamcmd` 自己还有缓存登录令牌时，上传和通过 steamcmd 查 Depot 都可以继续，不再反复要求登录；Windows 与 macOS/Linux 构建脚本都支持只用缓存登录。
- 设置页在仅使用 `steamcmd` 缓存登录时会显示「已登录」提示。
- **升级提示**：旧品牌 SteamSDK Tool 与 Cream Pipe 是不同应用标识，1.3 的更新按钮会安装独立的 Cream Pipe 而不会替换旧版；仍在使用旧版的请到系统应用列表卸载 SteamSDK Tool。

## 构建失败诊断更完整

- 失败诊断规则扩充到 52 条，覆盖 App/Depot 的 VDF 配置、构建初始化与权限、内容扫描与分块、manifest 上传、登录与 Steam Guard、限流与授权、磁盘/权限/路径等问题。
- 能识别 `Timeout uploading manifest` 等具体报错并给出中文原因与处理建议；例如这次上传 manifest 超时会提示等待后重试，已传分块会复用、失败不会上线。
- 失败时的「原文」最多提取 6 条相关错误行，同一原因不重复输出；未知错误仍保留兜底提示。
- Windows 与 macOS/Linux 的规则逐条一致，并加入跨平台单元测试校验；两端构建脚本升级后会自动替换 SDK 中未修改的旧脚本。

## 其他

- GitHub Actions 发布任务依赖同步修正为 `build + relay + test`。
- 单元测试 120 项全部通过，17 种语言词条检查全部通过。

## 下载

- Windows：`Cream-Pipe-1.9.0-setup.exe` / `Cream-Pipe-1.9.0-portable.exe`
- Linux：`Cream-Pipe-1.9.0-linux-x86_64.AppImage` / `Cream-Pipe-1.9.0-linux-amd64.deb`
- macOS：`Cream-Pipe-1.9.0-mac-x64.dmg` / `Cream-Pipe-1.9.0-mac-x64.zip` / `Cream-Pipe-1.9.0-mac-arm64.dmg` / `Cream-Pipe-1.9.0-mac-arm64.zip`
- Web API 中转服务器部署包：`Cream-Pipe-relay-1.9.0.tar.gz`（需要 Node.js 20+）

**Full Changelog**: https://github.com/yingyu4451/Cream-Pipe/compare/v1.8.0...v1.9.0
