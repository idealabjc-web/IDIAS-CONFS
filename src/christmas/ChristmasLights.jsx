import { useChristmasTheme } from './ChristmasContext.jsx'

const BULB_PALETTE = [
  { core: '#fff7dd', glow: 'rgba(244, 226, 173, 0.85)' }, // Warm champagne ivory
  { core: '#f3d27a', glow: 'rgba(212, 175, 55, 0.8)' },   // Champagne gold
  { core: '#e65a73', glow: 'rgba(201, 38, 67, 0.7)' },    // Velvet crimson
  { core: '#fffaf0', glow: 'rgba(255, 248, 228, 0.82)' }, // Soft warm white
  { core: '#7ad3b0', glow: 'rgba(42, 157, 114, 0.65)' },  // Soft evergreen glow
]

/**
 * Refined warm fairy-light string along header or footer decorative edge.
 * Slow organic breathing opacity (no harsh flashing).
 */
export default function ChristmasLights({ variant = 'header', className = '' }) {
  const { isActive, isMobile } = useChristmasTheme()
  if (!isActive) return null

  const count = isMobile ? 12 : 24
  const isFooter = variant === 'footer'

  // Build smooth scalloped evergreen wire coordinates across 0..1200 viewBox
  const step = 1200 / count
  const bulbs = Array.from({ length: count }, (_, idx) => {
    const x = (idx + 0.5) * step
    // Gentle catenary droop between anchor points
    const segPos = (idx % 4) / 3
    const sag = Math.sin(segPos * Math.PI) * (isFooter ? 7 : 6)
    const y = (isFooter ? 6 : 4) + sag
    const color = BULB_PALETTE[idx % BULB_PALETTE.length]
    const dur = `${3.8 + (idx % 5) * 0.7}s`
    const delay = `${(idx % 6) * 0.55}s`
    return { x, y, color, dur, delay, idx }
  })

  // Delicate scalloped wire path
  const wireSegments = []
  const segCount = Math.max(3, Math.floor(count / 4))
  const segWidth = 1200 / segCount
  for (let s = 0; s < segCount; s++) {
    const x0 = s * segWidth
    const x1 = (s + 1) * segWidth
    const cx = (x0 + x1) / 2
    const yBase = isFooter ? 5 : 3
    const yMid = isFooter ? 16 : 14
    wireSegments.push(s === 0 ? `M ${x0} ${yBase} Q ${cx} ${yMid} ${x1} ${yBase}` : `Q ${cx} ${yMid} ${x1} ${yBase}`)
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden select-none ${className}`}
    >
      <svg
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
        className="block h-5 w-full sm:h-6"
      >
        <defs>
          <filter id={`xmas-bulb-blur-${variant}`} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Delicate evergreen wire */}
        <path
          d={wireSegments.join(' ')}
          fill="none"
          stroke={isFooter ? 'rgba(212, 175, 55, 0.42)' : 'rgba(19, 62, 48, 0.45)'}
          strokeWidth="1.25"
        />

        {/* Warm twinkling bulbs */}
        {bulbs.map((b) => (
          <g
            key={b.idx}
            className="xmas-twinkle"
            style={{
              '--twinkle-dur': b.dur,
              '--twinkle-delay': b.delay,
              transformOrigin: `${b.x}px ${b.y + 4}px`,
            }}
          >
            {/* Tiny socket */}
            <rect
              x={b.x - 1.5}
              y={b.y - 1}
              width="3"
              height="3.2"
              rx="0.8"
              fill={isFooter ? '#b9932c' : '#1b4738'}
            />
            {/* Soft outer halo */}
            <circle cx={b.x} cy={b.y + 5} r="6.2" fill={b.color.glow} opacity="0.32" />
            {/* Bulb body */}
            <ellipse
              cx={b.x}
              cy={b.y + 5}
              rx="2.3"
              ry="3.4"
              fill={b.color.core}
              filter={`url(#xmas-bulb-blur-${variant})`}
            />
          </g>
        ))}
      </svg>
    </div>
  )
}
