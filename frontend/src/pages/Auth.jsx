import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import FlightOverlay, { playPlaneSound } from '../components/FlightOverlay.jsx'

export default function Auth({ signup }) {
  const [flying, setFlying] = useState(false)
  const go = useNavigate()
  const { state } = useLocation()
  const destination = state?.redirectTo || '/dashboard'

  const startFlight = () => {
    playPlaneSound()
    setFlying(true)
  }

  return (
    <div className="px-6 py-12">
      <FlightOverlay
        open={flying}
        label={signup ? 'Setting up your workspace...' : 'Signing you in...'}
        onDone={() => {
          setFlying(false)
          go(destination)
        }}
      />
      <form
        className="box mx-auto max-w-md border-t-4 border-t-[#FF6864]"
        onSubmit={(e) => {
          e.preventDefault()
          startFlight()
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

        <div className="my-5 flex items-center gap-3 text-xs text-[#CBD5E1]">
          <span className="h-px flex-1 bg-white/20" />
          <span>or continue with</span>
          <span className="h-px flex-1 bg-white/20" />
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <button type="button" data-no-snow="true" onClick={startFlight} className="btn2 !px-3 !py-2 text-xs">
            <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z" />
            </svg>
            Google
          </button>
          <button type="button" data-no-snow="true" onClick={startFlight} className="btn2 !px-3 !py-2 text-xs">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            GitHub
          </button>
          <button type="button" data-no-snow="true" onClick={startFlight} className="btn2 !px-3 !py-2 text-xs">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true">
              <path d="M22 12.07C22 6.51 17.52 2 12 2S2 6.51 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.9h-2.34V22c4.78-.75 8.44-4.91 8.44-9.93z" />
            </svg>
            Facebook
          </button>
        </div>

        <p className="mt-5 text-center text-sm text-[#D8E2F2]">
          <Link
            className="font-semibold text-[#FF6864] underline decoration-[#FF6864]/60 underline-offset-4 hover:text-white"
            to={signup ? '/login' : '/signup'}
            state={state}
          >
            {signup ? 'I already have an account' : 'Create an account'}
          </Link>
        </p>
      </form>
    </div>
  )
}
