import JumpPage from './JumpPage'
import testImg from './assets/image/test-page.webp'

export default function MapPage() {
  const brand = '#cab29dff'
  const items = [
    { img: testImg, title: '地圖一', text: '內容1' },
    { img: testImg, title: '地圖二', text: '內容2' },
    { img: testImg, title: '地圖三', text: '內容3' },
  ]
  return <JumpPage items={items} brand={brand} />
}
