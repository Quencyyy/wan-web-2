import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { categories, works } from './works'

export default function WorkDetailPage() {
  const { slug } = useParams()
  const index = works.findIndex((w) => w.slug === slug)
  const work = works[index]
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)

  useEffect(() => setActive(0), [slug])

  useEffect(() => {
    if (!work) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') setActive((i) => Math.min(i + 1, work.images.length - 1))
      if (e.key === 'ArrowLeft') setActive((i) => Math.max(i - 1, 0))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [work])

  if (!work) {
    return (
      <section className="pf-section pf-page-top">
        <div className="pf-container">
          <h1 className="pf-page-title">找不到這件作品</h1>
          <Link to="/works" className="pf-link-arrow">
            回到作品列表
          </Link>
        </div>
      </section>
    )
  }

  const cat = categories.find((c) => c.id === work.category)
  const newer = works[index - 1]
  const older = works[index + 1]

  const copyWarp = async () => {
    try {
      await navigator.clipboard.writeText(work.warp)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* 不支援剪貼簿時忽略 */
    }
  }

  return (
    <section className="pf-section pf-page-top">
      <div className="pf-container">
        <nav className="pf-crumbs" aria-label="麵包屑">
          <Link to="/works">作品</Link>
          <span>/</span>
          <Link to={`/works?c=${work.category}`}>{cat?.name}</Link>
        </nav>

        <div className="pf-detail">
          <div className="pf-gallery">
            <div className="pf-gallery-main" style={{ '--img': `url("${work.images[active]}")` }}>
              <img src={work.images[active]} alt={`${work.title} 圖片 ${active + 1}`} />
            </div>
            {work.images.length > 1 && (
              <div className="pf-thumbs">
                {work.images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    className="pf-thumb"
                    aria-current={i === active}
                    aria-label={`第 ${i + 1} 張`}
                    onClick={() => setActive(i)}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <aside className="pf-info">
            <p className="pf-eyebrow">
              {cat?.en} · No.{String(work.serial).padStart(2, '0')}
            </p>
            <h1 className="pf-info-title">{work.title}</h1>
            {work.ended && <span className="pf-badge">活動已結束</span>}

            {work.details.length > 0 && (
              <div className="pf-info-block">
                <h2>配套內容</h2>
                <ul className="pf-list">
                  {work.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            )}

            {work.notes.filter((n) => !/已結束/.test(n)).length > 0 && (
              <div className="pf-info-block">
                <h2>備註</h2>
                {work.notes
                  .filter((n) => !/已結束/.test(n))
                  .map((n) => (
                    <p key={n} className="pf-muted">
                      {n}
                    </p>
                  ))}
              </div>
            )}

            {work.warp && (
              <div className="pf-info-block pf-game">
                <h2>遊戲內傳點</h2>
                <div className="pf-game-row">
                  <code className="pf-warp">{work.warp}</code>
                  <button type="button" className="pf-btn pf-btn-ghost pf-btn-sm" onClick={copyWarp}>
                    {copied ? '已複製' : '複製'}
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>

        <div className="pf-pager">
          {newer ? (
            <Link to={`/works/${newer.slug}`} className="pf-pager-link">
              <span className="pf-muted">← 較新</span>
              {newer.title}
            </Link>
          ) : (
            <span />
          )}
          {older && (
            <Link to={`/works/${older.slug}`} className="pf-pager-link is-right">
              <span className="pf-muted">較舊 →</span>
              {older.title}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
