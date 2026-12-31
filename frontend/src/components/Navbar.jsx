import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const out = ['/', '/login', '/signup']

export default function Navbar({ dark, setDark, profile }) {
  const [open, setOpen] = useState(false)
  const loggedOut = out.includes(useLocation().pathname)
  const cls = ({ isActive }) =>
    isActive
      ? 'font-semibold text-white underline decoration-[#FF6864] decoration-2 underline-offset-8'
      : 'text-white/85 transition-colors hover:text-white'

  return (
    <nav className="bg-header-texture relative flex flex-wrap items-center justify-between gap-3 border-b border-[#1E4075] px-6 py-4 text-white shadow-sm">
      <Link to={loggedOut ? '/' : '/dashboard'} aria-label="SureSend Home" className="flex items-center">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25 shadow-inner transition-transform duration-150 hover:scale-105">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M21 3L14.5 21L10.5 13.5L3 9.5L21 3Z" fill="#FFFFFF" fillOpacity="0.2" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 3L10.5 13.5" stroke="#FF6864" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="4" cy="19" r="1.5" fill="#FF6864" />
          </svg>
        </span>
      </Link>

      {loggedOut ? (
        <div className="flex items-center gap-5 text-sm">
          <Link to="/login" className="font-medium text-white/90 transition-colors hover:text-white">Log in</Link>
          <Link to="/signup" data-no-snow="true" className="btn">Sign up</Link>
        </div>
      ) : (<>
        <div className="flex gap-6 text-sm">
          <NavLink to="/about" className={cls}>About me</NavLink>
          <NavLink to="/dashboard" className={cls}>Dashboard</NavLink>
          <NavLink to="/drafts" className={cls}>Draft mails</NavLink>
        </div>
        <button
          data-no-snow="true"
          onClick={() => setOpen(!open)}
          aria-label="Profile menu"
          aria-expanded={open}
          className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-white/15 text-white ring-1 ring-white/25 transition hover:bg-[#FF6864] hover:ring-[#FF6864]"
        >
          {profile?.avatar ? (
            <img src={profile.avatar} alt={profile.name || 'Profile'} className="h-full w-full object-cover" />
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="8" r="3.8" fill="#FF6864" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.8" />
              <path d="M5 20a7 7 0 0 1 14 0" fill="#FFFFFF" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          )}
        </button>
        {open && (
          <div onClick={() => setOpen(false)} className="box absolute right-4 top-16 z-20 flex w-48 flex-col items-start gap-2 !p-3 text-sm text-[#F2F2F2]">
            <Link to="/settings" className="w-full rounded-lg px-2.5 py-1.5 transition hover:bg-[#1E4075]">Settings</Link>
            <Link to="/help" className="w-full rounded-lg px-2.5 py-1.5 transition hover:bg-[#1E4075]">Help</Link>
            <button className="w-full cursor-pointer rounded-lg px-2.5 py-1.5 text-left transition hover:bg-[#1E4075]" onClick={() => setDark(!dark)}>
              {dark ? 'Light mode' : 'Dark mode'}
            </button>
            <Link to="/" className="w-full rounded-lg px-2.5 py-1.5 font-semibold text-[#FF6864] transition hover:bg-[#1E4075]">Log out</Link>
          </div>
        )}
      </>)}
    </nav>
  )
}
