import { useEffect, useRef, useState, useCallback } from 'react'
import DetailLayout from './DetailLayout'
import './InteriorPage.css'

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#333"/><stop offset="1" stop-color="#222"/></linearGradient></defs><rect width="800" height="450" fill="url(#g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#bbb" font-size="22" font-family="Arial,Helvetica,sans-serif">Image not available</text></svg>`)

export default function JumpPage({ items, brand = '#000000', btnText = 'Back to Home' }) {
  const [index, setIndex] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [src, setSrc] = useState(items[0]?.img)
  const wrapRef = useRef(null)
  const touchStartX = useRef(0)

  const go = useCallback(
    (step) => setIndex((i) => (i + step + items.length) % items.length),
    [items.length],
  )
  const goTo = (i) => setIndex(i)

  useEffect(() => {
    const next = new Image()
    next.src = items[(index + 1) % items.length].img
  }, [index, items])

  useEffect(() => {
    setLoaded(false)
    setSrc(items[index].img)
  }, [index, items])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [go])

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const onStart = (e) => { touchStartX.current = e.changedTouches[0].screenX }
    const onEnd = (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX.current
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
    }
    el.addEventListener('touchstart', onStart, { passive: true })
    el.addEventListener('touchend', onEnd, { passive: true })
    return () => {
      el.removeEventListener('touchstart', onStart)
      el.removeEventListener('touchend', onEnd)
    }
  }, [go])

  const item = items[index]

  return (
    <DetailLayout bgColor={brand} btnText={btnText}>
      <div className="ip-wrap" ref={wrapRef}>
        <figure className="ip-view fade-in-up">
          <div className="ip-media">
            <div className={`ip-ph ${loaded ? 'hide' : ''}`}>Loading…</div>
            <img
              className={`ip-img ${loaded ? 'is-loaded' : ''}`}
              src={src}
              alt={item.title}
              onLoad={() => setLoaded(true)}
              onError={() => {
                setSrc(FALLBACK_SVG)
                setLoaded(true)
              }}
              decoding="async"
              loading="eager"
            />
          </div>
          <figcaption>
            <h2 className="ip-title">{item.title}</h2>
            <p className="ip-text">{item.text}</p>
          </figcaption>
        </figure>
        {/* thumbs bar */}
        <div className="ip-thumbs" role="tablist" aria-label="thumbnails">
          {items.map((it, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              className={`ip-thumb${i === index ? ' active' : ''}`}
              onClick={() => goTo(i)}
              title={it.title}
              aria-label={`choose ${it.title}`}
            >
              <span
                className="ip-thumb-img"
                style={{
                  backgroundImage: it.color ? 'none' : `url(${it.thumb || it.img})`,
                  backgroundColor: it.color || 'transparent',
                }}
              />
            </button>
          ))}
        </div>

        <div className="ip-pager">
          <button className="ip-btn" onClick={() => go(-1)} aria-label="prev">‹</button>
          <div className="ip-dots">
            {items.map((_, i) => (
              <div
                key={i}
                className={`ip-dot${i === index ? ' active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`go to ${i + 1}`}
                role="button"
                tabIndex={0}
              />
            ))}
          </div>
          <button className="ip-btn" onClick={() => go(1)} aria-label="next">›</button>
        </div>
      </div>
    </DetailLayout>
  )
}
