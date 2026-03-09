import { useEffect, useRef } from 'react'

const RAIN_COUNT = 100
const RAIN_COLOR = 'rgba(200,220,255,'

export default function RainParticles() {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')

        let width = canvas.width = window.innerWidth
        let height = canvas.height = window.innerHeight
        let animId

        const resize = () => {
            width = canvas.width = window.innerWidth
            height = canvas.height = window.innerHeight
        }
        window.addEventListener('resize', resize)

        // Create rain drops
        const drops = Array.from({ length: RAIN_COUNT }, () => ({
            x: Math.random() * width,
            y: Math.random() * height * 2 - height,
            length: 14 + Math.random() * 18,
            speedY: 6 + Math.random() * 6,
            speedX: -0.8 - Math.random() * 0.6,
            opacity: 0.15 + Math.random() * 0.2,
            width: 0.5 + Math.random() * 0.7,
        }))

        const draw = () => {
            ctx.clearRect(0, 0, width, height)

            for (let i = 0; i < drops.length; i++) {
                const d = drops[i]

                ctx.beginPath()
                ctx.strokeStyle = RAIN_COLOR + d.opacity + ')'
                ctx.lineWidth = d.width
                ctx.lineCap = 'round'
                ctx.moveTo(d.x, d.y)
                ctx.lineTo(d.x + d.speedX * 3, d.y + d.length)
                ctx.stroke()

                // Update position
                d.x += d.speedX
                d.y += d.speedY

                // Reset when off-screen
                if (d.y > height + d.length) {
                    d.y = -d.length - Math.random() * 80
                    d.x = Math.random() * (width + 40)
                }
            }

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
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
            }}
        />
    )
}
