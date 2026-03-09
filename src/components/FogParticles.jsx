import { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

export default function FogParticles() {
    const canvasRef = useRef(null)
    const { isDark } = useTheme()
    const isDarkRef = useRef(isDark)
    isDarkRef.current = isDark

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        let animId
        let particles = []

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
            initParticles()
        }

        const initParticles = () => {
            particles = Array.from({ length: 14 }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: 160 + Math.random() * 240,
                vx: 0.08 + Math.random() * 0.15,
                vy: -0.03 + Math.random() * 0.06,
                phase: Math.random() * Math.PI * 2,
                speed: 2500 + Math.random() * 4000,
            }))
        }

        resize()
        window.addEventListener('resize', resize)

        let last = performance.now()

        const draw = (now) => {
            const dt = Math.min(now - last, 50)
            last = now
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            particles.forEach((p) => {
                const pulse = Math.sin(now / p.speed + p.phase) * 0.012
                const dark = isDarkRef.current
                const baseAlpha = dark ? 0.055 : 0.035
                const a = Math.max(0, baseAlpha + pulse)

                const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r)
                g.addColorStop(0, `rgba(210,235,225,${a})`)
                g.addColorStop(0.45, `rgba(190,220,210,${a * 0.55})`)
                g.addColorStop(1, `rgba(170,205,195,0)`)

                ctx.save()
                ctx.filter = 'blur(4px)'
                ctx.fillStyle = g
                ctx.beginPath()
                ctx.ellipse(p.x, p.y, p.r, p.r * 0.55, 0, 0, Math.PI * 2)
                ctx.fill()
                ctx.restore()

                p.x += p.vx * (dt / 16)
                p.y += p.vy * (dt / 16)

                if (p.x - p.r > canvas.width + 50) {
                    p.x = -p.r
                    p.y = Math.random() * canvas.height
                }
            })

            animId = requestAnimationFrame(draw)
        }

        animId = requestAnimationFrame(draw)

        return () => {
            cancelAnimationFrame(animId)
            window.removeEventListener('resize', resize)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="particle-canvas"
            style={{ zIndex: 5 }}
            aria-hidden="true"
        />
    )
}
