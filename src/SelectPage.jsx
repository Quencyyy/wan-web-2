import { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import './TeamCarousel.css'

export default function SelectPage({ themes = [], brand = '#000000', toPath = '/' }) {
  const storageKey = `select-index:${toPath}`
  const getStored = () => {
    const saved = parseInt(sessionStorage.getItem(storageKey) ?? '', 10)
    if (Number.isNaN(saved)) return 0
    return Math.min(Math.max(saved, 0), themes.length - 1)
  }
  const [currentIndex, setCurrentIndex] = useState(getStored)
  const [displayIndex, setDisplayIndex] = useState(() => currentIndex)
  const [isAnimating, setIsAnimating] = useState(false)
  const [infoVisible, setInfoVisible] = useState(true)
  const navigate = useNavigate()

  const updateCarousel = useCallback(
    (newIndex) => {
      if (isAnimating) return
      if (newIndex < 0 || newIndex >= themes.length) return
      setIsAnimating(true)
      setCurrentIndex(newIndex)
      setInfoVisible(false)

      setTimeout(() => {
        setDisplayIndex(newIndex)
        setInfoVisible(true)
      }, 300)

      setTimeout(() => {
        setIsAnimating(false)
      }, 800)
    },
    [isAnimating, themes.length],
  )

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') updateCarousel(currentIndex - 1)
      else if (e.key === 'ArrowRight') updateCarousel(currentIndex + 1)
    }

    let touchStartX = 0
    let touchEndX = 0

    const handleTouchStart = (e) => {
      touchStartX = e.changedTouches[0].screenX
    }

    const handleTouchEnd = (e) => {
      touchEndX = e.changedTouches[0].screenX
      const diff = touchStartX - touchEndX
      if (Math.abs(diff) > 50) {
        if (diff > 0) updateCarousel(currentIndex + 1)
        else updateCarousel(currentIndex - 1)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('touchstart', handleTouchStart)
    document.addEventListener('touchend', handleTouchEnd)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('touchstart', handleTouchStart)
      document.removeEventListener('touchend', handleTouchEnd)
    }
  }, [currentIndex, updateCarousel])

  useEffect(() => {
    const base = document.querySelector('.bg-base')
    const next = document.querySelector('.bg-next')
    if (!base || !next) return
    base.style.background = `radial-gradient(ellipse at top, ${brand}, #000)`
    next.style.opacity = '0'
  }, [brand])

  useEffect(() => {
    sessionStorage.setItem(storageKey, currentIndex)
  }, [currentIndex, storageKey])

  const handleLinkClick = (e) => {
    e.preventDefault()
    const t = themes[displayIndex]
    document.getElementById('app')?.classList.add('tc-fade')
    document
      .querySelector('.carousel-track .card.center')
      ?.classList.add('tc-zoom')
    sessionStorage.setItem(storageKey, displayIndex)
    setTimeout(() => navigate(`${toPath}?s=${t.serial}`), 800)
  }

  const slots = []
  for (let offset = -2; offset <= 2; offset++) {
    const idx = currentIndex + offset
    if (idx >= 0 && idx < themes.length) slots.push({ idx, theme: themes[idx] })
    else slots.push(null)
  }

  return (
    <div>
      <div className="carousel-container">
        <button
          className="nav-arrow left"
          onClick={() => updateCarousel(currentIndex - 1)}
          disabled={currentIndex <= 0}
        >
          ‹
        </button>
        <div className="carousel-track">
          {slots.map((slot, pos) => {
            let className = 'card'
            if (pos === 2) className += ' center'
            else if (pos === 3) className += ' right-1'
            else if (pos === 4) className += ' right-2'
            else if (pos === 1) className += ' left-1'
            else if (pos === 0) className += ' left-2'
            if (!slot) className += ' placeholder'
            return (
              <div
                key={slot ? slot.idx : `p${pos}`}
                className={className}
                data-index={slot?.idx}
                onClick={() => slot && updateCarousel(slot.idx)}
              >
                {slot ? <img src={slot.theme.img} alt={slot.theme.name} /> : <span>X</span>}
              </div>
            )
          })}
        </div>
        <button
          className="nav-arrow right"
          onClick={() => updateCarousel(currentIndex + 1)}
          disabled={currentIndex >= themes.length - 1}
        >
          ›
        </button>
        <div className="member-info" style={{ opacity: infoVisible ? 1 : 0 }}>
          <h2 className="member-name">{themes[displayIndex]?.name}</h2>
          <p className="member-role">{themes[displayIndex]?.role}</p>
        </div>
      </div>

      <div className="info-button">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="neon-button"
          style={{ '--btn-color': brand }}
        >
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          Back
        </button>
        <Link
          to={`${toPath}?s=${themes[displayIndex]?.serial}`}
          onClick={handleLinkClick}
          className="neon-button"
          style={{ '--btn-color': brand }}
        >
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          Click For More
        </Link>
      </div>
    </div>
  )
}
