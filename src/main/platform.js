import { spawnSync } from 'node:child_process'

/** 当前运行平台判断。Windows 路径保持原样，其它平台走独立的 Node 脚本。 */
export const isWindows = process.platform === 'win32'
export const isMac = process.platform === 'darwin'
export const isLinux = process.platform === 'linux'

/** Steamworks SDK 不同平台放 steamcmd 的目录：builder / builder_osx / builder_linux */
export function steamcmdBuilderDirName() {
  if (isWindows) return 'builder'
  if (isMac) return 'builder_osx'
  return 'builder_linux'
}

export function steamcmdFileName() {
  return isWindows ? 'steamcmd.exe' : 'steamcmd'
}

/** 随工具安装到 ContentBuilder 的脚本名：Windows 用 PowerShell，其它平台用 Node 脚本 */
export function scriptFileNames() {
  return isWindows
    ? { build: 'build.ps1', check: 'check.ps1' }
    : { build: 'build.mjs', check: 'check.mjs' }
}

/** Node 脚本在 resources/scripts 下的子目录（Windows 保持原目录布局不动） */
export function bundledScriptsSubdir() {
  return isWindows ? '' : 'linux'
}

/** 结束进程树：Windows 用 taskkill；Unix 优先杀 detached 进程组 */
export function killTree(child, { detached = false } = {}) {
  const pid = Number(child?.pid || 0)
  if (!pid) return
  if (isWindows) {
    try {
      spawnSync('taskkill', ['/pid', String(pid), '/T', '/F'], { windowsHide: true })
    } catch {
      try {
        child.kill('SIGKILL')
      } catch {
        /* ignore */
      }
    }
    return
  }
  try {
    if (detached) process.kill(-pid, 'SIGKILL')
    else process.kill(pid, 'SIGKILL')
  } catch {
    try {
      child.kill('SIGKILL')
    } catch {
      /* ignore */
    }
  }
}
