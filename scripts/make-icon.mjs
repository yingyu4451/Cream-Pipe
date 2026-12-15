/**
 * 生成应用图标（build/icon.png 256x256 + build/icon.ico）。
 * 不依赖任何图形库：手写 PNG（zlib + CRC32）和 BMP(DIB)，再拼成 ICO 容器。
 *
 *   node scripts/make-icon.mjs
 *
 * 图形：深蓝圆角底 + 奶油色 C 形弯管 + 从开口升起的蒸汽圆点（Cream Pipe）。
 *
 * ICO 里放 7 个尺寸（16/24/32/48/64/128/256）：
 * taskbar、Alt+Tab、资源管理器小图标各用各的尺寸，只放一个 256 会让
 * Windows 自己去缩，缩出来的小图会糊。256 用 PNG 负载，其余用 BMP(DIB)
 * —— shell 对小尺寸的 PNG 条目支持历来不稳，BMP 最保险。
 */
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'

const BASE = 256
const SIZES = [16, 24, 32, 48, 64, 128, 256]
const OUT_DIR = path.resolve('build')

/* ---------------- PNG 编码 ---------------- */

const CRC_TABLE = (() => {
  const t = new Int32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c
  }
  return t
})()

function crc32(buf) {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const typeBuf = Buffer.from(type, 'ascii')
  const crcBuf = Buffer.alloc(4)
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0)
  return Buffer.concat([len, typeBuf, data, crcBuf])
}

function encodePng(width, height, rgba) {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 6 // RGBA
  ihdr[10] = 0
  ihdr[11] = 0
  ihdr[12] = 0

  // 每行前面加一个 filter 字节 0
  const stride = width * 4
  const raw = Buffer.alloc((stride + 1) * height)
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride)
  }

  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0))
  ])
}

/* ---------------- BMP(DIB) 编码（ICO 里的小尺寸用） ---------------- */

/** 32 位 BGRA + 全 0 的 AND 掩码；行序自下而上，这是 ICO 内 BMP 的规矩 */
function encodeDib(rgba, size) {
  const header = Buffer.alloc(40)
  header.writeUInt32LE(40, 0) // biSize
  header.writeInt32LE(size, 4) // biWidth
  header.writeInt32LE(size * 2, 8) // biHeight = XOR 高 + AND 高
  header.writeUInt16LE(1, 12) // biPlanes
  header.writeUInt16LE(32, 14) // biBitCount
  header.writeUInt32LE(0, 16) // biCompression = BI_RGB

  const xorStride = size * 4
  const xor = Buffer.alloc(xorStride * size)
  for (let y = 0; y < size; y++) {
    const src = (size - 1 - y) * xorStride // 自下而上
    for (let x = 0; x < size; x++) {
      const s = src + x * 4
      const d = y * xorStride + x * 4
      xor[d] = rgba[s + 2] // B
      xor[d + 1] = rgba[s + 1] // G
      xor[d + 2] = rgba[s] // R
      xor[d + 3] = rgba[s + 3] // A
    }
  }

  const andStride = Math.ceil(size / 32) * 4 // 1bpp，每行补到 4 字节
  const and = Buffer.alloc(andStride * size) // 全 0 = 「不透明」，透明度交给 alpha

  header.writeUInt32LE(xor.length + and.length, 20) // biSizeImage

  return Buffer.concat([header, xor, and])
}

/* ---------------- 画图工具 ---------------- */

const clamp01 = (v) => Math.max(0, Math.min(1, v))
const mix = (a, b, t) => a + (b - a) * t

/** 圆角矩形覆盖度（带 1px 抗锯齿） */
function roundRectCoverage(x, y, size, radius) {
  const cx = Math.min(Math.max(x, radius), size - radius)
  const cy = Math.min(Math.max(y, radius), size - radius)
  const dx = x - cx
  const dy = y - cy
  const d = Math.sqrt(dx * dx + dy * dy)
  return clamp01(radius - d + 0.5)
}

