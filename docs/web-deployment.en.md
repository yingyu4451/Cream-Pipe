# Web deployment

Cream Pipe can run in web mode: the application itself runs on your server, and the browser only displays the UI. SteamSDK file operations, steamcmd builds and Steamworks Web API calls all happen in the server process.

> Steamworks asks that Publisher-level Web API keys be used from a trusted server, never directly from a client. With web mode the browser only talks to your Cream Pipe server; requests to `partner.steam-api.com` originate on the server and the key never reaches the browser. The desktop app's direct Steam API mode still exists, but use web mode (behind your trusted server / intranet) where Valve's server-side requirement applies.

## Start

Run the Cream Pipe build with `--web` on the server (the Windows package works as-is). Make sure the SteamSDK is installed on the server and the current OS user can read/write the SDK and project folders.

Local access only (defaults to `127.0.0.1:8787`, no password):

```powershell
"Cream Pipe.exe" --web --port 8787
```

Open `http://127.0.0.1:8787`.

Web mode has no window; stop the process (or press Ctrl+C) to shut the server down.

Listening on anything other than loopback requires a password, otherwise startup is refused:

```powershell
$env:CREAM_PIPE_WEB_USER = 'admin'      # optional, defaults to admin
$env:CREAM_PIPE_WEB_PASSWORD = 'use-a-strong-password'
"Cream Pipe.exe" --web --host 0.0.0.0 --port 8787
```

Open `http://SERVER-IP:8787`; the browser will ask for HTTP Basic credentials. `--password` also works but appears in the process list, so prefer the environment variable.

For development, `pnpm web` builds and starts the server on `127.0.0.1:8787`.

### Options and environment variables

| CLI option | Environment variable | Default | Description |
|---|---|---|---|
| `--host` | `CREAM_PIPE_WEB_HOST` | `127.0.0.1` | Bind address; `0.0.0.0` listens on every interface |
| `--port` | `CREAM_PIPE_WEB_PORT` | `8787` | HTTP port |
| `--user` | `CREAM_PIPE_WEB_USER` | `admin` | Basic auth username |
| `--password` | `CREAM_PIPE_WEB_PASSWORD` | empty | Basic auth password; required for non-loopback hosts |

## Recommended: reverse proxy with HTTPS

Web mode itself serves plain HTTP. On public or untrusted networks, put a TLS-terminating reverse proxy (Caddy, Nginx, ...) in front of it — Basic passwords and Steam passwords must not travel over plain HTTP.

Caddy example (automatic certificates; add `basic_auth` if you want another layer):

```caddyfile
cream.example.com {
  reverse_proxy 127.0.0.1:8787
}
```

Keep the app bound to loopback in this setup, for example `"Cream Pipe.exe" --web --port 8787`.

Nginx example (disable proxy buffering so SSE logs/progress are not delayed):

```nginx
location / {
  proxy_pass http://127.0.0.1:8787;
  proxy_http_version 1.1;
  proxy_set_header Host $host;
  proxy_buffering off;
  proxy_read_timeout 3600s;
}
```

## Configure Steamworks on the server

1. In Settings, point **SDK path** to the folder containing `tools\ContentBuilder` on the server (the folder picker in web mode asks for an absolute server path).
2. The **Steamworks Web API key** is saved and used on the server; the UI only shows its last 4 characters, and the browser never receives the full key.
3. Create Apps, check/upload builds, or use **Publish builds** to set a build live or roll it back — all of it runs on the server.

Login credentials and the Web API key are still stored encrypted with Electron's `safeStorage` on the server (DPAPI on Windows, readable only by the current OS user). On Linux/macOS a working system keyring is needed; headless Linux servers can use `xvfb-run -a` and should verify that `safeStorage` is available.

## Differences in web mode

- No window controls, tray or auto-update; update the server build manually.
- Server file paths cannot be opened in the browser's file manager: path links become copyable text and clicking them shows an unsupported message. Folder picking asks for an absolute path on the server instead.
- Browsers cannot drop local folders directly: **archives work** (zip / 7z / rar / tar / tar.gz / tgz / tar.xz / txz / tar.bz2 / tbz2). They are uploaded to a temporary server directory first and deleted after import. Compress folders locally before dropping them.
- The **Open steamcmd** system-terminal button is hidden; use the built-in login console (node-pty on the server).
- The web server is intended for a single admin / trusted users: all connections share the same server state and it is not a multi-tenant service.

## Security notes

This tool can write files, run build scripts and call Steamworks APIs on the server. Restrict access, use HTTPS and keep the server build up to date; never expose a password-less web instance to the public internet.
