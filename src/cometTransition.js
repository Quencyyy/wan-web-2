import './cometTransition.css'

export function startCometTransition(target) {
  const canvas = document.createElement('canvas')
  canvas.className = 'comet-overlay'
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  document.body.appendChild(canvas)

  const ctx = canvas.getContext('2d')
  const count = Math.ceil((canvas.height + canvas.width) / 80)
  const now = performance.now()
  const comets = Array.from({ length: count }, (_, i) => {
    const startDelay = i * 150 + Math.random() * 200
    const duration = 1000 + Math.random() * 500

    // Pick a random diagonal direction
    const dir = Math.floor(Math.random() * 4)
    let startX
    let startY
    let endX
    let endY

    switch (dir) {
      case 0: // top-right to bottom-left
        startX = canvas.width + 100
        startY = -100 + Math.random() * (canvas.height + 200)
        endX = -100
        endY = startY + (canvas.height + 200)
        break
      case 1: // top-left to bottom-right
        startX = -100
        startY = -100 + Math.random() * (canvas.height + 200)
        endX = canvas.width + 100
        endY = startY + (canvas.height + 200)
        break
      case 2: // bottom-right to top-left
        startX = canvas.width + 100
        startY = canvas.height + 100 - Math.random() * (canvas.height + 200)
        endX = -100
        endY = startY - (canvas.height + 200)
        break
      default: // bottom-left to top-right
        startX = -100
        startY = canvas.height + 100 - Math.random() * (canvas.height + 200)
        endX = canvas.width + 100
        endY = startY - (canvas.height + 200)
        break
    }

    return {
      start: now + startDelay,
      duration,
      startX,
      startY,
      endX,
      endY,
      done: false,
      x: startX,
      y: startY,
    }
  })

  function draw(t) {
    let active = false
    comets.forEach((c) => {
      if (c.done || t < c.start) {
        if (!c.done && t < c.start) active = true
        return
      }
      const progress = (t - c.start) / c.duration
      if (progress >= 1) {
        c.done = true
        return
      }
      active = true
      c.x = c.startX + (c.endX - c.startX) * progress
      c.y = c.startY + (c.endY - c.startY) * progress

      ctx.fillStyle = 'black'
      ctx.beginPath()
      ctx.arc(c.x, c.y, 80, 0, Math.PI * 2)
      ctx.fill()

      ctx.save()
      ctx.fillStyle = 'white'
      ctx.shadowColor = 'white'
      ctx.shadowBlur = 20
      ctx.beginPath()
      ctx.arc(c.x, c.y, 10, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    })

    if (active) requestAnimationFrame(draw)
    else fadeOut()
  }

  function fadeOut() {
    let alpha = 0
    function step() {
      alpha += 0.05
      ctx.fillStyle = `rgba(0,0,0,0.05)`
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      if (alpha < 1) requestAnimationFrame(step)
      else setTimeout(() => {
        window.location.href = target
      }, 200)
    }
    requestAnimationFrame(step)
  }

  requestAnimationFrame(draw)
}
