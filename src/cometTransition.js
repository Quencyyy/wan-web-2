import './cometTransition.css'

export function startCometTransition(target) {
  const overlay = document.createElement('div')
  overlay.className = 'comet-overlay'
  document.body.appendChild(overlay)

  const count = 5
  for (let i = 0; i < count; i++) {
    const comet = document.createElement('div')
    comet.className = 'comet'
    comet.style.setProperty('--delay', `${i * 0.1}s`)
    const top = -20 + i * 20
    comet.style.top = `${top}vh`
    overlay.appendChild(comet)
  }

  setTimeout(() => {
    window.location.href = target
  }, 1300)
}
