import { useEffect, useMemo, useRef, useState } from 'react'
import DetailLayout from './DetailLayout'
import './InteriorPage.css'

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#333"/><stop offset="1" stop-color="#222"/></linearGradient></defs><rect width="800" height="450" fill="url(#g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#bbb" font-size="22" font-family="Arial,Helvetica,sans-serif">Image not available</text></svg>`)

export default function InteriorPage() {
  const brand = '#bd430bff'

  const items = useMemo(() => [
    { img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop', title: '標題一', text: '內文1' },
    { img: 'https://images.unsplash.com/photo-1505692794403-34d4982f88aa?q=80&w=1600&auto=format&fit=crop', title: '標題二', text: '內文2' },
    { img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop', title: '標題三', text: '內文3' },
  ], [])

  const [index, setIndex] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [src, setSrc] = useState(items[0].img)
  const wrapRef = useRef(null)
  const touchStartX = useRef(0)

  const go = (step) => setIndex((i) => (i + step + items.length) % items.length)
  const goTo = (i) => setIndex(i)

  // 預載下一張，減少空窗
  useEffect(() => {
    const next = new Image()
    next.src = items[(index + 1) % items.length].img
  }, [index, items])

  // 當 index 改變時，先設為未載入，然後切換 src
  useEffect(() => {
    setLoaded(false)
    setSrc(items[index].img)
  }, [index, items])

  // 鍵盤
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [items.length])

  // 觸控滑動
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
  }, [])

  const item = items[index]

  return (
    <DetailLayout bgColor={brand} btnText="Back to Home">
      <div className="ip-wrap" ref={wrapRef}>
        <figure className="ip-view fade-in-up">
          <div className="ip-media">
            {/* 這個占位層在圖片未載入/錯誤時顯示，確保高度穩定 */}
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

        <div className="ip-pager">
          <button className="ip-btn" onClick={() => go(-1)} aria-label="prev">‹</button>
          <div className="ip-dots">
            {items.map((_, i) => (
              <div
                key={i}
                className={`ip-dot${i === index ? ' active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`go to ${i+1}`}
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
