import { useEffect, useRef, useState, useCallback, useMemo } from 'react'
import DetailLayout from './DetailLayout'
import './InteriorPage.css'

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#333"/><stop offset="1" stop-color="#222"/></linearGradient></defs><rect width="800" height="450" fill="url(#g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#bbb" font-size="22" font-family="Arial,Helvetica,sans-serif">Image not available</text></svg>`)

export default function JumpPage({ items, brand = '#000000', btnText = 'Back to Home' }) {
  const pages = useMemo(
    () =>
      items.map((it) => ({
        ...it,
        slides:
          it.slides && it.slides.length
            ? it.slides
            : [{ img: it.img, thumb: it.thumb, color: it.color }],
      })),
    [items],
  )

  const [pageIndex, setPageIndex] = useState(0)
  const [slideIndex, setSlideIndex] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [src, setSrc] = useState(pages[0]?.slides[0]?.img)
  const wrapRef = useRef(null)
  const touchStartX = useRef(0)
  const [zoom, setZoom] = useState(false)

  const prevPage = useCallback(
    () => setPageIndex((p) => (p - 1 + pages.length) % pages.length),
    [pages.length],
  )
  const nextPage = useCallback(
    () => setPageIndex((p) => (p + 1) % pages.length),
    [pages.length],
  )
  const goTo = (i) => setPageIndex(i)

  const current = pages[pageIndex]
  const currentSlide = current.slides[slideIndex]

  useEffect(() => setSlideIndex(0), [pageIndex])

  useEffect(() => {
    const next = new Image()
    next.src = pages[(pageIndex + 1) % pages.length].slides[0].img
  }, [pageIndex, pages])

  useEffect(() => {
    setLoaded(false)
    setSrc(currentSlide.img)
  }, [currentSlide])

  const toggleZoom = useCallback(() => setZoom((z) => !z), [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') prevPage()
      if (e.key === 'ArrowRight') nextPage()
      if (e.key === 'Escape' && zoom) setZoom(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [prevPage, nextPage, zoom])

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const onStart = (e) => { touchStartX.current = e.changedTouches[0].screenX }
    const onEnd = (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX.current
      if (Math.abs(dx) > 50) (dx < 0 ? nextPage() : prevPage())
    }
    el.addEventListener('touchstart', onStart, { passive: true })
    el.addEventListener('touchend', onEnd, { passive: true })
    return () => {
      el.removeEventListener('touchstart', onStart)
      el.removeEventListener('touchend', onEnd)
    }
  }, [prevPage, nextPage])

  return (
    <DetailLayout bgColor={brand} btnText={btnText}>
      <div className="ip-wrap" ref={wrapRef}>
        <figure className="ip-view fade-in-up">
          <div className="ip-media">
            <div className={`ip-ph ${loaded ? 'hide' : ''}`}>Loading…</div>
            <img
              className={`ip-img ${loaded ? 'is-loaded' : ''}`}
              src={src}
              alt={current.title}
              onLoad={() => setLoaded(true)}
              onError={() => {
                setSrc(FALLBACK_SVG)
                setLoaded(true)
              }}
              decoding="async"
              loading="eager"
              onClick={() => setZoom(true)}
            />
          </div>

          <div className="ip-thumbs" role="tablist" aria-label="page slides">
            {current.slides.map((s, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === slideIndex}
                className={`ip-thumb${i === slideIndex ? ' active' : ''}`}
                onClick={() => setSlideIndex(i)}
                title={`${current.title} - ${i + 1}`}
                aria-label={`choose slide ${i + 1}`}
              >
                <span
                  className="ip-thumb-img"
                  style={{
                    backgroundImage: s.color ? 'none' : `url(${s.thumb || s.img})`,
                    backgroundColor: s.color || 'transparent',
                  }}
                />
              </button>
            ))}
          </div>
        </figure>

        <div>
          <h2 className="ip-title">{current.title}</h2>
          <p className="ip-text">{current.text}</p>
        </div>

        <div className="ip-pager">
          <button className="ip-btn" onClick={prevPage} aria-label="prev">
            ‹
          </button>
          <div className="ip-dots">
            {pages.map((_, i) => (
              <div
                key={i}
                className={`ip-dot${i === pageIndex ? ' active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`go to ${i + 1}`}
                role="button"
                tabIndex={0}
              />
            ))}
          </div>
          <button className="ip-btn" onClick={nextPage} aria-label="next">
            ›
          </button>
        </div>
      </div>
      {zoom && (
        <div className="ip-zoom" onClick={toggleZoom}>
          <img src={src} alt={current.title} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </DetailLayout>
  )
}
