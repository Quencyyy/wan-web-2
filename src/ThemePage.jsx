import JumpPage from './JumpPage'
import testImg from './assets/image/test-page.webp'

export default function ThemePage() {
  const brand = '#22529eff'
  const items = [
    {
      title: '主題一',
      text: '內容1',
      slides: [
        { img: testImg },
        { img: testImg },
        { img: testImg },
        { img: testImg },
      ],
    },
    {
      title: '主題二',
      text: '內容2',
      slides: [
        { img: testImg },
        { img: testImg },
        { img: testImg },
        { img: testImg },
      ],
    },
    {
      title: '主題三',
      text: '內容3',
      slides: [
        { img: testImg },
        { img: testImg },
        { img: testImg },
        { img: testImg },
      ],
    },
  ]
  return <JumpPage items={items} brand={brand} />
}
