import { useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/Card.jsx'

const DEFAULT_ABOUT = [
  ['Contact', 'developer@example.com · Dehradun, IN'],
  ['Education', 'BFA, Interaction Design, 2021'],
  ['Skills', 'Product design, prototyping, usability testing, accessibility'],
  ['Experience', 'Product Designer, Nava Civic'],
  ['Projects', 'Metro Access Map'],
  ['Daily email limit', '5 emails per day'],
]

const pages = {
  about: ['Hi, Developer.', DEFAULT_ABOUT],
  drafts: ['Draft mails', [['Product Designer application', 'Ananya Sharma, Veda Labs']]],
  settings: ['Settings', [['Account', 'Developer'], ['Password', 'Use a strong, unique password.'], ['Notifications', 'Application updates by email'], ['Delete account', 'Available once accounts are connected.']]],
  help: ['How can I help?', [['Does SureSend send automatically?', 'No. You approve every email first.'], ['How is my resume used?', 'To draft emails and fill forms.'], ['Support', 'Contact details will be added.']]],
}

export default function Info({ name, snow, setSnow }) {
  const [aboutItems, setAboutItems] = useState(() => {
    try {
      const saved = localStorage.getItem('suresend_about')
      return saved ? JSON.parse(saved) : DEFAULT_ABOUT
    } catch {
      return DEFAULT_ABOUT
    }
  })
  const [editing, setEditing] = useState(null)
  const [draftValue, setDraftValue] = useState('')

  const [title, defaultItems] = pages[name]
  const items = name === 'about' ? aboutItems : defaultItems

  const startEdit = (label, currentVal) => {
    setEditing(label)
    setDraftValue(currentVal)
  }

  const saveEdit = (label) => {
    const next = aboutItems.map(([k, v]) => (k === label ? [k, draftValue] : [k, v]))
    setAboutItems(next)
    try {
      localStorage.setItem('suresend_about', JSON.stringify(next))
    } catch {
      // Ignore storage errors
    }
    setEditing(null)
  }

  return (
    <section className="px-6 py-10">
      <div className="mb-6 flex items-center gap-3">
        <span className="h-7 w-1.5 rounded-full bg-[#F26B5B]" />
        <h1 className="text-3xl font-bold text-[#1A4B66]">{title}</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map(([t, d]) => {
          if (name === 'about') {
            const isEditing = editing === t
            return (
              <div key={t} className="box flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-white">{t}</h3>
                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => startEdit(t, d)}
                        aria-label={`Edit ${t}`}
                        title={`Edit ${t}`}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/15 text-[#F1F5F9] ring-1 ring-white/20 transition hover:bg-[#F26B5B] hover:text-white hover:ring-[#F26B5B]"
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path d="M12 20h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                          <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z" fill="#FFFFFF" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                        </svg>
                      </button>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="mt-3">
                      <input
                        className="input !mb-3"
                        value={draftValue}
                        onChange={(e) => setDraftValue(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') saveEdit(t)
                          if (e.key === 'Escape') setEditing(null)
                        }}
                        autoFocus
                      />
                      <div className="flex gap-2">
                        <button type="button" onClick={() => saveEdit(t)} className="btn !px-4 !py-1.5 text-xs">Save</button>
                        <button type="button" onClick={() => setEditing(null)} className="btn2 !px-4 !py-1.5 text-xs">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{d}</p>
                  )}
                </div>
              </div>
            )
          }

          return (
            <Card
              key={t}
              title={t}
              description={d}
              action={name === 'drafts' && <Link to="/draft" className="btn">Open draft</Link>}
            />
          )
        })}
        {name === 'settings' && (
          <Card
            title="Snowfall"
            description={snow ? 'Snowfall animation is currently on.' : 'Snowfall animation is currently off.'}
            action={
              <button
                type="button"
                onClick={() => setSnow(!snow)}
                className={snow ? 'btn' : 'btn2'}
              >
                {snow ? 'Switch off snow' : 'Switch on snow'}
              </button>
            }
          />
        )}
      </div>
    </section>
  )
}
