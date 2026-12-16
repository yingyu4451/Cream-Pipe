# Web deployment (Node + nginx)

Cream Pipe's web edition is a **plain Node backend + static frontend** — no Electron, display server or xvfb required. nginx serves the static files and reverse-proxies `/api/` to the Node backend. SteamSDK file operations, steamcmd builds and Steamworks Web API calls all run in that Node process.

> Steamworks asks that Publisher-level Web API keys be used from a trusted server, never directly from a client. The browser only talks to your Cream Pipe server; requests to `partner.steam-api.com` originate from the Node backend, and the key never reaches the browser.

## Where to get the web deployment package

The GitHub Actions "构建" workflow builds a web deployment package on every run:

- In the run's Artifacts: `Cream-Pipe-web`
- On `v*` tag releases it is also attached to the GitHub Release as `Cream-Pipe-web-<version>.tar.gz`

It is built on `main` pushes and manual workflow runs, independently of the desktop installers. The web edition is served only through this bundle (or the `pnpm web` development command); the desktop installers no longer expose a `--web` web-server mode.

## Package layout

Extract `cream-pipe-web/` (for example to `/opt/cream-pipe-web`):

```text
cream-pipe-web/
├── package.json
├── server/web.cjs              # Node backend launcher
├── out/main/index.js           # compiled main-process code (web mode)
├── out/renderer/               # static frontend — nginx root points here
├── resources/scripts/          # bundled build / check scripts
├── node_modules/               # 7zip-bin / node-pty / node-unrar-js
├── deploy/nginx.conf.example
├── deploy/cream-pipe-web.service
└── docs/web-deployment*.md
```

`server/web.cjs` runs the same main-process bundle under plain Node through a small Electron shim, so Electron is not required on the server.

## Start the backend

Requires Node.js 20+ (CI uses Node 24). The server also needs a SteamSDK with steamcmd, readable/writable by the user running the backend.

```bash
cd /opt/cream-pipe-web
node server/web.cjs --host 127.0.0.1 --port 8787
```

- Behind nginx, bind to `127.0.0.1`; the Node backend does not need a password in that case.
- If the Node backend is exposed directly, a password is required (startup is refused on non-loopback hosts without one):

```bash
CREAM_PIPE_WEB_PASSWORD='use-a-strong-password' node server/web.cjs --host 0.0.0.0 --port 8787
```

The backend also serves the static files itself (`http://127.0.0.1:8787` works without nginx), but letting nginx serve `out/renderer` is recommended.

### Options and environment variables

| CLI option | Environment variable | Default | Description |
|---|---|---|---|
| `--host` | `CREAM_PIPE_WEB_HOST` | `127.0.0.1` | Bind address |
| `--port` | `CREAM_PIPE_WEB_PORT` | `8787` | HTTP port |
| `--user` | `CREAM_PIPE_WEB_USER` | `admin` | Basic auth username |
| `--password` | `CREAM_PIPE_WEB_PASSWORD` | empty | Basic auth password; required for non-loopback hosts |
| — | `CREAM_PIPE_DATA_DIR` | see below | Server data directory (settings, credentials, keys, upload staging) |
| — | `CREAM_PIPE_WEB_SECRET` | empty | Fixed encryption secret; otherwise a `web-storage.key` file is generated in the data directory |

Default data directory: Linux `~/.config/cream-pipe-web`, macOS `~/Library/Application Support/cream-pipe-web`, Windows `%APPDATA%\cream-pipe-web`. It is separate from the desktop app's data directory.

### systemd example

The repository's `deploy/cream-pipe-web.service` can be adapted directly:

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

## nginx configuration

Serve the static files with nginx and proxy only `/api/` to the Node backend. Disable proxy buffering for SSE so build logs and progress events are not delayed:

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

A complete example is in the bundle at `deploy/nginx.conf.example`. Put HTTPS in front for public deployments (for example issue a certificate with certbot and switch `listen` to `443 ssl`). Basic passwords, Steam passwords and build logs must not travel over plain HTTP.

Caddy can also reverse-proxy the whole app (`reverse_proxy 127.0.0.1:8787`) and serve static files itself; for nginx, the split setup above is recommended.

## Configure Steamworks on the server

1. Open the page in a browser, go to Settings and point **SDK path** to the folder containing `tools\ContentBuilder` on the server (the folder picker in web mode lets you browse and select a folder on the server in a page dialog).
2. Enter the Publisher-level **Steamworks Web API key**. It stays on the server; the UI only shows its last 4 characters. The Node backend encrypts it at rest with AES-256-GCM; the key comes from `CREAM_PIPE_WEB_SECRET` or `web-storage.key` (mode 600) in the data directory. Protect that directory or set `CREAM_PIPE_WEB_SECRET` explicitly.
3. Creating Apps, checking/uploading builds and publishing/rolling back in **Publish builds** then all run on the server; the browser only sends same-origin `/api/invoke` and `/api/events` requests.

## Differences in web mode

- Designed for a single admin / trusted users: all browser connections share one server state; it is not multi-tenant.
- No window controls or auto-update; update the server bundle manually.
- Server file paths cannot be opened in a browser file manager: path links become copyable text and clicking shows an unsupported message. Folder pickers open an in-page browser for folders on the server.
- Browsers can drop local folders or archives directly (zip / 7z / rar / tar / tar.gz / tgz / tar.xz / txz / tar.bz2 / tbz2). Both are uploaded to a temporary server directory first and deleted after import; folders are uploaded file by file, which is slower than an archive when the content is large.
- The **Open steamcmd** system-terminal button is hidden; use the built-in login console. The console needs the `node-pty` prebuilt binaries (the bundle ships Windows and macOS x64/arm64 ones); on Linux servers without a compiled `pty.node` the console reports unavailable and you can sign in with the saved account/password instead.
- The browser CSP is restricted to the same origin, and the page itself never calls `partner.steam-api.com` directly.

## Security notes

This tool can write files, run build scripts and call Steamworks APIs on the server. Restrict access, use HTTPS, protect the data directory and keep the server build up to date; never expose a password-less web instance to the public internet.
