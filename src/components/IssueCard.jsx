// src/components/IssueCard.jsx
import { useState } from 'react'
import StatusBadge from './StatusBadge'
import CategoryBadge from './CategoryBadge'
import { updateIssueStatus } from '../lib/issuesService'

const STATUSES = ['Reported', 'In Progress', 'Resolved']

function timeAgo(ts) {
  if (!ts) return 'just now'
  const diff = Date.now() - new Date(ts).getTime()
  const m = Math.floor(diff / 60000)
  const h = Math.floor(m / 60)
  const d = Math.floor(h / 24)
  if (d > 0) return `${d}d ago`
  if (h > 0) return `${h}h ago`
  if (m > 0) return `${m}m ago`
  return 'just now'
}

const STATUS_LEFT_BORDER = {
  'Reported':    '#f87171',
  'In Progress': '#fbbf24',
  'Resolved':    '#34d399',
}

export default function IssueCard({ issue, animDelay = 0 }) {
  const [status, setStatus]   = useState(issue.status)
  const [saving, setSaving]   = useState(false)

  const handleStatus = async (e) => {
    const val = e.target.value
    setSaving(true)
    try {
      await updateIssueStatus(issue.id, val)
      setStatus(val)
    } finally {
      setSaving(false)
    }
  }

  const borderColor = STATUS_LEFT_BORDER[status] || '#f87171'

  return (
    <div
      className="glass glass-hover issue-card animate-fade-up"
      style={{
        animationDelay: `${animDelay}ms`,
        borderLeft: `3px solid ${borderColor}`,
        padding: 20,
      }}
    >
      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, marginBottom: 12 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <CategoryBadge category={issue.category} />
          <StatusBadge status={status} />
        </div>
        <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)', whiteSpace: 'nowrap', flexShrink: 0 }}>
          {timeAgo(issue.createdAt)}
        </span>
      </div>

      {/* Description */}
      <p style={{
        fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6,
        marginBottom: 12,
        display: '-webkit-box', WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical', overflow: 'hidden',
      }}>
        {issue.description}
      </p>

      {/* Coordinates */}
      {issue.latitude && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
          <svg width="12" height="12" viewBox="0 0 20 20" fill="#22d3ee">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)' }}>
            {Number(issue.latitude).toFixed(4)}, {Number(issue.longitude).toFixed(4)}
          </span>
        </div>
      )}

      {/* Divider */}
      <div className="divider" style={{ margin: '12px 0' }} />

      {/* Status updater */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Update status</span>
        <div style={{ position: 'relative' }}>
          <select
            value={status}
            onChange={handleStatus}
            disabled={saving}
            className="status-select"
            style={{ opacity: saving ? 0.5 : 1 }}
          >
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
          <div style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
            {saving ? (
              <svg className="animate-spin-custom" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="2.5">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
