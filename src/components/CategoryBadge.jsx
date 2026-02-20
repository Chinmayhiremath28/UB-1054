// src/components/CategoryBadge.jsx
const CATS = {
  'Garbage':     { icon: '🗑️', color: '#94a3b8' },
  'Pothole':     { icon: '🕳️', color: '#a78bfa' },
  'Streetlight': { icon: '💡', color: '#fbbf24' },
  'Water Leak':  { icon: '💧', color: '#38bdf8' },
  'Traffic':     { icon: '🚦', color: '#fb923c' },
}

export default function CategoryBadge({ category }) {
  const c = CATS[category] || { icon: '📌', color: '#94a3b8' }
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 10px', borderRadius: 99,
      fontSize: 11, fontWeight: 600,
      color: c.color,
      background: `${c.color}12`,
      border: `1px solid ${c.color}30`,
      fontFamily: 'Outfit, sans-serif',
    }}>
      {c.icon} {category}
    </span>
  )
}
