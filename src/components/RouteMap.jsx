import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

const ROUTE = [
    { name: 'อุบลราชธานี', sub: 'จุดเริ่มต้น', lat: 15.244, lng: 104.847, color: '#c9905a', note: 'Thailand' },
    { name: 'ด่านช่องเม็ก', sub: 'ด่านพรมแดน', lat: 15.165, lng: 105.504, color: '#f0a84d', note: 'ไทย–ลาว' },
    { name: 'ปากเซ', sub: 'เมืองหลัก', lat: 15.120, lng: 105.800, color: '#4da8f0', note: 'Laos' },
    { name: 'น้ำตกตาดฟาน', sub: 'จุดหมาย', lat: 15.215, lng: 106.259, color: '#5cb870', note: 'Tad Fane' },
]

function interpolatePoints(points, stepsPerSegment = 30) {
    const all = []
    for (let i = 0; i < points.length - 1; i++) {
        const [y1, x1] = points[i]
        const [y2, x2] = points[i + 1]
        for (let s = 0; s <= stepsPerSegment; s++) {
            const t = s / stepsPerSegment
            all.push([y1 + (y2 - y1) * t, x1 + (x2 - x1) * t])
        }
    }
    return all
}

export default function RouteMap() {
    const mapRef = useRef(null)
    const mapInstanceRef = useRef(null)

    useEffect(() => {
        if (typeof window === 'undefined' || mapInstanceRef.current) return

        import('leaflet').then(L => {
            if (mapInstanceRef.current) return

            const map = L.map(mapRef.current, {
                center: [15.18, 105.5],
                zoom: 9,
                zoomControl: true,
                scrollWheelZoom: false,
                attributionControl: false,
            })
            mapInstanceRef.current = map

            // Dark nature tile
            L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
                maxZoom: 19,
            }).addTo(map)

            // Dashed reference line
            const latlngs = ROUTE.map(p => [p.lat, p.lng])
            L.polyline(latlngs, { color: 'rgba(255,255,255,0.06)', weight: 2, dashArray: '5,6' }).addTo(map)

            // Animated route
            const routeLine = L.polyline([], {
                color: '#4da8f0',
                weight: 2.5,
                opacity: 0.9,
            }).addTo(map)

            // Glow route (wider, transparent)
            const glowLine = L.polyline([], {
                color: 'rgba(77,168,240,0.18)',
                weight: 10,
            }).addTo(map)

            const allPts = interpolatePoints(latlngs, 28)
            let step = 0
            const animInterval = setInterval(() => {
                step += 3
                if (step >= allPts.length) { step = allPts.length; clearInterval(animInterval) }
                const slice = allPts.slice(0, step)
                routeLine.setLatLngs(slice)
                glowLine.setLatLngs(slice)
            }, 25)

            // Custom markers
            ROUTE.forEach((p) => {
                const icon = L.divIcon({
                    className: '',
                    iconAnchor: [7, 7],
                    html: `<div style="position:relative;">
            <div style="width:14px;height:14px;border-radius:50%;background:${p.color};border:2px solid rgba(255,255,255,0.7);box-shadow:0 0 0 4px ${p.color}30,0 0 14px ${p.color}60;"></div>
          </div>`,
                })
                L.marker([p.lat, p.lng], { icon })
                    .addTo(map)
                    .bindPopup(`<div style="font-family:Sarabun,sans-serif;padding:4px 2px;min-width:100px;">
            <div style="color:${p.color};font-weight:600;font-size:13px;margin-bottom:2px;">${p.name}</div>
            <div style="color:rgba(255,255,255,0.45);font-size:11px;">${p.sub}</div>
            <div style="color:rgba(255,255,255,0.25);font-size:10px;">${p.note}</div>
          </div>`)
            })

            map.fitBounds(L.latLngBounds(latlngs), { padding: [48, 48] })
        })

        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove()
                mapInstanceRef.current = null
            }
        }
    }, [])

    return (
        <section id="map" className="section-wrapper" style={{ background: 'linear-gradient(180deg, #050e07 0%, #081508 50%, #050e07 100%)' }}>
            <div className="section-container">
                {/* Header */}
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                >
                    <p className="section-subtitle" style={{ marginBottom: '1rem' }}>Route Map</p>
                    <h2 className="section-title">เส้นทางการเดินทาง</h2>
                </motion.div>

                {/* Route chips */}
                <div className="flex flex-wrap justify-center gap-3" style={{ marginBottom: '2.5rem' }}>
                    {ROUTE.map((p, i) => (
                        <motion.div
                            key={p.name}
                            initial={{ opacity: 0, scale: 0.85 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.25, delay: i * 0.05, ease: 'easeOut' }}
                            className="flex items-center gap-2"
                        >
                            <div
                                className="flex items-center gap-1.5 rounded-full"
                                style={{ padding: '0.4rem 0.875rem', background: `${p.color}14`, border: `1px solid ${p.color}28` }}
                            >
                                <MapPin size={11} style={{ color: p.color }} />
                                <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.8rem', color: p.color }}>
                                    {p.name}
                                </span>
                            </div>
                            {i < ROUTE.length - 1 && (
                                <span style={{ color: 'rgba(255,255,255,0.18)', fontSize: '0.8rem' }}>→</span>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Map */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    style={{
                        borderRadius: 24,
                        overflow: 'hidden',
                        height: 440,
                        border: '1px solid rgba(255,255,255,0.08)',
                        boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
                    }}
                >
                    <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
                </motion.div>

                <p style={{ textAlign: 'center', fontFamily: 'Sarabun, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.18)', marginTop: '1rem' }}>
                    คลิกที่หมุดบนแผนที่เพื่อดูรายละเอียด
                </p>
            </div>
        </section>
    )
}
