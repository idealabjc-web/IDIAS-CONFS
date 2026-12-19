import { useEffect, useRef } from 'react'
import { useChristmasTheme } from './ChristmasContext.jsx'

/**
 * Multi-depth GPU-friendly Canvas snowfall + subtle champagne-gold starlight motes.
 * - Pointer-events disabled so clicking and reading are never obstructed.
 * - Automatically lowers particle count on mobile and low-power devices.
 * - Pauses cleanly when tab is hidden or prefers-reduced-motion is active.
 */
export default function SnowfallCanvas() {
  const { isActive, reducedMotion, isMobile, isLowPower, isTabActive } = useChristmasTheme()
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!isActive || reducedMotion || !isTabActive) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let rafId = 0
    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    // Adaptive density: refined and subtle, lighter on mobile / low-power devices
    const count = isMobile ? 26 : isLowPower ? 42 : 68

    const particles = Array.from({ length: count }, (_, idx) => {
      const layer = idx % 3 // 0 = far, 1 = mid, 2 = near soft bokeh
      const isGold = idx % 9 === 0
      const baseRadius = layer === 0 ? 1.0 : layer === 1 ? 1.85 : 2.9
      const radius = baseRadius + Math.random() * (layer === 2 ? 1.4 : 0.8)
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: isGold ? Math.min(radius, 2.0) : radius,
        speedY: (layer === 0 ? 0.28 : layer === 1 ? 0.52 : 0.82) + Math.random() * 0.35,
        driftAmp: (layer === 0 ? 0.18 : layer === 1 ? 0.35 : 0.55) + Math.random() * 0.2,
        phase: Math.random() * Math.PI * 2,
        freq: 0.004 + Math.random() * 0.006,
        alpha: isGold
          ? 0.28 + Math.random() * 0.32
          : (layer === 0 ? 0.22 : layer === 1 ? 0.42 : 0.58) + Math.random() * 0.18,
        isGold,
        layer,
      }
    })

    let tick = 0
    let lastTime = performance.now()

    const render = (now) => {
      const dt = Math.min((now - lastTime) / 16.667, 2.4)
      lastTime = now
      tick += dt

      ctx.clearRect(0, 0, width, height)

      // Gentle ambient breeze oscillation
      const wind = Math.sin(tick * 0.0045) * 0.24

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.y += p.speedY * dt
        p.x += (Math.sin(tick * p.freq + p.phase) * p.driftAmp + wind * (p.layer + 1) * 0.35) * dt

        if (p.y > height + 10) {
          p.y = -10
          p.x = Math.random() * width
        }
        if (p.x > width + 12) p.x = -12
        else if (p.x < -12) p.x = width + 12

        if (p.isGold) {
          const shimmer = 0.55 + 0.45 * Math.sin(tick * 0.045 + p.phase)
          ctx.fillStyle = `rgba(244, 226, 173, ${(p.alpha * shimmer).toFixed(3)})`
        } else {
          ctx.fillStyle = `rgba(255, 253, 250, ${p.alpha.toFixed(3)})`
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = window.requestAnimationFrame(render)
    }

    rafId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [isActive, reducedMotion, isMobile, isLowPower, isTabActive])

  if (!isActive || reducedMotion) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45] h-full w-full"
    />
  )
}
