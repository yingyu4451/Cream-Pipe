# 网页版部署（Node + nginx）

Cream Pipe 的网页版是**纯 Node 后端 + 静态前端**，不需要 Electron、显示器或 xvfb：静态文件交给 nginx，`/api/` 反向代理到 Node 后端。SteamSDK 文件操作、steamcmd 构建和 Steamworks Web API 调用都发生在 Node 后端进程里。

> 使用 Publisher 级别的 Steamworks Web API 密钥时，Steam 文档要求 API 由安全服务器调用、不能由客户端直连。浏览器只访问你的 Cream Pipe 服务器，`partner.steam-api.com` 请求由 Node 后端发出，密钥只保存在服务器端，不会下发到浏览器。

## 从哪里拿到网页部署包

GitHub Actions 的「构建」工作流每次运行都会额外构建一个网页部署版：

- Actions 页面该次运行的 Artifacts 里：`Cream-Pipe-web`
- 发布 tag（`v*`）时，同一份文件也会作为 Release 资产上传：`Cream-Pipe-web-<version>.tar.gz`

推送 `main` 或手动点 Run workflow 都会构建它，不依赖桌面安装包。这个包**不是** `Cream Pipe.exe --web`：后者是桌面安装包自带的本地预览方式（跑在 Electron 进程里），正式部署/nginx 场景请用部署包。

## 包内结构

解压后得到 `cream-pipe-web/` 目录，例如放到 `/opt/cream-pipe-web`：

```text
cream-pipe-web/
├── package.json
├── server/web.cjs              # Node 后端启动器
├── out/main/index.js           # 编译后的主进程代码（网页模式）
├── out/renderer/               # 静态前端 —— nginx 的 root 指到这里
├── resources/scripts/          # 随包的 build / check 脚本
├── node_modules/               # 7zip-bin / node-pty / node-unrar-js
├── deploy/nginx.conf.example
├── deploy/cream-pipe-web.service
└── docs/web-deployment*.md
```

`server/web.cjs` 用一份轻量 Electron shim 在纯 Node 里运行同一份主进程 bundle，所以不需要安装 Electron。

## 后端启动

需要 Node.js 20+（CI 使用 Node 24）。服务器上还要有 SteamSDK 和 steamcmd；后端进程所在的系统用户必须能读写 SDK 目录和项目文件夹。

```bash
cd /opt/cream-pipe-web
node server/web.cjs --host 127.0.0.1 --port 8787
```

- 放在 nginx 后面时只监听 `127.0.0.1` 即可，无需给 Node 设密码。
- 如果让 Node 直接对局域网/公网提供服务，必须设置密码（未设密码时监听非回环地址会被拒绝）：

```bash
CREAM_PIPE_WEB_PASSWORD='换成强密码' node server/web.cjs --host 0.0.0.0 --port 8787
```

- 后端本身也自带静态文件服务（即不经过 nginx 直接访问 `http://127.0.0.1:8787` 也能用完整界面），但有 nginx 时让 nginx 直接托管 `out/renderer` 更合适。

### 参数与环境变量

| CLI 参数 | 环境变量 | 默认值 | 说明 |
|---|---|---|---|
| `--host` | `CREAM_PIPE_WEB_HOST` | `127.0.0.1` | 监听地址 |
| `--port` | `CREAM_PIPE_WEB_PORT` | `8787` | HTTP 端口 |
| `--user` | `CREAM_PIPE_WEB_USER` | `admin` | Basic 认证用户名 |
| `--password` | `CREAM_PIPE_WEB_PASSWORD` | 空 | Basic 认证密码；监听非回环地址时必填 |
| — | `CREAM_PIPE_DATA_DIR` | 见下 | 服务端数据目录（settings、凭据、密钥、上传暂存） |
| — | `CREAM_PIPE_WEB_SECRET` | 空 | 固定加密密钥；不设置时在数据目录生成 `web-storage.key` |

