import JumpPage from './JumpPage'
import testImg from './assets/image/test-page.webp'

export default function ThemePage() {
  const brand = '#22529eff'
  const items = [
    { img: testImg, title: '主題一', text: '內容1' },
    { img: testImg, title: '主題二', text: '內容2', color: '#14aaf5' },
    { img: testImg, title: '主題三', text: '內容3', color: '#ff912e' },
  ]
  return <JumpPage items={items} brand={brand} />
}
