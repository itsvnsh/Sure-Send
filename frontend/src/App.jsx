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

  return (
    <div className={`bg-ivory-texture flex min-h-screen flex-col text-[#1A2332] ${dark ? 'dark' : ''}`}>
      {snow && <Snowfall />}
      <Navbar dark={dark} setDark={setDark} />
      <main className="mx-auto w-full max-w-5xl flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Auth key="in" />} />
          <Route path="/signup" element={<Auth key="up" signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/draft" element={<Draft />} />
          {['about', 'drafts', 'settings', 'help'].map((n) => (
            <Route key={n} path={`/${n}`} element={<Info key={n} name={n} snow={snow} setSnow={setSnow} />} />
          ))}
        </Routes>
      </main>
      <Footer />
      <Snowman dark={dark} />
    </div>
  )
}
