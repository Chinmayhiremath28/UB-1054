// src/pages/ReportPage.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import LocationPicker from '../components/LocationPicker'
import { submitIssue } from '../lib/issuesService'

const CATEGORIES = [
  { id: 'Garbage',     icon: '🗑️', desc: 'Waste & littering'   },
  { id: 'Pothole',     icon: '🕳️', desc: 'Road damage'         },
  { id: 'Streetlight', icon: '💡', desc: 'Broken lighting'     },
  { id: 'Water Leak',  icon: '💧', desc: 'Pipe or drainage'    },
  { id: 'Traffic',     icon: '🚦', desc: 'Signal & signs'      },
]

export default function ReportPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ category: '', description: '', latitude: null, longitude: null })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.category)    return setError('Please select a category.')
    if (!form.description.trim()) return setError('Please describe the issue.')
    if (!form.latitude)    return setError('Please pin a location on the map.')
    setError('')
    setSubmitting(true)
    try {
      await submitIssue(form)
      setSuccess(true)
      setTimeout(() => navigate('/dashboard'), 2800)
    } catch (err) {
      setError('Failed to submit. Check your Firebase config.')
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  /* ── Success screen ─────────────────────────────────── */
  if (success) return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="animate-fade-up" style={{ textAlign: 'center', padding: 32 }}>
        <div className="success-ring">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 32, color: '#e2e8f0', marginBottom: 8 }}>
          Issue Reported!
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 15, marginBottom: 28 }}>
          Your report has been submitted and is now publicly tracked.
        </p>
        <div style={{ width: 240, height: 3, borderRadius: 99, background: 'rgba(255,255,255,0.06)', margin: '0 auto', overflow: 'hidden' }}>
          <div style={{
            height: '100%', background: 'linear-gradient(90deg, #22d3ee, #34d399)',
            borderRadius: 99, animation: 'progressBar 2.8s linear forwards', width: 0
          }} />
        </div>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 10 }}>Redirecting to dashboard…</p>
        <style>{`@keyframes progressBar { to { width: 100%; } }`}</style>
      </div>
    </div>
  )

  /* ── Main form ──────────────────────────────────────── */
  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', padding: '48px 24px' }}>
      <div style={{ maxWidth: 680, margin: '0 auto' }}>

        {/* Page header */}
        <div className="animate-fade-up" style={{ marginBottom: 40 }}>
          <div className="section-tag">📋 New Report</div>
          <h1 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 40, color: '#e2e8f0', lineHeight: 1.1, marginBottom: 10 }}>
            Report a<br />
            <span style={{ background: 'linear-gradient(135deg, #22d3ee, #67e8f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Civic Issue
            </span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.6 }}>
            Help your community by flagging infrastructure problems. Every report is publicly tracked until resolved.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* ── Category ──────────────────────────────── */}
          <div className="glass animate-fade-up" style={{ padding: 24, marginBottom: 16, animationDelay: '80ms' }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              1 · Issue Category <span style={{ color: '#22d3ee' }}>*</span>
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setForm(f => ({ ...f, category: cat.id }))}
                  className={`cat-btn ${form.category === cat.id ? 'selected' : ''}`}
                >
                  <span style={{ fontSize: 24 }}>{cat.icon}</span>
                  <span style={{ textAlign: 'center', lineHeight: 1.3 }}>{cat.id}</span>
                </button>
              ))}
            </div>
          </div>

          {/* ── Description ───────────────────────────── */}
          <div className="glass animate-fade-up" style={{ padding: 24, marginBottom: 16, animationDelay: '140ms' }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              2 · Description <span style={{ color: '#22d3ee' }}>*</span>
            </label>
            <textarea
              rows={4}
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              placeholder="Describe the issue clearly — location landmarks, severity, how long it has been there…"
              className="input-field"
              style={{ resize: 'none', minHeight: 110 }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 6 }}>
              <span style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: form.description.length > 20 ? '#22d3ee' : 'var(--text-muted)' }}>
                {form.description.length} chars
              </span>
            </div>
          </div>

          {/* ── Location ──────────────────────────────── */}
          <div className="glass animate-fade-up" style={{ padding: 24, marginBottom: 24, animationDelay: '200ms' }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              3 · Pin Location <span style={{ color: '#22d3ee' }}>*</span>
            </label>
            <LocationPicker
              onLocationSelect={({ latitude, longitude }) => setForm(f => ({ ...f, latitude, longitude }))}
              selectedLocation={form.latitude ? form : null}
            />
          </div>

          {/* ── Error ─────────────────────────────────── */}
          {error && (
            <div className="animate-fade-in" style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '12px 16px', borderRadius: 10, marginBottom: 16,
              background: 'rgba(248,113,113,0.08)',
              border: '1px solid rgba(248,113,113,0.25)',
              color: '#f87171', fontSize: 13,
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
              </svg>
              {error}
            </div>
          )}

          {/* ── Submit ────────────────────────────────── */}
          <button type="submit" disabled={submitting} className="btn-primary animate-fade-up" style={{ width: '100%', animationDelay: '260ms' }}>
            {submitting ? (
              <>
                <svg className="animate-spin-custom" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83" strokeLinecap="round"/>
                </svg>
                Submitting Report…
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Submit Issue Report
              </>
            )}
          </button>
          <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)', marginTop: 10 }}>
            Publicly visible · Tracked until resolved · Real-time updates
          </p>
        </form>
      </div>
    </div>
  )
}
