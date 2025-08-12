import { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import './TeamCarousel.css'

export default function SelectPage({ themes = [], brand = '#000000', toPath = '/' }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [displayIndex, setDisplayIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [infoVisible, setInfoVisible] = useState(true)
  const navigate = useNavigate()

  const updateCarousel = useCallback(
    (newIndex) => {
      if (isAnimating) return
      setIsAnimating(true)
      const index = (newIndex + themes.length) % themes.length
      setCurrentIndex(index)
      setInfoVisible(false)

      setTimeout(() => {
        setDisplayIndex(index)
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

  const handleLinkClick = (e) => {
    e.preventDefault()
    const t = themes[displayIndex]
    document.getElementById('app')?.classList.add('tc-fade')
    document
      .querySelector('.carousel-track .card.center')
      ?.classList.add('tc-zoom')
    setTimeout(() => navigate(`${toPath}?s=${t.serial}`), 800)
  }

  return (
    <div>
      <div className="carousel-container">
        <button className="nav-arrow left" onClick={() => updateCarousel(currentIndex - 1)}>
          ‹
        </button>
        <div className="carousel-track">
          {themes.map((t, i) => {
            const offset = (i - currentIndex + themes.length) % themes.length
            let className = 'card'
            if (offset === 0) className += ' center'
            else if (offset === 1) className += ' right-1'
            else if (offset === 2) className += ' right-2'
            else if (offset === themes.length - 1) className += ' left-1'
            else if (offset === themes.length - 2) className += ' left-2'
            else className += ' hidden'
            return (
              <div key={i} className={className} data-index={i} onClick={() => updateCarousel(i)}>
                <img src={t.img} alt={t.name} />
              </div>
            )
          })}
        </div>
        <button className="nav-arrow right" onClick={() => updateCarousel(currentIndex + 1)}>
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

      <div className="dots">
        {themes.map((_, i) => (
          <div
            key={i}
            className={`dot${i === currentIndex ? ' active' : ''}`}
            data-index={i}
            onClick={() => updateCarousel(i)}
          />
        ))}
      </div>
    </div>
  )
}
