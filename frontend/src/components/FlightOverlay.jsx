import { useEffect } from 'react'

export function playPlaneSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const now = ctx.currentTime

    // Airy paper-plane whoosh (bandpass-filtered noise)
    const bufferSize = Math.floor(ctx.sampleRate * 2.4)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.42
    }

    const noise = ctx.createBufferSource()
    noise.buffer = buffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.Q.setValueAtTime(2.0, now)
    filter.frequency.setValueAtTime(240, now)
    filter.frequency.exponentialRampToValueAtTime(1250, now + 1.15)
    filter.frequency.exponentialRampToValueAtTime(380, now + 2.35)

    const noiseGain = ctx.createGain()
    noiseGain.gain.setValueAtTime(0.001, now)
    noiseGain.gain.exponentialRampToValueAtTime(0.16, now + 0.55)
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 2.35)

    noise.connect(filter)
    filter.connect(noiseGain)
    noiseGain.connect(ctx.destination)
    noise.start(now)
    noise.stop(now + 2.4)

    // Gentle ascending flight tone
    const osc = ctx.createOscillator()
    const oscGain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(300, now)
    osc.frequency.exponentialRampToValueAtTime(620, now + 1.7)
    oscGain.gain.setValueAtTime(0.001, now)
    oscGain.gain.exponentialRampToValueAtTime(0.04, now + 0.4)
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 1.9)

    osc.connect(oscGain)
    oscGain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 1.95)

    setTimeout(() => {
      ctx.close().catch(() => {})
    }, 2600)
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}

