import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import './portfolio.css'

export default function Layout() {
  const { pathname, hash } = useLocation()

  // 在 html 掛上 pf-root，讓網站的底色與捲動設定套用到 html/body
  useEffect(() => {
    document.documentElement.classList.add('pf-root')
    return () => document.documentElement.classList.remove('pf-root')
  }, [])

  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return (
    <div className="pf">
      {/* 背景飄動的粉色泡泡 */}
      <div className="pf-bg" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <header className="pf-nav">
        <div className="pf-container pf-nav-inner">
          <Link to="/" className="pf-logo" aria-label="回首頁">
            <span className="pf-logo-mark" aria-hidden="true" />
            WAN
          </Link>
          <nav className="pf-nav-links">
            <NavLink to="/works">收藏櫃</NavLink>
            <Link to="/#about">關於</Link>
            <Link to="/#contact" className="pf-nav-cta">
              聯絡
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="pf-footer">
        <div className="pf-container pf-footer-inner">
          <span>© {new Date().getFullYear()} WAN</span>
          <span>Minecraft 方塊娃娃收藏櫃 ♡</span>
        </div>
      </footer>
    </div>
  )
}
