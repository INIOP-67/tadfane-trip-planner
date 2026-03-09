import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
    const { isDark, setIsDark } = useTheme()

    return (
        <motion.button
            onClick={() => setIsDark(!isDark)}
            className="btn-circle glass fixed top-4 right-4 sm:top-5 sm:right-5 z-50 text-lg sm:text-xl"
            style={{
                background: isDark
                    ? 'rgba(10,31,15,0.7)'
                    : 'rgba(200,230,255,0.3)',
                border: '1px solid rgba(255,255,255,0.25)',
                boxShadow: isDark
                    ? '0 0 20px rgba(61,140,68,0.3)'
                    : '0 0 20px rgba(255,200,50,0.4)',
            }}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Toggle Day/Night"
            title={isDark ? 'สลับเป็นกลางวัน' : 'สลับเป็นกลางคืน'}
        >
            <motion.span
                key={isDark ? 'moon' : 'sun'}
                initial={{ scale: 0, rotate: -90, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                exit={{ scale: 0, rotate: 90, opacity: 0 }}
                transition={{ duration: 0.35, type: 'spring', stiffness: 200 }}
                style={{ display: 'block' }}
            >
                {isDark ? '🌙' : '☀️'}
            </motion.span>
        </motion.button>
    )
}
