# Web API 中转服务器部署

Cream Pipe 桌面工具负责本地 SDK、构建、上传和 VDF 操作；「服务器中转」模式只把 **Steamworks Web API 请求**交给一台自建的小服务器代发。

- 服务器保存 **Steamworks Publisher Web API 密钥**，从不下发给客户端。
- 桌面客户端保存服务器生成的 **访问密钥**，请求时放在 `Authorization: Bearer ...` 里。
- 服务器只提供最小管理页和中转接口，不提供完整网页版客户端，也不访问 SDK、项目目录或本机构建。
- 桌面工具原来的「本地密钥」模式仍然保留，可在设置里随时切换。

[English](relay-deployment.en.md)

## 环境要求

- Node.js 20+（CI 使用 Node 24）。
- 服务器能通过 HTTPS 访问 `https://partner.steam-api.com`。
- 桌面客户端能访问服务器地址；走公网或不可信网络时请放在 HTTPS 反向代理后面。

## 启动

```bash
cd /opt/cream-pipe-relay
node server/relay.mjs --host 127.0.0.1 --port 8787
```

- 默认监听 `127.0.0.1:8787`。
- 如果监听非回环地址，必须设置管理员密码，否则启动会被拒绝。
- 管理页在 `http://127.0.0.1:8787/`，使用 HTTP Basic Auth；默认管理员用户名是 `admin`。
- 没有设置管理员密码时（仅限回环地址），服务会为本次运行生成一个随机密码并打印在终端；重启后会变化。生产环境请用环境变量固定密码。
- 桌面客户端填写的服务器地址就是这里的地址；中转接口是 `POST /api/steam`，只接受白名单内的 Steamworks Web API 接口。

### 参数与环境变量

| CLI 参数 | 环境变量 | 默认值 | 说明 |
|---|---|---|---|
| `--host` | `CREAM_PIPE_RELAY_HOST` | `127.0.0.1` | 监听地址 |
| `--port` | `CREAM_PIPE_RELAY_PORT` | `8787` | HTTP 端口 |
| `--data-dir` | `CREAM_PIPE_RELAY_DATA_DIR` | 见下 | 数据目录（也兼容 `CREAM_PIPE_DATA_DIR`） |
| `--admin-user` | `CREAM_PIPE_RELAY_ADMIN_USER` | `admin` | 管理页 Basic Auth 用户名 |
| `--admin-password` | `CREAM_PIPE_RELAY_ADMIN_PASSWORD` | 空 | 管理页密码；非回环地址必填 |
| — | `CREAM_PIPE_RELAY_SECRET` | 空 | 固定加密密钥；不设置时在数据目录生成 `relay-storage.key` |

默认数据目录：Linux `~/.config/cream-pipe-relay`，macOS `~/Library/Application Support/cream-pipe-relay`，Windows `%APPDATA%\cream-pipe-relay`。

数据目录里的 `relay.json` 保存加密后的 Steamworks Web API 密钥和客户端访问密钥；`relay-storage.key` 是本地加密密钥。请限制该目录权限，不要公开。

## 配置流程

1. 打开管理页，输入管理员用户名和密码（浏览器会弹出 Basic Auth 登录框）。
2. 在「Steamworks Web API 密钥」里填写 32 位十六进制 Publisher 密钥并保存，点「测试密钥」确认 Steam 接受了它。密钥只保存在服务器上，桌面客户端不会拿到。
3. 在「桌面客户端连接」里复制：
   - **服务器地址**；
   - **访问密钥**（由服务器生成）。
4. 打开桌面工具的「设置 → Steamworks Web API 密钥」，切到「服务器中转」选项卡，填入服务器地址和访问密钥，保存后点「测试连接」。
5. 之后工具里的已知 App 列表、后台 Depot、构建历史、分支、上线/回滚等 Web API 请求都会先发给中转服务器；服务器校验访问密钥后，用服务器保存的 Steamworks 密钥调用 Steam，再把原始响应返回桌面客户端。

管理页的「重新生成访问密钥」会立即使所有已配置的桌面客户端失效；生成后需要把新密钥重新填到各客户端。管理页的「获取密钥」链接打开 Steamworks 后台的 Web API 密钥页面。

### 白名单接口

中转服务器只代理以下 Steamworks Web API 调用，并限制每个接口可带的参数：

- `GET /ISteamApps/GetPartnerAppListForWebAPIKey/v2/`
- `GET /ISteamApps/GetAppDepotVersions/v1/`
- `GET /ISteamApps/GetAppBetas/v1/`
- `GET /ISteamApps/GetAppBuilds/v1/`
- `POST /ISteamApps/SetAppBuildLive/v2/`

### 客户端请求格式

桌面客户端发：

```http
POST /api/steam
Authorization: Bearer <服务器访问密钥>
Content-Type: application/json

{ "endpoint": "/ISteamApps/GetAppBuilds/v1/", "method": "GET", "params": { "appid": "480000", "count": 20 } }
```

服务器返回：

```json
{ "ok": true, "status": 200, "text": "<Steam 原始响应>" }
```

未授权、请求不在白名单、服务器还没配置 Steamworks 密钥、连不上 Steam 等情况会返回 `ok: false` 和对应错误码/说明。

## 反向代理与 HTTPS

管理页使用 Basic Auth，客户端接口使用独立的 Bearer 访问密钥。公网部署请使用 HTTPS，并限制管理页来源。`deploy/nginx.conf.example` 是一份只做 TLS 终止和反向代理的示例：

```bash
cp deploy/nginx.conf.example /etc/nginx/sites-available/cream-pipe-relay.conf
# 改 server_name 和证书路径后启用
```

Nginx 只需要把整个站点的请求代理到中转服务器；服务器自己负责管理页和 `/api/steam`。

## systemd

仓库里的 `deploy/cream-pipe-relay.service` 可以改路径后直接使用：

```bash
sudo cp deploy/cream-pipe-relay.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now cream-pipe-relay
```

服务文件里已经预留 `CREAM_PIPE_RELAY_DATA_DIR`、`CREAM_PIPE_RELAY_ADMIN_PASSWORD` 和 `CREAM_PIPE_RELAY_SECRET` 三个环境变量；生产环境请务必修改管理员密码。

## 安全提醒

- 中转服务器能使用你的 Steamworks Publisher Web API 密钥调用 Steam API，请保护管理密码、访问密钥和数据目录。
- 访问密钥是 Bearer 令牌；泄露后立即在管理页重新生成，并更新所有桌面客户端。
- Steamworks 密钥只保存在服务器上，不会出现在桌面工具的设置或请求里。
- `CREAM_PIPE_RELAY_SECRET` 一旦更改，旧数据目录里加密保存的 Steamworks 密钥和访问密钥将无法解密，需要重新配置。
- 不要把管理页或 API 暴露在没有 HTTPS 的公网环境里。
