import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Dashboard from './pages/Dashboard'
import MapPage from './pages/MapPage'
import ReportPage from './pages/ReportPage'
import { subscribeToIssues } from './lib/issuesService'

function NavBar({ issueCount }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="navbar" style={{ boxShadow: scrolled ? '0 4px 40px rgba(0,0,0,0.4)' : 'none' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #22d3ee, #0891b2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(34,211,238,0.4)',
            flexShrink: 0
          }}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#020818" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 17, color: '#e2e8f0', lineHeight: 1 }}>
              CivicTrack
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono', marginTop: 2 }}>
              TRANSPARENCY PORTAL
            </div>
          </div>
        </div>

        {/* Nav links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {[
            { to: '/',          label: 'Report',    icon: '＋' },
            { to: '/dashboard', label: 'Dashboard', icon: '◈' },
            { to: '/map',       label: 'Live Map',  icon: '⊕' },
          ].map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <span style={{ fontSize: 13 }}>{icon}</span>
              {label}
            </NavLink>
          ))}
        </div>

        {/* Issue counter */}
        <div className="live-badge">
          <span className="live-dot" />
          {issueCount} tracked
        </div>
      </div>
    </nav>
  )
}

function AppInner() {
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = subscribeToIssues((data) => {
      setIssues(data)
      setLoading(false)
    })
    return () => unsub()
  }, [])

  return (
    <>
      <div className="bg-mesh" />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <NavBar issueCount={issues.length} />
        <main style={{ paddingTop: 64 }}>
          <Routes>
            <Route path="/"          element={<ReportPage />} />
            <Route path="/dashboard" element={<Dashboard issues={issues} loading={loading} />} />
            <Route path="/map"       element={<MapPage issues={issues} loading={loading} />} />
          </Routes>
        </main>
      </div>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}
