import { useChristmasTheme } from './ChristmasContext.jsx'
import ChristmasLights from './ChristmasLights.jsx'

const FOOTER_MOTES = [
  { left: '10%', bottom: '22%', dur: '7.4s', delay: '0.2s' },
  { left: '28%', bottom: '36%', dur: '6.6s', delay: '1.5s' },
  { left: '54%', bottom: '28%', dur: '8.0s', delay: '0.7s' },
  { left: '76%', bottom: '40%', dur: '6.9s', delay: '2.1s' },
  { left: '90%', bottom: '24%', dur: '7.2s', delay: '1.0s' },
]

/**
 * Luxury Christmas finish for the Footer:
 * - Soft sculpted snow accumulation ridge along the top edge
 * - Delicate warm champagne-gold & ruby fairy lights
 * - Subtle rising golden sparkle motes
 */
export default function FooterChristmasLayer() {
  const { isActive, isMobile } = useChristmasTheme()
  if (!isActive) return null

  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      {/* Subtle evergreen-gold atmospheric wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 45% at 15% 15%, rgba(16, 62, 46, 0.42) 0%, transparent 70%), radial-gradient(40% 45% at 88% 85%, rgba(159, 27, 50, 0.18) 0%, transparent 70%)',
        }}
      />

      {/* Sculpted soft snow accumulation along top border */}
      <svg
        viewBox="0 0 1440 34"
        preserveAspectRatio="none"
        className="relative z-10 block h-5 w-full sm:h-6"
      >
        <path
          d="M0 0 H1440 V12 C1340 28 1240 6 1120 18 C990 31 860 8 720 18 C580 28 450 6 310 17 C190 26 90 10 0 20 Z"
          fill="rgba(253, 250, 245, 0.92)"
        />
        <path
          d="M0 16 C100 6 200 22 320 14 C460 5 590 24 720 15 C860 5 990 26 1120 15 C1240 4 1340 24 1440 10"
          fill="none"
          stroke="rgba(212, 175, 55, 0.35)"
          strokeWidth="1.4"
        />
      </svg>

      {/* Warm fairy lights tucked just under the snowdrift */}
      <div className="relative z-10 -mt-2">
        <ChristmasLights variant="footer" />
      </div>

      {/* Subtle golden sparkling particles */}
      {!isMobile &&
        FOOTER_MOTES.map((m, idx) => (
          <span
            key={idx}
            className="xmas-mote absolute h-1.5 w-1.5 rounded-full bg-[#f4e2ad] shadow-[0_0_8px_rgba(244,226,173,0.8)]"
            style={{ left: m.left, bottom: m.bottom, '--mote-dur': m.dur, '--mote-delay': m.delay }}
          />
        ))}
    </div>
  )
}