/** 点是否在三角形内（重心法），返回 0/1 */
function inTriangle(px, py, ax, ay, bx, by, cx, cy) {
  const v0x = cx - ax
  const v0y = cy - ay
  const v1x = bx - ax
  const v1y = by - ay
  const v2x = px - ax
  const v2y = py - ay
  const d00 = v0x * v0x + v0y * v0y
  const d01 = v0x * v1x + v0y * v1y
  const d02 = v0x * v2x + v0y * v2y
  const d11 = v1x * v1x + v1y * v1y
  const d12 = v1x * v2x + v1y * v2y
  const denom = d00 * d11 - d01 * d01
  if (Math.abs(denom) < 1e-9) return 0
  const u = (d11 * d02 - d01 * d12) / denom
  const v = (d00 * d12 - d01 * d02) / denom
  return u >= 0 && v >= 0 && u + v <= 1 ? 1 : 0
}

/** 凸四边形：拆成两个三角形 */
function inQuad(px, py, p) {
  return (
    inTriangle(px, py, p[0], p[1], p[2], p[3], p[4], p[5]) ||
    inTriangle(px, py, p[0], p[1], p[4], p[5], p[6], p[7])
  )
}

/* ---------------- 图形 ---------------- */

// Steam 的蓝
const BG_TOP = [0x2f, 0x51, 0x6e]
const BG_BOT = [0x12, 0x1a, 0x24]
const RIM = [0x66, 0xc0, 0xf4]

const CUBE_TOP = [0x8f, 0xd4, 0xfa] // 顶面最亮
const CUBE_LEFT = [0x3f, 0x92, 0xc9] // 左面中间
const CUBE_RIGHT = [0x24, 0x5c, 0x8c] // 右面最暗
const ARROW = [0xea, 0xf6, 0xff]

/* 写进 Buffer 前必须收口：NaN 会被 Buffer 静默写成 0（曾经因为少写两个逗号，
 * ARROW 变成单元素数组 → g/b 变 NaN → 箭头渲染成纯红，很难看出是数据问题）。 */
const byte = (v) => (Number.isFinite(v) ? Math.max(0, Math.min(255, Math.round(v))) : 0)

