import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FlightOverlay, { playPlaneSound } from './FlightOverlay.jsx'

const DEV_GREETINGS = [
  'Hello Developer! Ready to land your next role?',
  'Build great code — we’ll help draft your outreach.',
  'Keep your resume handy and track every reply.',
  'One thoughtful email can open your next big door.',
  'Review every draft before it takes flight.',
  'Stay consistent — your next offer is closer!',
  'Tailor each recruiter note in just seconds.',
  'Happy coding & good luck on your interviews!',
]

export default function Hero() {
  const [pinned, setPinned] = useState(true)
  const [flying, setFlying] = useState(false)
  const [msgIndex, setMsgIndex] = useState(0)
  const [cardHidden, setCardHidden] = useState(false)
  const [popMsg, setPopMsg] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => {
      setMsgIndex((i) => (i + 1) % DEV_GREETINGS.length)
    }, 5000)
    return () => clearTimeout(timer)
  }, [msgIndex])

  const nextMotivation = () => {
    setMsgIndex((i) => (i + 1) % DEV_GREETINGS.length)
  }

  const handleCloseCard = () => {
    if (cardHidden) return
    setPopMsg(false)
    setCardHidden(true)
    setTimeout(() => {
      setCardHidden(false)
      setPopMsg(true)
      setTimeout(() => setPopMsg(false), 3800)
    }, 2000)
  }

  return (
    <section className="px-6 py-16 md:py-20">
      <FlightOverlay
        open={flying}
        label="Launching your job outreach..."
        onDone={() => {
          setFlying(false)
          navigate('/signup')
        }}
      />
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          {/* Pinned Note Card */}
          <div
            className={`hero-note relative rounded-2xl border-2 border-[#2B548E] border-l-[6px] border-l-[#F26B5B] bg-[#ECEAE2] p-7 pt-10 shadow-[0_14px_30px_-10px_rgba(30,58,95,0.3)] transition-all duration-500 ease-out ${
              pinned ? '-rotate-1' : 'rotate-0 translate-y-1 shadow-[0_6px_18px_-6px_rgba(30,58,95,0.2)]'
            }`}
          >
            {/* Subtle pinhole visible when pin is pulled out */}
            <span
              className={`pointer-events-none absolute top-3.5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#28559A]/40 transition-opacity duration-300 ${
                pinned ? 'opacity-0' : 'opacity-100'
              }`}
            />

            {/* Interactive 3D Pushpin Button */}
            <button
              type="button"
              data-no-snow="true"
              onClick={() => setPinned((p) => !p)}
              aria-label={pinned ? 'Pull pin out' : 'Put pin back in'}
              title={pinned ? 'Click to pull pin out' : 'Click to pin note'}
              className={`absolute -top-6 left-1/2 -translate-x-1/2 cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] focus:outline-none ${
                pinned
                  ? 'translate-y-0 rotate-0 scale-100'
                  : '-translate-y-6 translate-x-4 rotate-[24deg] scale-110'
              }`}
            >
              <svg
                className="h-12 w-12 drop-shadow-md"
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
              >
                {/* Pin shadow on note */}
                <ellipse
                  cx="26"
                  cy="41"
                  rx={pinned ? '8' : '4'}
                  ry={pinned ? '3' : '1.5'}
                  fill="#28559A"
                  fillOpacity={pinned ? '0.28' : '0.12'}
                />
                {/* Metallic needle */}
                <path d="M24 27L24 39" stroke="#1E4075" strokeWidth="3" strokeLinecap="round" />
                {/* Pin base collar */}
                <ellipse cx="24" cy="25" rx="10" ry="4" fill="#D94B47" />
                {/* Pin stem */}
                <path d="M18 14L17 24H31L30 14H18Z" fill="#FF6864" />
                {/* Pin top cap */}
                <ellipse cx="24" cy="13" rx="11" ry="5" fill="#FF6864" stroke="#1E4075" strokeWidth="1.5" />
                {/* Glossy highlight */}
                <ellipse cx="20.5" cy="12" rx="4" ry="1.6" fill="#FFFFFF" fillOpacity="0.55" />
              </svg>
            </button>

            <span className="inline-flex items-center gap-2 rounded-full bg-[#28559A] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#FFFFF0] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#FF6864]" />
              Smart job outreach
            </span>

            <h1 className="mt-4 max-w-xl text-3xl font-extrabold tracking-tight text-[#28559A] sm:text-5xl">
              A simpler way to{' '}
              <span className="relative inline-block text-[#1A2332]">
                apply for jobs.
                <span className="absolute right-0 -bottom-1 left-0 h-2 rounded-full bg-[#FF6864]/45" />
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#2C3B52]">
              Draft a thoughtful recruiter email, keep track of applications, and reuse your resume details on job forms.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                playPlaneSound()
                setFlying(true)
              }}
              className="btn"
            >
              Get started
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                <path d="m13 6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          {popMsg && (
            <div
              role="status"
              className="pop-in absolute -top-4 left-6 z-20 inline-flex items-center gap-2 rounded-full border border-[#2B548E]/30 bg-[#1E3A5F] px-4 py-1.5 text-xs font-semibold text-[#F1F5F9] shadow-lg"
            >
              <span>Nice try, I’m back!</span>
              <span className="laugh-emoji text-base" aria-hidden="true">😂</span>
            </div>
          )}

          <svg
            viewBox="0 0 460 340"
            className={`w-full drop-shadow-md transition-all duration-300 ease-out ${
              cardHidden ? 'pointer-events-none scale-75 opacity-0' : 'scale-100 opacity-100'
            }`}
            fill="none"
            role="img"
            aria-label="Illustration of SureSend drafting and tracking a job application email"
          >
            {/* Soft background shapes */}
            <circle cx="385" cy="65" r="46" fill="#F26B5B" fillOpacity="0.18" />
            <circle cx="70" cy="270" r="54" fill="#2B548E" fillOpacity="0.14" />
            <path d="M36 52C52 36 74 36 90 52" stroke="#2B548E" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
            <circle cx="408" cy="260" r="6" fill="#F26B5B" />
            <circle cx="426" cy="242" r="4" fill="#2B548E" fillOpacity="0.45" />

            {/* Main Email Composer Card */}
            <rect x="44" y="42" width="320" height="232" rx="18" fill="#ECEAE2" stroke="#2378A4" strokeWidth="2" />
            <path d="M44 60C44 50.0589 52.0589 42 62 42H346C355.941 42 364 50.0589 364 60V84H44V60Z" fill="#2378A4" />

            {/* Interactive Red Close Button */}
            <g
              onClick={handleCloseCard}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label="Close preview card"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleCloseCard()
              }}
            >
              <circle cx="68" cy="63" r="10" fill="transparent" />
              <circle cx="68" cy="63" r="5.5" fill="#F26B5B" />
              <path d="M66 61l4 4M70 61l-4 4" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
            </g>
            <circle cx="86" cy="63" r="5" fill="#F7F6F2" fillOpacity="0.55" />
            <circle cx="104" cy="63" r="5" fill="#F7F6F2" fillOpacity="0.55" />

            {/* Static greeting banner (changes every 5s) */}
            <rect x="60" y="94" width="288" height="42" rx="8" fill="#2B548E" fillOpacity="0.14" stroke="#2B548E" strokeOpacity="0.22" />
            <foreignObject x="64" y="95" width="280" height="40">
              <div className="flex h-full w-full items-center justify-center px-2 text-center text-[12px] leading-tight font-bold text-[#1E3A5F]">
                {DEV_GREETINGS[msgIndex]}
              </div>
            </foreignObject>

            {/* Subject & body lines */}
            <rect x="68" y="148" width="272" height="10" rx="5" fill="#2B548E" fillOpacity="0.28" />
            <rect x="68" y="166" width="248" height="8" rx="4" fill="#2B548E" fillOpacity="0.14" />
            <rect x="68" y="182" width="262" height="8" rx="4" fill="#2B548E" fillOpacity="0.14" />
            <rect x="68" y="198" width="196" height="8" rx="4" fill="#2B548E" fillOpacity="0.14" />

            {/* Resume attachment pill */}
            <rect x="68" y="216" width="136" height="32" rx="8" fill="#D5E0F2" stroke="#28559A" strokeOpacity="0.25" />
            <rect x="80" y="226" width="12" height="12" rx="3" fill="#28559A" />
            <rect x="100" y="228" width="88" height="8" rx="4" fill="#28559A" fillOpacity="0.75" />

            {/* Interactive Next Motivation Button */}
            <g
              onClick={nextMotivation}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  nextMotivation()
                }
              }}
              role="button"
              tabIndex={0}
              aria-label="Next motivation"
              className="cursor-pointer transition-opacity hover:opacity-90"
            >
              <rect x="248" y="214" width="92" height="36" rx="10" fill="#F26B5B" />
              <path d="M278 232H310M310 232L302 225M310 232L302 239" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            {/* Floating Paper Plane */}
            <g transform="translate(332, 20)">
              <rect x="0" y="0" width="84" height="84" rx="22" fill="#28559A" />
              <path d="M58 26L38 46" stroke="#FF6864" strokeWidth="3" strokeLinecap="round" />
              <path d="M58 26L46 60L38 45L23 37L58 26Z" stroke="#F2F2F2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            {/* Floating Status Badge */}
            <g transform="translate(220, 250)">
              <rect x="0" y="0" width="196" height="58" rx="14" fill="#28559A" stroke="#1E4075" strokeWidth="2" />
              <circle cx="28" cy="29" r="14" fill="#FF6864" />
              <path d="M22 29L26.5 33.5L35 24.5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="52" y="18" width="110" height="9" rx="4.5" fill="#F2F2F2" />
              <rect x="52" y="34" width="76" height="7" rx="3.5" fill="#D8E2F2" fillOpacity="0.7" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  )
}
