import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import './TeamCarousel.css'

const teamMembers = [
    {
      name: '主題娃娃',
      role: 'Theme Doll',
      img: 'https://cdn.discordapp.com/attachments/1337350049109118986/1402392302424428695/wan.png?ex=6896621c&is=6895109c&hm=9e5ca731a64f6096c9d28e9eb50087a0ca58ceb2de612b6cf9cf3c48bf012ea9&',
      bgColor: '#22529eff',
      link: '/theme.html',
    },
    {
      name: '地圖畫',
      role: 'Map Art',
      img: 'https://media.discordapp.net/attachments/891824277882556427/1348307718682710097/X90fuEcTpO05AAAAAElFTkSuQmCC.png?ex=6896b82a&is=689566aa&hm=4e726f0daf3f8eb2b849015129a32c3f3725ef1ffa892116fbda4d037e71d745&=&format=webp&quality=lossless&width=704&height=493',
      bgColor: '#cab29dff',
      link: '/map.html',
    },
    {
      name: '內飾裝潢',
      role: 'Interior Decor',
      img: 'https://i.ytimg.com/vi/3E2cRuRTRBQ/maxresdefault.jpg',
      bgColor: '#bd430bff',
      link: '/interior.html',
    },
    {
      name: '臉譜',
      role: 'Face Paint',
      img: 'https://cdn.discordapp.com/attachments/1337376473509527612/1400500404856422503/Screenshot_2025-07-31_232206.png?ex=6896c064&is=68956ee4&hm=63370aa4037530e0b1a883c3864a2dc429348e28138f9ee28b029dd82b5096d3&',
      bgColor: '#9c3f3fff',
      link: '/face.html',
    },
    {
      name: '活動',
      role: 'Events',
      img: 'https://cdn.discordapp.com/attachments/1337376473509527612/1354467253499858974/image.png?ex=6896b72e&is=689565ae&hm=4e4245f5168d078c117cba1786a46e8c247484dc8e66e1bf121e18cd58ceeca2&',
      bgColor: '#b47fc2ff',
      link: '/events.html',
    },
  ]

function TeamCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [displayIndex, setDisplayIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [infoVisible, setInfoVisible] = useState(true)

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

  useEffect(() => {
  const nextColor = teamMembers[displayIndex].bgColor || '#000000'
  const base = document.querySelector('.bg-base')
  const next = document.querySelector('.bg-next')

  if (!base || !next) return

  // 清除之前沒完成的動畫
  if (next._fadeTimeout) {
    clearTimeout(next._fadeTimeout)
    next.style.opacity = '0'
  }

  // 套用新背景並淡入
  next.style.background = `radial-gradient(ellipse at top, ${nextColor}, #000)`
  next.style.opacity = '1'

  // 等待淡入結束後，再蓋到 base
  const fadeTimeout = setTimeout(() => {
    base.style.background = next.style.background
    next.style.opacity = '0'
    next._fadeTimeout = null
  }, 1000)

  // 用 DOM 屬性記住這次 timeout（避免被 override）
  next._fadeTimeout = fadeTimeout

  return () => clearTimeout(fadeTimeout)
  }, [displayIndex])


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