/** 按目标尺寸画一张 RGBA 图。几何坐标按 size/256 缩放，小尺寸多超采样一点。 */
function renderLegacy(size) {
  const k = size / BASE
  const SS = size <= 32 ? 8 : 4
  const px = Buffer.alloc(size * size * 4)

  /** 4x4（或 8x8）超采样，边缘平滑很多（图标缩到 16px 也不毛） */
  function cover(fn, x, y) {
    let hit = 0
    for (let sy = 0; sy < SS; sy++) {
      for (let sx = 0; sx < SS; sx++) {
        hit += fn(x + (sx + 0.5) / SS, y + (sy + 0.5) / SS)
      }
    }
    return hit / (SS * SS)
  }

  // 等距立方体：顶面中心 (128,118)，半宽 58，菱形半高 34，侧面下沉 50
  const C = { x: 128 * k, y: 118 * k, hw: 58 * k, hh: 34 * k, drop: 50 * k }
  const topC = [C.x, C.y]
  const topR = [C.x + C.hw, C.y + C.hh]
  const topB = [C.x, C.y + C.hh * 2]
  const topL = [C.x - C.hw, C.y + C.hh]
  const botL = [topL[0], topL[1] + C.drop]
  const botB = [topB[0], topB[1] + C.drop]
  const botR = [topR[0], topR[1] + C.drop]

  const FACE_TOP = [...topC, ...topR, ...topB, ...topL]
  const FACE_LEFT = [...topL, ...topB, ...botB, ...botL]
  const FACE_RIGHT = [...topB, ...topR, ...botR, ...botB]

  // 箭头：杆 + 三角头，画在箱子下面，被箱子盖住下半截
  const SHAFT = [119 * k, 40 * k, 137 * k, 150 * k]
  const HEAD = [96 * k, 74 * k, 160 * k, 74 * k, 128 * k, 22 * k]

  const inArrow = (x, y) =>
    (x >= SHAFT[0] && x < SHAFT[2] && y >= SHAFT[1] && y < SHAFT[3] ? 1 : 0) ||
    inTriangle(x, y, HEAD[0], HEAD[1], HEAD[2], HEAD[3], HEAD[4], HEAD[5])

  const radius = 54 * k
  const rimY = 3 * k
  const rimSize = size - 6 * k
  const rimRadius = 51 * k
  const glowCx = 92 * k
  const glowCy = 40 * k
  const glowR = 210 * k

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4

      const bg = cover((qx, qy) => roundRectCoverage(qx, qy, size, radius), x, y)
      if (bg <= 0) continue

      const t = y / (size - 1)
      let r = mix(BG_TOP[0], BG_BOT[0], t)
      let g = mix(BG_TOP[1], BG_BOT[1], t)
      let b = mix(BG_TOP[2], BG_BOT[2], t)

      // 顶部一盏冷光，让图标不是死板的纯渐变
      const glow = clamp01(1 - Math.hypot(x - glowCx, y - glowCy) / glowR) ** 2
      r = mix(r, RIM[0], glow * 0.16)
      g = mix(g, RIM[1], glow * 0.16)
      b = mix(b, RIM[2], glow * 0.16)

      // 1px 内描边
      const inner = bg - cover((qx, qy) => roundRectCoverage(qx, qy - rimY, rimSize, rimRadius), x + rimY, y)
      const rim = clamp01(inner) * 0.3
      r = mix(r, RIM[0], rim)
      g = mix(g, RIM[1], rim)
      b = mix(b, RIM[2], rim)

      // 箭头
      const a = cover(inArrow, x, y)
      if (a > 0) {
        r = mix(r, ARROW[0], a)
        g = mix(g, ARROW[1], a)
        b = mix(b, ARROW[2], a)
      }

      // 箱子压在最上面
      const ft = cover((qx, qy) => inQuad(qx, qy, FACE_TOP), x, y)
      const fl = cover((qx, qy) => inQuad(qx, qy, FACE_LEFT), x, y)
      const fr = cover((qx, qy) => inQuad(qx, qy, FACE_RIGHT), x, y)

      if (ft > 0) {
        r = mix(r, CUBE_TOP[0], ft)
        g = mix(g, CUBE_TOP[1], ft)
        b = mix(b, CUBE_TOP[2], ft)
      }
      if (fl > 0) {
        r = mix(r, CUBE_LEFT[0], fl)
        g = mix(g, CUBE_LEFT[1], fl)
        b = mix(b, CUBE_LEFT[2], fl)
      }
      if (fr > 0) {
        r = mix(r, CUBE_RIGHT[0], fr)
        g = mix(g, CUBE_RIGHT[1], fr)
        b = mix(b, CUBE_RIGHT[2], fr)
      }

      px[i] = byte(r)
      px[i + 1] = byte(g)
      px[i + 2] = byte(b)
      px[i + 3] = byte(bg * 255)
    }
  }

  return px
}

/* ---------------- Cream Pipe 图标图形 ----------------
   深蓝圆角底 + 奶油色弯管（C 形，右侧开口）+ 上升的蒸汽圆点。
   主体只用几何形状，逐像素超采样，保证 16px 任务栏图标仍然清楚。 */

const CP_BG_TOP = [0x22, 0x3b, 0x51]
const CP_BG_BOT = [0x0d, 0x17, 0x22]
const CP_RIM = [0xf4, 0xe4, 0xc6]
const CP_LIGHT = [0xff, 0xf5, 0xdf]
const CP_DARK = [0xcf, 0xa5, 0x6c]
const CP_SHADE = [0xad, 0x7c, 0x47]
const CP_STEAM = [0xfb, 0xef, 0xd9]

