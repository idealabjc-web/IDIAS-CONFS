import { useChristmasTheme } from './ChristmasContext.jsx'
import ChristmasOrnaments from './ChristmasOrnaments.jsx'

/**
 * Selective festive accent for important CTA sections:
 * soft evergreen-gold twilight wash and subtle hanging ornaments on desktop.
 */
export default function CTAChristmasLayer() {
  const { isActive } = useChristmasTheme()
  if (!isActive) return null

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(48% 80% at 88% 20%, rgba(16, 62, 46, 0.5) 0%, transparent 70%), radial-gradient(40% 70% at 14% 85%, rgba(212, 175, 55, 0.16) 0%, transparent 70%)',
        }}
      />
      <ChristmasOrnaments side="left" className="absolute left-8 top-0 hidden xl:flex" />
    </div>
  )
}
