import { useEffect, useRef, useState } from 'react'

const WIDTH = 96
const HEIGHT = 112
const MARGIN_BOTTOM = 8
const BREAK_FALL_PX = 140

const SHARDS = [
  { dx: -26, dy: -28, r: 7 },
  { dx: -14, dy: -38, r: 5 },
  { dx: 0, dy: -44, r: 8 },
  { dx: 16, dy: -36, r: 6 },
  { dx: 28, dy: -24, r: 7 },
  { dx: -34, dy: -12, r: 5 },
  { dx: 34, dy: -10, r: 5 },
  { dx: -8, dy: -20, r: 6 },
  { dx: 10, dy: -22, r: 6 },
]

export default function Snowman({ dark }) {
  const elRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [broken, setBroken] = useState(false)
  const [devilEmoji, setDevilEmoji] = useState(false)

  const stateRef = useRef({
    x: typeof window !== 'undefined' ? Math.max(12, window.innerWidth - WIDTH - 16) : 20,
    y: typeof window !== 'undefined' ? Math.max(12, window.innerHeight - HEIGHT - MARGIN_BOTTOM) : 20,
    vx: 0,
    vy: 0,
    tilt: 0,
    dropStartY: 0,
    offsetX: 0,
    offsetY: 0,
    dragging: false,
    broken: false,
    rafId: 0,
    rebuildTimer: 0,
    emojiTimer: 0,
  })

  const applyTransform = (squashX = 1, squashY = 1) => {
    const el = elRef.current
    const s = stateRef.current
    if (!el) return
    const scale = s.dragging ? 1.06 : 1
    el.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) rotate(${s.tilt.toFixed(1)}deg) scale(${(scale * squashX).toFixed(3)}, ${(scale * squashY).toFixed(3)})`
  }

  useEffect(() => {
    const getGroundY = () => Math.max(8, window.innerHeight - HEIGHT - MARGIN_BOTTOM)
    const clampX = (x) => Math.max(8, Math.min(window.innerWidth - WIDTH - 8, x))

    applyTransform()

    const runPhysics = () => {
      const s = stateRef.current
      if (s.dragging || s.broken) return

      const groundY = getGroundY()
      const falling = s.y < groundY - 0.5
      const moving = Math.abs(s.vy) > 0.6 || Math.abs(s.vx) > 0.25

      if (falling || moving) {
        s.vy += 0.78
        s.x += s.vx
        const minX = 8
        const maxX = window.innerWidth - WIDTH - 8
        if (s.x <= minX) {
          s.x = minX
          s.vx = Math.abs(s.vx) * 0.55
        } else if (s.x >= maxX) {
          s.x = maxX
          s.vx = -Math.abs(s.vx) * 0.55
        }
        s.vx *= 0.95
        s.y += s.vy

        let sx = 1
        let sy = 1
        if (s.y >= groundY) {
          s.y = groundY
          const fallDist = groundY - s.dropStartY

          if (fallDist >= BREAK_FALL_PX) {
            s.vx = 0
            s.vy = 0
            s.tilt = 0
            s.broken = true
            setBroken(true)
            setDevilEmoji(false)
            applyTransform()

            clearTimeout(s.rebuildTimer)
            clearTimeout(s.emojiTimer)
            s.rebuildTimer = setTimeout(() => {
              s.broken = false
              setBroken(false)
              setDevilEmoji(true)
              s.emojiTimer = setTimeout(() => setDevilEmoji(false), 3200)
            }, 2000)
            return
          }

          if (Math.abs(s.vy) > 5.2) {
            sx = 1.16
            sy = 0.86
            s.vy = -s.vy * 0.34
          } else {
            s.vy = 0
          }
        }

        s.tilt = Math.max(-14, Math.min(14, s.vx * 1.4))
        applyTransform(sx, sy)
        s.rafId = requestAnimationFrame(runPhysics)
      } else {
        s.y = groundY
        s.vx = 0
        s.vy = 0
        s.tilt = 0
        applyTransform()
      }
    }

    const onPointerMove = (e) => {
      const s = stateRef.current
      if (!s.dragging) return
      const nextX = clampX(e.clientX - s.offsetX)
      const nextY = Math.max(8, Math.min(getGroundY(), e.clientY - s.offsetY))
      const dx = nextX - s.x
      s.vx = s.vx * 0.6 + dx * 0.4
      s.x = nextX
      s.y = nextY
      s.tilt = Math.max(-14, Math.min(14, s.vx * 1.1))
      applyTransform()
    }

    const stopDragging = () => {
      const s = stateRef.current
      if (!s.dragging) return
      s.dragging = false
      s.dropStartY = s.y
      setDragging(false)
      cancelAnimationFrame(s.rafId)
      s.rafId = requestAnimationFrame(runPhysics)
    }

    const onResize = () => {
      const s = stateRef.current
      s.x = clampX(s.x)
      if (!s.dragging) {
        s.y = getGroundY()
      }
      applyTransform()
    }

    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', stopDragging)
    window.addEventListener('pointercancel', stopDragging)
    window.addEventListener('blur', stopDragging)
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(stateRef.current.rafId)
      clearTimeout(stateRef.current.rebuildTimer)
      clearTimeout(stateRef.current.emojiTimer)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', stopDragging)
      window.removeEventListener('pointercancel', stopDragging)
      window.removeEventListener('blur', stopDragging)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const onPointerDown = (e) => {
    const s = stateRef.current
    if (s.broken) return
    e.preventDefault()
    cancelAnimationFrame(s.rafId)
    s.dragging = true
    s.offsetX = e.clientX - s.x
    s.offsetY = e.clientY - s.y
    s.vx = 0
    s.vy = 0
    s.tilt = 0
    setDragging(true)
    applyTransform()
  }

  return (
    <div
      ref={elRef}
      onPointerDown={onPointerDown}
      title="Drag me high and drop to see me smash!"
      role="img"
      aria-label={dark ? 'Draggable evil-cute snowman' : 'Draggable cute snowman'}
      className={`fixed top-0 left-0 z-40 touch-none select-none will-change-transform ${
        broken ? 'pointer-events-none' : dragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {devilEmoji && !broken && (
        <div className="pop-in pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 rounded-full bg-[#131E36]/90 px-2.5 py-0.5 text-lg shadow-lg ring-1 ring-[#FF7362]/50">
          <span className="laugh-emoji">😈</span>
        </div>
      )}

      {broken ? (
        <svg width={WIDTH} height={HEIGHT} viewBox="0 0 110 128" fill="none">
          {/* Broken snow pile */}
          <ellipse cx="55" cy="116" rx="44" ry="11" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="36" cy="110" r="11" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
          <circle cx="56" cy="108" r="13" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <circle cx="74" cy="111" r="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
          {/* Fallen hat & carrot */}
          <rect x="64" y="102" width="18" height="9" rx="2" transform="rotate(18 64 102)" fill="#1E3A5F" />
          <polygon points="44,108 53,111 43,113" fill="#F26B5B" />
          {/* Scattering snow chunks */}
          {SHARDS.map((sh, i) => (
            <circle key={i} cx={55 + sh.dx} cy={110} r={sh.r} fill="#FFFFFF" opacity="0.9">
              <animate attributeName="cy" from="110" to={110 + sh.dy} dur="0.45s" fill="freeze" />
              <animate attributeName="opacity" from="0.95" to="0" dur="0.65s" fill="freeze" />
            </circle>
          ))}
        </svg>
      ) : (
        <svg
          width={WIDTH}
          height={HEIGHT}
          viewBox="0 0 110 128"
          fill="none"
          className={`${devilEmoji ? 'pop-in ' : ''}${
            dragging ? 'drop-shadow-[0_14px_22px_rgba(0,0,0,0.38)]' : 'drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)]'
          }`}
        >
          {/* Snow mound base */}
          <ellipse cx="55" cy="118" rx="40" ry="9" fill={dark ? '#CBD5E1' : '#FFFFFF'} fillOpacity="0.9" />

          {/* Subtle evil-cute aura in dark mode */}
          {dark && (
            <circle cx="55" cy="70" r="44" fill="#FF7362" fillOpacity="0.1" />
          )}

          {/* Stick arms */}
          <path
            d="M30 78 L11 65 M16 69 L12 60 M80 78 L98 63 M92 68 L99 69"
            stroke={dark ? '#94A3B8' : '#7C5A3C'}
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Mini trident in dark mode */}
          {dark && (
            <g transform="translate(94, 34)">
              <path d="M4 34 L4 6" stroke="#FF7362" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M0 10 L0 3 M4 10 L4 1 M8 10 L8 3 M0 10 Q4 13 8 10" stroke="#FF7362" strokeWidth="2" strokeLinecap="round" fill="none" />
            </g>
          )}

          {/* Snowman Body */}
          <circle cx="55" cy="94" r="24" fill="#F8FAFC" stroke={dark ? '#94A3B8' : '#CBD5E1'} strokeWidth="2" />
          <circle cx="55" cy="63" r="18" fill="#F8FAFC" stroke={dark ? '#94A3B8' : '#CBD5E1'} strokeWidth="2" />
          <circle cx="55" cy="36" r="14" fill="#F8FAFC" stroke={dark ? '#94A3B8' : '#CBD5E1'} strokeWidth="2" />

          {/* Buttons */}
          <circle cx="55" cy="60" r="2.2" fill={dark ? '#FF7362' : '#1E3A5F'} />
          <circle cx="55" cy="69" r="2.2" fill={dark ? '#FF7362' : '#1E3A5F'} />

          {/* Scarf */}
          <rect
            x="40"
            y="46"
            width="30"
            height="7"
            rx="3.5"
            fill={dark ? '#FF7362' : '#2378A4'}
          />
          <path
            d="M61 50 L69 65 L62 67 L56 52 Z"
            fill={dark ? '#FB7185' : '#F26B5B'}
          />

          {/* Rosy cheeks */}
          <circle cx="46" cy="39" r="2.5" fill={dark ? '#FF7362' : '#F26B5B'} fillOpacity="0.65" />
          <circle cx="64" cy="39" r="2.5" fill={dark ? '#FF7362' : '#F26B5B'} fillOpacity="0.65" />

          {/* Eyes & Expression */}
          {dark ? (
            <>
              <path d="M45 29 L52 32 M65 29 L58 32" stroke="#080D18" strokeWidth="2" strokeLinecap="round" />
              <circle cx="49" cy="34" r="2.4" fill="#FF7362" />
              <circle cx="61" cy="34" r="2.4" fill="#FF7362" />
              <circle cx="48.3" cy="33.2" r="0.8" fill="#FFFFFF" />
              <circle cx="60.3" cy="33.2" r="0.8" fill="#FFFFFF" />
              <path d="M49 41 Q55 45 61 40" stroke="#080D18" strokeWidth="1.8" strokeLinecap="round" fill="none" />
              <polygon points="58,41.5 60,44.5 61,40.5" fill="#FFFFFF" />
              <path d="M43 24 Q39 14 46 18 Z" fill="#FF7362" stroke="#080D18" strokeWidth="1.2" strokeLinejoin="round" />
              <path d="M67 24 Q71 14 64 18 Z" fill="#FF7362" stroke="#080D18" strokeWidth="1.2" strokeLinejoin="round" />
            </>
          ) : (
            <>
              <circle cx="49" cy="34" r="2.3" fill="#1E3A5F" />
              <circle cx="61" cy="34" r="2.3" fill="#1E3A5F" />
              <circle cx="48.3" cy="33.2" r="0.9" fill="#FFFFFF" />
              <circle cx="60.3" cy="33.2" r="0.9" fill="#FFFFFF" />
              <path d="M50 40.5 Q55 44.5 60 40.5" stroke="#1E3A5F" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            </>
          )}

          {/* Carrot nose */}
          <polygon points="55,35.5 66,37.5 55,39.5" fill="#F26B5B" />

          {/* Cute Hat */}
          <rect x="39" y="21" width="32" height="4.5" rx="2.2" fill={dark ? '#080D18' : '#1E3A5F'} />
          <rect x="44" y="9" width="22" height="13" rx="3" fill={dark ? '#080D18' : '#1E3A5F'} />
          <rect x="44" y="18" width="22" height="3" fill={dark ? '#FF7362' : '#F26B5B'} />
        </svg>
      )}
    </div>
  )
}