function renderLetterC(size) {
  const SS = size <= 32 ? 8 : 4
  const px = Buffer.alloc(size * size * 4)
  const scale = BASE / size
  const clamp = (v) => Math.max(0, Math.min(1, v))

  // 弯管：圆心 (116, 140)，中心线半径 52，管径 32，右侧留 80° 开口
  const CX = 116
  const CY = 140
  const R = 52
  const HW = 16
  const GAP = (40 * Math.PI) / 180
  const capA = { x: CX + R * Math.cos(GAP), y: CY - R * Math.sin(GAP) }
  const capB = { x: CX + R * Math.cos(GAP), y: CY + R * Math.sin(GAP) }
  const pipeDist = (x, y) => {
    const dx = x - CX
    const dy = y - CY
    const d = Math.hypot(dx, dy)
    let best = Infinity
    if (Math.abs(Math.atan2(dy, dx)) >= GAP) best = Math.abs(d - R) - HW
    best = Math.min(best, Math.hypot(x - capA.x, y - capA.y) - HW)
    best = Math.min(best, Math.hypot(x - capB.x, y - capB.y) - HW)
    return best
  }

  // 开口上方升起的三颗奶油色蒸汽
  const steam = [
    { x: 187, y: 83, r: 13, a: 1 },
    { x: 207, y: 58, r: 9, a: 0.85 },
    { x: 222, y: 35, r: 6, a: 0.62 }
  ]

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let rr = 0
      let gg = 0
      let bb = 0
      let inside = 0
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const qx = (x + (sx + 0.5) / SS) * scale
          const qy = (y + (sy + 0.5) / SS) * scale
          const bgCover = roundRectCoverage(qx, qy, BASE, 54)
          if (bgCover < 0.5) continue
          inside++

          let t = clamp(qy / (BASE - 1))
          let c = [
            mix(CP_BG_TOP[0], CP_BG_BOT[0], t),
            mix(CP_BG_TOP[1], CP_BG_BOT[1], t),
            mix(CP_BG_TOP[2], CP_BG_BOT[2], t)
          ]

          // 顶部偏右的暖光
          const gl = clamp(1 - Math.hypot(qx - 188, qy - 32) / 190) ** 2
          c = [
            mix(c[0], CP_RIM[0], gl * 0.16),
            mix(c[1], CP_RIM[1], gl * 0.16),
            mix(c[2], CP_RIM[2], gl * 0.16)
          ]

          // 细描边
          if (bgCover < 0.985) {
            c = [
              mix(c[0], CP_RIM[0], 0.26),
              mix(c[1], CP_RIM[1], 0.26),
              mix(c[2], CP_RIM[2], 0.26)
            ]
          }

          // 弯管柔和投影
          if (pipeDist(qx, qy - 4) <= 0) {
            c = [mix(c[0], 0, 0.32), mix(c[1], 0, 0.32), mix(c[2], 0, 0.32)]
          }

          if (pipeDist(qx, qy) <= 0) {
            const d = Math.hypot(qx - CX, qy - CY)
            const grad = clamp(((qx - 42) + (qy - 70)) / 350)
            c = [
              mix(CP_LIGHT[0], CP_DARK[0], grad),
              mix(CP_LIGHT[1], CP_DARK[1], grad),
              mix(CP_LIGHT[2], CP_DARK[2], grad)
            ]
            // 外沿高光 / 内沿阴影：让奶油管看起来有厚度
            if (d > R + 5) {
              const hi = clamp((d - (R + 5)) / (HW - 5)) * 0.42
              c = [mix(c[0], 255, hi), mix(c[1], 252, hi), mix(c[2], 244, hi)]
            } else if (d < R - 4) {
              const sh = clamp((R - 4 - d) / (HW - 4)) * 0.35
              c = [
                mix(c[0], CP_SHADE[0], sh),
                mix(c[1], CP_SHADE[1], sh),
                mix(c[2], CP_SHADE[2], sh)
              ]
            }
          }

          for (const s of steam) {
            if (Math.hypot(qx - s.x, qy - s.y) <= s.r) {
              c = [
                mix(c[0], CP_STEAM[0], s.a),
                mix(c[1], CP_STEAM[1], s.a),
                mix(c[2], CP_STEAM[2], s.a)
              ]
            }
          }
          rr += c[0]
          gg += c[1]
          bb += c[2]
        }
      }
      const i = (y * size + x) * 4
      if (inside > 0) {
        px[i] = byte(rr / inside)
        px[i + 1] = byte(gg / inside)
        px[i + 2] = byte(bb / inside)
        px[i + 3] = byte((inside / (SS * SS)) * 255)
      }
    }
  }
  return px
}

