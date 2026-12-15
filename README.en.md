# Cream Pipe

A modern, convenient desktop front end for the old `steamcmd` / SteamPipe upload workflow shipped with the Steamworks SDK.

Cream Pipe is a Windows / Linux / macOS desktop app for Steam developers: manage all of your Apps and Depots with one SteamSDK installation and handle configuration, checks, previews, uploads and publishing from a graphical interface.

[中文](README.md)

## Download

- [Latest release](https://github.com/yingyu4451/Cream-Pipe/releases/latest)
- Windows installer: `Cream-Pipe-x.y.z-setup.exe`, supports automatic updates, installs to `D:\Cream Pipe` by default
- Windows portable: `Cream-Pipe-x.y.z-portable.exe`, no installation required; replace it manually when updating
- Linux x64: `Cream-Pipe-x.y.z-linux-x86_64.AppImage` and `Cream-Pipe-x.y.z-linux-amd64.deb`
- macOS: `Cream-Pipe-x.y.z-mac-x64.dmg` / `Cream-Pipe-x.y.z-mac-arm64.dmg` (plus matching zip builds)
- macOS builds are unsigned and not notarized: on first launch, right-click the app in Finder and choose Open; Linux AppImages need `chmod +x`
- Upgrading from SteamSDK Tool: on first launch of the packaged Cream Pipe app, settings, Steam account, encrypted credentials, Web API key and Depot platform cache are copied from `%APPDATA%\steamsdk-tool` to `%APPDATA%\cream-pipe`. The old folder is kept as a backup.

## What it solves

SteamPipe uploads normally mean `steamcmd` plus a pile of `.vdf` files. Cream Pipe brings that into one window:

- No need to copy the SDK for every Demo / Playtest / release App;
- One project folder per App, with one Depot per platform, uploaded together in one build;
- No more copying Depot IDs from Steamworks or hand-editing VDFs;
- Configuration checks and a real pre-upload file scan before shipping;
- View backend builds, set a build live or roll back from the same app.

## Features

### Multiple Apps and Depots

- One SteamSDK installation manages all local Apps; folders, drag-and-drop ordering and folder colours are supported in the sidebar;
- New App wizard: enter a name and AppID, choose platforms, and generate `app_*.vdf` plus `depot_*.vdf` files automatically;
- One project folder per App, with each platform bound to its own Depot;
- AppID lookup from your allowed Apps and the history; **apps that already exist locally are placed at the bottom of the dropdown and cannot be selected**, preventing duplicate bindings.

### Project folders

- New Apps default to `project-folder-root\<App name>\<platform>`;
- The default root is empty until you choose one in **Settings → Default project folder location** (for example `D:\SteamBuilds`); without it, new Apps require choosing each platform's content folder manually;
- Individual Depots can still point to their own content folder;
- Paths and scripts can be opened in Explorer with one click.

### Drag-and-drop import

Drag a **game folder or `.zip` archive** into the window:

1. Cream Pipe detects the platform, file count, total size and suspicious files;
2. Pick an existing Depot or create a new one;
3. The game content is copied into `project folder\<platform>` after clearing that folder's old contents;
4. Only `.zip` is supported; extract `.7z` / `.rar` manually first.

### Checks and uploads

- **Check configuration**: validates VDFs, Depot references, paths, AppID conflicts and configuration integrity;
- **Check files**: checks invalid names, long paths, case collisions, symlinks, empty directories, `.DS_Store` and suspicious debug files;
- **Preview upload**: runs the complete build pipeline without uploading or publishing, to verify configuration and exclusions;
- **Upload**: starts a real upload after a second confirmation; supports cancelling, live logs and per-App build history;
- The bundled `build.ps1` / `check.ps1` scripts can be installed or repaired from Settings. They live in the SDK's `tools\ContentBuilder` folder and can also be used from the command line.

### Branches and publishing builds

- The branch panel selects the vdf `SetLive` branch; the UI calls it a "branch", and **`default` is never offered** (Steam's `SetLive` does not accept `default`);
- "No branch" means the build is generated without publishing to any branch;
- The **Publish builds** panel reads backend builds and can set a build live or roll it back:
  - Reading builds and setting them live require a Publisher-level Steamworks Web API key;
  - Setting the `default` branch live for a released App requires confirmation in the Steam mobile app.

### VDFs and credentials

- VDF writes use line-level edits and preserve your comments and formatting;
- The Steam password and Web API key are encrypted with Windows DPAPI and stored locally; only the current Windows user can decrypt them;
- No Steamworks administrator account is required. When no Web API key is configured, backend Depot lookups fall back to steamcmd.

### Extras

- Local content server using the SDK's bundled `ContentServer`, for testing without uploading;
- Clear achievements for the current local Steam account and App;
- Chinese / English UI, follows the system language and switches instantly;
- Update checks and incremental updates;
- Every button that opens the browser has an icon.

## Quick start

1. Download and run `Cream-Pipe-x.y.z-setup.exe` (or use the portable build);
2. The first-run guide helps you confirm the **SteamSDK path** and **Steam account**; you can skip it;
3. Click **＋** at the top of the sidebar to create an App: enter a name and AppID, choose platforms and confirm the content folders. The default project-folder root can be changed in Settings;
4. Drag a game folder or `.zip` into the window to import a Depot, or create one manually with **New depot**;
5. Run **Check configuration** → **Check files** → **Preview upload**, then **Upload** once everything looks good;
6. To publish or roll back, add a Web API key in Settings and open **Publish builds**.

## Settings

| Setting | Description |
|---|---|
| SDK path | Folder containing `tools\ContentBuilder`, e.g. `D:\SteamSDK`; choose it on first use |
| Default project folder location | Parent folder for new App project folders; empty by default until you choose one |
| Steam account / password | Used for steamcmd sign-in; the account name is not an email, and the password is optional and encrypted |
| Steamworks Web API key | Publisher-level key used for reading builds and publishing/rolling back; stored encrypted locally |
| Language | Chinese / English / follow system |
| UI zoom | 80%–150% |
| Local content server | Uses the SDK's `ContentServer` for local testing; the default port is configurable in Settings |

## Troubleshooting

**Check configuration / check files fails**
Make sure the SDK path in Settings points to the folder containing `tools\ContentBuilder`. If `builder\steamcmd.exe` is missing, run steamcmd once so it can update itself. Settings shows which files are missing.

**`build.ps1` / `check.ps1` is shown in red**
These two scripts are bundled with Cream Pipe (they are not part of the official SDK). They are installed automatically at launch, when switching the SDK path, or before checks/uploads. If the folder is read-only, use **Install / repair scripts** in Settings.

**Why is there no `default` branch option?**
Steam's `SetLive` does not accept `default`. To publish a build to the default branch of a released App, use **Publish builds** and confirm it in the Steam mobile app.

**Nothing happens when I drag in an archive**
Only `.zip` is supported. Extract `.7z` / `.rar` first and drag in the extracted folder.

**A "to do" item says a Depot is outside the project folder**
That Depot's `contentroot` points outside its App project folder. If that is intentional, ignore the item; otherwise edit the Depot content folder or use "Rearrange Depots by project folder".

## Known limitations

- Builds are provided for Windows x64, Linux x64 (AppImage / deb) and macOS x64 / arm64 (dmg / zip); macOS builds are unsigned and not notarized;
- Clearing achievements is currently Windows-only (it automates the Windows Steam window);
- On Linux / macOS, auto-update downloads the matching package and opens its location instead of replacing the app automatically;
- `SetLive` cannot be set to `default`;
- `FileExclusion` does not exclude empty directories;
- Drag-and-drop import only supports `.zip`;
- Depot deletion, renaming and similar backend management still happen on the Steamworks website;
- Some backend operations require a Steamworks Web API key, and publishing to `default` for a released App requires confirmation in the Steam mobile app.

## Stack and development

Vue 3 + Electron + Tailwind CSS v4 + GSAP, with [Lucide](https://lucide.dev) icons, electron-vite for building and electron-builder for packaging.

```powershell
pnpm install
pnpm dev             # development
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
| `index.js` | Main entry point and IPC |
| `vdf.js` / `vdf-edit.js` | VDF parsing, line-level edits and templates |
| `sdk.js` | App / Depot CRUD, scanning, paths and problem checks |
| `steamapi.js` | Steamworks Web API |
| `steamcmdinfo.js` | Parsing steamcmd `+app_info_print` output |
| `preflight.js` | Pre-upload file checks |
| `dropzone.js` | Folder / zip drag-and-drop import |
| `runner.js` | PowerShell / steamcmd process output streaming |
| `scripts.js` | Installs and checks the bundled `build.ps1` / `check.ps1` |
| `store.js` | Settings and credential storage |
| `updater.js` | GitHub Releases update checks and incremental updates |

### Publishing a release

1. Update `version` in `package.json`;
2. Write a complete `docs/release-notes/release-notes-<version>.md` (the workflow uses it when present, otherwise falls back to generated notes);
3. Commit and push `main`, then create and push the `vX.Y.Z` tag. GitHub Actions builds Windows, Linux and macOS packages and creates or updates the GitHub Release.

### Linux / macOS scripts

The Windows `build.ps1` / `check.ps1` scripts are untouched. Linux and macOS use the bundled Node scripts (run with Electron's built-in Node, no PowerShell required):

- `resources/scripts/linux/build.mjs` for building/uploading;
- `resources/scripts/linux/check.mjs` for configuration and content checks.

The same scripts can also be run as standalone command-line tools (Node.js 18+). See [resources/scripts/linux/README.md](resources/scripts/linux/README.md) for usage, arguments and environment variables.

## Links

- Repository: [yingyu4451/Cream-Pipe](https://github.com/yingyu4451/Cream-Pipe)
- Issues: [github.com/yingyu4451/Cream-Pipe/issues](https://github.com/yingyu4451/Cream-Pipe/issues)
- Releases: [github.com/yingyu4451/Cream-Pipe/releases](https://github.com/yingyu4451/Cream-Pipe/releases)

## About

Cream Pipe is an independent third-party tool and is **not affiliated with Valve or officially supported by Valve**. It provides a more modern, convenient graphical interface for the `steamcmd` / SteamPipe upload tools that ship with the Steamworks SDK. Steam, SteamPipe, Steamworks and related names and marks belong to Valve.
