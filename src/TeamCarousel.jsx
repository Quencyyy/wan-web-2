import { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './TeamCarousel.css'

import themeDollCover     from './assets/cover/theme-doll.webp'
import mapArtCover        from './assets/cover/map-art.webp'
import interiorDecorCover from './assets/cover/interior-decor.webp'
import facePaintCover     from './assets/cover/face-paint.webp'
import eventsCover        from './assets/cover/events.webp'

const teamMembers = [
    {
      name: '主題娃娃',
      role: 'Theme Doll',
      img: themeDollCover,
      bgColor: '#22529eff',
      link: '/theme.html',
    },
    {
      name: '地圖畫',
      role: 'Map Art',
      img: mapArtCover,
      bgColor: '#cab29dff',
      link: '/map.html',
    },
    {
      name: '內飾裝潢',
      role: 'Interior Decor',
      img: interiorDecorCover,
      bgColor: '#bd430bff',
      link: '/interior.html',
    },
    {
      name: '臉譜',
      role: 'Face Paint',
      img: facePaintCover,
      bgColor: '#9c3f3fff',
      link: '/face.html',
    },
    {
      name: '活動',
      role: 'Events',
      img: eventsCover,
      bgColor: '#b47fc2ff',
      link: '/events.html',
    },
  ]

// ------------------ 記住上次選到的主題（首頁返回時還原） ------------------
const STORAGE_KEY = 'wan.lastIndex'
function readSaved() {
  const raw = localStorage.getItem(STORAGE_KEY)
  const n = raw == null ? 0 : Number(raw)
  return Number.isFinite(n) ? Math.min(Math.max(n, 0), teamMembers.length - 1) : 0
}
// --------------------------------------------------------------------------

function TeamCarousel() {
  const [currentIndex, setCurrentIndex] = useState(readSaved)
  const [displayIndex, setDisplayIndex] = useState(readSaved)
  const [isAnimating, setIsAnimating] = useState(false)
  const [infoVisible, setInfoVisible] = useState(true)
  const navigate = useNavigate()

  // 索引改變就寫回 localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(currentIndex))
  }, [currentIndex])

  const updateCarousel = useCallback((newIndex) => {
    if (isAnimating) return
    setIsAnimating(true)
    const index = (newIndex + teamMembers.length) % teamMembers.length
    setCurrentIndex(index)
    setInfoVisible(false)

    setTimeout(() => {
      setDisplayIndex(index)
      setInfoVisible(true)
    }, 300)

    setTimeout(() => {
      setIsAnimating(false)
    }, 800)
  }, [isAnimating])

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

  // 背景漸變（與首頁相同）
  useEffect(() => {
  const nextColor = teamMembers[displayIndex].bgColor || '#000000'
  const base = document.querySelector('.bg-base')
  const next = document.querySelector('.bg-next')
  if (!base || !next) return

  if (next._fadeTimeout) {
    clearTimeout(next._fadeTimeout)
    next.style.opacity = '0'
  }
  next.style.background = `radial-gradient(ellipse at top, ${nextColor}, #000)`
  next.style.opacity = '1'

  const fadeTimeout = setTimeout(() => {
    base.style.background = next.style.background
    next.style.opacity = '0'
    next._fadeTimeout = null
  }, 1000)

  next._fadeTimeout = fadeTimeout
  return () => clearTimeout(fadeTimeout)
  }, [displayIndex])

  const handleLinkClick = (e) => {
    localStorage.setItem(STORAGE_KEY, String(displayIndex))
    const member = teamMembers[displayIndex]
    if (member.link === '/theme.html') {
      e.preventDefault()
      document.getElementById('app')?.classList.add('tc-fade')
      document
        .querySelector('.carousel-track .card.center')
        ?.classList.add('tc-zoom')
      setTimeout(() => navigate(member.link), 800)
    }
  }

  return (
    <div>
      <div className="member-info" style={{ opacity: infoVisible ? 1 : 0 }}>
        <h2 className="member-name">{teamMembers[displayIndex].name}</h2>
        <p className="member-role">{teamMembers[displayIndex].role}</p>
      </div>
      
      <div className="carousel-container">
        <button className="nav-arrow left" onClick={() => updateCarousel(currentIndex - 1)}>
          ‹
        </button>
        <div className="carousel-track">
          {teamMembers.map((member, i) => {
            const offset = (i - currentIndex + teamMembers.length) % teamMembers.length
            let className = 'card'
            if (offset === 0) className += ' center'
            else if (offset === 1) className += ' right-1'
            else if (offset === 2) className += ' right-2'
            else if (offset === teamMembers.length - 1) className += ' left-1'
            else if (offset === teamMembers.length - 2) className += ' left-2'
            else className += ' hidden'
            return (
              <div
                key={i}
                className={className}
                data-index={i}
                onClick={() => updateCarousel(i)}
              >
                <img src={member.img} alt={member.name} />
              </div>
            )
          })}
      </div>
      <button className="nav-arrow right" onClick={() => updateCarousel(currentIndex + 1)}>
        ›
      </button>
    </div>

      <div className="info-button">
        <Link
          to={teamMembers[displayIndex].link}
          onClick={handleLinkClick}
          className="neon-button"
          style={{ '--btn-color': teamMembers[displayIndex].bgColor }}
        >
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          Click For More
        </Link>
      </div>

      <div className="dots">
        {teamMembers.map((_, i) => (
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

export default TeamCarousel
