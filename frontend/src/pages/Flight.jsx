import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export default function Flight() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const target = state?.to || '/dashboard'
  const label = state?.label || (target === '/signup' ? 'Preparing your workspace...' : 'Taking you to your dashboard...')

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate(target, { replace: true })
    }, 1500)
    return () => clearTimeout(timer)
  }, [navigate, target])

  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-12 text-center">
      <div className="w-full max-w-2xl">
        <svg viewBox="0 0 640 260" className="w-full overflow-visible" fill="none" role="img" aria-label="Paper plane taking flight along a dotted path">
          {/* Decorative floating clouds */}
          <g className="cloud-float" opacity="0.55">
            <rect x="70" y="48" width="64" height="20" rx="10" fill="#E5ECF7" />
            <circle cx="92" cy="48" r="14" fill="#E5ECF7" />
            <circle cx="112" cy="50" r="10" fill="#E5ECF7" />
          </g>
          <g className="cloud-float" style={{ animationDelay: '0.8s' }} opacity="0.6">
            <rect x="470" y="165" width="76" height="22" rx="11" fill="#E5ECF7" />
            <circle cx="496" cy="165" r="16" fill="#E5ECF7" />
            <circle cx="520" cy="168" r="11" fill="#E5ECF7" />
          </g>

          {/* Takeoff dot */}
          <circle cx="48" cy="200" r="7" fill="#FF6864" />
          <circle cx="48" cy="200" r="14" fill="#FF6864" fillOpacity="0.2" />

          {/* Sweeping dotted flight path */}
          <path
            id="flightPath"
            d="M48 200 C 160 220, 210 60, 330 120 C 420 165, 480 65, 595 45"
            stroke="#28559A"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="flight-trail"
          />

          {/* Destination pulse */}
          <circle cx="595" cy="45" r="6" fill="#28559A" fillOpacity="0.25" />

          {/* Paper Plane following the path */}
          <g>
            <animateMotion dur="1.5s" repeatCount="indefinite" rotate="auto" calcMode="spline" keyTimes="0;1" keySplines="0.22 1 0.36 1">
              <mpath href="#flightPath" />
            </animateMotion>
            <g transform="translate(-22, -20)">
              <path d="M40 20L6 6L14 20L6 34L40 20Z" fill="#28559A" stroke="#1E4075" strokeWidth="2" strokeLinejoin="round" />
              <path d="M14 20H40" stroke="#FF6864" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M14 20L24 27L6 34L14 20Z" fill="#1E4075" />
            </g>
          </g>
        </svg>

        <div className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#28559A] px-5 py-2 text-sm font-semibold text-[#FFFFF0] shadow-md">
          <span className="h-2.5 w-2.5 animate-ping rounded-full bg-[#FF6864]" />
          {label}
        </div>
      </div>
    </section>
  )
}
