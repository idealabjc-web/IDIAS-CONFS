import { useChristmasTheme } from './ChristmasContext.jsx'

/**
 * Luxury gilded fine-art Santa's Sleigh & 4-Reindeer team soaring gracefully
 * across the Hero night sky with a shimmering champagne-gold stardust trail.
 */
export default function SantaSleigh({ className = '' }) {
  const { isActive, reducedMotion, isTabActive } = useChristmasTheme()
  if (!isActive) return null

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-1 z-[3] overflow-hidden select-none sm:top-2 lg:top-3 ${className}`}
    >
      <div
        className={`xmas-santa-flight ${!isTabActive || reducedMotion ? 'xmas-santa-paused' : ''}`}
      >
        <div className="xmas-santa-bob w-[300px] sm:w-[420px] lg:w-[520px]">
          <img
            src="/img/christmas/santa-sleigh-luxury.png"
            alt=""
            decoding="async"
            draggable="false"
            className="h-auto w-full object-contain drop-shadow-[0_0_20px_rgba(244,226,173,0.42)]"
          />
        </div>
      </div>
    </div>
  )
}
