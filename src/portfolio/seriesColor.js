import { useEffect, useState } from 'react'

// 從封面圖抓出系列主色，當作玩具盒的包裝色。
// 偏向飽和度高的像素，再調成粉嫩的馬卡龍色（深色字讀得清楚）。

const cache = new Map()
const FALLBACK = 'hsl(335 80% 86%)'

function rgbToHsl(r, g, b) {
  r /= 255
  g /= 255
  b /= 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  if (max === min) return [0, 0, l]
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  let h
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0)
  else if (max === g) h = (b - r) / d + 2
  else h = (r - g) / d + 4
  return [h * 60, s, l]
}

function extract(img) {
  const size = 32
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(img, 0, 0, size, size)
  const { data } = ctx.getImageData(0, 0, size, size)

  // 依色相分 12 桶，用飽和度加權，取最重的那桶
  const buckets = Array.from({ length: 12 }, () => ({ w: 0, h: 0, s: 0 }))
  for (let i = 0; i < data.length; i += 4) {
    const [h, s, l] = rgbToHsl(data[i], data[i + 1], data[i + 2])
    if (l < 0.12 || l > 0.92 || s < 0.2) continue
    const w = s * (1 - Math.abs(l - 0.5))
    const b = buckets[Math.floor(h / 30) % 12]
    b.w += w
    b.h += h * w
    b.s += s * w
  }
  const best = buckets.reduce((a, b) => (b.w > a.w ? b : a))
  if (best.w === 0) return FALLBACK
  const hue = Math.round(best.h / best.w)
  const sat = Math.round(Math.min(Math.max((best.s / best.w) * 100, 55), 85))
  return `hsl(${hue} ${sat}% 85%)`
}

export function useSeriesColor(src) {
  const [color, setColor] = useState(() => cache.get(src) ?? FALLBACK)

  useEffect(() => {
    if (!src) return
    if (cache.has(src)) {
      setColor(cache.get(src))
      return
    }
    let alive = true
    const img = new Image()
    img.onload = () => {
      let c = FALLBACK
      try {
        c = extract(img)
      } catch {
        /* 圖片讀不到像素時用預設色 */
      }
      cache.set(src, c)
      if (alive) setColor(c)
    }
    img.src = src
    return () => {
      alive = false
    }
  }, [src])

  return color
}
