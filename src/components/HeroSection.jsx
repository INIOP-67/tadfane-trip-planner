import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function HeroSection() {
    const { isDark } = useTheme()
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

    const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
    const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
    const textY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

    const scrollDown = () =>
        document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' })

    return (
        <section
            ref={ref}
            className="relative w-full flex items-center justify-center"
            style={{ height: '100svh', minHeight: '700px', overflow: 'hidden' }}
        >
            {/* ── BG Image layer with parallax ── */}
            <motion.div
                className="absolute inset-0"
                style={{ y: bgY }}
            >
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: 'url(/hero-bg.png)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center 40%',
                        transform: 'scale(1.12)',
                    }}
                />
                {/* Cinematic vignette + color grade */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: isDark
                            ? 'linear-gradient(180deg, rgba(2,8,4,0.55) 0%, rgba(5,14,7,0.25) 40%, rgba(2,8,4,0.85) 100%)'
                            : 'linear-gradient(180deg, rgba(8,20,35,0.4) 0%, rgba(10,28,45,0.15) 40%, rgba(5,12,20,0.7) 100%)',
                        transition: 'background 0.8s ease',
                    }}
                />
                {/* Radial center glow */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'radial-gradient(ellipse 80% 60% at 50% 55%, rgba(98,166,104,0.08) 0%, transparent 70%)',
                    }}
                />
                {/* Bottom gradient to site background */}
                <div
                    className="absolute bottom-0 left-0 right-0 h-48"
                    style={{ background: 'linear-gradient(to top, #050e07, transparent)' }}
                />
            </motion.div>

            {/* ── Content layer ── */}
            <motion.div
                className="relative z-10 flex flex-col items-center text-center"
                style={{ y: textY, opacity: overlayOpacity, padding: '0 1.5rem' }}
            >
                {/* Eyebrow */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
                    className="section-subtitle mb-8"
                >
                    Laos South&nbsp;&nbsp;•&nbsp;&nbsp;มิถุนายน 2026
                </motion.div>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
                    style={{
                        fontFamily: "'Waffle', 'Prompt', 'Sarabun', sans-serif",
                        fontSize: 'clamp(3rem, 10vw, 7.5rem)',
                        fontWeight: 700,
                        letterSpacing: '-0.03em',
                        lineHeight: 1.05,
                        color: 'white',
                        textShadow: '0 4px 60px rgba(0,0,0,0.5)',
                        marginBottom: '0.5rem',
                    }}
                >
                    แพลนทริป
                    <br />
                    <span
                        style={{
                            background: 'linear-gradient(135deg, #a8edac 0%, #6dd5fa 55%, #b4e8a8 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}
                    >
                        ตาดฟาน
                    </span>
                    <br />
                    <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.6em', letterSpacing: '-0.01em' }}>
                        ลาวใต้
                    </span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.5, ease: 'easeOut' }}
                    style={{
                        fontFamily: 'Sarabun, sans-serif',
                        color: 'rgba(255,255,255,0.4)',
                        fontSize: '0.85rem',
                        letterSpacing: '0.3em',
                        marginBottom: '3rem',
                    }}
                >
                    Adventure&nbsp;&nbsp;•&nbsp;&nbsp;Waterfall&nbsp;&nbsp;•&nbsp;&nbsp;Nature
                </motion.p>

                {/* CTA */}
                <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.65, ease: [0.34, 1.56, 0.64, 1] }}
                    onClick={scrollDown}
                    className="btn-pill btn-primary"
                    style={{ fontSize: '1rem' }}
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.97 }}
                >
                    เริ่มวางแผนทริป
                </motion.button>
            </motion.div>

            {/* ── Scroll indicator ── */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute bottom-10 left-1/2 z-10 flex flex-col items-center gap-2"
                style={{ transform: 'translateX(-50%)', opacity: overlayOpacity }}
            >
                <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: '0.65rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.25)' }}>
                    เลื่อนลง
                </span>
                <motion.div
                    animate={{ y: [0, 7, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <ChevronDown size={20} style={{ color: 'rgba(255,255,255,0.3)' }} />
                </motion.div>
            </motion.div>

            {/* ── Vertical side text (desktop) ── */}
            <div className="absolute left-8 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col items-center gap-3">
                <div style={{ width: 1, height: 64, background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.15))' }} />
                <span
                    style={{
                        writingMode: 'vertical-rl',
                        fontFamily: 'Sarabun, sans-serif',
                        fontSize: '0.65rem',
                        letterSpacing: '0.3em',
                        color: 'rgba(255,255,255,0.2)',
                    }}
                >
                    5 – 8 มิถุนายน
                </span>
            </div>
        </section>
    )
}
