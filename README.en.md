# Cream Pipe

A more modern, convenient Steam Pipe GUI with support for Windows, macOS, Linux, and Web self-hosting. Manage all your Apps and Depots with one SteamSDK installation and handle configuration checks, file checks, preview uploads, real uploads, branches and publishing from a graphical interface.

[中文](README.md)

![Cream Pipe UI preview](docs/preview.png)

## Features

- **Multiple Apps and Depots**: one SDK manages every local App. The sidebar supports folders, drag-and-drop ordering and color markers. Creating an App generates only `app_*.vdf` and its project folder; add platform Depots one by one from the App page via **+ New depot**. AppIDs can be picked from known Apps or history; Apps that already exist locally are pushed to the bottom and cannot be selected.
- **Project folders**: new Apps default to `project folder root\<App name>`. The default root is empty until you choose one in Settings; you can also set an App's project folder on its page. Each Depot defaults to a platform subfolder, but any Depot can use its own content folder; paths and scripts open in the file manager with one click.
- **Drag-and-drop import**: drop a game folder or archive into the window to detect its platform, file count, size and suspicious files, then pick an existing Depot or create a new one. Supported formats: `.zip`, `.7z`, `.rar`, `.tar`, `.tar.gz` / `.tgz`, `.tar.xz` / `.txz`, `.tar.bz2` / `.tbz2`. Content is copied into the platform folder under the project folder after that folder is cleared.
- **Checks and uploads**:
  - **Check config**: validates VDFs, Depot references, paths, AppID conflicts and configuration integrity;
  - **Check files**: checks the current Depot for invalid names, long paths, case collisions, symlinks, empty folders, `.DS_Store` and suspicious debug files;
  - **Preview upload**: runs the full build pipeline without uploading or publishing;
  - **Upload**: starts a real upload after a second confirmation, with cancellation, live logs and per-App build history.
- **Branches and publishing builds**: the branch panel selects the vdf `SetLive` branch (only non-`default` branches are offered; "No branch" builds without publishing). With a Publisher-level Steamworks Web API key, the **Publish builds** panel can read backend builds, set a build live or roll it back.
- **VDFs and credentials**: VDF writes use line-level edits that preserve your comments and formatting. The Steam password and Web API key use the OS secure storage in the desktop app and are encrypted on the server in web mode. Without a Web API key, backend Depot lookups fall back to steamcmd.
- **Interface languages**: switch instantly between 17 UI languages (Simplified / Traditional Chinese, English, 日本語, 한국어, Русский, Español, Português, Deutsch, Français, Italiano, Polski, Türkçe, Українська, ไทย, Tiếng Việt, Bahasa Indonesia), with follow-system as the default; plurals, numbers and list separators follow each language's conventions.
- **Self-hosted web edition**: GitHub Actions produces `Cream-Pipe-web-<version>.tar.gz` (plain Node backend + static frontend, no Electron required). nginx can serve the static files and reverse-proxy `/api/` to the Node backend, or the Node backend can serve both the frontend and API directly. File operations, steamcmd builds and Steamworks Web API calls run in the server process, and the Publisher key stays on the server and is never sent to the browser. See [web deployment](docs/web-deployment.en.md) for setup and nginx configuration.
- **Extras**: a local content server using the SDK's bundled `ContentServer`, clearing achievements for the current local Steam account and App, and update checks with incremental updates.

## Quick start

1. On first launch, follow the guide to choose the **SteamSDK path** (the folder containing `tools\ContentBuilder`) and sign in to Steam, or finish this later in Settings.
2. Click **＋** at the top of the sidebar to create an App: enter only its AppID, name and description. Creating it writes `app_*.vdf` and creates its project folder — no platforms are selected and no Depots are created yet. The default project folder root can be changed in Settings.
3. Open the App and click **+ New depot** at the top right of the Depot card to add platform Depots and confirm their content folders.
4. Drag a game folder or archive into the window to import content, or organize the content folders manually.
5. Run **Check config** → **Check files** → **Preview upload**, then **Upload** once everything looks good.

## Settings

| Setting | Description |
|---|---|
| SDK path | Folder containing `tools\ContentBuilder`, e.g. `D:\SteamSDK`; choose it on first use |
| Default project folder location | Parent folder for new App project folders; empty by default until you choose one in Settings or on the App page |
| Steam account / password | Used for steamcmd sign-in; the account name is not an email, and the password is optional and encrypted (locally in the desktop app, on the server in web mode) |
| Steamworks Web API key | Publisher-level key used for reading builds and publishing / rolling back; encrypted locally in the desktop app and stored on the server in web mode |
| Language | 17 languages (Simplified / Traditional Chinese, English, 日本語, 한국어, Русский, Español, Português, Deutsch, Français, Italiano, Polski, Türkçe, Українська, ไทย, Tiếng Việt, Bahasa Indonesia) / follow system |
| UI zoom | 80%–150% |
| Local content server | Uses the SDK's `ContentServer` for local testing; the port is configurable in Settings |

## Troubleshooting

