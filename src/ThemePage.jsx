import { useSearchParams } from 'react-router-dom'
import JumpPage from './JumpPage'

const textModules = import.meta.glob('./assets/image/Theme Doll/*/content.txt', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const imageModules = import.meta.glob(
  './assets/image/Theme Doll/*/*.{png,jpg,jpeg,webp}',
  { eager: true, import: 'default' },
)

const itemsData = Object.entries(textModules)
  .map(([path, content]) => {
    const folder = path.replace('/content.txt', '')
    const serialStr = folder.split('/').pop()
    const serial = parseInt(serialStr.split('.')[0], 10)
    const lines = content.trim().split(/\r?\n/)
    const title = lines[0].replace(/^##\s*/, '').trim()
    const text = lines.slice(1).join('\n').trim()
    const imgs = Object.entries(imageModules)
      .filter(([p]) => p.startsWith(folder + '/'))
      .map(([p, img]) => ({ name: p.split('/').pop(), img }))
    const cover = imgs.find((i) => /^Cover/i.test(i.name))
    const others = imgs
      .filter((i) => !/^Cover/i.test(i.name))
      .sort((a, b) => parseInt(a.name, 10) - parseInt(b.name, 10))
    const slides = []
    if (cover) slides.push({ img: cover.img })
    slides.push(...others.map((o) => ({ img: o.img })))
    return { serial, title, text, slides }
  })
  .sort((a, b) => b.serial - a.serial)

export default function ThemePage() {
  const [searchParams] = useSearchParams()
  const serial = parseInt(searchParams.get('s') || '', 10)
  const initial = itemsData.findIndex((it) => it.serial === serial)
  const items = itemsData.map(({ title, text, slides }) => ({ title, text, slides }))
  const brand = '#22529eff'
  return <JumpPage items={items} brand={brand} initial={initial >= 0 ? initial : 0} />
}
