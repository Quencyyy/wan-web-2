import SelectPage from './SelectPage'
import { items } from './data/events.js'

const themes = items.map(({ title, slides, serial }) => ({
  name: title,
  role: '',
  img: slides?.[0]?.img || '',
  serial,
}))

export default function EventsSelectPage() {
  const brand = '#b47fc2ff'
  return <SelectPage themes={themes} brand={brand} toPath="/events.html" />
}
