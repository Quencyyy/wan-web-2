import SelectPage from './SelectPage'
import { items } from './data/map.js'

const themes = items.map(({ title, slides, serial }) => ({
  name: title,
  role: '',
  img: slides?.[0]?.img || '',
  serial,
}))

export default function MapSelectPage() {
  const brand = '#cab29dff'
  return <SelectPage themes={themes} brand={brand} toPath="/map.html" />
}
