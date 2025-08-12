import { useSearchParams } from 'react-router-dom'
import JumpPage from './JumpPage'
import { items } from './data/map.js'

export default function MapPage() {
  const brand = '#cab29dff'
  const [searchParams] = useSearchParams()
  const serial = parseInt(searchParams.get('s') || '', 10)
  const initial = items.findIndex((it) => it.serial === serial)
  return <JumpPage items={items} brand={brand} initial={initial >= 0 ? initial : 0} />
}
