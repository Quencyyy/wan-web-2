// 作品資料：目前從 assets/image/Theme Doll/<序號>.<英文名>/ 讀取。
// 每個資料夾放 content.txt（第一行 ## 標題，其餘為說明）、Cover*.webp 封面、其他圖片。
// 之後從 Discord 匯出的作品也會整理成同樣的結構。

import themeDollCover from '../assets/cover/theme-doll.webp'
import mapArtCover from '../assets/cover/map-art.webp'
import interiorCover from '../assets/cover/interior-decor.webp'
import faceCover from '../assets/cover/face-paint.webp'
import eventsCover from '../assets/cover/Events.webp'

export const categories = [
  { id: 'theme-doll', name: '主題娃娃', en: 'Theme Doll', cover: themeDollCover },
  { id: 'map-art', name: '地圖畫', en: 'Map Art', cover: mapArtCover },
  { id: 'interior', name: '內飾裝潢', en: 'Interior Decor', cover: interiorCover },
  { id: 'face-paint', name: '臉譜', en: 'Face Paint', cover: faceCover },
  { id: 'events', name: '活動', en: 'Events', cover: eventsCover },
]

const textModules = import.meta.glob('../assets/image/Theme Doll/*/content.txt', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const imageModules = import.meta.glob('../assets/image/Theme Doll/*/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

const isWarp = (l) => /\/warp\s+\S+/.test(l)
const isStatus = (l) => /^<.*>$/.test(l) || /已結束/.test(l)
const isLabel = (l) => /[：:]$/.test(l)

function parseContent(raw) {
  const lines = raw.trim().split(/\r?\n/).map((l) => l.trim())
  const title = lines[0].replace(/^##\s*/, '').trim()
  const rest = lines.slice(1).filter(Boolean)

  let warp = ''
  let ended = false
  const details = []
  const notes = []

  for (const line of rest) {
    if (isWarp(line)) {
      warp = line.match(/\/warp\s+\S+/)[0]
    } else if (isStatus(line)) {
      ended = true
      notes.push(line.replace(/^<|>$/g, ''))
    } else if (isLabel(line)) {
      // 「全組配套：」這類小標題，用版面呈現即可
    } else {
      // 「6款娃娃、隱藏版娃娃」這種短項目拆開；完整句子（如「…本P、全息！」）保留原樣
      const parts = line.split('、').map((s) => s.trim()).filter(Boolean)
      if (parts.every((p) => p.length <= 10)) details.push(...parts)
      else details.push(line)
    }
  }
  // 盒子正面標的「N 款」：取第一個「數字 + 款／隻」
  const m = details.join(' ').match(/(\d+)\s*(款|隻)/)
  const count = m ? Number(m[1]) : null

  return { title, details, notes, warp, ended, count }
}

export const works = Object.entries(textModules)
  .map(([path, raw]) => {
    const folder = path.replace('/content.txt', '')
    const dir = folder.split('/').pop()
    const [serialStr, ...nameParts] = dir.split('.')
    const serial = parseInt(serialStr, 10)
    const slug = nameParts.join('.').replace(/_/g, '-').toLowerCase()

    const imgs = Object.entries(imageModules)
      .filter(([p]) => p.startsWith(folder + '/'))
      .map(([p, src]) => ({ file: p.split('/').pop(), src }))
    const cover = imgs.find((i) => /^cover/i.test(i.file))
    const others = imgs
      .filter((i) => i !== cover)
      .sort((a, b) => parseInt(a.file, 10) - parseInt(b.file, 10))

    return {
      serial,
      slug,
      category: 'theme-doll',
      cover: cover?.src ?? others[0]?.src,
      images: [cover, ...others].filter(Boolean).map((i) => i.src),
      ...parseContent(raw),
    }
  })
  .sort((a, b) => b.serial - a.serial)

export const countByCategory = (id) => works.filter((w) => w.category === id).length
