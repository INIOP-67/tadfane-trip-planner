import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { CloudRain } from 'lucide-react'

export default function RainToggle() {
    const { isRaining, setIsRaining } = useTheme()

    return (
        <motion.button
            onClick={() => setIsRaining(!isRaining)}
            className="fixed top-4 right-16 sm:top-5 sm:right-20 z-50 flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium"
            style={{
                background: isRaining
                    ? 'linear-gradient(135deg, rgba(26,126,240,0.4), rgba(60,160,255,0.3))'
                    : 'rgba(10,31,15,0.6)',
                border: isRaining
                    ? '1px solid rgba(100,180,255,0.5)'
                    : '1px solid rgba(255,255,255,0.2)',
                boxShadow: isRaining
                    ? '0 0 24px rgba(26,126,240,0.35), 0 0 8px rgba(100,180,255,0.2) inset'
                    : 'none',
                backdropFilter: 'blur(12px)',
                fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif",
                cursor: 'pointer',
                transition: 'background 0.25s ease-out, border-color 0.25s ease-out, box-shadow 0.25s ease-out',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            <CloudRain size={16} style={{ color: isRaining ? '#7dc8ff' : 'rgba(255,255,255,0.5)' }} />
            <span style={{ color: isRaining ? '#b8e0ff' : 'rgba(255,255,255,0.5)' }}>
                {isRaining ? 'ฝนกำลังตก' : 'Rain Mode'}
            </span>
        </motion.button>
    )
}
