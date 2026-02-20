// src/components/LocationPicker.jsx
import { useEffect, useRef } from 'react'

export default function LocationPicker({ onLocationSelect, selectedLocation }) {
  const containerRef = useRef(null)
  const mapRef       = useRef(null)
  const markerRef    = useRef(null)
  const readyRef     = useRef(false)

  useEffect(() => {
    if (readyRef.current) return
    if (!containerRef.current) return
    readyRef.current = true

    import('leaflet').then((L) => {
      if (!containerRef.current) return

      const map = L.map(containerRef.current, {
        center: [20.5937, 78.9629],
        zoom: 5,
        zoomControl: true,
        attributionControl: true,
      })

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap',
        maxZoom: 19,
      }).addTo(map)

      const makeIcon = (lat, lng) => L.divIcon({
        className: '',
        html: `
          <div style="position:relative;width:40px;height:40px;display:flex;align-items:center;justify-content:center;">
            <div style="position:absolute;width:40px;height:40px;border-radius:50%;background:rgba(34,211,238,0.2);animation:ping 1.5s cubic-bezier(0,0,0.2,1) infinite;"></div>
            <div style="width:18px;height:18px;background:linear-gradient(135deg,#22d3ee,#0891b2);border-radius:50%;border:2.5px solid white;box-shadow:0 0 16px rgba(34,211,238,0.8),0 4px 8px rgba(0,0,0,0.4);position:relative;z-index:1;"></div>
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      })

      map.on('click', ({ latlng: { lat, lng } }) => {
        if (markerRef.current) markerRef.current.remove()
        markerRef.current = L.marker([lat, lng], { icon: makeIcon(lat, lng) }).addTo(map)
        onLocationSelect({ latitude: lat, longitude: lng })
      })

      mapRef.current = map

      if (selectedLocation?.latitude) {
        const { latitude: lat, longitude: lng } = selectedLocation
        markerRef.current = L.marker([lat, lng], { icon: makeIcon(lat, lng) }).addTo(map)
        map.setView([lat, lng], 13)
      }
    })

    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
        readyRef.current = false
      }
    }
  }, [])

  return (
    <div>
      <div
        ref={containerRef}
        style={{
          height: 300,
          borderRadius: 'var(--radius)',
          overflow: 'hidden',
          border: '1px solid var(--border)',
          boxShadow: '0 0 40px rgba(34,211,238,0.04)',
        }}
      />
      <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
        {selectedLocation ? (
          <>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22d3ee', boxShadow: '0 0 8px #22d3ee', flexShrink: 0 }} />
            <span style={{ fontFamily: 'JetBrains Mono', fontSize: 12, color: '#22d3ee' }}>
              {selectedLocation.latitude.toFixed(5)}, {selectedLocation.longitude.toFixed(5)}
            </span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>— pinned ✓</span>
          </>
        ) : (
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            👆 Click on the map to drop a pin at the issue location
          </span>
        )}
      </div>
    </div>
  )
}