/* ---------------- Cream Pipe 物品化图标 ----------------
   深蓝圆角底上放一根奶油色弯管（物品）：
   竖管从底部升起、在顶部弯向右侧，带法兰环，右端是深色开口，口上升起三颗蒸汽。
   不是字母 C，而是一根「管子」。 */

function renderPipeElbow(size) {
  const SS = size <= 32 ? 8 : 4
  const px = Buffer.alloc(size * size * 4)
  const scale = BASE / size
  const clamp = (v) => Math.max(0, Math.min(1, v))
  const segDist = (x, y, ax, ay, bx, by) => {
    const dx = bx - ax
    const dy = by - ay
    const l2 = dx * dx + dy * dy
    const t = clamp(((x - ax) * dx + (y - ay) * dy) / l2)
    return Math.hypot(x - (ax + dx * t), y - (ay + dy * t))
  }
  const inRR = (x, y, cx, cy, hw, hh, r) => {
    const dx = Math.max(Math.abs(x - cx) - (hw - r), 0)
    const dy = Math.max(Math.abs(y - cy) - (hh - r), 0)
    return dx * dx + dy * dy <= r * r
  }
  const inEllipse = (x, y, cx, cy, rx, ry) =>
    ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1

  // 弯管中心线：竖管 (96,150)-(96,200) → 圆心 (140,150)、半径 44 的四分之一弯 → 横管 (140,106)-(184,106)
  const tubeDist = (x, y) => {
    let d = Math.min(
      segDist(x, y, 96, 150, 96, 200) - 30,
      segDist(x, y, 140, 106, 184, 106) - 30
    )
    const dx = x - 140
    const dy = y - 150
    const ang = Math.atan2(dy, dx)
    if (ang <= -Math.PI / 2 && ang >= -Math.PI) {
      d = Math.min(d, Math.abs(Math.hypot(dx, dy) - 44) - 30)
    }
    return d
  }
  const inBaseFlange = (x, y) => inRR(x, y, 96, 200, 42, 9, 6)
  const inEndFlange = (x, y) => inRR(x, y, 176, 106, 8, 38, 6)

  // 右端口上升起的三颗奶油色蒸汽
  const steam = [
    { x: 203, y: 64, r: 12, a: 1 },
    { x: 217, y: 43, r: 8, a: 0.84 },
    { x: 227, y: 25, r: 5, a: 0.62 }
  ]

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let rr = 0
      let gg = 0
      let bb = 0
      let inside = 0
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const qx = (x + (sx + 0.5) / SS) * scale
          const qy = (y + (sy + 0.5) / SS) * scale
          const bgCover = roundRectCoverage(qx, qy, BASE, 54)
          if (bgCover < 0.5) continue
          inside++

          let t = clamp(qy / (BASE - 1))
          let c = [
            mix(CP_BG_TOP[0], CP_BG_BOT[0], t),
            mix(CP_BG_TOP[1], CP_BG_BOT[1], t),
            mix(CP_BG_TOP[2], CP_BG_BOT[2], t)
          ]
          const gl = clamp(1 - Math.hypot(qx - 188, qy - 32) / 190) ** 2
          c = [
            mix(c[0], CP_RIM[0], gl * 0.16),
            mix(c[1], CP_RIM[1], gl * 0.16),
            mix(c[2], CP_RIM[2], gl * 0.16)
          ]
          if (bgCover < 0.985) {
            c = [
              mix(c[0], CP_RIM[0], 0.26),
              mix(c[1], CP_RIM[1], 0.26),
              mix(c[2], CP_RIM[2], 0.26)
            ]
          }

          // 管子的柔和投影
          if (
            tubeDist(qx, qy - 4) <= 0 ||
            inBaseFlange(qx, qy - 4) ||
            inEndFlange(qx, qy - 4)
          ) {
            c = [mix(c[0], 0, 0.3), mix(c[1], 0, 0.3), mix(c[2], 0, 0.3)]
          }

          const grad = clamp(((qx - 40) + (qy - 50)) / 330)
          const cream = [
            mix(CP_LIGHT[0], CP_DARK[0], grad),
            mix(CP_LIGHT[1], CP_DARK[1], grad),
            mix(CP_LIGHT[2], CP_DARK[2], grad)
          ]
          const blend = (col, a) => {
            c = [mix(c[0], col[0], a), mix(c[1], col[1], a), mix(c[2], col[2], a)]
          }

          if (tubeDist(qx, qy) <= 0) {
            blend(cream, 1)
            // 管身反光：竖管左侧、横管上侧、弯头外弧
            if (
              segDist(qx, qy, 79, 160, 79, 194) <= 4 ||
              segDist(qx, qy, 144, 89, 164, 89) <= 4
            ) {
              blend([255, 249, 236], 0.42)
            }
            const dx = qx - 140
            const dy = qy - 150
            const ang = Math.atan2(dy, dx)
            if (
              ang <= -Math.PI / 2 &&
              ang >= -Math.PI &&
              Math.abs(Math.hypot(dx, dy) - 56) <= 3.5
            ) {
              blend([255, 249, 236], 0.38)
            }
          }

          // 两端法兰环
          if (inBaseFlange(qx, qy)) {
            blend([235, 205, 154], 0.95)
            blend([255, 246, 226], clamp((200 - qy) / 18) * 0.25)
          }
          if (inEndFlange(qx, qy)) {
            blend([226, 194, 142], 0.95)
            blend([255, 246, 226], clamp((106 - qy + 38) / 76) * 0.2)
          }

          // 右端管口：奶油色外圈 + 深色内腔
          if (inEllipse(qx, qy, 196, 106, 18, 31)) {
            blend([216, 182, 128], 1)
          }
          if (inEllipse(qx, qy, 197, 106, 10, 22)) {
            blend([15, 28, 40], 1)
          }

          for (const s of steam) {
            if (Math.hypot(qx - s.x, qy - s.y) <= s.r) blend(CP_STEAM, s.a)
          }
          rr += c[0]
          gg += c[1]
          bb += c[2]
        }
      }
      const i = (y * size + x) * 4
      if (inside > 0) {
        px[i] = byte(rr / inside)
        px[i + 1] = byte(gg / inside)
        px[i + 2] = byte(bb / inside)
        px[i + 3] = byte((inside / (SS * SS)) * 255)
      }
    }
  }
  return px
}

