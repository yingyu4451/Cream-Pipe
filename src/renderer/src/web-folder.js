/**
 * 浏览器拖入文件夹时的目录遍历：把 FileSystemDirectoryEntry 读成
 * 「带相对路径的文件列表」，随后由 web-api.js 逐个上传到服务器临时目录。
 */

function readEntries(reader) {
  return new Promise((resolve, reject) => reader.readEntries(resolve, reject))
}

function entryFile(fileEntry) {
  return new Promise((resolve, reject) => fileEntry.file(resolve, reject))
}

export async function collectDroppedFolder(entry) {
  const files = []
  async function walk(dir, prefix) {
    const reader = dir.createReader()
    for (;;) {
      const batch = await readEntries(reader)
      if (!batch.length) break
      for (const child of batch) {
        const rel = prefix ? `${prefix}/${child.name}` : child.name
        if (child.isFile) {
          files.push({ file: await entryFile(child), path: rel })
        } else if (child.isDirectory) {
          await walk(child, rel)
        }
      }
    }
  }
  await walk(entry, '')
  return { name: entry.name || 'folder', files }
}
