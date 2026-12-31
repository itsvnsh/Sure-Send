import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Snowfall from './components/Snowfall.jsx'
import Snowman from './components/Snowman.jsx'
import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Draft from './pages/Draft.jsx'
import Info from './pages/Info.jsx'

const DEFAULT_PROFILE = {
  name: 'Developer',
  email: 'developer@example.com',
  phone: '+91 98765 43210',
  location: 'Dehradun, IN',
  avatar: '',
  resumeName: '',
  notifications: true,
  dailyLimit: 5,
}

const DEFAULT_THEME_COLORS = {
  light: { bg: '#EAE6D8', header: '#2378A4', btn: '#F26B5B' },
  dark: { bg: '#141D2F', header: '#0D253F', btn: '#FF7362' },
}

const DEFAULT_OUTREACH = {
  Applications: [
    ['Veda Labs', 'Product Designer', 'Submitted'],
    ['Kiran Studio', 'UX Designer', 'Pending'],
    ['Nava Systems', 'Design Intern', 'Submitted'],
  ],
  Emails: [
    ['Ananya Sharma', 'Product Designer application', 'Sent'],
    ['Rohan Verma', 'UX Designer role', 'Pending'],
    ['Priya Nair', 'Design internship', 'Sent'],
  ],
}

export default function App() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem('suresend_dark') === 'true'
    } catch {
      return false
    }
  })
  const [snow, setSnow] = useState(() => {
    try {
      return localStorage.getItem('suresend_snow') !== 'false'
    } catch {
      return true
    }
  })
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('suresend_profile')
      return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE
    } catch {
      return DEFAULT_PROFILE
    }
  })
  const [themeColors, setThemeColors] = useState(() => {
    try {
      const saved = localStorage.getItem('suresend_colors_v2')
      if (!saved) return DEFAULT_THEME_COLORS
      const parsed = JSON.parse(saved)
      return {
        light: { ...DEFAULT_THEME_COLORS.light, ...parsed.light },
        dark: { ...DEFAULT_THEME_COLORS.dark, ...parsed.dark },
      }
    } catch {
      return DEFAULT_THEME_COLORS
    }
  })
  const [outreach, setOutreach] = useState(() => {
    try {
      const saved = localStorage.getItem('suresend_outreach')
      return saved ? { ...DEFAULT_OUTREACH, ...JSON.parse(saved) } : DEFAULT_OUTREACH
    } catch {
      return DEFAULT_OUTREACH
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('suresend_outreach', JSON.stringify(outreach))
    } catch {
      // Ignore storage errors
    }
  }, [outreach])

  const handleSendOutreach = ({ company, role, recruiterName }) => {
    setOutreach((prev) => ({
      Applications: [[company || 'Company', role || 'Role', 'Submitted'], ...prev.Applications],
      Emails: [[recruiterName || 'Recruiter', `${role || 'Job'} application`, 'Sent'], ...prev.Emails],
    }))
  }

  useEffect(() => {
    try {
      localStorage.setItem('suresend_dark', String(dark))
    } catch {
      // Ignore storage errors
    }
  }, [dark])

  useEffect(() => {
    try {
      localStorage.setItem('suresend_snow', String(snow))
    } catch {
      // Ignore storage errors
    }
  }, [snow])

  useEffect(() => {
    try {
      localStorage.setItem('suresend_profile', JSON.stringify(profile))
    } catch {
      // Ignore storage errors
    }
  }, [profile])

  useEffect(() => {
    try {
      localStorage.setItem('suresend_colors_v2', JSON.stringify(themeColors))
    } catch {
      // Ignore storage errors
    }
  }, [themeColors])

  const activeColors = dark ? themeColors.dark : themeColors.light

  return (
    <div
      className={`bg-ivory-texture flex min-h-screen flex-col text-[#1A2332] ${dark ? 'dark' : ''}`}
      style={{
        '--custom-bg': activeColors.bg,
        '--custom-header': activeColors.header,
        '--custom-btn': activeColors.btn,
      }}
    >
      {snow && <Snowfall />}
      <Navbar dark={dark} setDark={setDark} profile={profile} />
      <main className="mx-auto w-full max-w-5xl flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Auth key="in" />} />
          <Route path="/signup" element={<Auth key="up" signup />} />
          <Route path="/dashboard" element={<Dashboard profile={profile} outreach={outreach} />} />
          <Route path="/draft" element={<Draft onSend={handleSendOutreach} />} />
          {['about', 'drafts', 'settings', 'help'].map((n) => (
            <Route
              key={n}
              path={`/${n}`}
              element={
                <Info
                  key={n}
                  name={n}
                  snow={snow}
                  setSnow={setSnow}
                  profile={profile}
                  setProfile={setProfile}
                  themeColors={themeColors}
                  setThemeColors={setThemeColors}
                  dark={dark}
                />
              }
            />
          ))}
          {['privacy', 'terms', 'support'].map((tab) => (
            <Route
              key={tab}
              path={`/${tab}`}
              element={
                <Info
                  key={tab}
                  name="help"
                  defaultTab={tab}
                  snow={snow}
                  setSnow={setSnow}
                  profile={profile}
                  setProfile={setProfile}
                  themeColors={themeColors}
                  setThemeColors={setThemeColors}
                  dark={dark}
                />
              }
            />
          ))}
        </Routes>
      </main>
      <Footer />
      <Snowman dark={dark} />
    </div>
  )
}
