import { Suspense, lazy } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ThemeProvider, useTheme } from './context/ThemeContext'

import FogParticles from './components/FogParticles'
import RainParticles from './components/RainParticles'
import ThemeToggle from './components/ThemeToggle'
import RainToggle from './components/RainToggle'
import HeroSection from './components/HeroSection'
import TimelineSection from './components/TimelineSection'
import BudgetSlider from './components/BudgetSlider'
import PackingList from './components/PackingList'
import Checklist from './components/Checklist'
import WeatherSection from './components/WeatherSection'
import Footer from './components/Footer'

// Lazy-load the heavy map component
const RouteMap = lazy(() => import('./components/RouteMap'))

function AppContent() {
  const { isDark, isRaining } = useTheme()

  return (
    <motion.div
      className="relative min-h-screen"
      style={{ overflowX: 'hidden' }}
      animate={{
        backgroundColor: isDark ? '#050e07' : '#0f2027',
      }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* ── Fixed canvas layers ── */}
      <FogParticles />

      <AnimatePresence>
        {isRaining && (
          <motion.div
            key="rain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            style={{ position: 'fixed', inset: 0, zIndex: 15, pointerEvents: 'none' }}
          >
            <RainParticles />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Night moon glow ── */}
      <AnimatePresence>
        {isDark && (
          <motion.div
            key="moon"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            style={{
              position: 'fixed',
              top: 0, right: 0,
              width: 400, height: 400,
              background: 'radial-gradient(ellipse, rgba(200,225,255,0.035) 0%, transparent 70%)',
              transform: 'translate(30%, -25%)',
              pointerEvents: 'none',
              zIndex: 2,
            }}
          />
        )}
      </AnimatePresence>

      {/* ── Day sky overlay ── */}
      <AnimatePresence>
        {!isDark && (
          <motion.div
            key="day"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(100,180,255,0.06) 0%, transparent 60%)',
              pointerEvents: 'none',
              zIndex: 2,
            }}
          />
        )}
      </AnimatePresence>

      {/* ── Floating controls (z=50) ── */}
      <ThemeToggle />
      <RainToggle />

      {/* ── Page sections ── */}
      <main style={{ position: 'relative', zIndex: 10 }}>
        <HeroSection />
        <TimelineSection />
        <BudgetSlider />
        <PackingList />
        <Checklist />
        <Suspense
          fallback={
            <div
              style={{
                height: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'rgba(255,255,255,0.2)',
                fontFamily: 'Sarabun, sans-serif',
                fontSize: '0.85rem',
              }}
            >
              กำลังโหลดแผนที่...
            </div>
          }
        >
          <RouteMap />
        </Suspense>
        <WeatherSection />
        <Footer />
      </main>
    </motion.div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}
