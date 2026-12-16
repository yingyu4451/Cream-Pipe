/**
 * App 配置的「待处理问题」计算（从 sdk.js 拆出）。
 *
 * 每条问题都是 `{ key, params }`：key 是中文模板，params 是里面的路径/数字。
 * 界面按当前语言渲染（英文查字典）—— 这里不需要 i18n，纯逻辑可在 Node 下测试。
 */

import fs from 'node:fs'
import path from 'node:path'

/** 一条问题：key 里的 {name} 对应 params[name] */
export function problem(key, params) {
  return params ? { key, params } : { key }
}

export function collectProblems({ appId, contentRoot, depots, appText }) {
  const problems = []
  if (!appId) problems.push(problem('app vdf 里没有 AppID'))
  // App 层的 ContentRoot 是**项目文件夹**（各平台构建的父目录）。
  // 一个 App 管多平台时每个 depot 都有自己的 contentroot，这里只要有一个位置就行，
  // 只有「App 没写、某个 depot 也没写」才是真问题。
  const needAppRoot = depots.some((d) => !d.missing && !d.contentRoot)
  if (!contentRoot && needAppRoot) problems.push(problem('app vdf 和 depot 脚本里都没有 ContentRoot'))
  if (contentRoot && !fs.existsSync(contentRoot)) {
    problems.push(problem('项目文件夹不存在：{path}', { path: contentRoot }))
  }

  // 两个 Depot 的内容目录重叠 = 同一批文件被传进两个 Depot。
  // 更常见也更危险的是「一个是另一个的父目录」—— 父目录那个 depot 会把子平台的构建
  // 一起传上去（比如 win64 的 depot 写成项目文件夹本身，macOS 的构建也跟着上）。
  const norm = (s) => path.resolve(String(s)).replace(/[\\/]+$/, '').toLowerCase()
  const roots = depots
    .filter((d) => !d.missing && d.contentRoot)
    .map((d) => ({ d, r: norm(d.contentRoot) }))
  for (let i = 0; i < roots.length; i++) {
    for (let j = i + 1; j < roots.length; j++) {
      const a = roots[i]
      const b = roots[j]
      if (a.r === b.r) {
        problems.push(
          problem('Depot {a} 和 {b} 的内容目录是同一个：{root}', {
            a: a.d.id,
            b: b.d.id,
            root: a.d.contentRoot
          })
        )
      } else if (a.r.startsWith(b.r + path.sep) || b.r.startsWith(a.r + path.sep)) {
        const outer = a.r.startsWith(b.r + path.sep) ? b : a
        const inner = outer === a ? b : a
        problems.push(
          problem(
            'Depot {outer} 的内容目录 {outerRoot} 套着 Depot {inner} 的 {innerRoot} —— 构建时会把对方的文件一起传上去',
            {
              outer: outer.d.id,
              outerRoot: outer.d.contentRoot,
              inner: inner.d.id,
              innerRoot: inner.d.contentRoot
            }
          )
        )
      }
    }
  }

  // Depot 的内容目录不在项目文件夹里 —— 拖进 Downloads 里的现成构建时会这样。
  // 不报的话界面头部显示的是项目文件夹，真正上传的是另一处，两者看不出区别。
  if (contentRoot) {
    const base = norm(contentRoot)
    for (const { d, r } of roots) {
      if (r !== base && !r.startsWith(base + path.sep)) {
        problems.push(
          problem('Depot {id} 上传的是 {root}，不在项目文件夹 {base} 里', {
            id: d.id,
            root: d.contentRoot,
            base: contentRoot
          })
        )
      }
    }
  }

  const open = (appText.match(/\{/g) || []).length
  const close = (appText.match(/\}/g) || []).length
  if (open !== close) {
    problems.push(problem('app vdf 花括号不配对：{open} 个 { / {close} 个 }', { open, close }))
  }

  for (const d of depots) {
    if (d.missing) {
      problems.push(problem('Depot {id} 引用的脚本不存在：{file}', { id: d.id, file: d.file }))
      continue
    }
    if (!d.idMatches) {
      problems.push(problem('DepotID 不一致：app 写 {app}，{file} 写 {depot}', { app: d.id, file: d.file, depot: d.depotId }))
    }
    if (!d.hasFileMapping) problems.push(problem('{file} 缺少 FileMapping 块', { file: d.file }))
    if (d.analysis.exists && d.analysis.suspicious.length) {
      problems.push(
        problem(
          '{file}：还有 {n} 个疑似调试文件会被上传',
          { file: d.file, n: d.analysis.suspicious.length }
        )
      )
    }
  }
  return problems
}
