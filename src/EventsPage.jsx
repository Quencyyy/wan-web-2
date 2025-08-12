import { useSearchParams } from 'react-router-dom'
import JumpPage from './JumpPage'
import { items } from './data/events.js'

export default function EventsPage() {
  const brand = '#b47fc2ff'
  const [searchParams] = useSearchParams()
  const serial = parseInt(searchParams.get('s') || '', 10)
  const initial = items.findIndex((it) => it.serial === serial)
  return <JumpPage items={items} brand={brand} initial={initial >= 0 ? initial : 0} />
}
