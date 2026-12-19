import { useEffect } from 'react'
import { useChristmasTheme } from './ChristmasContext.jsx'

const TARGET_SELECTOR = '.btn, button, .card a, [data-xmas-sparkle]'

/**
 * Lightweight golden micro-sparkle effect on interactive element clicks/hovers.
 * - Never replaces the native browser cursor.
 * - Disabled automatically on mobile/touch, low-power devices, and reduced-motion.
 */
export default function SparkleCursor() {
  const { isActive, reducedMotion, isMobile, isLowPower } = useChristmasTheme()

  useEffect(() => {
    if (!isActive || reducedMotion || isMobile || isLowPower) return undefined
    if (window.matchMedia?.('(pointer: coarse)').matches) return undefined

    let lastSpawn = 0

    const spawnBurst = (x, y, count = 4) => {
      for (let i = 0; i < count; i++) {
        const el = document.createElement('span')
        el.className = 'xmas-sparkle-particle'
        el.setAttribute('aria-hidden', 'true')
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6
        const dist = 14 + Math.random() * 18
        const dx = Math.cos(angle) * dist
        const dy = Math.sin(angle) * dist - 8
        const size = 8 + Math.random() * 5

        el.style.left = `${x}px`
        el.style.top = `${y}px`
        el.style.setProperty('--dx', `${dx.toFixed(1)}px`)
        el.style.setProperty('--dy', `${dy.toFixed(1)}px`)
        el.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 20 20" fill="none"><path d="M10 1L11.9 7.8L18.5 10L11.9 12.2L10 19L8.1 12.2L1.5 10L8.1 7.8L10 1Z" fill="${i % 2 === 0 ? '#f4e2ad' : '#d4af37'}"/></svg>`

        document.body.appendChild(el)
        window.setTimeout(() => el.remove(), 760)
      }
    }

    const onClick = (e) => {
      if (!(e.target instanceof Element)) return
      if (!e.target.closest(TARGET_SELECTOR)) return
      spawnBurst(e.clientX, e.clientY, 5)
    }

    const onPointerMove = (e) => {
      const now = performance.now()
      if (now - lastSpawn < 180) return
      if (!(e.target instanceof Element)) return
      if (!e.target.closest('.btn-primary, .btn-white, [data-xmas-sparkle]')) return
      lastSpawn = now
      spawnBurst(e.clientX, e.clientY, 2)
    }

    document.addEventListener('click', onClick, { passive: true })
    document.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('pointermove', onPointerMove)
    }
  }, [isActive, reducedMotion, isMobile, isLowPower])

  return null
}
