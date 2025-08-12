import { useSearchParams } from 'react-router-dom'
import JumpPage from './JumpPage'
import { items } from './data/interior.js'

export default function InteriorPage() {
  const brand = '#bd430bff'
  const [searchParams] = useSearchParams()
  const serial = parseInt(searchParams.get('s') || '', 10)
  const initial = items.findIndex((it) => it.serial === serial)
  return <JumpPage items={items} brand={brand} initial={initial >= 0 ? initial : 0} btnText="Back to Home" />
}
