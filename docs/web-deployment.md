# 网页版部署

Cream Pipe 可以直接以网页模式运行：程序本体跑在你的服务器上，浏览器只负责显示界面。SteamSDK 文件操作、steamcmd 构建，以及 Steamworks Web API 调用都发生在服务器进程里。

> 使用 Publisher 级别的 Steamworks Web API 密钥时，Steam 文档要求 API 从安全服务器调用、不能由客户端直连。部署网页版后，浏览器只访问你的 Cream Pipe 服务器，`partner.steam-api.com` 请求由服务器发出，密钥保存在服务器端，不会下发到浏览器。桌面版直接调用 Steam API 的模式仍保留，但需要遵守 Valve 要求的场景请使用网页版或只把网页版放在内网/受信服务器上。

## 启动

在服务器上准备好带 `--web` 的 Cream Pipe 程序（Windows 打包版直接可用），先确保服务器上已有 SteamSDK，并且当前系统用户能读写 SDK 目录和项目文件夹。

仅本机访问（默认监听 `127.0.0.1:8787`，不需要密码）：

```powershell
"Cream Pipe.exe" --web --port 8787
```

打开 `http://127.0.0.1:8787`。

网页版没有窗口；结束启动它的进程（或按 Ctrl+C）即可停止服务。

允许其他机器访问时必须设置密码，否则程序会拒绝监听非回环地址：

```powershell
$env:CREAM_PIPE_WEB_USER = 'admin'      # 可选，默认 admin
$env:CREAM_PIPE_WEB_PASSWORD = '换成你的强密码'
"Cream Pipe.exe" --web --host 0.0.0.0 --port 8787
```

浏览器打开 `http://服务器IP:8787`，会弹出 HTTP Basic 认证框。密码也可以通过 `--password` 传入，但会出现在进程列表里，建议用环境变量。

开发环境可以直接用 `pnpm web`（先构建，再在 `127.0.0.1:8787` 启动）。

### 参数与环境变量

| CLI 参数 | 环境变量 | 默认值 | 说明 |
|---|---|---|---|
| `--host` | `CREAM_PIPE_WEB_HOST` | `127.0.0.1` | 监听地址；`0.0.0.0` 表示所有网卡 |
| `--port` | `CREAM_PIPE_WEB_PORT` | `8787` | HTTP 端口 |
| `--user` | `CREAM_PIPE_WEB_USER` | `admin` | Basic 认证用户名 |
| `--password` | `CREAM_PIPE_WEB_PASSWORD` | 空 | Basic 认证密码；非回环监听时必填 |

## 推荐：反向代理 + HTTPS

网页版本身只提供 HTTP。放到公网或不受信网络时，请在前面加一层带 TLS 的反向代理（Caddy / Nginx 等），Basic 密码和 Steam 登录密码不能裸奔在 HTTP 上。

Caddy 示例（Caddy 自动申请证书；若需要额外认证可用 `basic_auth`）：

```caddyfile
cream.example.com {
  reverse_proxy 127.0.0.1:8787
}
```

此时让程序只监听本机回环地址即可，例如 `"Cream Pipe.exe" --web --port 8787`。

Nginx 示例（注意关闭 SSE 的代理缓冲，否则运行日志/进度会延迟）：

```nginx
location / {
  proxy_pass http://127.0.0.1:8787;
  proxy_http_version 1.1;
  proxy_set_header Host $host;
  proxy_buffering off;
  proxy_read_timeout 3600s;
}
```

## 在服务器上配置 Steamworks

1. 浏览器进入「设置」，把 **SDK 路径** 指向服务器上的 `tools\ContentBuilder` 所在目录（网页版选择目录时会让你直接输入服务器上的绝对路径）。
2. **Steamworks Web API 密钥** 在服务器端保存并调用；界面里只显示最后 4 位，浏览器拿不到完整密钥。
3. 之后在浏览器里照常新建 App、检查 / 上传构建，或在「生成版本上线」里上线与回滚——这些操作都在服务器上执行。

网页版的登录凭据、Web API 密钥仍使用服务器上的 Electron `safeStorage` 加密保存（Windows 下为 DPAPI，仅当前系统用户可解密）。Linux / macOS 上需要可用的系统密钥环；无桌面环境的 Linux 服务器请使用 `xvfb-run -a` 启动，并留意 `safeStorage` 是否可用。

## 网页版的行为差异

- 没有窗口控制按钮、托盘和自动更新；请直接更新服务器上的程序。
- 无法在浏览器里打开服务器上的资源管理器或文件：路径和脚本会显示为可复制文本，点击打开会提示不支持。选择目录改为输入服务器上的绝对路径。
- 浏览器不能直接把本地文件夹拖进来：**压缩包可以**（支持 zip / 7z / rar / tar / tar.gz / tgz / tar.xz / txz / tar.bz2 / tbz2），会先上传到服务器临时目录，导入完成后自动删除临时文件。文件夹请先在本地压缩再拖入。
- 「打开 steamcmd」系统终端按钮隐藏，改用内置登录控制台（通过服务器上的 node-pty 运行）。
- 网页服务面向单人/受信管理员：所有连接共享同一套服务器状态，不要当作多租户服务直接暴露给不受信用户。

## 安全提醒

本工具可以在服务器上写文件、执行构建脚本并调用 Steamworks 接口。请限制访问来源、使用 HTTPS，并定期更新服务器上的程序；不要把无密码的网页版直接暴露在公网。
