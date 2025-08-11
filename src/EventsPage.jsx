import JumpPage from './JumpPage'
import testImg from './assets/image/test-page.webp'

export default function EventsPage() {
  const brand = '#5d9d0b'
  const items = [
    { img: testImg, title: '活動一', text: '內容1' },
    { img: testImg, title: '活動二', text: '內容2' },
    { img: testImg, title: '活動三', text: '內容3' },
  ]
  return <JumpPage items={items} brand={brand} />
}
