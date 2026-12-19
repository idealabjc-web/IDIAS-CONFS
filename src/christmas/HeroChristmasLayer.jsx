import { useChristmasTheme } from './ChristmasContext.jsx'
import ChristmasTree from './ChristmasTree.jsx'
import ChristmasOrnaments from './ChristmasOrnaments.jsx'
import SantaSleigh from './SantaSleigh.jsx'

const HERO_MOTES = [
  { left: '14%', top: '28%', dur: '6.8s', delay: '0.3s' },
  { left: '38%', top: '18%', dur: '7.6s', delay: '1.4s' },
  { left: '62%', top: '24%', dur: '6.2s', delay: '0.8s' },
  { left: '78%', top: '62%', dur: '7.2s', delay: '2.0s' },
  { left: '48%', top: '74%', dur: '6.5s', delay: '1.1s' },
]

/**
 * Hero festive background ambiance: evergreen-gold twilight wash,
 * animated luxury Christmas tree silhouette, delicate hanging ornaments,
 * and subtle golden sparkle motes.
 */
export function HeroChristmasBackdrop() {
  const { isActive, isMobile } = useChristmasTheme()
  if (!isActive) return null

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
      {/* Subtle luxury evergreen & warm champagne twilight tint blending with brand purple */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 70% at 86% 24%, rgba(16, 62, 46, 0.56) 0%, transparent 65%), radial-gradient(45% 55% at 12% 85%, rgba(159, 27, 50, 0.22) 0%, transparent 65%), radial-gradient(35% 40% at 54% 12%, rgba(212, 175, 55, 0.14) 0%, transparent 70%)',
        }}
      />

      {/* Animated Santa & Reindeer soaring across the hero night sky */}
      <SantaSleigh />

      {/* Animated Christmas Tree gracefully positioned in hero depth */}
      <div className="absolute -bottom-6 right-[-24px] h-[340px] w-[240px] opacity-35 sm:right-4 sm:h-[400px] sm:w-[280px] lg:bottom-4 lg:right-[36%] lg:h-[430px] lg:w-[300px] lg:opacity-45 xl:right-[38%]">
        <ChristmasTree />
      </div>

      {/* Delicate hanging ornaments along top-right edge on desktop */}
      <ChristmasOrnaments side="right" className="absolute right-8 top-0 hidden xl:flex" />

      {/* Subtle golden sparkling particles */}
      {!isMobile &&
        HERO_MOTES.map((m, idx) => (
          <span
            key={idx}
            className="xmas-mote absolute h-1.5 w-1.5 rounded-full bg-[#f4e2ad] shadow-[0_0_10px_rgba(244,226,173,0.9)]"
            style={{ left: m.left, top: m.top, '--mote-dur': m.dur, '--mote-delay': m.delay }}
          />
        ))}
    </div>
  )
}

/**
 * Refined inline Christmas greeting pill placed seamlessly beside the Hero kicker.
 */
export function HeroChristmasGreeting() {
  const { isActive } = useChristmasTheme()
  if (!isActive) return null

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#f4e2ad]/45 bg-gradient-to-r from-[#0e2e23]/80 via-[#9f1b32]/65 to-[#0e2e23]/80 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#fdf7e3] shadow-[0_6px_24px_-6px_rgba(212,175,55,0.45)] backdrop-blur-md">
      <svg width="13" height="13" viewBox="0 0 20 20" fill="#f4e2ad" className="shrink-0">
        <path d="M10 1L12.1 7.6L19 10L12.1 12.4L10 19L7.9 12.4L1 10L7.9 7.6L10 1Z" />
      </svg>
      <span>Season&rsquo;s Greetings</span>
    </span>
  )
}
