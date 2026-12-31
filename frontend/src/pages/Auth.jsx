import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FlightOverlay, { playPlaneSound } from '../components/FlightOverlay.jsx'

export default function Auth({ signup }) {
  const [flying, setFlying] = useState(false)
  const go = useNavigate()
  return (
    <div className="px-6 py-12">
      <FlightOverlay
        open={flying}
        label={signup ? 'Setting up your dashboard...' : 'Signing you in...'}
        onDone={() => {
          setFlying(false)
          go('/dashboard')
        }}
      />
      <form
        className="box mx-auto max-w-md border-t-4 border-t-[#FF6864]"
        onSubmit={(e) => {
          e.preventDefault()
          playPlaneSound()
          setFlying(true)
        }}
      >
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E4075] text-[#F2F2F2] ring-1 ring-white/20 shadow-inner">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M21 3L14.5 21L10.5 13.5L3 9.5L21 3Z" fill="#FFFFFF" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M21 3L10.5 13.5" stroke="#FF6864" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-[#F2F2F2]">{signup ? 'Create your account' : 'Welcome back'}</h1>
        </div>
        {signup && <label className="text-sm font-medium text-[#EBF1FA]">Name<input className="input" required /></label>}
        <label className="text-sm font-medium text-[#EBF1FA]">Email<input className="input" type="email" required /></label>
        <label className="text-sm font-medium text-[#EBF1FA]">Password<input className="input" type="password" required /></label>
        {signup && <label className="text-sm font-medium text-[#EBF1FA]">Resume<input className="input" type="file" accept=".pdf,.doc,.docx" /></label>}
        <button data-no-snow="true" className="btn mt-2 w-full">{signup ? 'Sign up' : 'Log in'}</button>
        <p className="mt-5 text-center text-sm text-[#D8E2F2]">
          <Link className="font-semibold text-[#FF6864] underline decoration-[#FF6864]/60 underline-offset-4 hover:text-white" to={signup ? '/login' : '/signup'}>
            {signup ? 'I already have an account' : 'Create an account'}
          </Link>
        </p>
      </form>
    </div>
  )
}
