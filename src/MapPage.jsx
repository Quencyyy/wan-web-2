import JumpPage from './JumpPage'
import testImg from './assets/image/test-page.webp'

export default function MapPage() {
  const brand = '#cab29dff'
  const items = [
    {
      title: '地圖一',
      text: '內容1',
      slides: [
        { img: testImg },
        { img: testImg },
        { img: testImg },
        { img: testImg },
      ],
    },
    {
      title: '地圖二',
      text: '內容2',
      slides: [
        { img: testImg },
        { img: testImg },
        { img: testImg },
        { img: testImg },
      ],
    },
    {
      title: '地圖三',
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
