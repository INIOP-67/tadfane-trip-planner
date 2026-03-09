import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Wallet, Car, Train, ShoppingBag, Info } from 'lucide-react'

const LEVELS = [
    { min: 4000, max: 4500, label: 'ประหยัด', sub: 'Backpacker', emoji: '🎒' },
    { min: 4500, max: 5200, label: 'คุ้มค่า', sub: 'Value', emoji: '💚' },
    { min: 5200, max: 5800, label: 'สมดุล', sub: 'Balanced', emoji: '⚖️' },
    { min: 5800, max: 6500, label: 'เที่ยวสบาย', sub: 'Comfort', emoji: '😎' },
    { min: 6500, max: 7000, label: 'สายช้อป', sub: 'Luxury', emoji: '🛍️' },
]

const BASE = { trip: 3900, car: 110, train: 380 }

function getLevel(budget) {
    for (let i = LEVELS.length - 1; i >= 0; i--) {
        if (budget >= LEVELS[i].min) return LEVELS[i]
    }
    return LEVELS[0]
}

export default function BudgetSlider() {
    const [budget, setBudget] = useState(5000)
    const pct = ((budget - 4000) / 3000) * 100

    const level = useMemo(() => getLevel(budget), [budget])

    // Dynamic cost breakdown based on budget
    const tripCost = Math.round(BASE.trip + (budget - 4000) * 0.55)
    const extraOther = Math.round((budget - 4000) * 0.25)
    const total = tripCost + BASE.car + BASE.train + extraOther

    const breakdown = [
        { label: 'ค่าทริป (รวมที่พัก)', Icon: ShoppingBag, value: tripCost, color: '#4da8f0' },
        { label: 'ค่าเดินทาง (รถ)', Icon: Car, value: BASE.car, color: '#5cb870' },
        { label: 'ค่าเดินทาง (รถไฟ)', Icon: Train, value: BASE.train, color: '#c9905a' },
        { label: 'ค่าใช้จ่ายเพิ่มเติม', Icon: Wallet, value: extraOther, color: '#82bfb8' },
    ]

    return (
        <section id="budget" className="section-wrapper" style={{ background: 'linear-gradient(180deg, #081508 0%, #050e07 100%)' }}>
            <div className="section-container">
                {/* Header */}
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                    <p className="section-subtitle" style={{ marginBottom: '1rem' }}>Budget Planner</p>
                    <h2 className="section-title">วางแผนงบประมาณ</h2>
                </motion.div>

                <motion.div
                    className="glass-card"
                    style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)', maxWidth: '760px', margin: '0 auto' }}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.05, ease: 'easeOut' }}
                >
                    {/* Level emoji + label */}
                    <div className="text-center" style={{ marginBottom: '2rem' }}>
                        <motion.div
                            key={level.emoji}
                            initial={{ scale: 0.7, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            style={{ fontSize: '3rem', marginBottom: '0.5rem' }}
                        >
                            {level.emoji}
                        </motion.div>
                        <motion.h3
                            key={level.label}
                            initial={{ y: 6, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            style={{ fontFamily: "'Waffle', 'Prompt', 'Sarabun', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: 'white', marginBottom: '0.2rem' }}
                        >
                            {level.label}
                        </motion.h3>
                        <p style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)' }}>
                            {level.sub}
                        </p>
                    </div>

                    {/* Slider */}
                    <div style={{ marginBottom: '2rem' }}>
                        <div className="flex justify-between" style={{ marginBottom: '0.5rem', fontFamily: 'Sarabun, sans-serif', fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
                            <span>4,000 ฿</span>
                            <span>7,000 ฿</span>
                        </div>
                        <div className="budget-slider-container">
                            <input
                                type="range"
                                min={4000}
                                max={7000}
                                step={100}
                                value={budget}
                                onChange={e => setBudget(Number(e.target.value))}
                                className="budget-slider"
                                style={{
                                    '--pct': `${pct}%`,
                                }}
                            />
                        </div>
                        {/* Level labels */}
                        <div className="flex justify-between" style={{ marginTop: '0.75rem' }}>
                            {LEVELS.map((l, i) => (
                                <button
                                    key={i}
                                    onClick={() => setBudget(Math.round((l.min + l.max) / 2))}
                                    className="flex flex-col items-center gap-1"
                                    style={{ transition: 'all 0.2s ease-out' }}
                                >
                                    <div
                                        className="rounded-full"
                                        style={{
                                            width: 6, height: 6,
                                            background: budget >= l.min ? '#4da8f0' : 'rgba(255,255,255,0.15)',
                                            transition: 'background 0.2s ease-out',
                                        }}
                                    />
                                    <span
                                        className="hidden md:block"
                                        style={{
                                            fontFamily: 'Sarabun, sans-serif',
                                            fontSize: '0.7rem',
                                            color: budget >= l.min && budget <= l.max ? '#7dc8ff' : 'rgba(255,255,255,0.22)',
                                            transition: 'color 0.2s ease-out',
                                        }}
                                    >
                                        {l.label}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Total */}
                    <div className="text-center" style={{ marginBottom: '2rem' }}>
                        <p style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', marginBottom: '0.4rem' }}>
                            งบประมาณทั้งหมดโดยประมาณ
                        </p>
                        <div
                            style={{
                                fontFamily: "'Waffle', 'Prompt', 'Sarabun', sans-serif",
                                fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                                fontWeight: 700,
                                background: 'linear-gradient(135deg, #7dc8ff, #a8edac)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}
                        >
                            {total.toLocaleString('th-TH')} ฿
                        </div>
                    </div>

                    {/* Breakdown */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {breakdown.map((item) => (
                            <motion.div
                                key={item.label}
                                className="flex items-center gap-4 rounded-2xl"
                                whileHover={{ scale: 1.02, y: -2 }}
                                transition={{ duration: 0.2, ease: 'easeOut' }}
                                style={{
                                    padding: '1rem 1.25rem',
                                    background: 'rgba(255,255,255,0.04)',
                                    border: '1px solid rgba(255,255,255,0.07)',
                                    transition: 'background 0.2s ease-out',
                                }}
                            >
                                <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                                    style={{ background: `${item.color}18`, border: `1px solid ${item.color}28` }}
                                >
                                    <item.Icon size={16} style={{ color: item.color }} />
                                </div>
                                <div>
                                    <p style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.15rem' }}>
                                        {item.label}
                                    </p>
                                    <div style={{ fontFamily: "'Waffle', 'Prompt', 'Sarabun', sans-serif", fontSize: '0.95rem', color: 'white', fontWeight: 600 }}>
                                        {item.value.toLocaleString('th-TH')} ฿
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Note */}
                    <div
                        className="flex items-start gap-2 mt-5 rounded-2xl"
                        style={{ padding: '0.875rem 1.25rem', background: 'rgba(77,168,240,0.05)', border: '1px solid rgba(77,168,240,0.12)' }}
                    >
                        <Info size={13} style={{ color: '#4da8f0', marginTop: 2, flexShrink: 0 }} />
                        <p style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
                            งบประมาณนี้เป็นค่าประมาณต่อคน ราคาอาจเปลี่ยนแปลงตามฤดูกาลและจำนวนผู้เดินทาง
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
