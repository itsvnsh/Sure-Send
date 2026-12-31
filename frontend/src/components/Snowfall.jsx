import { useEffect, useRef } from 'react'

const FLAKE_COLORS = [
  'rgba(255, 255, 255, 0.92)',
  'rgba(220, 232, 250, 0.9)',
  'rgba(91, 142, 230, 0.65)',
  'rgba(255, 104, 100, 0.45)',
]

const FLAKE_TYPES = ['crystal', 'star', 'diamond', 'dot']

export default function Snowfall() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const BIN_SIZE = 4
    let cols = Math.ceil(width / BIN_SIZE) + 1
    let pile = new Float32Array(cols)
    const MAX_PILE = 34

    const makeFlake = (randomY = false) => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -12 - Math.random() * 40,
      radius: 2.2 + Math.random() * 4.2,
      vy: 0.45 + Math.random() * 0.85,
      vxDrift: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.018,
      color: FLAKE_COLORS[Math.floor(Math.random() * FLAKE_COLORS.length)],
      type: FLAKE_TYPES[Math.floor(Math.random() * FLAKE_TYPES.length)],
    })

    const flakes = Array.from({ length: 55 }, () => makeFlake(true))
    const shedPuffs = []
    let shedFrames = 0
    const mouse = { x: -9999, y: -9999 }

    const handleMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    window.addEventListener('pointermove', handleMouseMove)

    const handleButtonClick = (e) => {
      const btn = e.target.closest?.('button, .btn, .btn2, a[class*="btn"]')
      if (!btn || btn.hasAttribute('data-no-snow')) return
      btn.setAttribute('data-snow-burst', 'true')
      setTimeout(() => {
        btn.removeAttribute('data-snow-burst')
      }, 360)
      const rect = btn.getBoundingClientRect()
      for (let i = 0; i < 22; i++) {
        shedPuffs.push({
          x: rect.left + Math.random() * rect.width,
          y: rect.top + Math.random() * rect.height,
          vx: (Math.random() - 0.5) * 4.2,
          vy: -1.8 - Math.random() * 2.5,
          radius: 2.2 + Math.random() * 3,
          life: 1,
        })
      }
      shedFrames = 32
    }
    document.addEventListener('click', handleButtonClick, true)

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      const nextCols = Math.ceil(width / BIN_SIZE) + 1
      const nextPile = new Float32Array(nextCols)
      for (let i = 0; i < Math.min(cols, nextCols); i++) {
        nextPile[i] = pile[i]
      }
      cols = nextCols
      pile = nextPile
    }
    window.addEventListener('resize', onResize)

    const drawFlake = (f) => {
      ctx.save()
      ctx.translate(f.x, f.y)
      ctx.rotate(f.angle)
      ctx.fillStyle = f.color
      ctx.strokeStyle = f.color
      ctx.lineCap = 'round'

      if (f.type === 'crystal') {
        ctx.lineWidth = Math.max(1, f.radius * 0.24)
        for (let i = 0; i < 6; i++) {
          ctx.rotate(Math.PI / 3)
          ctx.beginPath()
          ctx.moveTo(0, 0)
          ctx.lineTo(0, f.radius)
          ctx.moveTo(0, f.radius * 0.55)
          ctx.lineTo(f.radius * 0.26, f.radius * 0.78)
          ctx.moveTo(0, f.radius * 0.55)
          ctx.lineTo(-f.radius * 0.26, f.radius * 0.78)
          ctx.stroke()
        }
      } else if (f.type === 'star') {
        ctx.lineWidth = Math.max(1, f.radius * 0.26)
        for (let i = 0; i < 3; i++) {
          ctx.rotate(Math.PI / 3)
          ctx.beginPath()
          ctx.moveTo(-f.radius, 0)
          ctx.lineTo(f.radius, 0)
          ctx.stroke()
        }
      } else if (f.type === 'diamond') {
        ctx.beginPath()
        ctx.moveTo(0, -f.radius)
        ctx.lineTo(f.radius * 0.7, 0)
        ctx.lineTo(0, f.radius)
        ctx.lineTo(-f.radius * 0.7, 0)
        ctx.closePath()
        ctx.fill()
      } else {
        ctx.beginPath()
        ctx.arc(0, 0, f.radius * 0.65, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
    }

    let rafId = 0
    let tick = 0

    const render = () => {
      tick += 1
      ctx.clearRect(0, 0, width, height)

      // Update and draw falling snowflakes
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i]
        f.phase += 0.015
        f.x += Math.sin(f.phase) * 0.38 + f.vxDrift
        f.y += f.vy
        f.angle += f.spin

        // Gentle cursor breeze repulsion
        const dx = f.x - mouse.x
        const dy = f.y - mouse.y
        const distSq = dx * dx + dy * dy
        if (distSq > 1 && distSq < 6400) {
          const dist = Math.sqrt(distSq)
          const push = (80 - dist) / 80
          f.x += (dx / dist) * push * 2.1
          f.y += (dy / dist) * push * 0.8
        }

        if (f.x < -10) f.x = width + 10
        if (f.x > width + 10) f.x = -10

        const col = Math.max(0, Math.min(cols - 1, Math.floor(f.x / BIN_SIZE)))
        const groundY = height - pile[col]

        if (f.y + f.radius * 0.5 >= groundY) {
          // Deposit snow mass across impacted column and neighbors
          const deposit = f.radius * 0.38
          pile[col] = Math.min(MAX_PILE, pile[col] + deposit)
          if (col > 0) pile[col - 1] = Math.min(MAX_PILE, pile[col - 1] + deposit * 0.5)
          if (col < cols - 1) pile[col + 1] = Math.min(MAX_PILE, pile[col + 1] + deposit * 0.5)
          flakes[i] = makeFlake(false)
        } else {
          drawFlake(f)
        }
      }

      // Angle-of-repose slumping & settling physics so snow forms natural drifts
      const maxSlope = 1.6
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < cols - 1; i++) {
          const diff = pile[i] - pile[i + 1]
          if (diff > maxSlope) {
            const transfer = (diff - maxSlope) * 0.35
            pile[i] -= transfer
            pile[i + 1] += transfer
          } else if (diff < -maxSlope) {
            const transfer = (-diff - maxSlope) * 0.35
            pile[i + 1] -= transfer
            pile[i] += transfer
          }
        }
      }

      // Subtle slow compaction, or rapid shedding when a button is clicked
      if (shedFrames > 0) {
        shedFrames -= 1
        for (let i = 0; i < cols; i++) {
          pile[i] *= 0.88
          if (pile[i] < 0.2) pile[i] = 0
        }
      } else if (tick % 12 === 0) {
        for (let i = 0; i < cols; i++) {
          if (pile[i] > 18) pile[i] *= 0.996
        }
      }

      // Draw snow puffs shedding off clicked buttons
      for (let i = shedPuffs.length - 1; i >= 0; i--) {
        const p = shedPuffs[i]
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.16
        p.life -= 0.032
        if (p.life <= 0) {
          shedPuffs.splice(i, 1)
          continue
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${p.life})`
        ctx.fill()
      }

      // Draw accumulated snowdrift with soft gradient & highlight crest
      const grad = ctx.createLinearGradient(0, height - MAX_PILE, 0, height)
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)')
      grad.addColorStop(0.55, 'rgba(232, 240, 252, 0.92)')
      grad.addColorStop(1, 'rgba(210, 224, 246, 0.95)')

      ctx.beginPath()
      ctx.moveTo(0, height)
      for (let i = 0; i < cols; i++) {
        const x = i * BIN_SIZE
        const y = height - pile[i]
        if (i === 0) {
          ctx.lineTo(x, y)
        } else {
          const prevX = (i - 1) * BIN_SIZE
          const prevY = height - pile[i - 1]
          const midX = (prevX + x) * 0.5
          const midY = (prevY + y) * 0.5
          ctx.quadraticCurveTo(prevX, prevY, midX, midY)
        }
      }
      ctx.lineTo(width, height - pile[cols - 1])
      ctx.lineTo(width, height)
      ctx.closePath()
      ctx.fillStyle = grad
      ctx.fill()

      // Soft icy rim highlight along the drift crest
      ctx.beginPath()
      for (let i = 0; i < cols; i++) {
        const x = i * BIN_SIZE
        const y = height - pile[i]
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)'
      ctx.lineWidth = 1.5
      ctx.stroke()

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', handleMouseMove)
      document.removeEventListener('click', handleButtonClick, true)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-30"
      aria-hidden="true"
    />
  )
}
