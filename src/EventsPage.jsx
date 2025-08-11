import JumpPage from './JumpPage'
import testImg from './assets/image/test-page.webp'

export default function EventsPage() {
  const brand = '#b47fc2ff'
  const items = [
    { img: testImg, title: '活動一', text: '內容1' },
    { img: testImg, title: '活動二', text: '內容2', color: '#14aaf5' },
    { img: testImg, title: '活動三', text: '內容3', color: '#ff912e' },
  ]
  return <JumpPage items={items} brand={brand} />
}
