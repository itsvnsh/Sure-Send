import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/Card.jsx'

const DEFAULT_ABOUT = {
  contacts: ['developer@example.com', '+91 98765 43210', 'Dehradun, IN'],
  educations: ['BFA, Interaction Design — 2021', 'Senior Secondary — 2017'],
  skills: ['Product design', 'Prototyping', 'Usability testing', 'Accessibility', 'React & Tailwind'],
  experiences: ['Product Designer — Nava Civic (2023–Present)', 'UI/UX Intern — Kiran Studio (2022)'],
  projects: [
    {
      name: 'Metro Access Map',
      description: 'Accessible transit route planner for daily commuters.',
      github: 'https://github.com/itsvnsh/Sure-Send',
      deployed: 'https://example.com',
    },
  ],
  achievements: [
    'Built SureSend automated outreach UI prototype',
    'Winner — Campus Design Sprint 2023',
  ],
  dailyLimit: '5 emails per day',
  customBoxes: [],
}

const COLOR_PALETTES = {
  light: {
    bg: [
      ['Ivory', '#EAE6D8'],
      ['Warm Paper', '#F7F6F2'],
      ['Ice Mist', '#E6EEF4'],
      ['Soft Sage', '#E5EDE8'],
    ],
    header: [
      ['Cyan Blue', '#2378A4'],
      ['Midnight Navy', '#1E3A5F'],
      ['Deep Teal', '#1A6B68'],
      ['Plum Indigo', '#483D8B'],
    ],
    btn: [
      ['Coral', '#F26B5B'],
      ['Teal', '#3B8B88'],
      ['Cobalt', '#2B548E'],
      ['Amber', '#E08E36'],
    ],
  },
  dark: {
    bg: [
      ['Deep Slate', '#141D2F'],
      ['Midnight Navy', '#0B1120'],
      ['Obsidian Plum', '#1E1629'],
      ['Charcoal Pine', '#13211E'],
    ],
    header: [
      ['Ocean Night', '#0D253F'],
      ['Abyss Blue', '#080D18'],
      ['Dark Olive', '#252E1A'],
      ['Deep Wine', '#2B1420'],
    ],
    btn: [
      ['Bright Coral', '#FF7362'],
      ['Luminous Teal', '#2DD4BF'],
      ['Electric Blue', '#5B8EE6'],
      ['Soft Rose', '#FB7185'],
    ],
  },
}

const DEFAULT_DRAFTS = [
  { id: 1, title: 'Product Designer application', detail: 'Ananya Sharma, Veda Labs', category: 'Design' },
  { id: 2, title: 'Frontend Engineer outreach', detail: 'Rohan Verma, Kiran Studio', category: 'Engineering' },
]

const DRAFT_CATEGORIES = ['All', 'Design', 'Engineering', 'Follow-ups', 'General']

const HELP_TABS = {
  help: {
    label: 'Help & FAQ',
    items: [
      ['Does SureSend send automatically?', 'No. You review and approve every email draft before it is sent.'],
      ['How is my resume used?', 'Your resume details are used to tailor recruiter emails and prefill application fields.'],
      ['Can I organize my drafts?', 'Yes. Use the Draft mails page to add new drafts and group them by category.'],
      ['How do I switch themes or snowfall?', 'Use the profile menu for Dark mode and Settings to toggle snowfall on or off.'],
    ],
  },
  privacy: {
    label: 'Privacy Policy',
    items: [
      ['Information You Provide', 'Profile details, resume text, and email drafts are only used to prepare your job outreach.'],
      ['Local Browser Preferences', 'Theme, snowfall, About Me cards, and draft organization are saved locally in your browser.'],
      ['No Unauthorized Sharing', 'SureSend does not sell or share your personal details or recruiter contacts with third parties.'],
      ['Your Control', 'You can edit or clear your profile cards and drafts at any time directly from the interface.'],
    ],
  },
  terms: {
    label: 'Terms of Service',
    items: [
      ['Responsible Outreach', 'Use SureSend for genuine job applications and professional recruiter communication.'],
      ['Human Approval', 'You are responsible for reviewing each generated subject line and message before sending.'],
      ['Service Availability', 'Features may evolve as new drafting and tracking capabilities are introduced.'],
      ['Account Conduct', 'Do not use automated outreach for spam or unsolicited bulk messaging.'],
    ],
  },
  support: {
    label: 'Support',
    items: [
      ['Email Support', 'Reach out to support@suresend.example for account questions or bug reports.'],
      ['Response Time', 'Support inquiries are typically answered within 1–2 business days.'],
      ['Feature Requests', 'Share ideas for new templates, integrations, or workflow shortcuts on GitHub.'],
      ['Troubleshooting', 'If a theme or draft view looks stale, try refreshing or toggling the setting in Settings.'],
    ],
  },
}

function PencilIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 20h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z" fill="#FFFFFF" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

export default function Info({ name, defaultTab = 'help', snow, setSnow, profile, setProfile, themeColors, setThemeColors, dark }) {
  const [about, setAbout] = useState(() => {
    try {
      const saved = localStorage.getItem('suresend_about_v2')
      if (!saved) return DEFAULT_ABOUT
      const parsed = JSON.parse(saved)
      const educations = Array.isArray(parsed.educations)
        ? parsed.educations
        : parsed.education
          ? [parsed.education]
          : DEFAULT_ABOUT.educations
      const customBoxes = Array.isArray(parsed.customBoxes)
        ? parsed.customBoxes.map((b) => ({
            title: b.title || 'Untitled',
            items: Array.isArray(b.items) ? b.items : [b.value || 'Add your details here...'],
          }))
        : []
      return { ...DEFAULT_ABOUT, ...parsed, educations, customBoxes }
    } catch {
      return DEFAULT_ABOUT
    }
  })
  const [editingKey, setEditingKey] = useState(null)
  const [newPoint, setNewPoint] = useState('')
  const [newProject, setNewProject] = useState({ name: '', description: '', github: '', deployed: '' })
  const [singleDraft, setSingleDraft] = useState('')
  const [customTitleDraft, setCustomTitleDraft] = useState('')
  const [customNewItem, setCustomNewItem] = useState('')
  const [shareNote, setShareNote] = useState('')

  const [drafts, setDrafts] = useState(() => {
    try {
      const saved = localStorage.getItem('suresend_drafts')
      return saved ? JSON.parse(saved) : DEFAULT_DRAFTS
    } catch {
      return DEFAULT_DRAFTS
    }
  })
  const [activeCategory, setActiveCategory] = useState('All')
  const [showNewDraft, setShowNewDraft] = useState(false)
  const [newDraftTitle, setNewDraftTitle] = useState('')
  const [newDraftDetail, setNewDraftDetail] = useState('')
  const [newDraftCategory, setNewDraftCategory] = useState('Design')

  const [helpTab, setHelpTab] = useState(defaultTab)
  const [settingsForm, setSettingsForm] = useState(() => ({
    name: profile?.name || 'Developer',
    email: profile?.email || 'developer@example.com',
    phone: profile?.phone || '+91 98765 43210',
    location: profile?.location || 'Dehradun, IN',
    dailyLimit: profile?.dailyLimit ?? 5,
    notifications: profile?.notifications ?? true,
  }))
  const [settingsNote, setSettingsNote] = useState('')
  const [pwForm, setPwForm] = useState({ current: '', next: '' })
  const [pwNote, setPwNote] = useState('')
  const [generatedResume, setGeneratedResume] = useState(false)
  const [resumeCopyNote, setResumeCopyNote] = useState('')

  useEffect(() => {
    setHelpTab(defaultTab)
  }, [defaultTab])

  useEffect(() => {
    if (profile) {
      setSettingsForm({
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        location: profile.location,
        dailyLimit: profile.dailyLimit,
        notifications: profile.notifications,
      })
    }
  }, [profile])

  const persistAbout = (next) => {
    setAbout(next)
    try {
      localStorage.setItem('suresend_about_v2', JSON.stringify(next))
    } catch {
      // Ignore storage errors
    }
  }

  const addListPoint = (field) => {
    const val = newPoint.trim()
    if (!val) return
    persistAbout({ ...about, [field]: [...about[field], val] })
    setNewPoint('')
  }

  const removeListPoint = (field, idx) => {
    persistAbout({ ...about, [field]: about[field].filter((_, i) => i !== idx) })
  }

  const addProjectItem = () => {
    if (!newProject.name.trim()) return
    persistAbout({
      ...about,
      projects: [
        ...about.projects,
        {
          name: newProject.name.trim(),
          description: newProject.description.trim() || 'Project details',
          github: newProject.github.trim(),
          deployed: newProject.deployed.trim(),
        },
      ],
    })
    setNewProject({ name: '', description: '', github: '', deployed: '' })
  }

  const addCustomBox = () => {
    const nextBoxes = [...about.customBoxes, { title: 'Untitled', items: ['Add your details here...'] }]
    persistAbout({ ...about, customBoxes: nextBoxes })
    setEditingKey(`custom-${nextBoxes.length - 1}`)
    setCustomTitleDraft('Untitled')
    setCustomNewItem('')
  }

  const handleShareProfile = async () => {
    const summary = [
      `${profile?.name || 'Developer'} — Profile`,
      `Contact: ${about.contacts.join(' | ')}`,
      `Education: ${about.educations.join('; ')}`,
      `Skills: ${about.skills.join(', ')}`,
      `Experience: ${about.experiences.join('; ')}`,
      `Achievements: ${about.achievements.join('; ')}`,
      `Link: ${window.location.href}`,
    ].join('\n')

    try {
      if (navigator.share) {
        await navigator.share({ title: `${profile?.name || 'Developer'} · SureSend`, text: summary, url: window.location.href })
        setShareNote('Profile shared!')
      } else {
        await navigator.clipboard.writeText(summary)
        setShareNote('Profile copied to clipboard!')
      }
    } catch {
      setShareNote('Profile ready to share!')
    }
    setTimeout(() => setShareNote(''), 3000)
  }

  const addDraftMail = (e) => {
    e.preventDefault()
    if (!newDraftTitle.trim()) return
    const next = [
      {
        id: Date.now(),
        title: newDraftTitle.trim(),
        detail: newDraftDetail.trim() || 'Recruiter, Company',
        category: newDraftCategory,
      },
      ...drafts,
    ]
    setDrafts(next)
    try {
      localStorage.setItem('suresend_drafts', JSON.stringify(next))
    } catch {
      // Ignore storage errors
    }
    setNewDraftTitle('')
    setNewDraftDetail('')
    setShowNewDraft(false)
    if (activeCategory !== 'All' && activeCategory !== newDraftCategory) {
      setActiveCategory(newDraftCategory)
    }
  }

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setProfile?.((prev) => ({ ...prev, avatar: String(reader.result || '') }))
      setSettingsNote('Profile photo updated!')
    }
    reader.readAsDataURL(file)
  }

  const handleResumeUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setProfile?.((prev) => ({ ...prev, resumeName: file.name }))
    setSettingsNote(`Resume "${file.name}" attached!`)
  }

  const saveProfileSettings = (e) => {
    e.preventDefault()
    setProfile?.((prev) => ({
      ...prev,
      name: settingsForm.name.trim() || 'Developer',
      email: settingsForm.email.trim(),
      phone: settingsForm.phone.trim(),
      location: settingsForm.location.trim(),
      dailyLimit: Number(settingsForm.dailyLimit) || 5,
      notifications: settingsForm.notifications,
    }))
    setSettingsNote('Settings saved locally!')
    setTimeout(() => setSettingsNote(''), 3000)
  }

  const handlePasswordChange = (e) => {
    e.preventDefault()
    if (!pwForm.current || !pwForm.next) return
    setPwForm({ current: '', next: '' })
    setPwNote('Password updated for this session.')
    setTimeout(() => setPwNote(''), 3000)
  }

  const copyGeneratedResume = async () => {
    const text = [
      (profile?.name || 'Developer').toUpperCase(),
      `${profile?.email || ''} | ${profile?.phone || ''} | ${profile?.location || ''}`,
      '',
      'EDUCATION',
      ...about.educations.map((e) => `• ${e}`),
      '',
      'SKILLS',
      about.skills.join(' · '),
      '',
      'EXPERIENCE',
      ...about.experiences.map((x) => `• ${x}`),
      '',
      'PROJECTS',
      ...about.projects.map((p) => `• ${p.name}: ${p.description}${p.github ? ` (GitHub: ${p.github})` : ''}${p.deployed ? ` (Live: ${p.deployed})` : ''}`),
      '',
      'ACHIEVEMENTS',
      ...about.achievements.map((a) => `• ${a}`),
    ].join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setResumeCopyNote('Resume copied!')
      setTimeout(() => setResumeCopyNote(''), 2500)
    } catch {
      // Ignore clipboard errors
    }
  }

  const pageTitle =
    name === 'about'
      ? `Hi, ${profile?.name || 'Developer'}.`
      : name === 'drafts'
        ? 'Draft mails'
        : name === 'settings'
          ? 'Settings'
          : HELP_TABS[helpTab]?.label || 'How can I help?'

  const filteredDrafts =
    activeCategory === 'All' ? drafts : drafts.filter((d) => d.category === activeCategory)

  const renderMultiCard = (title, field, placeholder) => {
    const isEditing = editingKey === field
    return (
      <div className="box flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-bold text-white">{title}</h3>
            <button
              type="button"
              onClick={() => {
                setEditingKey(isEditing ? null : field)
                setNewPoint('')
              }}
              aria-label={`Edit ${title}`}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/15 text-[#F1F5F9] ring-1 ring-white/20 transition hover:bg-[#F26B5B] hover:text-white"
            >
              <PencilIcon />
            </button>
          </div>

          <ul className="mt-3 space-y-2 text-sm text-[#CBD5E1]">
            {about[field].map((item, idx) => (
              <li key={idx} className="flex items-center justify-between gap-2 rounded-lg bg-[#0B1120]/20 px-3 py-1.5">
                <span>• {item}</span>
                {isEditing && (
                  <button
                    type="button"
                    onClick={() => removeListPoint(field, idx)}
                    aria-label="Remove item"
                    className="cursor-pointer text-xs font-bold text-[#FB7185] hover:text-white"
                  >
                    ✕
                  </button>
                )}
              </li>
            ))}
          </ul>

          {isEditing && (
            <div className="mt-3 flex gap-2">
              <input
                className="input !my-0 flex-1"
                placeholder={placeholder}
                value={newPoint}
                onChange={(e) => setNewPoint(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addListPoint(field)
                  }
                }}
              />
              <button type="button" onClick={() => addListPoint(field)} className="btn !px-3.5 !py-2 text-xs">
                + Add
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <section className="px-6 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="h-7 w-1.5 rounded-full bg-[#F26B5B]" />
          <h1 className="text-3xl font-bold text-[#1A4B66]">{pageTitle}</h1>
        </div>

        {name === 'about' && (
          <div className="flex flex-wrap items-center gap-2.5">
            {shareNote && <span role="status" className="text-xs font-semibold text-[#2378A4]">{shareNote}</span>}
            <button type="button" onClick={handleShareProfile} className="btn2">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="18" cy="5" r="3" stroke="currentColor" strokeWidth="2" />
                <circle cx="6" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                <circle cx="18" cy="19" r="3" stroke="currentColor" strokeWidth="2" />
                <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" stroke="#F26B5B" strokeWidth="2" />
              </svg>
              Share profile
            </button>
            <button type="button" onClick={addCustomBox} className="btn">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
              Add box
            </button>
          </div>
        )}

        {name === 'drafts' && (
          <button type="button" onClick={() => setShowNewDraft((v) => !v)} className="btn">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            Add draft mail
          </button>
        )}
      </div>

      {name === 'help' && (
        <div className="mb-6 flex flex-wrap gap-2.5">
          {Object.entries(HELP_TABS).map(([key, info]) => (
            <button
              key={key}
              type="button"
              onClick={() => setHelpTab(key)}
              className={
                helpTab === key
                  ? 'cursor-pointer rounded-lg bg-[#2378A4] px-4 py-2 text-sm font-semibold text-white shadow-sm'
                  : 'btn2 !px-4 !py-2'
              }
            >
              {info.label}
            </button>
          ))}
        </div>
      )}

      {name === 'drafts' && (
        <>
          <div className="mb-6 flex flex-wrap gap-2.5">
            {DRAFT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={
                  activeCategory === cat
                    ? 'cursor-pointer rounded-lg bg-[#2378A4] px-4 py-2 text-sm font-semibold text-white shadow-sm'
                    : 'btn2 !px-4 !py-2'
                }
              >
                {cat}
              </button>
            ))}
          </div>

          {showNewDraft && (
            <form onSubmit={addDraftMail} className="box mb-6 grid gap-4 md:grid-cols-3">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]">Role / Subject</label>
                <input
                  className="input !mb-0"
                  placeholder="e.g. React Developer role"
                  value={newDraftTitle}
                  onChange={(e) => setNewDraftTitle(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]">Recruiter & Company</label>
                <input
                  className="input !mb-0"
                  placeholder="e.g. Priya Nair, Nava Systems"
                  value={newDraftDetail}
                  onChange={(e) => setNewDraftDetail(e.target.value)}
                />
              </div>
              <div className="flex flex-col justify-between">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]">Category</label>
                  <select
                    className="input !mb-3"
                    value={newDraftCategory}
                    onChange={(e) => setNewDraftCategory(e.target.value)}
                  >
                    {DRAFT_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="btn !px-4 !py-2 text-xs">Save draft</button>
                  <button type="button" onClick={() => setShowNewDraft(false)} className="btn2 !px-4 !py-2 text-xs">Cancel</button>
                </div>
              </div>
            </form>
          )}
        </>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {name === 'about' && (
          <>
            {renderMultiCard('Contact', 'contacts', 'Add phone, email, or link...')}
            {renderMultiCard('Education', 'educations', 'Add degree, school, & year...')}
            {renderMultiCard('Skills', 'skills', 'Add a skill...')}
            {renderMultiCard('Experience', 'experiences', 'Add role & company...')}
            {renderMultiCard('Achievements', 'achievements', 'Add an achievement...')}

            {/* Static-title Projects Card with GitHub & Deployed links */}
            <div className="box flex flex-col justify-between md:col-span-2">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold text-white">Projects</h3>
                  <button
                    type="button"
                    onClick={() => setEditingKey(editingKey === 'projects' ? null : 'projects')}
                    aria-label="Edit Projects"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/15 text-[#F1F5F9] ring-1 ring-white/20 transition hover:bg-[#F26B5B] hover:text-white"
                  >
                    <PencilIcon />
                  </button>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {about.projects.map((p, idx) => (
                    <div key={idx} className="rounded-xl bg-[#0B1120]/25 p-3.5 ring-1 ring-white/10">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold text-white">{p.name}</p>
                        {editingKey === 'projects' && (
                          <button
                            type="button"
                            onClick={() => persistAbout({ ...about, projects: about.projects.filter((_, i) => i !== idx) })}
                            className="cursor-pointer text-xs font-bold text-[#FB7185] hover:text-white"
                          >
                            ✕
                          </button>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[#CBD5E1]">{p.description}</p>
                      <div className="mt-2.5 flex flex-wrap gap-3 text-xs font-semibold">
                        {p.github && (
                          <a href={p.github} target="_blank" rel="noreferrer" className="text-[#5B8EE6] underline hover:text-white">
                            GitHub
                          </a>
                        )}
                        {p.deployed && (
                          <a href={p.deployed} target="_blank" rel="noreferrer" className="text-[#F26B5B] underline hover:text-white">
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {editingKey === 'projects' && (
                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    <input
                      className="input !mb-0"
                      placeholder="Project name"
                      value={newProject.name}
                      onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                    />
                    <input
                      className="input !mb-0"
                      placeholder="Short description"
                      value={newProject.description}
                      onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    />
                    <input
                      className="input !mb-0"
                      placeholder="GitHub URL (https://github.com/...)"
                      value={newProject.github}
                      onChange={(e) => setNewProject({ ...newProject, github: e.target.value })}
                    />
                    <input
                      className="input !mb-0"
                      placeholder="Deployed URL (https://...)"
                      value={newProject.deployed}
                      onChange={(e) => setNewProject({ ...newProject, deployed: e.target.value })}
                    />
                    <div className="sm:col-span-2">
                      <button type="button" onClick={addProjectItem} className="btn !px-4 !py-2 text-xs">
                        + Add project
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Static-title Daily Email Limit Card */}
            <div className="box flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold text-white">Daily email limit</h3>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingKey(editingKey === 'dailyLimit' ? null : 'dailyLimit')
                      setSingleDraft(about.dailyLimit)
                    }}
                    aria-label="Edit Daily email limit"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/15 text-[#F1F5F9] ring-1 ring-white/20 transition hover:bg-[#F26B5B] hover:text-white"
                  >
                    <PencilIcon />
                  </button>
                </div>
                {editingKey === 'dailyLimit' ? (
                  <div className="mt-3">
                    <input className="input !mb-3" value={singleDraft} onChange={(e) => setSingleDraft(e.target.value)} />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          persistAbout({ ...about, dailyLimit: singleDraft })
                          setEditingKey(null)
                        }}
                        className="btn !px-4 !py-1.5 text-xs"
                      >
                        Save
                      </button>
                      <button type="button" onClick={() => setEditingKey(null)} className="btn2 !px-4 !py-1.5 text-xs">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{about.dailyLimit}</p>
                )}
              </div>
            </div>

            {/* Custom Untitled Boxes (can rename label & add/remove multiple data points) */}
            {about.customBoxes.map((box, idx) => {
              const key = `custom-${idx}`
              const isEditing = editingKey === key
              const items = box.items || []
              return (
                <div key={key} className="box flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      {!isEditing && <h3 className="text-lg font-bold text-white">{box.title}</h3>}
                      <button
                        type="button"
                        onClick={() => {
                          if (isEditing) {
                            setEditingKey(null)
                          } else {
                            setEditingKey(key)
                            setCustomTitleDraft(box.title)
                            setCustomNewItem('')
                          }
                        }}
                        aria-label={`Edit ${box.title}`}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/15 text-[#F1F5F9] ring-1 ring-white/20 transition hover:bg-[#F26B5B] hover:text-white"
                      >
                        <PencilIcon />
                      </button>
                    </div>

                    {isEditing && (
                      <div className="mt-2">
                        <label className="text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]">Box Name</label>
                        <div className="mt-1 mb-3 flex gap-2">
                          <input
                            className="input !my-0 flex-1"
                            value={customTitleDraft}
                            onChange={(e) => setCustomTitleDraft(e.target.value)}
                            placeholder="Untitled"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const nextBoxes = about.customBoxes.map((b, i) =>
                                i === idx ? { ...b, title: customTitleDraft.trim() || 'Untitled' } : b
                              )
                              persistAbout({ ...about, customBoxes: nextBoxes })
                            }}
                            className="btn !px-3.5 !py-2 text-xs"
                          >
                            Rename
                          </button>
                        </div>
                      </div>
                    )}

                    <ul className="mt-3 space-y-2 text-sm text-[#CBD5E1]">
                      {items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-center justify-between gap-2 rounded-lg bg-[#0B1120]/20 px-3 py-1.5">
                          <span>• {item}</span>
                          {isEditing && (
                            <button
                              type="button"
                              onClick={() => {
                                const nextBoxes = about.customBoxes.map((b, i) =>
                                  i === idx ? { ...b, items: items.filter((_, j) => j !== itemIdx) } : b
                                )
                                persistAbout({ ...about, customBoxes: nextBoxes })
                              }}
                              aria-label="Remove item"
                              className="cursor-pointer text-xs font-bold text-[#FB7185] hover:text-white"
                            >
                              ✕
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>

                    {isEditing && (
                      <div className="mt-3 flex gap-2">
                        <input
                          className="input !my-0 flex-1"
                          placeholder="Add item..."
                          value={customNewItem}
                          onChange={(e) => setCustomNewItem(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && customNewItem.trim()) {
                              e.preventDefault()
                              const nextBoxes = about.customBoxes.map((b, i) =>
                                i === idx ? { ...b, items: [...items, customNewItem.trim()] } : b
                              )
                              persistAbout({ ...about, customBoxes: nextBoxes })
                              setCustomNewItem('')
                            }
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (!customNewItem.trim()) return
                            const nextBoxes = about.customBoxes.map((b, i) =>
                              i === idx ? { ...b, items: [...items, customNewItem.trim()] } : b
                            )
                            persistAbout({ ...about, customBoxes: nextBoxes })
                            setCustomNewItem('')
                          }}
                          className="btn !px-3.5 !py-2 text-xs"
                        >
                          + Add
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </>
        )}

        {name === 'drafts' &&
          filteredDrafts.map((item) => (
            <Card
              key={item.id}
              title={item.title}
              description={`${item.detail} · ${item.category}`}
              action={<Link to="/draft" className="btn">Open draft</Link>}
            />
          ))}

        {name === 'settings' && (
          <>
            <form onSubmit={saveProfileSettings} className="box md:col-span-2">
              <div className="mb-5 flex flex-wrap items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-[#0B1120]/30 text-white ring-2 ring-white/25">
                  {profile?.avatar ? (
                    <img src={profile.avatar} alt={profile.name || 'Profile'} className="h-full w-full object-cover" />
                  ) : (
                    <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="12" cy="8" r="3.8" fill="#FF6864" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.8" />
                      <path d="M5 20a7 7 0 0 1 14 0" fill="#FFFFFF" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-white">Profile Details</h3>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="btn2 !px-3.5 !py-1.5 text-xs">
                      Upload photo
                      <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
                    </label>
                    {profile?.avatar && (
                      <button
                        type="button"
                        onClick={() => setProfile?.((prev) => ({ ...prev, avatar: '' }))}
                        className="btn2 !px-3.5 !py-1.5 text-xs"
                      >
                        Remove photo
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]">Full Name</label>
                  <input
                    className="input !mb-0"
                    value={settingsForm.name}
                    onChange={(e) => setSettingsForm({ ...settingsForm, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]">Email Address</label>
                  <input
                    type="email"
                    className="input !mb-0"
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]">Phone Number</label>
                  <input
                    type="tel"
                    className="input !mb-0"
                    placeholder="+91 98765 43210"
                    value={settingsForm.phone}
                    onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]">Location</label>
                  <input
                    className="input !mb-0"
                    value={settingsForm.location}
                    onChange={(e) => setSettingsForm({ ...settingsForm, location: e.target.value })}
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button type="submit" className="btn">Save profile</button>
                {settingsNote && <span role="status" className="text-sm font-medium text-[#2DD4BF]">{settingsNote}</span>}
              </div>
            </form>

            {/* Resume Upload Card */}
            <div className="box flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">Resume</h3>
                <p className="mt-2 text-sm text-[#CBD5E1]">
                  {profile?.resumeName ? `Current file: ${profile.resumeName}` : 'No resume uploaded yet (.pdf, .doc, .docx).'}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <label className="btn">
                  {profile?.resumeName ? 'Replace resume' : 'Upload resume'}
                  <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeUpload} className="hidden" />
                </label>
                {profile?.resumeName && (
                  <button
                    type="button"
                    onClick={() => setProfile?.((prev) => ({ ...prev, resumeName: '' }))}
                    className="btn2"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>

            {/* Preferences */}
            <div className="box flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">Preferences</h3>
                <div className="mt-3 space-y-3 text-sm text-[#CBD5E1]">
                  <div className="flex items-center justify-between gap-3">
                    <span>Email notifications</span>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !settingsForm.notifications
                        setSettingsForm({ ...settingsForm, notifications: next })
                        setProfile?.((prev) => ({ ...prev, notifications: next }))
                      }}
                      className={settingsForm.notifications ? 'btn !px-3.5 !py-1.5 text-xs' : 'btn2 !px-3.5 !py-1.5 text-xs'}
                    >
                      {settingsForm.notifications ? 'On' : 'Off'}
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span>Snowfall effect</span>
                    <button
                      type="button"
                      onClick={() => setSnow(!snow)}
                      className={snow ? 'btn !px-3.5 !py-1.5 text-xs' : 'btn2 !px-3.5 !py-1.5 text-xs'}
                    >
                      {snow ? 'On' : 'Off'}
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <label htmlFor="dailyLimit">Daily email limit</label>
                    <input
                      id="dailyLimit"
                      type="number"
                      min="1"
                      max="25"
                      className="input !my-0 !w-20 !py-1 text-center"
                      value={settingsForm.dailyLimit}
                      onChange={(e) => {
                        const val = Number(e.target.value) || 1
                        setSettingsForm({ ...settingsForm, dailyLimit: val })
                        setProfile?.((prev) => ({ ...prev, dailyLimit: val }))
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Auto-Generate Resume from Uploaded & About Me Data */}
            <div className="box md:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-white">Auto-Generate Resume</h3>
                  <p className="mt-1 text-sm text-[#CBD5E1]">
                    Build a formatted resume preview from your Profile, Contact, Skills, Experience, Projects, and Achievements.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => setGeneratedResume((v) => !v)} className="btn">
                    {generatedResume ? 'Hide preview' : 'Generate resume'}
                  </button>
                  {generatedResume && (
                    <>
                      <button type="button" onClick={copyGeneratedResume} className="btn2">Copy text</button>
                      <button type="button" onClick={() => window.print()} className="btn2">Print / PDF</button>
                    </>
                  )}
                </div>
              </div>

              {resumeCopyNote && <p className="mt-2 text-xs font-semibold text-[#2DD4BF]">{resumeCopyNote}</p>}

              {generatedResume && (
                <div className="mt-5 rounded-xl bg-[#F7F6F2] p-6 text-[#1A4B66] shadow-inner">
                  <div className="border-b-2 border-[#2378A4]/30 pb-3">
                    <h4 className="text-2xl font-extrabold text-[#1A4B66]">{profile?.name || 'Developer'}</h4>
                    <p className="mt-1 text-xs font-medium text-[#526075]">
                      {[profile?.email, profile?.phone, profile?.location].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2 text-xs leading-relaxed">
                    <div>
                      <p className="font-bold uppercase tracking-wider text-[#2378A4]">Education</p>
                      <ul className="mt-1 list-disc pl-4">
                        {about.educations.map((ed, i) => <li key={i}>{ed}</li>)}
                      </ul>
                      <p className="mt-3 font-bold uppercase tracking-wider text-[#2378A4]">Skills</p>
                      <p className="mt-1">{about.skills.join(' · ')}</p>
                    </div>
                    <div>
                      <p className="font-bold uppercase tracking-wider text-[#2378A4]">Experience</p>
                      <ul className="mt-1 list-disc pl-4">
                        {about.experiences.map((ex, i) => <li key={i}>{ex}</li>)}
                      </ul>
                    </div>
                    <div>
                      <p className="font-bold uppercase tracking-wider text-[#2378A4]">Projects</p>
                      <ul className="mt-1 list-disc pl-4">
                        {about.projects.map((p, i) => <li key={i}><strong>{p.name}</strong> — {p.description}</li>)}
                      </ul>
                    </div>
                    <div>
                      <p className="font-bold uppercase tracking-wider text-[#2378A4]">Achievements</p>
                      <ul className="mt-1 list-disc pl-4">
                        {about.achievements.map((a, i) => <li key={i}>{a}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Theme Colors (Single section adapting to Light or Dark mode, persisted separately) */}
            {(() => {
              const modeKey = dark ? 'dark' : 'light'
              const modePalette = COLOR_PALETTES[modeKey]
              const modeColors = themeColors?.[modeKey] || {}
              const defaultModeColors = dark
                ? { bg: '#141D2F', header: '#0D253F', btn: '#FF7362' }
                : { bg: '#EAE6D8', header: '#2378A4', btn: '#F26B5B' }

              return (
                <div className="box md:col-span-2">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        Theme Colors ({dark ? 'Dark Mode' : 'Light Mode'})
                      </h3>
                      <p className="mt-1 text-sm text-[#CBD5E1]">
                        Customize {dark ? 'dark' : 'light'} mode background, header/footer, and button colors. Saved separately per mode.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setThemeColors?.((prev) => ({ ...prev, [modeKey]: defaultModeColors }))}
                      className="btn2 !px-3.5 !py-1.5 text-xs"
                    >
                      Reset colors
                    </button>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    {[
                      ['Background', 'bg', modePalette.bg],
                      ['Header & Footer', 'header', modePalette.header],
                      ['Buttons', 'btn', modePalette.btn],
                    ].map(([label, key, swatches]) => (
                      <div key={key} className="rounded-xl bg-[#0B1120]/20 p-3.5 ring-1 ring-white/10">
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]">{label}</p>
                        <div className="mt-2.5 flex flex-wrap gap-2.5">
                          {swatches.map(([nameLabel, hex]) => {
                            const active = modeColors[key] === hex
                            return (
                              <button
                                key={hex}
                                type="button"
                                data-no-snow="true"
                                title={nameLabel}
                                aria-label={`${label}: ${nameLabel}`}
                                onClick={() =>
                                  setThemeColors?.((prev) => ({
                                    ...prev,
                                    [modeKey]: { ...prev[modeKey], [key]: hex },
                                  }))
                                }
                                className={`h-8 w-8 cursor-pointer rounded-full border-2 transition-transform hover:scale-110 ${
                                  active ? 'scale-110 border-white ring-2 ring-[#F26B5B]' : 'border-white/40'
                                }`}
                                style={{ backgroundColor: hex }}
                              />
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })()}

            {/* Security: Change Password */}
            <form onSubmit={handlePasswordChange} className="box md:col-span-2">
              <h3 className="text-lg font-bold text-white">Security & Password</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]">Current Password</label>
                  <input
                    type="password"
                    className="input !mb-0"
                    value={pwForm.current}
                    onChange={(e) => setPwForm({ ...pwForm, current: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]">New Password</label>
                  <input
                    type="password"
                    className="input !mb-0"
                    value={pwForm.next}
                    onChange={(e) => setPwForm({ ...pwForm, next: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button type="submit" className="btn2">Update password</button>
                {pwNote && <span role="status" className="text-sm font-medium text-[#2DD4BF]">{pwNote}</span>}
              </div>
            </form>
          </>
        )}

        {name === 'help' &&
          (HELP_TABS[helpTab]?.items || HELP_TABS.help.items).map(([t, d]) => (
            <Card key={t} title={t} description={d} />
          ))}
      </div>
    </section>
  )
}
