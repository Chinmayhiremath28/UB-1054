// src/pages/Dashboard.jsx
import { useState, useMemo } from 'react'
import IssueCard from '../components/IssueCard'

const CATEGORIES = ['All', 'Garbage', 'Pothole', 'Streetlight', 'Water Leak', 'Traffic']
const STATUSES   = ['All', 'Reported', 'In Progress', 'Resolved']

function StatCard({ label, value, color, icon, sub, delay }) {
  return (
    <div className="glass glass-hover animate-fade-up" style={{
      padding: 24, animationDelay: delay,
      position: 'relative', overflow: 'hidden'
    }}>
      {/* bg glow */}
      <div style={{
        position: 'absolute', top: -20, right: -20,
        width: 80, height: 80, borderRadius: '50%',
        background: `${color}15`, filter: 'blur(20px)',
        pointerEvents: 'none'
      }} />

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 12,
          background: `${color}15`, border: `1px solid ${color}25`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20
        }}>
          {icon}
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontFamily: 'Syne', fontWeight: 800, fontSize: '2.2rem',
            color, lineHeight: 1,
            textShadow: `0 0 20px ${color}40`
          }}>
            {value}
          </div>
        </div>
      </div>
      <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{label}</div>
      {sub && <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>{sub}</div>}
    </div>
  )
}

export default function Dashboard({ issues, loading }) {
  const [catFilter,    setCatFilter]    = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [search,       setSearch]       = useState('')

  const stats = useMemo(() => ({
    total:      issues.length,
    reported:   issues.filter(i => i.status === 'Reported').length,
    inProgress: issues.filter(i => i.status === 'In Progress').length,
    resolved:   issues.filter(i => i.status === 'Resolved').length,
  }), [issues])

  const filtered = useMemo(() => issues.filter(i => {
    const mc = catFilter    === 'All' || i.category === catFilter
    const ms = statusFilter === 'All' || i.status   === statusFilter
    const mq = !search || i.description?.toLowerCase().includes(search.toLowerCase())
    return mc && ms && mq
  }), [issues, catFilter, statusFilter, search])

  const pct = stats.total > 0 ? Math.round((stats.resolved / stats.total) * 100) : 0

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', padding: '48px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <div className="animate-fade-up" style={{ marginBottom: 40, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="section-tag">📊 Live Dashboard</div>
            <h1 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 38, color: '#e2e8f0', lineHeight: 1.1 }}>
              Issue{' '}
              <span style={{ background: 'linear-gradient(135deg, #22d3ee, #67e8f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Overview
              </span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 6 }}>
              Real-time tracking of all reported civic issues
            </p>
          </div>
          <div className="live-badge animate-fade-in" style={{ animationDelay: '200ms' }}>
            <span className="live-dot" />
            Live · {issues.length} issues
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
          <StatCard label="Total Issues"  value={stats.total}      color="#22d3ee" icon="📋" sub="All time"              delay="0ms"   />
          <StatCard label="Reported"      value={stats.reported}   color="#f87171" icon="🔴" sub="Awaiting action"       delay="60ms"  />
          <StatCard label="In Progress"   value={stats.inProgress} color="#fbbf24" icon="🟡" sub="Being addressed"       delay="120ms" />
          <StatCard label="Resolved"      value={stats.resolved}   color="#34d399" icon="🟢" sub={`${pct}% resolution`} delay="180ms" />
        </div>

        {/* Progress bar */}
        {stats.total > 0 && (
          <div className="glass animate-fade-up" style={{ padding: '16px 20px', marginBottom: 24, animationDelay: '220ms' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>Resolution Progress</span>
              <span style={{ fontFamily: 'JetBrains Mono', fontSize: 12, color: 'var(--text-muted)' }}>
                {stats.resolved}/{stats.total} resolved
              </span>
            </div>
            <div className="progress-track">
              {stats.reported   > 0 && <div className="progress-fill" style={{ width: `${(stats.reported   / stats.total) * 100}%`, background: 'linear-gradient(90deg,#f87171,#ef4444)' }} />}
              {stats.inProgress > 0 && <div className="progress-fill" style={{ width: `${(stats.inProgress / stats.total) * 100}%`, background: 'linear-gradient(90deg,#fbbf24,#f59e0b)' }} />}
              {stats.resolved   > 0 && <div className="progress-fill" style={{ width: `${(stats.resolved   / stats.total) * 100}%`, background: 'linear-gradient(90deg,#34d399,#10b981)' }} />}
            </div>
            <div style={{ display: 'flex', gap: 20, marginTop: 10 }}>
              {[['#f87171','Reported'],['#fbbf24','In Progress'],['#34d399','Resolved']].map(([c, l]) => (
                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-muted)' }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: c }} />
                  {l}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="animate-fade-up" style={{ marginBottom: 20, animationDelay: '260ms' }}>

          {/* Search */}
          <div style={{ position: 'relative', marginBottom: 14 }}>
            <svg style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', flexShrink: 0 }} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35" strokeLinecap="round"/>
            </svg>
            <input
              type="text"
              placeholder="Search issue descriptions…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field"
              style={{ paddingLeft: 40 }}
            />
          </div>

          {/* Category chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', alignSelf: 'center', marginRight: 4, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Category:</span>
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCatFilter(c)} className={`filter-chip ${catFilter === c ? 'active' : ''}`}>
                {c}
              </button>
            ))}
          </div>

          {/* Status chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', alignSelf: 'center', marginRight: 4, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Status:</span>
            {STATUSES.map(s => (
              <button key={s} onClick={() => setStatusFilter(s)} className={`filter-chip ${statusFilter === s ? 'active' : ''}`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Results meta */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            Showing <span style={{ color: '#22d3ee', fontWeight: 600 }}>{filtered.length}</span> of {issues.length} issues
          </span>
          {(catFilter !== 'All' || statusFilter !== 'All' || search) && (
            <button onClick={() => { setCatFilter('All'); setStatusFilter('All'); setSearch('') }}
              style={{ fontSize: 12, color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
              onMouseOver={e => e.target.style.color = '#22d3ee'}
              onMouseOut={e => e.target.style.color = 'var(--text-muted)'}
            >
              ✕ Clear filters
            </button>
          )}
        </div>

        {/* Issue grid */}
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 200, borderRadius: 'var(--radius)' }} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state animate-fade-in">
            <div className="empty-icon">🔍</div>
            <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 20, color: 'var(--text-primary)', marginBottom: 8 }}>
              No issues found
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
              Try adjusting your filters, or report a new issue.
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
            {filtered.map((issue, i) => (
              <IssueCard key={issue.id} issue={issue} animDelay={Math.min(i * 40, 400)} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
