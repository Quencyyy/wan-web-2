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

const imageModules = import.meta.glob('../assets/image/Theme Doll/*/*.{png,jpg,jpeg,webp,mp4,webm}', {
  eager: true,
  import: 'default',
})

// 公開作品集不放販售／交易資訊：價格、預購、競標、扭蛋抽獎、交換、傳點等句子一律不顯示
// （content.txt 原文保留不動，只是網站不顯示）
// 「兌換」是遊戲內集滿換獎勵，不算交易，所以只擋單獨的「換」
const isCommerce = (l) => /價|購|售|店|競標|outlet|(?<!兌)換|限量|抽取|抽獎|機率|扭蛋|機台|傳點|\/warp/i.test(l)
// 「<活動已結束>」這類販售期狀態也不顯示，之後改用發表日期
const isStatus = (l) => /^<.*>$/.test(l) || /已結束/.test(l)
const isLabel = (l) => /[：:]$/.test(l)

// 「九」「十二」這類國字數字轉成阿拉伯數字
const CN = { 一: 1, 二: 2, 兩: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 }
function toNumber(str) {
  if (/^\d+$/.test(str)) return Number(str)
  const [tens, ones] = str.includes('十') ? str.split('十') : ['', str]
  const t = str.includes('十') ? (tens ? CN[tens] : 1) : 0
  return t * 10 + (ones ? CN[ones] ?? 0 : 0) || null
}

function parseContent(raw) {
  // 去掉行首的 ✦ ⋄ • 這類裝飾符號
  const lines = raw
    .trim()
    .split(/\r?\n/)
    .map((l) => l.trim().replace(/^[✦✧⋄∙•·★☆◆◇\-–—\s]+/, '').trim())
  const title = lines[0].replace(/^##\s*/, '').trim()
  const details = []

  for (const line of lines.slice(1).filter(Boolean)) {
    if (isCommerce(line) || isStatus(line) || isLabel(line)) continue
    // 「6款娃娃、隱藏版娃娃」這種短項目拆開；完整句子（如「…本P、全息！」）保留原樣
    const parts = line.split('、').map((x) => x.trim()).filter(Boolean)
    if (parts.every((x) => x.length <= 12)) details.push(...parts)
    else details.push(line)
  }

  // 盒子正面標的「N 款」：取第一個「數字 + 款／隻」
  const m = details.join(' ').match(/([\d一二兩三四五六七八九十]+)\s*(款|隻)/)
  const count = m ? toNumber(m[1]) : null

  return { title, details, count }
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
    const isVideo = (f) => /\.(mp4|webm)$/i.test(f)
    const cover = imgs.find((i) => /^cover/i.test(i.file) && !isVideo(i.file))
    const others = imgs
      .filter((i) => i !== cover)
      .sort((a, b) => parseInt(a.file, 10) - parseInt(b.file, 10))
    const coverSrc = cover?.src ?? others.find((i) => !isVideo(i.file))?.src

    return {
      serial,
      slug,
      category: 'theme-doll',
      cover: coverSrc,
      // 相簿：圖片或影片，影片用封面當模糊底圖
      slides: [cover, ...others]
        .filter(Boolean)
        .map((i) => ({ src: i.src, video: isVideo(i.file) })),
      ...parseContent(raw),
    }
  })
  .sort((a, b) => b.serial - a.serial)

export const countByCategory = (id) => works.filter((w) => w.category === id).length
