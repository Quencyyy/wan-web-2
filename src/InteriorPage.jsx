import JumpPage from './JumpPage'
import testImg from './assets/image/test-page.webp'

export default function InteriorPage() {
  const brand = '#bd430bff'
  const items = [
    {
      title: '標題一',
      text: '內文1',
      slides: [
        { img: testImg },
        { img: testImg },
        { img: testImg },
        { img: testImg },
      ],
    },
    {
      title: '標題二',
      text: '內文2',
      slides: [
        { img: testImg },
        { img: testImg },
        { img: testImg },
        { img: testImg },
      ],
    },
    {
      title: '標題三',
      text: '內文3',
      slides: [
        { img: testImg },
        { img: testImg },
        { img: testImg },
        { img: testImg },
      ],
    },
  ]

  return <JumpPage items={items} brand={brand} btnText="Back to Home" />
}
