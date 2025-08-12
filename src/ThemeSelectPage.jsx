import SelectPage from './SelectPage'

const textModules = import.meta.glob('./assets/image/Theme Doll/*/content.txt', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const coverModules = import.meta.glob(
  './assets/image/Theme Doll/*/Cover*.{png,jpg,jpeg,webp}',
  { eager: true, import: 'default' },
)

const themes = Object.entries(textModules)
  .map(([path, content]) => {
    const folder = path.replace('/content.txt', '')
    const serialStr = folder.split('/').pop()
    const serial = parseInt(serialStr.split('.')[0], 10)
    const lines = content.trim().split(/\r?\n/)
    const title = lines[0].replace(/^##\s*/, '').trim()
    const coverKey = Object.keys(coverModules).find((p) => p.startsWith(folder + '/'))
    const img = coverKey ? coverModules[coverKey] : ''
    return { name: title, role: '', img, serial }
  })
  .sort((a, b) => b.serial - a.serial)

export default function ThemeSelectPage() {
  const brand = '#22529eff'
  return <SelectPage themes={themes} brand={brand} toPath="/theme.html" />
}
