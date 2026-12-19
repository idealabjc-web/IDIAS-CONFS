import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useChristmasTheme } from './ChristmasContext.jsx'
import SnowfallCanvas from './SnowfallCanvas.jsx'
import SparkleCursor from './SparkleCursor.jsx'
import ChristmasGiftWidget from './ChristmasGiftWidget.jsx'

/**
 * Soft snowfall-gold shimmer veil on page navigation — purely visual,
 * pointer-events disabled, and never delays route rendering.
 */
function RouteSnowTransition() {
  const { isActive, reducedMotion } = useChristmasTheme()
  const { pathname } = useLocation()
  const firstRender = useRef(true)
  const [pulseKey, setPulseKey] = useState(0)

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (!isActive || reducedMotion) return
    setPulseKey((k) => k + 1)
  }, [pathname, isActive, reducedMotion])

  if (!isActive || reducedMotion || pulseKey === 0) return null

  return (
    <div
      key={pulseKey}
      aria-hidden="true"
      className="xmas-route-veil pointer-events-none fixed inset-0 z-[60]"
      style={{
        background:
          'radial-gradient(70% 50% at 50% 0%, rgba(244, 226, 173, 0.24) 0%, rgba(255, 255, 255, 0.14) 45%, transparent 80%)',
      }}
    />
  )
}

/**
 * Top-level isolated Christmas overlay mounted once inside App.jsx.
 * Renders nothing when the Christmas theme is disabled or expired.
 */
export default function ChristmasOverlay() {
  const { isActive } = useChristmasTheme()
  if (!isActive) return null

  return (
    <>
      <SnowfallCanvas />
      <SparkleCursor />
      <RouteSnowTransition />
      <ChristmasGiftWidget />
    </>
  )
}
