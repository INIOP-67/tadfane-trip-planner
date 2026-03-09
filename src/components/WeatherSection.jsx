import { motion } from 'framer-motion'
import { Cloud, Droplets, Wind, Eye, Sparkles } from 'lucide-react'

const CONDITIONS = [
    { Icon: Droplets, label: 'ฝนตกบ่อย', desc: 'ฝนตกเกือบทุกวัน ช่วงบ่าย–เย็น', color: '#4da8f0', bg: 'rgba(50,140,220,0.07)' },
    { Icon: Wind, label: 'ทางลื่น', desc: 'ระวังลื่นตามเส้นทางเดินป่า', color: '#f0a84d', bg: 'rgba(240,168,77,0.07)' },
    { Icon: Cloud, label: 'หมอกเยอะ', desc: 'หมอกหนาตอนเช้า วิวสวยมาก', color: '#82bfb8', bg: 'rgba(130,191,184,0.07)' },
    { Icon: Sparkles, label: 'น้ำตกสวยมาก', desc: 'น้ำแรงที่สุดในฤดูฝน', color: '#5cb870', bg: 'rgba(75,165,90,0.07)' },
]

const TIPS = [
    'ไปถึงน้ำตกก่อน 10 โมงเพื่อหลีกเลี่ยงฝนบ่าย',
    'เตรียมเสื้อกันฝนและรองเท้ากันน้ำไว้เสมอ',
    'ช่วงมิถุนายน น้ำตกสมบูรณ์ที่สุดในรอบปี',
    'เครือข่ายอ่อนในป่า อย่าลืม Powerbank',
]

export default function WeatherSection() {
    return (
        <section id="weather" className="section-wrapper" style={{ background: 'linear-gradient(180deg, #081508 0%, #050e07 100%)' }}>
            {/* ambient glow */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(77,168,240,0.04) 0%, transparent 70%)' }}
            />

            <div className="section-container">
                {/* Header */}
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                >
                    <p className="section-subtitle" style={{ marginBottom: '1rem' }}>June Season</p>
                    <h2 className="section-title">สภาพอากาศ มิถุนายน</h2>
                    <div style={{ fontSize: '2.5rem', marginTop: '1rem' }}>🌧️</div>
                </motion.div>

                {/* Stats banner */}
                <motion.div
                    className="glass-card"
                    style={{ padding: '2rem 2.5rem', marginBottom: '2rem' }}
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                >
                    <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
                        {[
                            { label: 'เดือนที่เดินทาง', value: 'มิถุนายน', color: 'white' },
                            { label: 'อุณหภูมิกลางวัน', value: '26–32°C', color: 'linear-gradient(135deg,#7dc8ff,#a8edac)' },
                            { label: 'โอกาสฝนตก', value: '80%', color: '#4da8f0' },
                        ].map((s, i) => (
                            <div key={i} className="text-center">
                                <p style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.72rem', color: 'rgba(255,255,255,0.3)', marginBottom: '0.4rem' }}>
                                    {s.label}
                                </p>
                                <p
                                    style={{
                                        fontFamily: "'Waffle', 'Prompt', 'Sarabun', sans-serif",
                                        fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                                        fontWeight: 700,
                                        color: typeof s.color === 'string' && !s.color.includes('gradient') ? s.color : undefined,
                                        background: s.color.includes('gradient') ? s.color : undefined,
                                        WebkitBackgroundClip: s.color.includes('gradient') ? 'text' : undefined,
                                        WebkitTextFillColor: s.color.includes('gradient') ? 'transparent' : undefined,
                                    }}
                                >
                                    {s.value}
                                </p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Condition cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5" style={{ marginBottom: '2rem' }}>
                    {CONDITIONS.map((c, i) => (
                        <motion.div
                            key={c.label}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.35, delay: i * 0.06, ease: 'easeOut' }}
                            whileHover={{ y: -5, scale: 1.015 }}
                            style={{
                                padding: '1.5rem',
                                borderRadius: 24,
                                background: c.bg,
                                border: `1px solid ${c.color}22`,
                                transition: 'box-shadow 0.2s ease-out',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 16px 48px rgba(0,0,0,0.3), 0 0 0 1px ${c.color}35` }}
                            onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none' }}
                        >
                            <div
                                style={{
                                    width: 44, height: 44, borderRadius: 14,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    marginBottom: '1.1rem',
                                    background: `${c.color}18`, border: `1px solid ${c.color}28`,
                                }}
                            >
                                <c.Icon size={20} style={{ color: c.color }} />
                            </div>
                            <h3 style={{ fontFamily: "'Waffle', 'Prompt', 'Sarabun', sans-serif", fontSize: '1rem', fontWeight: 700, color: 'white', marginBottom: '0.5rem' }}>
                                {c.label}
                            </h3>
                            <p style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>
                                {c.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Tips */}
                <motion.div
                    className="glass-card"
                    style={{ padding: '2rem' }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                >
                    <h3
                        className="flex items-center gap-2"
                        style={{ fontFamily: "'Waffle', 'Prompt', 'Sarabun', sans-serif", fontSize: '0.95rem', fontWeight: 700, color: 'white', marginBottom: '1.25rem' }}
                    >
                        <Eye size={16} style={{ color: '#4da8f0' }} /> เคล็ดลับสำหรับฤดูฝน
                    </h3>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {TIPS.map((tip, i) => (
                            <motion.li
                                key={i}
                                className="flex items-start gap-3"
                                initial={{ opacity: 0, x: -12 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.25, delay: i * 0.04, ease: 'easeOut' }}
                            >
                                <span
                                    style={{
                                        width: 20, height: 20, borderRadius: '50%',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        flexShrink: 0, marginTop: 1,
                                        background: 'rgba(77,168,240,0.12)',
                                        border: '1px solid rgba(77,168,240,0.2)',
                                        fontFamily: 'Sarabun, sans-serif',
                                        fontSize: '0.65rem', color: '#7dc8ff',
                                    }}
                                >
                                    {i + 1}
                                </span>
                                <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>
                                    {tip}
                                </span>
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </section>
    )
}
