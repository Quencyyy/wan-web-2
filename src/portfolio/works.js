// 作品資料：從 assets/image/<類別資料夾>/<序號>.<英文名>/ 讀取（類別資料夾對應 categories 的 en）。
// 每個資料夾放 content.txt（第一行 ## 標題，其餘為說明）、Cover*.webp 封面、其他圖片。
// 之後從 Discord 匯出的作品也會整理成同樣的結構。

import themeDollCover from '../assets/cover/theme-doll.webp'
import mapArtCover from '../assets/cover/map-art.webp'
import interiorCover from '../assets/cover/interior-decor.webp'
import faceCover from '../assets/cover/face-paint.webp'
import eventsCover from '../assets/cover/Events.webp'

export const categories = [
  { id: 'theme-doll', name: '主題娃娃', en: 'Theme Doll', code: 'D', cover: themeDollCover },
  { id: 'map-art', name: '地圖畫', en: 'Map Art', code: 'M', cover: mapArtCover },
  { id: 'interior', name: '內飾裝潢', en: 'Interior Decor', code: 'I', cover: interiorCover },
  { id: 'face-paint', name: '臉譜', en: 'Face Paint', code: 'F', cover: faceCover },
  { id: 'events', name: '活動', en: 'Events', code: 'E', cover: eventsCover },
]

const textModules = import.meta.glob('../assets/image/*/*/content.txt', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const imageModules = import.meta.glob('../assets/image/*/*/*.{png,jpg,jpeg,webp,mp4,webm}', {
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

// 行首行尾的裝飾符號：✦ ⋄ • ▫︎ ✩ ❄ ˚｡⋆୨୧ 之類，還有 Discord 的 :emoji_35:
const DECO = '✦✧⋄∙•·★☆◆◇▫▪✩❄˚｡⋆୨୧♡♥'
const stripDeco = (l) =>
  l
    .replace(/[\uFE0E\uFE0F]/g, '') // 文字／emoji 變體選擇符
    .replace(/:[a-z0-9_]+:/gi, '')
    .replace(new RegExp(`^[${DECO}\\-–—'"\\s]+|[${DECO}'"\\s]+$`, 'g'), '')
    .trim()

function parseContent(raw) {
  // 把 𝐇𝐚𝐥𝐥𝐨𝐰𝐞𝐞𝐧 這種數學花體字母轉回一般字母（只轉這一段，全形標點保留）
  const plain = raw.replace(/[\u{1D400}-\u{1D7FF}]/gu, (ch) => ch.normalize('NFKC'))
  const lines = plain.trim().split(/\r?\n/).map(stripDeco)
  const title = lines[0]
    .replace(/^##\s*/, '')
    .replace(/^[〘【［[][^〙】］\]]*[〙】］\]]\s*/, '') // 〘 臉譜 〙 類別前綴
    .replace(/[(（]絕版[)）]/, '')
    .trim()
    // 原文少打右括號的（如「三版 (終版」）補上
    .replace(/[(（][^)）]*$/, (m) => m + (m[0] === '(' ? ')' : '）'))

  // 有「內容物：」這種標籤時，標籤前是介紹文案，標籤後是盒內容物
  const body = lines.slice(1).filter(Boolean)
  const labelAt = body.findIndex(isLabel)
  const desc = []
  const details = []

  body.forEach((line, i) => {
    if (isCommerce(line) || isStatus(line) || isLabel(line)) return
    if (/^[(（].*[)）]$/.test(line) && !/^[(（]\d+[)）]/.test(line)) return // 括號備註
    line = line.replace(/^[(（]\d+[)）]\s*/, '').replace(/\s*\*\s*/g, ' × ').replace(/_/g, ' ')
    if (i < labelAt) {
      desc.push(line)
      return
    }
    // 「6款娃娃、隱藏版娃娃」這種短項目拆開；完整句子（如「…本P、全息！」）保留原樣
    const parts = line.split('、').map((x) => x.trim()).filter(Boolean)
    if (parts.every((x) => x.length <= 12)) details.push(...parts)
    else details.push(line)
  })

  // 盒子正面標的「N 款」：優先取「共 N 款」，否則第一個「數字 + 款／隻」，
  // 再沒有就數 (1)(2)(3) 編號項目
  const N = '([\\d一二兩三四五六七八九十]+)\\s*(?:款|隻)'
  const text = details.join(' ')
  const m = text.match(new RegExp('共\\s*' + N)) ?? text.match(new RegExp(N))
  const numbered = body.filter((l) => /^[(（]\d+[)）]/.test(l)).length
  const count = m ? toNumber(m[1]) : numbered || null

  return { title, desc, details, count }
}

export const works = Object.entries(textModules)
  .map(([path, raw]) => {
    const folder = path.replace('/content.txt', '')
    const [catDir, dir] = folder.split('/').slice(-2)
    const cat = categories.find((c) => c.en === catDir)
    if (!cat) return null
    const [serialStr, ...nameParts] = dir.split('.')
    const serial = parseInt(serialStr, 10)
    const slug = nameParts.join('.').replace(/_/g, '-').toLowerCase()
    const order = categories.indexOf(cat)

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
      category: cat.id,
      order,
      // 收藏編號：類別代碼 + 序號，例如 WAN-D016、WAN-F003
      code: `WAN-${cat.code}${String(serial).padStart(3, '0')}`,
      cover: coverSrc,
      // 相簿：圖片或影片，影片用封面當模糊底圖
      slides: [cover, ...others]
        .filter(Boolean)
        .map((i) => ({ src: i.src, video: isVideo(i.file) })),
      ...parseContent(raw),
    }
  })
  .filter(Boolean)
  // 依類別排，同類別新的在前
  .sort((a, b) => a.order - b.order || b.serial - a.serial)

export const countByCategory = (id) => works.filter((w) => w.category === id).length
