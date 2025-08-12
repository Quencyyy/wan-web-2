import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './InteriorPage.css'

/**
 * 共用的細節頁版型：
 * - 套用與首頁相同的背景漸變（.bg-base / .bg-next）
 * - 內容區域置中
 * - 右上角提供「返回首頁」按鈕
 */
export default function DetailLayout({ children, bgColor = '#000000', btnText = 'Back to Home' }) {
  const navigate = useNavigate()
  useEffect(() => {
    const base = document.querySelector('.bg-base')
    const next = document.querySelector('.bg-next')
    if (!base || !next) return

    // 清掉未完成的上一次動畫
    if (next._fadeTimeout) {
      clearTimeout(next._fadeTimeout)
      next.style.opacity = '0'
    }

    // 淡入 next，再回寫到 base
    next.style.background = `radial-gradient(ellipse at top, ${bgColor}, #000)`
    next.style.opacity = '1'

    const t = setTimeout(() => {
      base.style.background = next.style.background
      next.style.opacity = '0'
      next._fadeTimeout = null
    }, 800)

    next._fadeTimeout = t
    return () => clearTimeout(t)
  }, [bgColor])

  return (
    <div className="ip-detail">
      <button type="button" onClick={() => navigate(-1)} className="back-btn" aria-label="Back">
        <span className="arrow">&lt;</span>
        <span className="text">Back</span>
      </button>
      <Link to="/" className="home-btn" aria-label="Home">
        <span className="icon">🏠</span>
        <span className="text">{btnText}</span>
      </Link>
      <main className="ip-main">{children}</main>
    </div>
  )
}
