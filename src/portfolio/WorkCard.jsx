import { Link } from 'react-router-dom'
import { categories } from './works'

export default function WorkCard({ work }) {
  const cat = categories.find((c) => c.id === work.category)
  return (
    <Link to={`/works/${work.slug}`} className="pf-card">
      <div className="pf-card-media" style={{ '--img': `url("${work.cover}")` }}>
        <img src={work.cover} alt="" loading="lazy" />
      </div>
      <div className="pf-card-body">
        <span className="pf-card-meta">
          {cat?.name}
          {work.ended && <span className="pf-dot">已結束</span>}
        </span>
        <h3 className="pf-card-title">{work.title}</h3>
      </div>
    </Link>
  )
}
