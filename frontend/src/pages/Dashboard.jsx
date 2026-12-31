import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Dashboard({ profile, outreach }) {
  const [tab, setTab] = useState('Applications')
  const data = outreach || { Applications: [], Emails: [] }

  const applicationsCount = data.Applications.length
  const emailsSentCount = data.Emails.filter(([, , status]) => status === 'Sent').length
  const pendingCount = data.Applications.filter(([, , status]) => status === 'Pending').length

  const stats = [
    ['Applications', String(applicationsCount), 'bg-[#1E3A5F] text-white'],
    ['Emails sent', String(emailsSentCount), 'badge-success'],
    ['Pending', String(pendingCount), 'badge-pending'],
  ]

  return (
    <section className="px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-[#1E3A5F]">Good morning, {profile?.name || 'Developer'}.</h1>
          <p className="page-sub mt-1 text-sm text-[#64748B]">Here’s where your job outreach stands today.</p>
        </div>
        <Link to="/draft" className="btn">
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" fill="#FFFFFF" fillOpacity="0.22" />
            <path d="M12 7v10M7 12h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          New draft
        </Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map(([label, count, badgeCls]) => (
          <div key={label} className="box flex items-center justify-between !p-4">
            <span className="text-sm font-medium text-[#CBD5E1]">{label}</span>
            <span className={`rounded-lg px-3 py-1 text-lg font-bold ${badgeCls}`}>{count}</span>
          </div>
        ))}
      </div>

      <div className="my-6 flex gap-3">
        {Object.keys(data).map((k) => (
          <button
            key={k}
            data-no-snow="true"
            onClick={() => setTab(k)}
            className={
              tab === k
                ? 'cursor-pointer rounded-lg bg-[#2378A4] px-5 py-2.5 text-sm font-semibold text-white shadow-sm ring-1 ring-[#1E293B]/30'
                : 'btn2'
            }
          >
            {k}
          </button>
        ))}
      </div>

      <ul className="box divide-y divide-white/15 !py-2">
        {data[tab].map(([name, detail, status], idx) => (
          <li key={`${name}-${idx}`} className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1120]/30 text-xs font-bold text-[#F26B5B] ring-1 ring-white/15">
                {name[0]}
              </span>
              <div>
                <p className="font-semibold text-white">{name}</p>
                <p className="text-sm text-[#CBD5E1]">{detail}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${status === 'Pending' ? 'badge-pending' : 'badge-success'}`}>
                {status}
              </span>
              <a className="font-semibold text-[#F26B5B] underline decoration-[#F26B5B]/60 underline-offset-4 transition-colors hover:text-white" target="_blank" rel="noreferrer" href={tab === 'Emails' ? 'https://mail.google.com' : 'https://example.com'}>
                Check status
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