export default function FlightOverlay({ open, label = 'Taking flight...', onDone }) {
  useEffect(() => {
    if (!open) return
    const timer = setTimeout(() => {
      onDone?.()
    }, 1500)
    return () => clearTimeout(timer)
  }, [open, onDone])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#11161F]/45 px-6 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      <div className="w-full max-w-2xl text-center">
        <svg viewBox="0 0 640 265" className="w-full overflow-visible drop-shadow-[0_6px_18px_rgba(17,22,31,0.35)]" fill="none" aria-hidden="true">
          {/* Soft clouds */}
          <g className="cloud-float" opacity="0.55">
            <rect x="65" y="42" width="64" height="20" rx="10" fill="#F2F2F2" />
            <circle cx="88" cy="42" r="14" fill="#F2F2F2" />
            <circle cx="108" cy="44" r="10" fill="#F2F2F2" />
          </g>
          <g className="cloud-float" style={{ animationDelay: '0.7s' }} opacity="0.6">
            <rect x="445" y="65" width="76" height="22" rx="11" fill="#F2F2F2" />
            <circle cx="471" cy="65" r="16" fill="#F2F2F2" />
            <circle cx="495" cy="68" r="11" fill="#F2F2F2" />
          </g>

          {/* Flying Crows */}
          <g transform="translate(175, 42)">
            <animateTransform attributeName="transform" type="translate" values="175 42; 195 34; 175 42" dur="2.6s" repeatCount="indefinite" />
            <path d="M0 10 Q8 0 16 10 Q24 0 32 10" stroke="#080D18" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <path d="M31 10 L36 11 L32 13" fill="#FF7362" />
          </g>
          <g transform="translate(225, 24) scale(0.8)">
            <animateTransform attributeName="transform" type="translate" values="225 24; 245 30; 225 24" dur="2.1s" repeatCount="indefinite" />
            <path d="M0 10 Q8 1 16 10 Q24 1 32 10" stroke="#1E293B" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          </g>
          <g transform="translate(410, 32) scale(0.75)">
            <animateTransform attributeName="transform" type="translate" values="410 32; 426 24; 410 32" dur="2.4s" repeatCount="indefinite" />
            <path d="M0 10 Q8 1 16 10 Q24 1 32 10" stroke="#080D18" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          </g>

          {/* Ice crystals & icy ground mound */}
          <g>
            <path d="M440 240 Q515 210 595 240 Z" fill="#CBD5E1" fillOpacity="0.88" />
            <path d="M460 240 Q520 222 585 240 Z" fill="#F1F5F9" />
            {/* Faceted Ice Crystals */}
            <polygon points="452,238 462,210 474,238" fill="#BAE6FD" stroke="#5B8EE6" strokeWidth="1.4" />
            <polygon points="468,238 475,219 484,238" fill="#E0F2FE" stroke="#5B8EE6" strokeWidth="1.2" />
            <polygon points="562,238 573,206 585,238" fill="#BAE6FD" stroke="#5B8EE6" strokeWidth="1.4" />
            {/* Sparkle ice star */}
            <path d="M120 125 L123 132 L130 135 L123 138 L120 145 L117 138 L110 135 L117 132 Z" fill="#BAE6FD" opacity="0.85" />
          </g>

          {/* Snowman on the icy mound */}
          <g transform="translate(502, 152)">
            {/* Body */}
            <circle cx="24" cy="64" r="20" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
            <circle cx="24" cy="36" r="14" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
            <circle cx="24" cy="14" r="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
            {/* Buttons */}
            <circle cx="24" cy="33" r="1.8" fill="#1E293B" />
            <circle cx="24" cy="40" r="1.8" fill="#1E293B" />
            {/* Coral scarf */}
            <rect x="14" y="21" width="20" height="5" rx="2.5" fill="#FF7362" />
            <path d="M28 24 L34 36 L29 37 L25 25 Z" fill="#F26B5B" />
            {/* Eyes & carrot nose */}
            <circle cx="21" cy="12" r="1.4" fill="#080D18" />
            <circle cx="27" cy="12" r="1.4" fill="#080D18" />
            <polygon points="24,14 33,15.5 24,17" fill="#FF7362" />
            {/* Top hat */}
            <rect x="12" y="4" width="24" height="3" rx="1.5" fill="#131E36" />
            <rect x="16" y="-6" width="16" height="10" rx="2" fill="#131E36" />
            <rect x="16" y="1" width="16" height="2.5" fill="#FF7362" />
            {/* Stick arms */}
            <path d="M11 34 L0 26 M37 34 L48 25" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Takeoff dot */}
          <circle cx="45" cy="205" r="7" fill="#FF6864" />
          <circle cx="45" cy="205" r="16" fill="#FF6864" fillOpacity="0.28" />

          {/* Coiled loop-de-loop dotted flight path */}
          <path
            id="coiledFlightPath"
            d="M 45 205 C 140 205, 195 110, 275 80 C 335 58, 375 115, 325 148 C 275 180, 240 110, 315 72 C 400 30, 495 100, 600 42"
            stroke="#F2F2F2"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="flight-trail"
          />

          {/* Destination pulse */}
          <circle cx="600" cy="42" r="7" fill="#5B8EE6" fillOpacity="0.45" />

          {/* Paper Plane following the coiled path continuously every 1.5s */}
          <g>
            <animateMotion dur="1.5s" repeatCount="indefinite" rotate="auto" calcMode="spline" keyTimes="0;1" keySplines="0.22 1 0.36 1">
              <mpath href="#coiledFlightPath" />
            </animateMotion>
            <g transform="translate(-22, -20)">
              <path d="M42 20L6 5L14 20L6 35L42 20Z" fill="#5B8EE6" stroke="#F2F2F2" strokeWidth="2" strokeLinejoin="round" />
              <path d="M14 20H42" stroke="#FF6864" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M14 20L24 27L6 35L14 20Z" fill="#28559A" />
            </g>
          </g>
        </svg>

        <div className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-[#19212E]/90 px-5 py-2 text-sm font-semibold text-[#F2F2F2] ring-1 ring-[#5B8EE6]/40 shadow-lg">
          <span className="h-2.5 w-2.5 animate-ping rounded-full bg-[#FF6864]" />
          {label}
        </div>
      </div>
    </div>
  )
}
