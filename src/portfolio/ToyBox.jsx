import { Link } from 'react-router-dom'
import { useSeriesColor } from './seriesColor'

// 一件作品 = 一盒有吊卡、透明窗的收藏玩具盒
export default function ToyBox({ work, size = 'md', as = 'link', index = 0, children }) {
  const color = useSeriesColor(work.cover)
  const no = String(work.serial).padStart(2, '0')

  const inner = (
    <>
      <span className="tb-hang" aria-hidden="true" />
      <span className="tb-bow" aria-hidden="true" />
      <span className="tb-top">
        <span className="tb-brand">WAN</span>
        <span className="tb-no">No.{no}</span>
      </span>
      <span className="tb-window">
        {children ?? (
          <span className="tb-img" style={{ '--img': `url("${work.cover}")` }}>
            <img src={work.cover} alt="" loading="lazy" />
          </span>
        )}
        <span className="tb-glare" aria-hidden="true" />
      </span>
      <span className="tb-label">
        <span className="tb-title">{work.title}</span>
        <span className="tb-meta">
          {work.count && <span className="tb-pill">{work.count} 款</span>}
        </span>
      </span>
    </>
  )

  const cls = `tb tb-${size}`
  const style = { '--c': color, '--i': index }

  return as === 'link' ? (
    <Link to={`/works/${work.slug}`} className={cls} style={style} aria-label={work.title}>
      {inner}
    </Link>
  ) : (
    <div className={cls} style={style}>
      {inner}
    </div>
  )
}
