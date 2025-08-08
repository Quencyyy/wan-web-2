import { useState, useEffect, useCallback } from 'react'
import './TeamCarousel.css'

const teamMembers = [
  {
    name: 'Emily Kim',
    role: 'Founder',
    img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=3687&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    name: 'Michael Steward',
    role: 'Creative Director',
    img: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    name: 'Emma Rodriguez',
    role: 'Lead Developer',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmVzc2lvbmFsJTIwcGVvcGxlfGVufDB8fDB8fHww',
  },
  {
    name: 'Julia Gimmel',
    role: 'UX Designer',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cHJvZmVzc2lvbmFsJTIwcGVvcGxlfGVufDB8fDB8fHww',
  },
  {
    name: 'Lisa Anderson',
    role: 'Marketing Manager',
    img: 'https://images.unsplash.com/photo-1655249481446-25d575f1c054?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHByb2Zlc3Npb25hbCUyMHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D',
  },
  {
    name: 'James Wilson',
    role: 'Product Manager',
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=3687&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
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

  return (
    <div>
      <h1 className="about-title">OUR TEAM</h1>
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

      <div className="member-info" style={{ opacity: infoVisible ? 1 : 0 }}>
        <h2 className="member-name">{teamMembers[displayIndex].name}</h2>
        <p className="member-role">{teamMembers[displayIndex].role}</p>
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
