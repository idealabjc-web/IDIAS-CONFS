import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { useChristmasTheme } from './ChristmasContext.jsx'

const GREETING_SPARKLES = [
  { left: '12%', top: '20%', dur: '5.5s', delay: '0.2s' },
  { left: '84%', top: '16%', dur: '6.2s', delay: '1.1s' },
  { left: '22%', top: '76%', dur: '5.8s', delay: '0.7s' },
  { left: '78%', top: '72%', dur: '6.5s', delay: '1.6s' },
  { left: '52%', top: '12%', dur: '5.2s', delay: '0.4s' },
]

/**
 * Non-intrusive floating champagne-gold & crimson gift button.
 * Clicking opens an elegant holiday greeting card modal — never auto-popups.
 */
export default function ChristmasGiftWidget() {
  const { isActive } = useChristmasTheme()
  const [open, setOpen] = useState(false)
  const [wished, setWished] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!isActive) return null

  return (
    <>
      {/* Subtle floating gift trigger */}
      <button
        type="button"
        data-xmas-sparkle="true"
        onClick={() => setOpen(true)}
        aria-label="Open Christmas Greeting"
        title="Season's Greetings from i-DIAS"
        className="xmas-gift-float group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-[#f4e2ad]/60 bg-gradient-to-br from-[#9f1b32] via-[#7c1326] to-[#0c2b21] text-[#fdf7e3] shadow-[0_14px_34px_-8px_rgba(159,27,50,0.65),0_0_20px_-4px_rgba(212,175,55,0.45)] backdrop-blur-md transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f4e2ad]"
      >
        <span className="pointer-events-none absolute -inset-1 rounded-full border border-[#d4af37]/40 opacity-75 transition-opacity group-hover:opacity-100" />
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="relative transition-transform duration-300 group-hover:rotate-[-6deg]"
        >
          <polyline points="20 12 20 22 4 22 4 12" />
          <rect x="2" y="7" width="20" height="5" rx="1" />
          <line x1="12" y1="22" x2="12" y2="7" />
          <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
          <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
        </svg>
      </button>

      {/* Luxury Holiday Greeting Modal */}
      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Season's Greetings from i-DIAS"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#091a15]/75 p-5 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#f4e2ad]/35 bg-gradient-to-br from-[#0e2e23] via-[#1a1038] to-[#2e0e24] p-8 text-center text-white shadow-[0_32px_90px_-16px_rgba(0,0,0,0.75),0_0_50px_-12px_rgba(212,175,55,0.35)] sm:p-10"
            >
              {/* Subtle floating golden motes inside card */}
              {GREETING_SPARKLES.map((m, idx) => (
                <span
                  key={idx}
                  aria-hidden="true"
                  className="xmas-mote pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-[#f4e2ad]"
                  style={{ left: m.left, top: m.top, '--mote-dur': m.dur, '--mote-delay': m.delay }}
                />
              ))}

              {/* Close button */}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Christmas greeting"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-sm text-white/80 transition hover:border-[#f4e2ad]/60 hover:bg-[#9f1b32] hover:text-white"
              >
                ✕
              </button>

              {/* Interactive Snowflake Emblem */}
              <button
                type="button"
                data-xmas-sparkle="true"
                onClick={() => setWished((v) => !v)}
                aria-label="Toggle snowflake shimmer"
                className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#f4e2ad]/40 bg-gradient-to-br from-[#d4af37]/25 to-[#9f1b32]/25 text-[#f4e2ad] shadow-[0_0_30px_-6px_rgba(212,175,55,0.55)] transition-transform duration-500 hover:rotate-45 hover:scale-105"
              >
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="12" y1="2" x2="12" y2="22" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                  <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
                  <polyline points="9 5 12 8 15 5" />
                  <polyline points="9 19 12 16 15 19" />
                  <polyline points="5 9 8 12 5 15" />
                  <polyline points="19 9 16 12 19 15" />
                </svg>
              </button>

              <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#f4e2ad]">
                Season&rsquo;s Greetings &middot; Holiday Edition
              </p>

              <h3 className="mt-3 font-display text-3xl font-extrabold leading-tight">
                <span className="xmas-gold-text">Merry Christmas</span>
                <span className="mt-1 block text-xl font-bold text-white/90">&amp; Happy New Year</span>
              </h3>

              <span className="mx-auto my-5 block h-[2px] w-20 rounded-full bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

              <p className="text-sm leading-relaxed text-white/80">
                From all of us at <strong className="font-semibold text-white">i-DIAS Global Conferences</strong>,
                we wish our worldwide community of visionary leaders, keynote speakers, researchers, and
                partners a joyful holiday season and an extraordinary year of impact ahead.
              </p>

              {wished && (
                <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#f4e2ad]/35 bg-[#d4af37]/15 px-4 py-1.5 text-xs font-semibold text-[#f4e2ad]">
                  ✦ Warm holiday wishes sent across our global community ✦
                </p>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/events"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#9f1b32] via-[#b8203c] to-[#d4af37] px-6 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-glow transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  Explore 2027 Summits
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.06] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white/90 transition hover:border-[#f4e2ad]/60 hover:bg-white/15"
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
