import { useEffect, useRef, useState, useCallback, useMemo } from 'react'
import DetailLayout from './DetailLayout'
import './InteriorPage.css'

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#333"/><stop offset="1" stop-color="#222"/></linearGradient></defs><rect width="800" height="450" fill="url(#g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#bbb" font-size="22" font-family="Arial,Helvetica,sans-serif">Image not available</text></svg>`)

export default function JumpPage({
  items,
  brand = '#000000',
  btnText = 'Back to Home',
  initial = 0,
}) {
  // --- 安全建立 pages ---
  const pages = useMemo(
    () =>
      (items ?? []).map((it) => ({
        ...it,
        slides:
          it?.slides && it.slides.length
            ? it.slides
            : [{ img: it?.img, thumb: it?.thumb, color: it?.color }],
      })),
    [items],
  )

  // --- 狀態 ---
  const [pageIndex, setPageIndex] = useState(initial)
  const [slideIndex, setSlideIndex] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [src, setSrc] = useState(() => pages?.[0]?.slides?.[0]?.img || FALLBACK_SVG)
  const [zoom, setZoom] = useState(false)
  const [isSwitching, setIsSwitching] = useState(false) // 防連點
  const wrapRef = useRef(null)
  const touchStartX = useRef(0)
  const textRef = useRef(null)
  const [showMore, setShowMore] = useState(false)
  const [hasOverflow, setHasOverflow] = useState(false)

  // --- 便利取值（皆加上 ? 安全存取）---
  const current = pages?.[pageIndex] ?? { title: '', text: '', slides: [] }
  const currentSlide = current?.slides?.[slideIndex]

  useEffect(() => {
    const el = textRef.current
    if (!el) return
    const recalc = () => {
      // 回到收合狀態再量，避免展開狀態誤判
      setShowMore(false)
      // +1 避免邊界誤差
      setHasOverflow(el.scrollHeight > el.clientHeight + 1)
    }
    recalc()

    // 等下一個 animation frame 再量一次，排版更穩
    const raf = requestAnimationFrame(recalc)
    const onResize = () => recalc()
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [pageIndex, current.text])

  // --- 防連點封裝 ---
  const lockThen = useCallback((fn, lockMs = 300) => {
    if (isSwitching) return
    setIsSwitching(true)
    fn()
    const t = setTimeout(() => setIsSwitching(false), lockMs)
    return () => clearTimeout(t)
  }, [isSwitching])

  const prevPage = useCallback(
    () => lockThen(() => {
      if (!pages.length) return
      setPageIndex((p) => (p - 1 + pages.length) % pages.length)
    }),
    [pages.length, lockThen],
  )

  const nextPage = useCallback(
    () => lockThen(() => {
      if (!pages.length) return
      setPageIndex((p) => (p + 1) % pages.length)
    }),
    [pages.length, lockThen],
  )

  const goTo = useCallback((i) => {
    lockThen(() => {
      if (!pages.length) return
      const clamped = Math.min(Math.max(i, 0), pages.length - 1)
      setPageIndex(clamped)
    })
  }, [pages.length, lockThen])

  // 換頁時重置 slideIndex
  useEffect(() => {
    setSlideIndex(0)
  }, [pageIndex])

  // 檢查說明文字是否超過兩行
  useEffect(() => {
    const el = textRef.current
    if (!el) return
    setShowMore(false)
    setHasOverflow(el.scrollHeight > el.clientHeight + 1)
  }, [current.text])

  // 預載下一頁第一張（安全檢查避免 undefined）
  useEffect(() => {
    if (!pages.length) return
    const next = pages[(pageIndex + 1) % pages.length]
    const img = next?.slides?.[0]?.img
    if (img && typeof img === 'string') {
      const preload = new Image()
      preload.src = img
    }
  }, [pageIndex, pages])

  // 當前 slide 改變 → 更新圖片（帶 fallback）
  useEffect(() => {
    setLoaded(false)
    const img = currentSlide?.img
    if (img && typeof img === 'string') {
      setSrc(img)
    } else {
      setSrc(FALLBACK_SVG)
    }
  }, [currentSlide])

  const toggleZoom = useCallback(() => setZoom((z) => !z), [])

  // 鍵盤
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') prevPage()
      if (e.key === 'ArrowRight') nextPage()
      if (e.key === 'Escape' && zoom) setZoom(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [prevPage, nextPage, zoom])

  // 觸控滑動
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const onStart = (e) => { touchStartX.current = e.changedTouches[0].screenX }
    const onEnd = (e) => {
      if (isSwitching) return
      const dx = e.changedTouches[0].screenX - touchStartX.current
      if (Math.abs(dx) > 50) (dx < 0 ? nextPage() : prevPage())
    }
    el.addEventListener('touchstart', onStart, { passive: true })
    el.addEventListener('touchend', onEnd, { passive: true })
    return () => {
      el.removeEventListener('touchstart', onStart)
      el.removeEventListener('touchend', onEnd)
    }
  }, [prevPage, nextPage, isSwitching])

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
                // 圖片錯誤 → 用 fallback，不改變路由
                setSrc(FALLBACK_SVG)
                setLoaded(true)
              }}
              decoding="async"
              loading="eager"
              onClick={() => setZoom(true)}
            />
          </div>

          <div className="ip-thumbs" role="tablist" aria-label="page slides">
            {(current.slides ?? []).map((s, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === slideIndex}
                className={`ip-thumb${i === slideIndex ? ' active' : ''}`}
                onClick={() => {
                  if (isSwitching) return
                  // 只在有效索引時切換
                  if (i >= 0 && i < (current.slides?.length ?? 0)) setSlideIndex(i)
                }}
                title={`${current.title} - ${i + 1}`}
                aria-label={`choose slide ${i + 1}`}
              >
                <span
                  className="ip-thumb-img"
                  style={{
                    backgroundImage:
                      s?.color ? 'none' : `url(${s?.thumb || s?.img || ''})`,
                    backgroundColor: s?.color || 'transparent',
                  }}
                />
              </button>
            ))}
          </div>
        </figure>

      <div>
        <h2 className="ip-title">{current.title}</h2>

        <div className="ip-desc">
          <p
            ref={textRef}
            className={`ip-text${showMore ? ' is-expanded' : ''}`}
          >
            {current.text}
          </p>

          {hasOverflow && (
            <button
              type="button"
              className="ip-more"
              onClick={() => setShowMore(v => !v)}
            >
              {showMore ? '收合' : '更多'}
            </button>
          )}
        </div>
      </div>

        <div className="ip-pager">
          <button className="ip-btn" onClick={prevPage} aria-label="prev">‹</button>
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
          <button className="ip-btn" onClick={nextPage} aria-label="next">›</button>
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
