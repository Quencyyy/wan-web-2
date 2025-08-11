import JumpPage from './JumpPage'
import testImg from './assets/image/test-page.webp'

export default function FacePage() {
  const brand = '#9c3f3fff'
  const items = [
    { img: testImg, title: '臉譜一', text: '內容1' },
    { img: testImg, title: '臉譜二', text: '內容2', color: '#8a0f26' },
    { img: testImg, title: '臉譜三', text: '內容3', color: '#0e7c7b' },
  ]
  return <JumpPage items={items} brand={brand} />
}
