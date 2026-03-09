import { motion } from 'framer-motion'
import {
    FileText, Zap, Shirt, Backpack,
    Flashlight, Shield, SmartphoneNfc, Droplets
} from 'lucide-react'

const CATEGORIES = [
    {
        name: 'เอกสาร',
        accent: '#c9905a',
        items: [
            { name: 'Passport', icon: FileText, note: 'ต้องไม่หมดอายุ' },
            { name: 'วีซ่าลาว', icon: Shield, note: 'ซื้อที่ด่าน' },
        ],
    },
    {
        name: 'อุปกรณ์',
        accent: '#4da8f0',
        items: [
            { name: 'ไฟคาดหัว', icon: Flashlight, note: 'สำหรับเดินป่า' },
            { name: 'Powerbank', icon: Zap, note: 'ความจุสูง' },
        ],
    },
    {
        name: 'เสื้อผ้า',
        accent: '#5cb870',
        items: [
            { name: 'รองเท้าเดินป่า', icon: Shirt, note: 'กันลื่น กันน้ำ' },
            { name: 'ถุงเท้าสำรอง', icon: Shirt, note: 'หลายคู่' },
        ],
    },
    {
        name: 'ของจำเป็นหน้าฝน',
        accent: '#82bfb8',
        items: [
            { name: 'เสื้อกันฝน', icon: Droplets, note: 'พับได้สะดวก' },
            { name: 'ถุงกันน้ำ', icon: Backpack, note: 'สำหรับกระเป๋า' },
            { name: 'ถุงกันฝนมือถือ', icon: SmartphoneNfc, note: 'ป้องกันโทรศัพท์' },
        ],
    },
]

export default function PackingList() {
    return (
        <section id="packing" className="section-wrapper" style={{ background: 'linear-gradient(180deg, #081508 0%, #050e07 100%)' }}>
            <div className="section-container">
                {/* Header */}
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                >
                    <p className="section-subtitle" style={{ marginBottom: '1rem' }}>Pack Smart</p>
                    <h2 className="section-title">สิ่งของที่ต้องพกไป</h2>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    {CATEGORIES.map((cat, ci) => (
                        <motion.div
                            key={cat.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.35, delay: ci * 0.07, ease: 'easeOut' }}
                            className="rounded-3xl overflow-hidden"
                            style={{ border: `1px solid rgba(255,255,255,0.08)`, background: 'rgba(255,255,255,0.03)' }}
                        >
                            {/* Category header */}
                            <div
                                style={{
                                    padding: '1.1rem 1.25rem',
                                    background: `linear-gradient(135deg, ${cat.accent}20, ${cat.accent}08)`,
                                    borderBottom: `1px solid ${cat.accent}18`,
                                }}
                            >
                                <h3 style={{ fontFamily: "'Waffle', 'Prompt', 'Sarabun', sans-serif", fontSize: '0.95rem', fontWeight: 700, color: cat.accent }}>
                                    {cat.name}
                                </h3>
                            </div>

                            {/* Items */}
                            <div style={{ padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {cat.items.map((item, ii) => (
                                    <motion.div
                                        key={item.name}
                                        initial={{ opacity: 0, x: -6 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.25, delay: ci * 0.05 + ii * 0.03, ease: 'easeOut' }}
                                        whileHover={{ x: 4 }}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.75rem',
                                            padding: '0.75rem 0.875rem',
                                            borderRadius: 14,
                                            cursor: 'pointer',
                                            background: 'rgba(255,255,255,0.03)',
                                            border: '1px solid rgba(255,255,255,0.06)',
                                            transition: 'all 0.2s ease-out',
                                        }}
                                        onMouseEnter={e => {
                                            e.currentTarget.style.boxShadow = `0 0 20px ${cat.accent}22`
                                            e.currentTarget.style.borderColor = `${cat.accent}30`
                                            e.currentTarget.style.background = `${cat.accent}0a`
                                        }}
                                        onMouseLeave={e => {
                                            e.currentTarget.style.boxShadow = 'none'
                                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                                            e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: 34, height: 34,
                                                borderRadius: 10,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                flexShrink: 0,
                                                background: `${cat.accent}18`,
                                                border: `1px solid ${cat.accent}25`,
                                            }}
                                        >
                                            <item.icon size={14} style={{ color: cat.accent }} />
                                        </div>
                                        <div>
                                            <p style={{ fontFamily: "'Waffle', 'Prompt', 'Sarabun', sans-serif", fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)' }}>
                                                {item.name}
                                            </p>
                                            <p style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)' }}>
                                                {item.note}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div >
        </section >
    )
}
