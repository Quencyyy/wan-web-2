import SelectPage from './SelectPage'
import { items } from './data/face.js'

const themes = items.map(({ title, slides, serial }) => ({
  name: title,
  role: '',
  img: slides?.[0]?.img || '',
  serial,
}))

export default function FaceSelectPage() {
  const brand = '#9c3f3fff'
  return <SelectPage themes={themes} brand={brand} toPath="/face.html" />
}
