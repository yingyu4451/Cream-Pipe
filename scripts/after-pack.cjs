/**
 * electron-builder afterPack 钩子：补齐随包二进制的执行权限。
 *
 * 7zip-bin 的 npm 包里 Linux/macOS 的 7za 是 0644，node-pty 的 macOS spawn-helper
 * 也可能缺少执行位；解包后的目录可写，这里统一 chmod 755，AppImage/dmg 才会把它带进去。
 */
const fs = require('node:fs')
const path = require('node:path')

function chmodBinaries(dir, names) {
  let changed = 0
  if (!fs.existsSync(dir)) return changed
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name)
    if (entry.isDirectory()) changed += chmodBinaries(p, names)
    else if (entry.isFile() && names.includes(entry.name)) {
      try {
        fs.chmodSync(p, 0o755)
        changed += 1
      } catch {
        /* 权限改不了不应导致打包失败 */
      }
    }
  }
  return changed
}

exports.afterPack = async (context) => {
  if (context.electronPlatformName === 'win32') return

  const roots = [path.join(context.appOutDir, 'resources', 'app.asar.unpacked', 'node_modules')]
  // macOS：appOutDir 可能是包含 .app 的父目录，也可能直接就是 .app
  const appName =
    (context.packager && context.packager.appInfo && context.packager.appInfo.productFilename) ||
    'Cream Pipe'
  roots.push(
    path.join(context.appOutDir, `${appName}.app`, 'Contents', 'Resources', 'app.asar.unpacked', 'node_modules'),
    path.join(context.appOutDir, 'Contents', 'Resources', 'app.asar.unpacked', 'node_modules')
  )
  if (fs.existsSync(context.appOutDir)) {
    for (const name of fs.readdirSync(context.appOutDir)) {
      if (name.endsWith('.app')) {
        roots.push(
          path.join(context.appOutDir, name, 'Contents', 'Resources', 'app.asar.unpacked', 'node_modules')
        )
      }
    }
  }

  let changed = 0
  const seen = new Set()
  for (const root of roots) {
    if (seen.has(root) || !fs.existsSync(root)) continue
    seen.add(root)
    changed += chmodBinaries(root, ['7za', 'spawn-helper'])
  }
  if (changed) console.log(`[afterPack] chmod +x ${changed} bundled binaries`)
}
