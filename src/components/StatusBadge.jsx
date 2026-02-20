// src/components/StatusBadge.jsx
const STATUS = {
  'Reported':    { cls: 'badge badge-reported',  dot: '#f87171', label: 'Reported'     },
  'In Progress': { cls: 'badge badge-progress',  dot: '#fbbf24', label: 'In Progress'  },
  'Resolved':    { cls: 'badge badge-resolved',  dot: '#34d399', label: 'Resolved'     },
}

export default function StatusBadge({ status }) {
  const s = STATUS[status] || STATUS['Reported']
  return (
    <span className={s.cls}>
      <span className="badge-dot" style={{ background: s.dot, boxShadow: `0 0 6px ${s.dot}` }} />
      {s.label}
    </span>
  )
}
