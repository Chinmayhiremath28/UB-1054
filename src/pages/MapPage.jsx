// src/pages/MapPage.jsx
import { useEffect, useRef, useState } from 'react'
import StatusBadge from '../components/StatusBadge'
import CategoryBadge from '../components/CategoryBadge'

const STATUS_COLORS = {
  'Reported':    { fill: '#f87171', glow: 'rgba(248,113,113,0.7)'  },
  'In Progress': { fill: '#fbbf24', glow: 'rgba(251,191,36,0.7)'   },
  'Resolved':    { fill: '#34d399', glow: 'rgba(52,211,153,0.7)'   },
}

function timeAgo(ts) {
  if (!ts) return 'just now'
  const diff = Date.now() - new Date(ts).getTime()
  const m = Math.floor(diff / 60000), h = Math.floor(m / 60), d = Math.floor(h / 24)
  if (d > 0) return `${d}d ago`
  if (h > 0) return `${h}h ago`
  if (m > 0) return `${m}m ago`
  return 'just now'
}

export default function MapPage({ issues, loading }) {
  const containerRef   = useRef(null)
  const mapRef         = useRef(null)
  const markersRef     = useRef([])
  const readyRef       = useRef(false)
  const [selected,     setSelected]     = useState(null)
  const [filterStatus, setFilterStatus] = useState('All')

  const filtered = filterStatus === 'All' ? issues : issues.filter(i => i.status === filterStatus)

  // Init map once
  useEffect(() => {
    if (readyRef.current || !containerRef.current) return
    readyRef.current = true

    import('leaflet').then((L) => {
      if (!containerRef.current) return
      const map = L.map(containerRef.current, { center: [20.5937, 78.9629], zoom: 5 })
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap', maxZoom: 19
      }).addTo(map)
      mapRef.current = map
    })

    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
        readyRef.current = false
      }
    }
  }, [])

  // Update markers
  useEffect(() => {
    if (!mapRef.current) return
    import('leaflet').then((L) => {
      markersRef.current.forEach(m => m.remove())
      markersRef.current = []

      const valid = filtered.filter(i => i.latitude && i.longitude)
      valid.forEach(issue => {
        const c = STATUS_COLORS[issue.status] || STATUS_COLORS['Reported']

        const icon = L.divIcon({
          className: '',
          html: `
            <div style="position:relative;width:44px;height:44px;display:flex;align-items:center;justify-content:center;cursor:pointer;">
              <div style="position:absolute;width:44px;height:44px;border-radius:50%;background:${c.fill}18;animation:ping 2.2s cubic-bezier(0,0,0.2,1) infinite;"></div>
              <div style="position:absolute;width:30px;height:30px;border-radius:50%;background:${c.fill}25;"></div>
              <div style="width:18px;height:18px;background:${c.fill};border-radius:50%;border:2.5px solid #020818;box-shadow:0 0 16px ${c.glow},0 0 6px ${c.glow};position:relative;z-index:2;transition:transform 0.2s;"></div>
            </div>
          `,
          iconSize: [44, 44],
          iconAnchor: [22, 22],
          popupAnchor: [0, -24],
        })

        const popup = `
          <div style="font-family:'Outfit',sans-serif;min-width:210px;">
            <div style="font-size:11px;color:var(--text-muted,#3d6187);font-weight:700;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:6px;">${issue.category}</div>
            <p style="font-size:13px;color:#e2e8f0;line-height:1.55;margin:0 0 10px;">${issue.description?.length > 110 ? issue.description.slice(0, 110) + '…' : issue.description}</p>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span style="font-family:'JetBrains Mono',monospace;font-size:10px;color:#3d6187;">${Number(issue.latitude).toFixed(4)}, ${Number(issue.longitude).toFixed(4)}</span>
              <span style="font-size:10px;color:${c.fill};background:${c.fill}18;border:1px solid ${c.fill}35;padding:2px 8px;border-radius:99px;font-weight:700;">${issue.status}</span>
            </div>
          </div>
        `

        const marker = L.marker([issue.latitude, issue.longitude], { icon })
          .bindPopup(popup, { maxWidth: 260 })
          .addTo(mapRef.current)

        marker.on('click', () => setSelected(issue))
        markersRef.current.push(marker)
      })

      if (valid.length > 0) {
        try {
          mapRef.current.fitBounds(valid.map(i => [i.latitude, i.longitude]), { padding: [60, 60], maxZoom: 14 })
        } catch (_) {}
      }
    })
  }, [filtered])

  const counts = {
    Reported:    issues.filter(i => i.status === 'Reported').length,
    'In Progress': issues.filter(i => i.status === 'In Progress').length,
    Resolved:    issues.filter(i => i.status === 'Resolved').length,
  }

  return (
    <div style={{ height: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column' }}>

      {/* Top bar */}
      <div style={{
        padding: '16px 24px',
        background: 'rgba(2,8,24,0.9)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border)',
        display: 'flex', flexWrap: 'wrap', alignItems: 'center',
        justifyContent: 'space-between', gap: 14, flexShrink: 0
      }}>
        <div>
          <div className="section-tag" style={{ marginBottom: 4 }}>🗺️ Live Map</div>
          <h1 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 24, color: '#e2e8f0', lineHeight: 1 }}>
            Issue{' '}
            <span style={{ background: 'linear-gradient(135deg,#22d3ee,#67e8f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Map
            </span>
          </h1>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>

          {/* Legend */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 16,
            padding: '8px 16px', borderRadius: 10,
            background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)'
          }}>
            {Object.entries(STATUS_COLORS).map(([status, c]) => (
              <div key={status} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <div style={{
                  width: 10, height: 10, borderRadius: '50%',
                  background: c.fill, boxShadow: `0 0 8px ${c.glow}`
                }} />
                <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 }}>{status}</span>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: 'var(--text-muted)' }}>({counts[status]})</span>
              </div>
            ))}
          </div>

          {/* Filter */}
          <div style={{ position: 'relative' }}>
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              className="input-field"
              style={{ paddingRight: 32, width: 'auto', cursor: 'pointer' }}
            >
              {['All', 'Reported', 'In Progress', 'Resolved'].map(s => <option key={s}>{s}</option>)}
            </select>
            <svg style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Map + side panel */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <div
          ref={containerRef}
          style={{ width: '100%', height: '100%', borderRadius: 0 }}
        />

        {/* Side panel */}
        {selected && (
          <div className="animate-slide-in" style={{
            position: 'absolute', top: 16, right: 16,
            width: 300, zIndex: 500,
          }}>
            <div className="glass" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 15, color: '#e2e8f0' }}>Issue Detail</span>
                <button
                  onClick={() => setSelected(null)}
                  style={{
                    width: 28, height: 28, borderRadius: 8, background: 'rgba(255,255,255,0.06)',
                    border: '1px solid var(--border)', color: 'var(--text-secondary)',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14, transition: 'all 0.2s'
                  }}
                >✕</button>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                <StatusBadge status={selected.status} />
                <CategoryBadge category={selected.category} />
              </div>

              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 14 }}>
                {selected.description}
              </p>

              <div className="divider" />

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
                <span style={{ fontFamily: 'JetBrains Mono', color: 'var(--text-muted)' }}>
                  {Number(selected.latitude).toFixed(5)}, {Number(selected.longitude).toFixed(5)}
                </span>
                <span style={{ color: 'var(--text-muted)' }}>
                  {timeAgo(selected.createdAt)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div style={{
            position: 'absolute', inset: 0, zIndex: 400,
            background: 'rgba(2,8,24,0.75)', backdropFilter: 'blur(8px)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14
          }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', border: '3px solid rgba(34,211,238,0.2)', borderTopColor: '#22d3ee' }} className="animate-spin-custom" />
            <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Loading issues…</span>
          </div>
        )}

        {/* Empty */}
        {!loading && issues.filter(i => i.latitude).length === 0 && (
          <div style={{
            position: 'absolute', inset: 0, zIndex: 400,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            pointerEvents: 'none'
          }}>
            <div className="glass empty-state" style={{ pointerEvents: 'auto', maxWidth: 320 }}>
              <div className="empty-icon">🗺️</div>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 18, color: '#e2e8f0', marginBottom: 6 }}>No Issues Mapped</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Submit an issue with a location to see it appear here.</p>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes ping {
          0% { transform: scale(1); opacity: 0.7; }
          75%, 100% { transform: scale(2.4); opacity: 0; }
        }
      `}</style>
    </div>
  )
}