/* ---------------- Cream Pipe 图标：奶油为主、管道为辅 ----------------
   主体是挤出来的奶油漩涡（三层奶油 + 向上卷起的尖），
   下方是一截深蓝金属管口 / 法兰，作为承托奶油的「管道」次级元素。 */

const SWIRL_LIGHT = [0xff, 0xfb, 0xf1]
const SWIRL_MID = [0xf5, 0xe4, 0xc5]
const SWIRL_SHADE = [0xd2, 0xaa, 0x6e]
const PIPE_LIGHT = [0x9c, 0xc1, 0xd8]
const PIPE_MID = [0x5a, 0x86, 0xa5]
const PIPE_DARK = [0x2f, 0x4f, 0x67]

function render(size) {
  const SS = size <= 32 ? 8 : 4
  const px = Buffer.alloc(size * size * 4)
  const scale = BASE / size
  const clamp = (v) => Math.max(0, Math.min(1, v))
  const segDist = (x, y, ax, ay, bx, by) => {
    const dx = bx - ax
    const dy = by - ay
    const l2 = dx * dx + dy * dy
    const t = clamp(((x - ax) * dx + (y - ay) * dy) / l2)
    return Math.hypot(x - (ax + dx * t), y - (ay + dy * t))
  }
  const bezierDist = (x, y, p0, p1, p2) => {
    let best = Infinity
    let prev = p0
    for (let i = 1; i <= 20; i++) {
      const t = i / 20
      const u = 1 - t
      const p = [
        u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
        u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]
      ]
      best = Math.min(best, segDist(x, y, prev[0], prev[1], p[0], p[1]))
      prev = p
    }
    return best
  }
  const inEllipse = (x, y, cx, cy, rx, ry) =>
    ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1
  const inRR = (x, y, cx, cy, hw, hh, r) => {
    const dx = Math.max(Math.abs(x - cx) - (hw - r), 0)
    const dy = Math.max(Math.abs(y - cy) - (hh - r), 0)
    return dx * dx + dy * dy <= r * r
  }
  const inCream = (x, y) =>
    inEllipse(x, y, 128, 166, 64, 34) ||
    inEllipse(x, y, 126, 128, 51, 30) ||
    inEllipse(x, y, 130, 92, 38, 25) ||
    Math.hypot(x - 138, y - 68) <= 19 ||
    Math.hypot(x - 149, y - 50) <= 13 ||
    Math.hypot(x - 158, y - 34) <= 8
  const inPipe = (x, y) => inRR(x, y, 128, 202, 36, 22, 10)
  const inFlange = (x, y) => inRR(x, y, 128, 216, 46, 8, 5)
  const grooves = [
    { p0: [76, 154], p1: [128, 202], p2: [182, 152], hw: 3.6 },
    { p0: [88, 117], p1: [128, 158], p2: [170, 118], hw: 3.4 },
    { p0: [102, 86], p1: [132, 116], p2: [160, 86], hw: 3.0 }
  ]

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let rr = 0
      let gg = 0
      let bb = 0
      let inside = 0
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const qx = (x + (sx + 0.5) / SS) * scale
          const qy = (y + (sy + 0.5) / SS) * scale
          const bgCover = roundRectCoverage(qx, qy, BASE, 54)
          if (bgCover < 0.5) continue
          inside++

          let t = clamp(qy / (BASE - 1))
          let c = [
            mix(CP_BG_TOP[0], CP_BG_BOT[0], t),
            mix(CP_BG_TOP[1], CP_BG_BOT[1], t),
            mix(CP_BG_TOP[2], CP_BG_BOT[2], t)
          ]
          const gl = clamp(1 - Math.hypot(qx - 186, qy - 30) / 190) ** 2
          c = [
            mix(c[0], CP_RIM[0], gl * 0.16),
            mix(c[1], CP_RIM[1], gl * 0.16),
            mix(c[2], CP_RIM[2], gl * 0.16)
          ]
          if (bgCover < 0.985) {
            c = [
              mix(c[0], CP_RIM[0], 0.26),
              mix(c[1], CP_RIM[1], 0.26),
              mix(c[2], CP_RIM[2], 0.26)
            ]
          }
          const blend = (col, a) => {
            c = [mix(c[0], col[0], a), mix(c[1], col[1], a), mix(c[2], col[2], a)]
          }

          // 投影：奶油和管道都往右下投一层柔和暗影
          if (inCream(qx, qy - 5) || inPipe(qx, qy - 4) || inFlange(qx, qy - 4)) {
            blend([0, 0, 0], 0.28)
          }

          // 次级元素：承托奶油的金属管口 + 法兰
          if (inPipe(qx, qy)) {
            const u = clamp((qx - 92) / 72)
            c = [
              mix(PIPE_LIGHT[0], PIPE_DARK[0], u),
              mix(PIPE_LIGHT[1], PIPE_DARK[1], u),
              mix(PIPE_LIGHT[2], PIPE_DARK[2], u)
            ]
          }
          if (inFlange(qx, qy)) {
            const u = clamp((qx - 82) / 92)
            c = [
              mix(PIPE_LIGHT[0], PIPE_MID[0], u * 0.85),
              mix(PIPE_LIGHT[1], PIPE_MID[1], u * 0.85),
              mix(PIPE_LIGHT[2], PIPE_MID[2], u * 0.85)
            ]
            blend([255, 255, 255], clamp((216 - qy) / 16) * 0.22)
          }

          // 主元素：奶油漩涡
          if (inCream(qx, qy)) {
            const g = clamp(((qx - 60) + (qy - 40)) / 300)
            c = [
              mix(SWIRL_LIGHT[0], SWIRL_MID[0], g),
              mix(SWIRL_LIGHT[1], SWIRL_MID[1], g),
              mix(SWIRL_LIGHT[2], SWIRL_MID[2], g)
            ]
            // 左上柔光，让奶油更蓬松
            const soft = clamp(1 - Math.hypot(qx - 96, qy - 108) / 105) ** 2
            blend([255, 255, 255], soft * 0.22)
            // 挤出的漩涡纹理（只落在奶油范围内）
            for (const gr of grooves) {
              if (bezierDist(qx, qy, gr.p0, gr.p1, gr.p2) <= gr.hw) {
                blend(SWIRL_SHADE, 0.62)
              }
            }
          }

          rr += c[0]
          gg += c[1]
          bb += c[2]
        }
      }
      const i = (y * size + x) * 4
      if (inside > 0) {
        px[i] = byte(rr / inside)
        px[i + 1] = byte(gg / inside)
        px[i + 2] = byte(bb / inside)
        px[i + 3] = byte((inside / (SS * SS)) * 255)
      }
    }
  }
  return px
}

