import { Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Gallery from './Gallery'
import './index.css'

export default function ThemePage() {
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
      <Link to="/" state={{ themeIndex }} className="theme-link">
        ← 回首頁
      </Link>
      <Gallery />
    </div>
  )
}
