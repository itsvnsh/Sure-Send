import { useState } from 'react'
import FlightOverlay, { playPlaneSound } from '../components/FlightOverlay.jsx'

export default function Draft() {
  const [note, setNote] = useState('')
  const [flying, setFlying] = useState(false)
  return (
    <section className="px-6 py-10">
      <FlightOverlay
        open={flying}
        label="Sending your email..."
        onDone={() => {
          setFlying(false)
          setNote('Mail sent! Your application email is on its way.')
        }}
      />
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-bold text-[#28559A]">AI draft</h1>
        <span className="rounded-full bg-[#EBF1FA] px-3 py-1 text-xs font-semibold text-[#28559A]">Review before sending</span>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-[1fr_2fr]">
        <div className="box border-t-4 border-t-[#FF6864]">
          <label className="text-sm font-medium text-[#EBF1FA]">Resume<input className="input" type="file" /></label>
          {[['Recruiter name', 'Ananya Sharma'], ['Recruiter email', 'ananya@veda.example'], ['Company', 'Veda Labs'], ['Role', 'Product Designer']].map(([l, v]) => (
            <label key={l} className="text-sm font-medium text-[#EBF1FA]">{l}<input className="input" defaultValue={v} /></label>
          ))}
        </div>
        <div className="box">
          <label className="text-sm font-medium text-[#EBF1FA]">Subject<input className="input" defaultValue="Product Designer application at Veda Labs" /></label>
          <label className="text-sm font-medium text-[#EBF1FA]">Message<textarea className="input" rows="10" defaultValue={'Hi Ananya,\n\nI’m reaching out about the Product Designer role at Veda Labs. My resume is attached.\n\nThank you for your time,\nDeveloper'} /></label>
          <div className="flex flex-wrap gap-3">
            <button className="btn2" onClick={() => setNote('AI drafting is not connected yet.')}>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M21 12a9 9 0 1 1-2.64-6.36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M21 4v5h-5" stroke="#FF6864" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Regenerate
            </button>
            <button className="btn2" onClick={() => setNote('Draft saved for this visit.')}>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" fill="#28559A" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M17 21v-8H7v8M7 3v5h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Save draft
            </button>
            <button
              className="btn"
              onClick={() => {
                playPlaneSound()
                setFlying(true)
              }}
            >
              Approve & Send
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M21 3L14.5 21L10.5 13.5L3 9.5L21 3Z" fill="#FFFFFF" fillOpacity="0.25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M21 3L10.5 13.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          {note && <p role="status" className="mt-4 inline-block rounded-lg bg-[#1E4075] px-3.5 py-2 text-sm font-medium text-[#F2F2F2] ring-1 ring-white/15">{note}</p>}
        </div>
      </div>
    </section>
  )
}