**Check config / check files fails**
Make sure the SDK path in Settings points to the folder containing `tools\ContentBuilder`. If `builder\steamcmd.exe` is missing, run steamcmd once so it can update itself. Settings lists the missing files.

**`build.ps1` / `check.ps1` is shown in red**
These scripts ship with Cream Pipe; they are not part of the official SDK. They are installed automatically at launch, when switching the SDK path, or before checks and uploads. If the folder is read-only, use **Install / repair scripts** in Settings.

**Why is there no `default` branch option?**
Steam's `SetLive` does not accept `default`. To publish a build to the default branch of a released App, use **Publish builds** and confirm it in the Steam mobile app.

**How do I deploy the web edition?**
Download `Cream-Pipe-web-<version>.tar.gz` from GitHub Actions Artifacts or the latest Release, extract it, and run `node server/web.cjs --host 127.0.0.1 --port 8787`; nginx can also serve the static files and reverse-proxy `/api/` to the backend. Requires Node.js 20+ and a readable/writable SteamSDK / steamcmd on the server. See [web deployment](docs/web-deployment.en.md) for details and environment variables.

**A to-do item says a Depot is outside the project folder**
That Depot's `contentroot` points outside the project folder. If that is intentional, ignore the item; otherwise edit the Depot's content folder or use "Rearrange Depots by project folder".

## Known limitations

- Clearing achievements is currently Windows-only (it automates the Windows Steam window).
- On Linux / macOS, auto-update downloads the matching package and opens its location instead of replacing the app automatically; installation is manual.
- The web edition is intended for a single admin / trusted users: all browser connections share one server state; a browser still can’t open the server’s file manager, but folder pickers browse the server through an in-page folder browser; folders and archives can be dropped directly, with folders uploaded to a temporary server directory first (slower for large folders — archives are recommended).
- The built-in login console in the web edition on Linux servers depends on `node-pty` prebuilt binaries (the current bundle has no Linux prebuild); if it is unavailable, sign in with the account and password in Settings instead.

## Development

Vue 3 + Electron + Tailwind CSS v4 + GSAP, with icons from Tabler Icons, electron-vite for building and electron-builder for packaging.

```powershell
pnpm install
pnpm dev             # development
pnpm test            # run unit tests
pnpm web             # build, then start the plain Node web backend on 127.0.0.1:8787
pnpm web:bundle      # build the deployable bundle release/Cream-Pipe-web-<version>.tar.gz
pnpm build           # build to out/
pnpm build:unpacked  # creates release/win-unpacked/Cream Pipe.exe
pnpm dist            # installer + portable
pnpm dist:portable   # portable only
pnpm dist:win        # Windows (installer + portable)
pnpm dist:mac        # macOS (dmg + zip, x64 + arm64)
pnpm dist:linux      # Linux (AppImage + deb)
```

For networks in mainland China:

```powershell
$env:ELECTRON_MIRROR='https://npmmirror.com/mirrors/electron/'
$env:ELECTRON_BUILDER_BINARIES_MIRROR='https://npmmirror.com/mirrors/electron-builder-binaries/'
```

Main-process code lives in `src/main/`:

| File | Purpose |
|---|---|
| `index.js` | Main entry point, window lifecycle, IPC dispatch and web backend startup |
| `handlers/` | Domain-specific IPC handlers (settings, Steam, Apps, login, builds, updates, etc.) |
| `sdk.js` + `sdk-*.js` | App / Depot CRUD, scanning, paths and problem checks (split into focused modules) |
| `vdf.js` / `vdf-edit.js` | VDF parsing, line-level edits and templates |
| `steamapi.js` | Steamworks Web API |
| `steamcmdinfo.js` | Parsing steamcmd `+app_info_print` output |
| `preflight.js` | Pre-upload file checks |
| `archive.js` / `dropzone.js` | Archive extraction and drag-and-drop import |
| `web-server.js` | Web HTTP / SSE server (static frontend and `/api/`) |
| `runner.js` | PowerShell / steamcmd process output streaming |
| `scripts.js` | Installs and checks the bundled `build.ps1` / `check.ps1` |
| `store.js` | Settings and credential storage |
| `updater.js` | Update checks and incremental updates |

Renderer code lives in `src/renderer/src/`: components in `components/`, state split into `stores/`, the shared icon entry in `icons.js` (Tabler Icons), and styles in `style.css`. The deployable web bundle is built by `scripts/build-web-bundle.mjs` and the plain Node launcher is `scripts/web-node.cjs`; unit tests live in `test/` and run with `pnpm test`.

Windows uses the bundled `build.ps1` / `check.ps1`; Linux and macOS use `resources/scripts/linux/build.mjs` and `check.mjs` (run by Electron's built-in Node). These scripts can also run standalone from the command line with Node.js 18+; see [resources/scripts/linux/README.md](resources/scripts/linux/README.md) for arguments and environment variables.

## About

Cream Pipe is an independent third-party tool, not affiliated with Valve and not an official Valve or Steam product. Steam, SteamPipe, Steamworks and related names and marks belong to Valve.
