import SelectPage from './SelectPage'
import { items } from './data/interior.js'

const themes = items.map(({ title, slides, serial }) => ({
  name: title,
  role: '',
  img: slides?.[0]?.img || '',
  serial,
}))

export default function InteriorSelectPage() {
  const brand = '#bd430bff'
  return <SelectPage themes={themes} brand={brand} toPath="/interior.html" />
}