/* ---------------- 拼 ICO ---------------- */

function buildIco(entries) {
  const dir = Buffer.alloc(6)
  dir.writeUInt16LE(0, 0) // reserved
  dir.writeUInt16LE(1, 2) // type = icon
  dir.writeUInt16LE(entries.length, 4)

  let offset = 6 + entries.length * 16
  const table = []
  const blobs = []
  for (const e of entries) {
    const row = Buffer.alloc(16)
    row[0] = e.size >= 256 ? 0 : e.size // 256 用 0 表示
    row[1] = e.size >= 256 ? 0 : e.size
    row[2] = 0 // palette
    row[3] = 0 // reserved
    row.writeUInt16LE(1, 4) // planes
    row.writeUInt16LE(32, 6) // bit count
    row.writeUInt32LE(e.data.length, 8)
    row.writeUInt32LE(offset, 12)
    table.push(row)
    blobs.push(e.data)
    offset += e.data.length
  }

  return Buffer.concat([dir, ...table, ...blobs])
}

/* ---------------- 写文件 ---------------- */

fs.mkdirSync(OUT_DIR, { recursive: true })

const rendered = new Map()
for (const size of SIZES) rendered.set(size, render(size))

const png256 = encodePng(256, 256, rendered.get(256))
fs.writeFileSync(path.join(OUT_DIR, 'icon.png'), png256)

const entries = SIZES.map((size) => ({
  size,
  // 256 用 PNG，其余用 BMP —— shell 对小尺寸 PNG 条目的支持历来不稳
  data: size >= 256 ? png256 : encodeDib(rendered.get(size), size)
}))

const ico = buildIco(entries)
fs.writeFileSync(path.join(OUT_DIR, 'icon.ico'), ico)

console.log('build/icon.png', png256.length, 'bytes')
console.log('build/icon.ico', ico.length, 'bytes ——', entries.length, '个尺寸')
for (const e of entries) {
  console.log(`   ${String(e.size).padStart(3)}x${String(e.size).padEnd(3)}  ${String(e.data.length).padStart(6)} bytes  ${e.size >= 256 ? 'PNG' : 'BMP'}`)
}
