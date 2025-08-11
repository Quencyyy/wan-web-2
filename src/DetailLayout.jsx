import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './TeamCarousel.css' // for .neon-button style

/**
 * 共用的細節頁版型：
 * - 套用與首頁相同的背景漸變（.bg-base / .bg-next）
 * - 內容區域置中
 * - 底部提供「返回首頁」按鈕（沿用 .neon-button 樣式）
 */
export default function DetailLayout({ children, bgColor = '#000000', btnText = 'Back to Home' }) {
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
    <div style={{ position: 'relative', zIndex: 1, width: '100%' }}>
      <main style={{ width: 'min(1200px, 92vw)', margin: '80px auto 40px' }}>{children}</main>

      <div style={{ display: 'grid', placeItems: 'center', paddingBottom: 48 }}>
        <Link to="/" className="neon-button neon-static" style={{ ['--btn-color']: bgColor }}>
          <span></span><span></span><span></span><span></span>
          {btnText}
        </Link>
      </div>
    </div>
  )
}
