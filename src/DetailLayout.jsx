import { Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import './index.css'

export default function DetailLayout({ children, showHomeLink = true }) {
  const location = useLocation()
  const { themeIndex = 0, bgColor = '#22529eff' } = location.state || {}

  useEffect(() => {
    const base = document.querySelector('.bg-base')
    if (base) {
      base.style.background = `radial-gradient(ellipse at top, ${bgColor}, #000)`
    }
  }, [bgColor])

  return (
    <div id="app">
      {showHomeLink && (
        <Link to="/" state={{ themeIndex }} className="theme-link">
          ← 回首頁
        </Link>
      )}
      {children}
    </div>
  )
}
