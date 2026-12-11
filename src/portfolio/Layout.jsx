import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import './portfolio.css'

export default function Layout() {
  const { pathname, hash } = useLocation()

  // 舊版頁面把 html/body 鎖成不能捲動，新版掛載時解除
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
      <header className="pf-nav">
        <div className="pf-container pf-nav-inner">
          <Link to="/" className="pf-logo" aria-label="回首頁">
            <span className="pf-logo-mark" aria-hidden="true" />
            WAN
          </Link>
          <nav className="pf-nav-links">
            <NavLink to="/works">作品</NavLink>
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
          <span className="pf-muted">Minecraft 方塊娃娃創作</span>
        </div>
      </footer>
    </div>
  )
}
