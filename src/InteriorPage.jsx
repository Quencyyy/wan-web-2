import JumpPage from './JumpPage'
import testImg from './assets/image/test-page.webp'

export default function InteriorPage() {
  const brand = '#bd430bff'
  const items = [
    { img: testImg, title: '室內-1', text: '內容1' },
    { img: testImg, title: '室內-2', text: '內容2', color: '#8a0f26' },
    { img: testImg, title: '室內-3', text: '內容3' },
  ]

  return <JumpPage items={items} brand={brand} btnText="Back to Home" />
}
