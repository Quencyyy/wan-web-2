import JumpPage from './JumpPage'

export default function InteriorPage() {
  const brand = '#bd430bff'
  const items = [
    { img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop', title: '標題一', text: '內文1' },
    { img: 'https://images.unsplash.com/photo-1505692794403-34d4982f88aa?q=80&w=1600&auto=format&fit=crop', title: '標題二', text: '內文2' },
    { img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop', title: '標題三', text: '內文3' },
  ]

  return <JumpPage items={items} brand={brand} btnText="Back to Home" />
}
