import JumpPage from './JumpPage'
import testImg from './assets/image/test-page.webp'

export default function EventsPage() {
  const brand = '#b47fc2ff'
  const items = [
    {
      title: '活動一',
      text: '內容1',
      slides: [
        { img: testImg },
        { img: testImg },
        { img: testImg },
        { img: testImg },
      ],
    },
    {
      title: '活動二',
      text: '內容2',
      slides: [
        { img: testImg },
        { img: testImg },
        { img: testImg },
        { img: testImg },
      ],
    },
    {
      title: '活動三',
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
