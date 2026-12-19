import { useChristmasTheme } from './ChristmasContext.jsx'

function Bauble({ size = 34, thread = 44, variant = 'gold', dur = '6.4s', delay = '0s' }) {
  const isCrimson = variant === 'crimson'
  const isEvergreen = variant === 'evergreen'
  const gradId = `xmas-bauble-${variant}-${size}`

  return (
    <div
      className="xmas-sway pointer-events-auto flex flex-col items-center"
      style={{ '--sway-dur': dur, '--sway-delay': delay }}
    >
      {/* Delicate gold hanging thread */}
      <span
        className="w-px bg-gradient-to-b from-[#d4af37]/30 via-[#f4e2ad]/80 to-[#d4af37]"
        style={{ height: `${thread}px` }}
      />
      <svg
        width={size}
        height={size + 8}
        viewBox="0 0 40 48"
        className="drop-shadow-[0_10px_18px_rgba(0,0,0,0.42)] transition-transform duration-300 hover:scale-110"
      >
        <defs>
          <radialGradient id={gradId} cx="34%" cy="28%" r="68%">
            {isCrimson ? (
              <>
                <stop offset="0%" stopColor="#ffb3c1" />
                <stop offset="35%" stopColor="#c92643" />
                <stop offset="100%" stopColor="#5c0c1b" />
              </>
            ) : isEvergreen ? (
              <>
                <stop offset="0%" stopColor="#8ce0bf" />
                <stop offset="38%" stopColor="#195c44" />
                <stop offset="100%" stopColor="#072219" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#fffbe8" />
                <stop offset="40%" stopColor="#e3be55" />
                <stop offset="100%" stopColor="#856214" />
              </>
            )}
          </radialGradient>
        </defs>
        {/* Cap ring & crown */}
        <circle cx="20" cy="4" r="2.8" fill="none" stroke="#f4e2ad" strokeWidth="1.4" />
        <rect x="15.5" y="6.2" width="9" height="4.8" rx="1.6" fill="#d4af37" />
        {/* Glass sphere */}
        <circle cx="20" cy="28" r="16.5" fill={`url(#${gradId})`} />
        {/* Fine gold equatorial band */}
        <path
          d="M4.5 29 Q20 34 35.5 29"
          fill="none"
          stroke="rgba(244, 226, 173, 0.45)"
          strokeWidth="1.2"
        />
        {/* Glass specular highlight */}
        <ellipse
          cx="13.5"
          cy="21"
          rx="3.8"
          ry="6"
          transform="rotate(-24 13.5 21)"
          fill="rgba(255, 255, 255, 0.48)"
        />
      </svg>
    </div>
  )
}

/**
 * Elegant hanging Christmas ornaments with gentle pendulum sway.
 */
export default function ChristmasOrnaments({ side = 'right', className = '' }) {
  const { isActive } = useChristmasTheme()
  if (!isActive) return null

  const items =
    side === 'left'
      ? [
          { size: 30, thread: 36, variant: 'gold', dur: '6.2s', delay: '0.2s' },
          { size: 36, thread: 62, variant: 'crimson', dur: '7.1s', delay: '1.1s' },
        ]
      : [
          { size: 34, thread: 48, variant: 'crimson', dur: '6.6s', delay: '0.4s' },
          { size: 28, thread: 28, variant: 'gold', dur: '5.8s', delay: '1.4s' },
          { size: 32, thread: 64, variant: 'evergreen', dur: '7.4s', delay: '0.9s' },
        ]

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex items-start gap-4 select-none ${className}`}
    >
      {items.map((item, idx) => (
        <Bauble key={idx} {...item} />
      ))}
    </div>
  )
}
