import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ToyBox from './ToyBox'
import { useSeriesColor } from './seriesColor'
import { categories, works } from './works'

export default function WorkDetailPage() {
  const { slug } = useParams()
  const index = works.findIndex((w) => w.slug === slug)
  const work = works[index]
  const color = useSeriesColor(work?.cover)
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
      <section className="detail pf-container">
        <h1 className="back-title">找不到這一盒</h1>
        <Link to="/works" className="btn btn-ghost">
          回收藏櫃
        </Link>
      </section>
    )
  }

  const cat = categories.find((c) => c.id === work.category)
  const newer = works[index - 1]
  const older = works[index + 1]
  const notes = work.notes.filter((n) => !/已結束/.test(n))
  const n = work.images.length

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
    <section className="detail" style={{ '--c': color }}>
      <div className="detail-glow" aria-hidden="true" />
      <div className="pf-container">
        <nav className="crumbs" aria-label="麵包屑">
          <Link to="/works">收藏櫃</Link>
          <span>/</span>
          <Link to={`/works?c=${work.category}`}>{cat?.name}</Link>
        </nav>

        <div className="detail-grid">
          {/* 盒子正面：窗口就是相簿 */}
          <div className="detail-front">
            <ToyBox work={work} size="xl" as="div">
              <span className="tb-img" style={{ '--img': `url("${work.images[active]}")` }}>
                <img src={work.images[active]} alt={`${work.title} 圖片 ${active + 1}`} />
              </span>
              {n > 1 && (
                <>
                  <button
                    type="button"
                    className="win-nav is-prev"
                    aria-label="上一張"
                    disabled={active === 0}
                    onClick={() => setActive(active - 1)}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="win-nav is-next"
                    aria-label="下一張"
                    disabled={active === n - 1}
                    onClick={() => setActive(active + 1)}
                  >
                    ›
                  </button>
                  <span className="win-count">
                    {active + 1} / {n}
                  </span>
                </>
              )}
            </ToyBox>

            {n > 1 && (
              <div className="blisters">
                {work.images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    className="blister"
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

          {/* 盒子背面：規格、內容物、條碼 */}
          <aside className="back">
            <div className="back-band">
              <span>{cat?.en}</span>
              <span>No.{String(work.serial).padStart(2, '0')}</span>
            </div>
            <div className="back-body">
              {work.ended && <span className="stamp">已結束</span>}
              <h1 className="back-title">{work.title}</h1>
              <p className="back-sub">WAN 方塊娃娃 · {cat?.name}系列</p>

              {work.details.length > 0 && (
                <div className="back-block">
                  <h2>盒內容物</h2>
                  <ul className="checklist">
                    {work.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              )}

              {notes.length > 0 && (
                <div className="back-block">
                  <h2>備註</h2>
                  {notes.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              )}

              {work.warp && (
                <div className="back-code">
                  <span className="barcode" aria-hidden="true" />
                  <div className="back-warp">
                    <span className="back-warp-label">遊戲內傳點</span>
                    <code>{work.warp}</code>
                  </div>
                  <button type="button" className="btn btn-dark btn-sm" onClick={copyWarp}>
                    {copied ? '已複製' : '複製'}
                  </button>
                </div>
              )}
            </div>
          </aside>
        </div>

        <div className="pager">
          {newer ? (
            <Link to={`/works/${newer.slug}`} className="pager-link">
              <span>← 較新的一盒</span>
              {newer.title}
            </Link>
          ) : (
            <span />
          )}
          {older && (
            <Link to={`/works/${older.slug}`} className="pager-link is-right">
              <span>較舊的一盒 →</span>
              {older.title}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
