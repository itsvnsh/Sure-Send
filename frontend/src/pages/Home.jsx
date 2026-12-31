import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import Card from '../components/Card.jsx'

const features = [
  [
    'Draft job emails',
    'Start with your resume and role details. Review every message before it goes out.',
    '/draft',
    <svg key="mail" className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" fill="#FF6864" fillOpacity="0.22" stroke="#F2F2F2" strokeWidth="1.8" />
      <path d="m4 7 8 5.5L20 7" stroke="#F2F2F2" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="19" cy="5.5" r="2.8" fill="#FF6864" />
    </svg>,
  ],
  [
    'Track applications',
    'See where you applied, what’s pending, and where to check for an update.',
    '/dashboard',
    <svg key="track" className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#FF6864" fillOpacity="0.22" stroke="#F2F2F2" strokeWidth="1.8" />
      <path d="m8.5 12.5 2.5 2.5 5-5.5" stroke="#FF6864" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
  ],
  [
    'Autofill job forms',
    'Reuse your profile in the browser, then confirm anything that needs attention.',
    '/about',
    <svg key="fill" className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" fill="#FF6864" fillOpacity="0.28" stroke="#F2F2F2" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="19" cy="5" r="1.8" fill="#FF6864" />
    </svg>,
  ],
]

export default function Home() {
  return (<>
    <Hero />
    <section className="px-6 pb-20">
      <div className="mb-8 flex items-center gap-3">
        <span className="h-6 w-1.5 rounded-full bg-[#F26B5B]" />
        <h2 className="text-2xl font-bold text-[#1E3A5F]">Three ways SureSend helps</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {features.map(([t, d, target, icon]) => (
          <Card
            key={t}
            title={t}
            description={d}
            icon={icon}
            action={
              <Link
                to="/login"
                state={{ redirectTo: target }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F26B5B] transition-colors hover:text-[#FF7362]"
              >
                Explore feature
                <span aria-hidden="true">→</span>
              </Link>
            }
          />
        ))}
      </div>
    </section>
  </>)
}
