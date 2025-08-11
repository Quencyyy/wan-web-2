import { Link, useLocation } from 'react-router-dom'
import DetailLayout from './DetailLayout'
import './InteriorPage.css'
import interiorImg from './assets/cover/Interior Decor.webp'

export default function InteriorPage() {
  const location = useLocation()
  const { themeIndex = 2, bgColor = '#bd430bff' } = location.state || {}

  const items = [
    { title: '標題一', text: '內文1', img: interiorImg },
    { title: '標題二', text: '內文2', img: interiorImg },
    { title: '標題三', text: '內文3', img: interiorImg },
    { title: '標題四', text: '內文4', img: interiorImg },
  ]

  return (
    <DetailLayout showHomeLink={false}>
      <div className="interior-container">
        {items.map((item, idx) => (
          <div key={idx} className="interior-item">
            <img src={item.img} alt={item.title} />
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </div>
        ))}
        <div className="back-home">
          <Link
            to="/"
            state={{ themeIndex }}
            className="neon-button"
            style={{ '--btn-color': bgColor }}
          >
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            回首頁
          </Link>
        </div>
      </div>
    </DetailLayout>
  )
}
