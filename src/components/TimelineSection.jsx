import { motion } from 'framer-motion'
import { Mountain, Tent, Droplets, Navigation } from 'lucide-react'

const days = [
    {
        day: 'Day 01',
        date: '5 มิ.ย.',
        title: 'เดินทาง',
        details: ['ด่านช่องเม็ก', 'เข้าลาว', 'เดินทางถึงปากเซ'],
        Icon: Navigation,
        accent: '#c9905a',
        bg: 'rgba(200, 140, 80, 0.07)',
        border: 'rgba(200, 140, 80, 0.18)',
    },
    {
        day: 'Day 02',
        date: '6 มิ.ย.',
        title: 'น้ำตกตาดฟาน',
        details: ['เดินป่าชมธรรมชาติ', 'น้ำตกตาดฟาน', 'ถ่ายรูปจุดชมวิว'],
        Icon: Droplets,
        accent: '#4da8f0',
        bg: 'rgba(50, 140, 220, 0.07)',
        border: 'rgba(50, 140, 220, 0.18)',
    },
    {
        day: 'Day 03',
        date: '7 มิ.ย.',
        title: 'หมู่บ้านธรรมชาติ',
        details: ['หมู่บ้านหนองหลวง', 'วิถีชีวิตชาวลาว', 'ชมธรรมชาติโดยรอบ'],
        Icon: Tent,
        accent: '#5cb870',
        bg: 'rgba(75, 165, 90, 0.07)',
        border: 'rgba(75, 165, 90, 0.18)',
    },
    {
        day: 'Day 04',
        date: '8 มิ.ย.',
        title: 'เดินทางกลับ',
        details: ['ออกจากลาว', 'ด่านช่องเม็ก', 'กลับอุบลราชธานี'],
        Icon: Mountain,
        accent: '#82bfb8',
        bg: 'rgba(100, 180, 172, 0.07)',
        border: 'rgba(100, 180, 172, 0.18)',
    },
]

export default function TimelineSection() {
    return (
        <section id="timeline" className="section-wrapper" style={{ background: 'linear-gradient(180deg, #050e07 0%, #081508 100%)' }}>
            <div className="section-container">
                {/* Header */}
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                >
                    <p className="section-subtitle" style={{ marginBottom: '1rem' }}>Trip Schedule</p>
                    <h2 className="section-title">ไทม์ไลน์การเดินทาง</h2>
                    <div className="section-divider" style={{ marginTop: '1.25rem' }}>
                        <span className="section-divider-line" />
                        <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>
                            5 – 8 มิถุนายน
                        </span>
                        <span className="section-divider-line" style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.15), transparent)' }} />
                    </div>
                </motion.div>

                {/* Cards grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
                    {days.map((d, i) => (
                        <motion.div
                            key={d.day}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.4, delay: i * 0.08, ease: 'easeOut' }}
                            whileHover={{ y: -6, scale: 1.015 }}
                            className="relative p-5 sm:p-7 rounded-2xl sm:rounded-3xl flex flex-col gap-4 sm:gap-5 cursor-pointer group"
                            style={{
                                background: d.bg,
                                border: `1px solid ${d.border}`,
                                backdropFilter: 'blur(20px)',
                                transition: 'box-shadow 0.25s ease-out, background 0.25s ease-out, border-color 0.25s ease-out',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.boxShadow = `0 24px 60px rgba(0,0,0,0.35), 0 0 0 1px ${d.border.replace('0.18', '0.35')}`
                                e.currentTarget.style.background = d.bg.replace('0.07', '0.12')
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.boxShadow = 'none'
                                e.currentTarget.style.background = d.bg
                            }}
                        >
                            {/* Day + date */}
                            <div className="flex items-center justify-between">
                                <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.7rem', letterSpacing: '0.2em', color: d.accent, opacity: 0.8 }}>
                                    {d.day}
                                </span>
                                <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.25)' }}>
                                    {d.date}
                                </span>
                            </div>

                            {/* Icon */}
                            <div
                                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                                style={{ background: `${d.accent}18`, border: `1px solid ${d.accent}28` }}
                            >
                                <d.Icon size={24} style={{ color: d.accent }} />
                            </div>

                            {/* Title */}
                            <h3 style={{ fontFamily: "'Waffle', 'Prompt', 'Sarabun', sans-serif", fontSize: '1.2rem', fontWeight: 700, color: 'white' }}>
                                {d.title}
                            </h3>

                            {/* Details */}
                            <ul className="space-y-2 flex-1">
                                {d.details.map((item, j) => (
                                    <li
                                        key={j}
                                        className="flex items-center gap-2"
                                        style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}
                                    >
                                        <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: d.accent }} />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            {/* Bottom accent line on hover */}
                            <div
                                className="absolute bottom-0 left-8 right-8 h-px rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                style={{ background: `linear-gradient(90deg, transparent, ${d.accent}50, transparent)` }}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
