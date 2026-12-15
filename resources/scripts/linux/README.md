# Linux 独立脚本

这里是不改动现有 Windows 脚本（`build.ps1` / `check.ps1`）的一套 Linux / macOS 脚本，桌面版在 Linux / macOS 上会自动使用并安装它们，也可以作为独立命令行工具运行：

- `build.mjs`：对应 `build.ps1`，调用 `steamcmd` 检查并执行 SteamPipe 构建（支持 `--preview`、`--local`、跳过 Depot 等）
- `check.mjs`：对应 `check.ps1`，离线检查 VDF、Depot 引用、ContentRoot、FileExclusion 和疑似调试文件

两者都只需要 **Node.js 18+**，没有第三方依赖，不需要 PowerShell。它们不依赖 Windows 版桌面程序，Windows 版的脚本和界面行为完全不变。

> Windows 图形界面继续使用 `build.ps1` / `check.ps1`；Linux / macOS 图形界面使用这里的 Node 脚本，不需要 PowerShell。

## 准备

Steamworks SDK 在 Linux 下把 steamcmd 放在 `tools/ContentBuilder/builder_linux/steamcmd`（macOS 是 `builder_osx/steamcmd`，Windows 才是 `builder/steamcmd.exe`）。第一次使用前先直接运行一次对应平台的 steamcmd，让它完成自更新，例如：

```bash
chmod +x /path/to/SteamSDK/tools/ContentBuilder/builder_linux/steamcmd
/path/to/SteamSDK/tools/ContentBuilder/builder_linux/steamcmd
```

脚本默认使用 `builder_linux/steamcmd`（macOS 上用 `builder_osx/steamcmd`），也可以用 `--steamcmd` 指定路径。

## 检查配置与内容

```bash
# 检查全部 App
node resources/scripts/linux/check.mjs --sdk /path/to/SteamSDK

# 只检查一个 App，并列出会被上传的文件（前 40 个）
node resources/scripts/linux/check.mjs --sdk /path/to/SteamSDK --app MyGame --show-included

# 也可以直接传 ContentBuilder 目录
node resources/scripts/linux/check.mjs --content-builder /path/to/SteamSDK/tools/ContentBuilder
```

检查内容与 Windows 的 `check.ps1` 一致：

- `app_*.vdf` 的括号是否配平、是否有 `AppID`
- app 脚本引用的 depot 脚本是否存在、`DepotID` 是否一致、是否有 `FileMapping`
- 每个 Depot 的 `ContentRoot` 是否存在且非空
- 按 `FileExclusion` 计算真正会上传的文件，并提示疑似调试/QA 文件
- `ContentRoot` 或 `FileMapping` 为空、文件缺失等问题会列出并让脚本以退出码 1 结束

## 构建 / 上传

```bash
# 预览（只写临时 vdf 的 preview "1"，不会上传）
node resources/scripts/linux/build.mjs --sdk /path/to/SteamSDK --app MyGame --user your_login --preview

# 正式上传（建议先用预览确认）
node resources/scripts/linux/build.mjs --sdk /path/to/SteamSDK --app MyGame --user your_login
```

支持和 Windows 脚本相同的参数（PowerShell 风格和 `--` 风格都可以）：

| 参数 | 说明 |
|---|---|
| `-App` / `--app` | `ContentBuilder/scripts` 下的 App 文件夹名 |
| `-User` / `--user` | Steam 账号名（不是邮箱） |
| `-AppScript` / `--app-script` | 指定某个 `app_*.vdf`；不传则自动查找唯一的 `app_*.vdf` |
| `-Preview` / `--preview` | 写入临时 `preview "1"`，不上传 |
| `-Local` / `--local` | 写入 `Local` 本地内容服务器路径，不上传 Steam |
| `-LocalRoot` / `--local-root` | `--local` 使用的 htdocs 目录，默认 `../ContentServer/htdocs` |
| `-NoLoginCheck` / `--no-login-check` | 兼容 Windows 脚本的占位参数 |
| `-Sdk` / `--sdk` | Steamworks SDK 根目录（含 `tools/ContentBuilder`） |
| `-ContentBuilder` / `--content-builder` | 直接指定 `tools/ContentBuilder` 目录 |
| `-Steamcmd` / `--steamcmd` | 覆盖 steamcmd 可执行文件路径 |

`build.mjs` 需要知道 `ContentBuilder` 位置，按以下顺序查找：

1. `--content-builder`
2. `--sdk` 下的 `tools/ContentBuilder`
3. 环境变量 `STEAMSDK_CONTENT_BUILDER`
4. 脚本自身所在目录（如果把 `build.mjs` / `check.mjs` 复制到 `ContentBuilder/` 根目录，可直接 `node build.mjs ...`）

不会猜测当前工作目录；找不到时直接报错退出，不会使用错误的目录。

### 密码与 Steam Guard

和 Windows 脚本一样，密码只从环境变量读取并写入 steamcmd 的标准输入，不放进命令行参数：

```bash
STEAMSDK_BUILD_PASSWORD='your-password' \
STEAMSDK_GUARD_CODE='optional-guard-code' \
node resources/scripts/linux/build.mjs --sdk /path/to/SteamSDK --app MyGame --user your_login --preview
```

不设置 `STEAMSDK_BUILD_PASSWORD` 时，steamcmd 会交互式地提示输入密码。

### 跳过部分 Depot

和 Windows 版一样，通过环境变量传入被关闭上传的 DepotID：

```bash
STEAMSDK_SKIP_DEPOTS=1234561,1234562 \
node resources/scripts/linux/build.mjs --sdk /path/to/SteamSDK --app MyGame --user your_login --preview
```

被跳过的 Depot 只会出现在临时 `_preview_app_*.vdf` 的注释里；原 `app_*.vdf` 不会被修改，脚本结束后临时文件会删除。

## 环境变量

| 变量 | 作用 |
|---|---|
| `STEAMSDK_BUILD_PASSWORD` | Steam 密码，通过 stdin 传给 steamcmd |
| `STEAMSDK_GUARD_CODE` | Steam Guard / 邮箱验证码，作为 stdin 第二行 |
| `STEAMSDK_SKIP_DEPOTS` | 逗号分隔的跳过 DepotID 列表 |
| `STEAMSDK_CONTENT_BUILDER` | ContentBuilder 目录（没有传 `--sdk`/`--content-builder` 时使用） |
| `STEAMSDK_STEAMCMD` | 覆盖 steamcmd 路径 |

## 与 Windows 版的差异 / 注意

- **路径格式**：VDF 里的 `ContentRoot`、`BuildOutput` 必须是 Linux 能访问的路径。Windows 写的 `D:\SteamBuilds\...` 在 Linux 上无法解析；相对路径会按声明它的 VDF 所在目录解析。
- `check.mjs` / `build.mjs` 的文件遍历会跳过符号链接，避免死循环。
- 输出是 UTF-8 纯文本（没有 Windows PowerShell 的 ANSI 颜色），方便管道、CI 和日志重定向。
- 目前这些脚本是独立命令行工具；Windows 图形界面不会自动调用它们，Linux 图形界面打包也还没有做。
