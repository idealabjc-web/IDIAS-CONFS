import { useChristmasTheme } from './ChristmasContext.jsx'
import ChristmasLights from './ChristmasLights.jsx'

/**
 * Subtle luxury holly & gold star accent next to the brand logo
 * without altering or covering the IDIAS logo itself.
 */
export function HeaderLogoAccent() {
  const { isActive } = useChristmasTheme()
  if (!isActive) return null

  return (
    <span
      aria-hidden="true"
      title="Holiday Edition"
      className="ml-2.5 hidden items-center gap-1.5 rounded-full border border-[#d4af37]/35 bg-gradient-to-r from-[#0f3528]/[0.07] via-[#d4af37]/15 to-[#9f1b32]/[0.08] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#9f1b32] sm:inline-flex"
    >
      <svg width="11" height="11" viewBox="0 0 20 20" fill="#d4af37" className="shrink-0">
        <path d="M10 1L12.1 7.6L19 10L12.1 12.4L10 19L7.9 12.4L1 10L7.9 7.6L10 1Z" />
      </svg>
      <span className="text-[#133e30]">Holiday</span>
    </span>
  )
}

/**
 * Delicate warm Christmas string lights along the bottom edge of the Header.
 */
export function HeaderChristmasLights() {
  const { isActive } = useChristmasTheme()
  if (!isActive) return null

  return (
    <div className="pointer-events-none absolute inset-x-0 -bottom-4 z-20">
      <ChristmasLights variant="header" />
    </div>
  )
}
