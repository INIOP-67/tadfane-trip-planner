import { motion } from 'framer-motion'
import { Droplets } from 'lucide-react'

const NAV = [
    { label: 'ไทม์ไลน์', href: '#timeline' },
    { label: 'งบประมาณ', href: '#budget' },
    { label: 'สิ่งของ', href: '#packing' },
    { label: 'เช็คลิสต์', href: '#checklist' },
    { label: 'แผนที่', href: '#map' },
    { label: 'สภาพอากาศ', href: '#weather' },
]

export default function Footer() {
    return (
        <footer
            style={{
                position: 'relative',
                padding: 'clamp(3rem, 6vw, 5rem) clamp(1rem, 3vw, 1.5rem) clamp(2rem, 4vw, 3rem)',
                overflow: 'hidden',
                background: 'linear-gradient(180deg, #050e07 70%, #020905 100%)',
            }}
        >
            {/* Ambient */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse 50% 40% at 50% 100%, rgba(61,140,68,0.04) 0%, transparent 70%)' }}
            />

            <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
                {/* Divider */}
                <div className="flex items-center gap-6" style={{ marginBottom: '3rem' }}>
                    <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06))' }} />
                    <Droplets size={14} style={{ color: 'rgba(77,168,240,0.4)', flexShrink: 0 }} />
                    <div style={{ flex: 1, height: 1, background: 'linear-gradient(270deg, transparent, rgba(255,255,255,0.06))' }} />
                </div>

                <div className="flex flex-col items-center md:flex-row md:items-center justify-between gap-6 md:gap-8">
                    {/* Brand */}
                    <motion.div
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 style={{ fontFamily: "'Waffle', 'Prompt', 'Sarabun', sans-serif", fontSize: '1.2rem', color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>
                            ตาดฟาน ทริปแพลนเนอร์
                        </h2>
                        <p style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.68rem', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.2)' }}>
                            Tad Fane Trip Planner • Adventure Nature
                        </p>
                    </motion.div>

                    {/* Nav */}
                    <motion.nav
                        className="flex flex-wrap justify-center gap-6"
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        {NAV.map(n => (
                            <a
                                key={n.href}
                                href={n.href}
                                style={{
                                    fontFamily: 'Sarabun, sans-serif',
                                    fontSize: '0.82rem',
                                    color: 'rgba(255,255,255,0.28)',
                                    transition: 'color 0.25s',
                                    textDecoration: 'none',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.65)' }}
                                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.28)' }}
                            >
                                {n.label}
                            </a>
                        ))}
                    </motion.nav>

                    {/* Back to top */}
                    <motion.button
                        initial={{ opacity: 0, x: 16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        whileHover={{ scale: 1.1, y: -3 }}
                        whileTap={{ scale: 0.9 }}
                        style={{
                            width: 44, height: 44, borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            color: 'rgba(255,255,255,0.45)',
                            fontSize: '1rem',
                            cursor: 'pointer',
                            transition: 'all 0.3s',
                        }}
                    >
                        ↑
                    </motion.button>
                </div>

                {/* Bottom */}
                <div
                    className="flex flex-col sm:flex-row justify-between items-center gap-2"
                    style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.04)' }}
                >
                    <p style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.18)' }}>
                        สร้างด้วย ♡ สำหรับนักเดินทางสาย Adventure
                    </p>
                    <p style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.12)' }}>
                        5–8 มิถุนายน • ตาดฟาน ลาวใต้
                    </p>
                </div>
            </div>
        </footer>
    )
}
