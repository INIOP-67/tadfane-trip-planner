import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'

const ITEMS = [
    { id: 1, label: 'Passport (ไม่หมดอายุ)', cat: 'เอกสาร', p: 'high' },
    { id: 2, label: 'เสื้อกันฝน', cat: 'เสื้อผ้า', p: 'high' },
    { id: 3, label: 'รองเท้าเดินป่า', cat: 'เสื้อผ้า', p: 'high' },
    { id: 4, label: 'ไฟฉาย / ไฟคาดหัว', cat: 'อุปกรณ์', p: 'medium' },
    { id: 5, label: 'ถุงกันน้ำ', cat: 'อุปกรณ์', p: 'medium' },
    { id: 6, label: 'Powerbank', cat: 'อุปกรณ์', p: 'medium' },
    { id: 7, label: 'ถุงเท้าสำรอง', cat: 'เสื้อผ้า', p: 'low' },
    { id: 8, label: 'ถุงกันฝนมือถือ', cat: 'อุปกรณ์', p: 'low' },
    { id: 9, label: 'ยาแก้ท้องเสีย / ยาสามัญ', cat: 'สุขภาพ', p: 'high' },
    { id: 10, label: 'เงินสดกีบ / บาท / ดอลลาร์', cat: 'เอกสาร', p: 'high' },
]

const PRI = {
    high: '#ef5c5c',
    medium: '#f0a84d',
    low: '#5cb870',
}

// Lightweight confetti burst using DOM approach
function launchConfetti() {
    const colors = ['#5cb870', '#4da8f0', '#f0a84d', '#c9905a', '#82bfb8', '#ffffff']
    for (let i = 0; i < 60; i++) {
        const el = document.createElement('div')
        el.className = 'confetti-piece'
        const size = 6 + Math.random() * 8
        Object.assign(el.style, {
            left: `${20 + Math.random() * 60}vw`,
            top: `-${size}px`,
            width: `${size}px`,
            height: `${size * (Math.random() > 0.5 ? 1 : 2.5)}px`,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            background: colors[Math.floor(Math.random() * colors.length)],
            animationDuration: `${1.8 + Math.random() * 2.2}s`,
            animationDelay: `${Math.random() * 0.6}s`,
        })
        document.body.appendChild(el)
        el.addEventListener('animationend', () => el.remove())
    }
}

export default function Checklist() {
    const [checked, setChecked] = useState({})
    const [celebrated, setCelebrated] = useState(false)

    const toggle = useCallback((id) => {
        setChecked(prev => {
            const next = { ...prev, [id]: !prev[id] }
            const count = Object.values(next).filter(Boolean).length
            if (count === ITEMS.length && !celebrated) {
                launchConfetti()
                setCelebrated(true)
            }
            if (count < ITEMS.length) setCelebrated(false)
            return next
        })
    }, [celebrated])

    const done = Object.values(checked).filter(Boolean).length
    const pct = Math.round((done / ITEMS.length) * 100)

    const barColor = pct < 40 ? '#ef5c5c' : pct < 80 ? '#f0a84d' : '#5cb870'

    return (
        <section id="checklist" className="section-wrapper" style={{ background: 'linear-gradient(180deg, #050e07 0%, #081508 50%, #050e07 100%)' }}>
            <div className="section-container">
                {/* Header */}
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                >
                    <p className="section-subtitle" style={{ marginBottom: '1rem' }}>Pre-Trip</p>
                    <h2 className="section-title">เช็คลิสต์ก่อนเดินทาง</h2>
                </motion.div>

                <motion.div
                    className="glass-card"
                    style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)', maxWidth: '680px', margin: '0 auto' }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.05, ease: 'easeOut' }}
                >
                    {/* Progress bar */}
                    <div style={{ marginBottom: '2rem' }}>
                        <div className="flex justify-between items-center" style={{ marginBottom: '0.75rem' }}>
                            <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)' }}>
                                ความพร้อมในการเดินทาง
                            </span>
                            <motion.span
                                key={pct}
                                initial={{ scale: 1.2, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                style={{ fontFamily: "'Waffle', 'Prompt', 'Sarabun', sans-serif", fontSize: '1.1rem', fontWeight: 700, color: barColor }}
                            >
                                {pct}%
                            </motion.span>
                        </div>
                        <div style={{ height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 2, overflow: 'hidden' }}>
                            <motion.div
                                animate={{ width: `${pct}%` }}
                                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                                style={{ height: '100%', borderRadius: 2, background: `linear-gradient(90deg, ${barColor}, ${barColor}bb)` }}
                            />
                        </div>
                        <div className="flex justify-between" style={{ marginTop: '0.5rem' }}>
                            <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.2)' }}>
                                {done} / {ITEMS.length} รายการ
                            </span>
                            <AnimatePresence>
                                {pct === 100 && (
                                    <motion.span
                                        initial={{ opacity: 0, x: 12 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0 }}
                                        style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.7rem', color: '#5cb870' }}
                                    >
                                        ✓ พร้อมออกเดินทางแล้ว! 🎉
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Items */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {ITEMS.map((item, idx) => {
                            const isDone = !!checked[item.id]
                            return (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, x: -8 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.25, delay: idx * 0.03, ease: 'easeOut' }}
                                    onClick={() => toggle(item.id)}
                                    whileHover={{ x: 4 }}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.875rem',
                                        padding: '0.875rem 1rem',
                                        borderRadius: 16,
                                        cursor: 'pointer',
                                        background: isDone ? 'rgba(92,184,112,0.07)' : 'rgba(255,255,255,0.03)',
                                        border: `1px solid ${isDone ? 'rgba(92,184,112,0.2)' : 'rgba(255,255,255,0.06)'}`,
                                        transition: 'all 0.3s ease',
                                        userSelect: 'none',
                                    }}
                                >
                                    {/* Checkbox */}
                                    <div
                                        style={{
                                            width: 22, height: 22,
                                            borderRadius: 7,
                                            flexShrink: 0,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            background: isDone ? '#5cb870' : 'rgba(255,255,255,0.06)',
                                            border: `1.5px solid ${isDone ? '#5cb870' : 'rgba(255,255,255,0.15)'}`,
                                            transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                        }}
                                    >
                                        <AnimatePresence>
                                            {isDone && (
                                                <motion.div
                                                    initial={{ scale: 0, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    exit={{ scale: 0, opacity: 0 }}
                                                    transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                                                >
                                                    <Check size={13} color="white" strokeWidth={3} />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    {/* Label */}
                                    <div style={{ flex: 1 }}>
                                        <span
                                            style={{
                                                fontFamily: "'Waffle', 'Prompt', 'Sarabun', sans-serif",
                                                fontSize: '0.88rem',
                                                color: isDone ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.8)',
                                                textDecoration: isDone ? 'line-through' : 'none',
                                                transition: 'all 0.3s',
                                            }}
                                        >
                                            {item.label}
                                        </span>
                                        <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.68rem', color: 'rgba(255,255,255,0.2)', marginLeft: 8 }}>
                                            {item.cat}
                                        </span>
                                    </div>

                                    {/* Priority dot */}
                                    <div
                                        style={{
                                            width: 6, height: 6, borderRadius: '50%',
                                            background: PRI[item.p],
                                            opacity: isDone ? 0.25 : 0.7,
                                            flexShrink: 0,
                                            transition: 'opacity 0.3s',
                                        }}
                                    />
                                </motion.div>
                            )
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