默认数据目录：Linux `~/.config/cream-pipe-web`，macOS `~/Library/Application Support/cream-pipe-web`，Windows `%APPDATA%\cream-pipe-web`。它和桌面版的数据目录是分开的。

### systemd 示例

仓库里的 `deploy/cream-pipe-web.service` 可以直接改路径后使用：

```ini
[Unit]
Description=Cream Pipe Web Server
After=network.target

[Service]
Type=simple
WorkingDirectory=/opt/cream-pipe-web
ExecStart=/usr/bin/node /opt/cream-pipe-web/server/web.cjs --host 127.0.0.1 --port 8787
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

```bash
sudo cp /opt/cream-pipe-web/deploy/cream-pipe-web.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now cream-pipe-web
```

## nginx 配置

把静态文件交给 nginx，只把 `/api/` 代理给 Node 后端；注意关闭 SSE 的代理缓冲，否则构建日志和进度事件会延迟：

```nginx
server {
    listen 80;
    server_name cream.example.com;

    root /opt/cream-pipe-web/out/renderer;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://127.0.0.1:8787;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_buffering off;
        proxy_cache off;
        proxy_read_timeout 3600s;
    }
}
```

完整示例见包内 `deploy/nginx.conf.example`。放到公网请配置 HTTPS（例如 certbot 申请证书后把 `listen` 改为 `443 ssl`）。Basic 密码、Steam 密码和构建日志都不要走明文 HTTP。

Caddy 也可以直接整站反代（`reverse_proxy 127.0.0.1:8787`），此时由 Caddy 同时提供静态资源和 `/api/`；但 nginx 场景推荐按上面的方式让 nginx 托管静态文件。

## 在服务器上配置 Steamworks

1. 浏览器打开页面，进入「设置」，把 **SDK 路径** 指向服务器上包含 `tools\ContentBuilder` 的目录（网页版点「选择…」会要求输入服务器上的绝对路径）。
2. 在 **Steamworks Web API 密钥** 里填入 Publisher 级别的密钥；它只保存在服务器端，界面只显示最后 4 位。Node 后端用 AES-256-GCM 加密落盘，密钥来自 `CREAM_PIPE_WEB_SECRET` 或数据目录的 `web-storage.key`（权限 600）。请保护数据目录，或显式设置 `CREAM_PIPE_WEB_SECRET`。
3. 之后新建 App、检查/上传构建、在「生成版本上线」里上线或回滚都在服务器上执行；浏览器只发同源 `/api/invoke` 和 `/api/events` 请求。

## 网页版的行为差异

- 面向单人/受信管理员：所有浏览器连接共享同一套服务器状态，不是多租户服务。
- 没有窗口控制按钮和自动更新；更新服务器上的程序即可。
- 不能在浏览器里打开服务器上的资源管理器或文件：路径和脚本会显示为可复制文本，点击打开会提示不支持。选择目录改为输入服务器上的绝对路径。
- 浏览器不能直接拖入本地文件夹；**压缩包可以**（zip / 7z / rar / tar / tar.gz / tgz / tar.xz / txz / tar.bz2 / tbz2）。会先上传到服务器临时目录，导入完成后自动删除临时文件。文件夹请先在本地压缩再拖入。
- 「打开 steamcmd」系统终端按钮隐藏，改用内置登录控制台。控制台依赖 `node-pty` 预编译产物（包内带 Windows / macOS x64/arm64）；Linux 服务器若没有编译好的 `pty.node`，控制台会提示不可用，可改用设置页的账号密码登录。
- 浏览器端 CSP 限制为同源，页面本身也不会直连 `partner.steam-api.com`。

## 安全提醒

本工具可以在服务器上写文件、执行构建脚本并调用 Steamworks 接口。请限制访问来源、使用 HTTPS、保护数据目录，并定期更新服务器上的程序；不要把无密码的网页版直接暴露在公网。
