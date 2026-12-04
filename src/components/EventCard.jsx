import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import Img from './Img.jsx'
import { SoundWave, MicIcon, ExternalIcon } from './SpecialPodcastBanner.jsx'
import { isPast } from '../lib/events.js'
import { openCalendlyWidget } from '../lib/calendly.js'

export function Pin(props) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" {...props}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}
export function Cal(props) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" {...props}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

/** Lowest ticket price as a display string, or null when unknown. */
export function fromPrice(tickets = []) {
  const nums = tickets
    .map((t) => parseFloat(String(t.price).replace(/[^0-9.]/g, '')))
    .filter((n) => Number.isFinite(n) && n > 0)
  if (!nums.length) return null
  return `$${Math.min(...nums).toLocaleString()}`
}

/** Splits "20 Jul 2026 - 23 Jul 2026" into a compact day/month badge, or falls back to year. */
function dateBadge(date) {
  if (!date) return null
  const m = date.match(/^(\d{1,2})\s+([A-Za-z]{3})/)
  if (m) return { day: m[1], mon: m[2].toUpperCase() }
  const y = date.match(/\b(20\d{2})\b/)
  if (y) return { day: y[1], mon: 'SERIES' }
  return null
}

export function VirtualIcon(props) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" {...props}>
      <polygon points="23 7 16 12 23 17 23 7" />
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
    </svg>
  )
}

function CardLink({ event, className, children }) {
  if (event?.isPodcast && event?.externalUrl) {
    return (
      <a
        href={event.externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    )
  }
  return (
    <Link to={`/events/${event.slug}`} className={className}>
      {children}
    </Link>
  )
}

const DRP_CALENDLY_URL = 'https://calendly.com/drppodcasts/30min'

export default function EventCard({ event, featured = false }) {
  const [fallbackModal, setFallbackModal] = useState(false)
  const badge = dateBadge(event.date)
  const past = isPast(event)
  const isSpecial = Boolean(event.isSpecial || event.isPodcast || event.eventType === 'podcast')
  const isPodcast = Boolean(event.isPodcast || event.eventType === 'podcast' || event.podcast)
  const isVirtual = Boolean(event.isVirtual || event.virtual)
  const isExternalCard = Boolean(event.isPodcast && event.externalUrl)
  const calendlyUrl = event.calendlyUrl || (isPodcast ? DRP_CALENDLY_URL : null)

  const handleScheduleClick = async () => {
    const opened = await openCalendlyWidget(calendlyUrl)
    if (!opened) setFallbackModal(true)
  }

  return (
    <article
      className={`card group flex h-full flex-col ${
        past
          ? 'bg-cream/60 opacity-90 ring-black/[0.08] hover:opacity-100'
          : isExternalCard
            ? 'ring-2 ring-brand-pink/40 shadow-glow hover:ring-brand-pink/70'
            : ''
      }`}
    >
      <CardLink event={event} className="relative block">
        <Img
          src={event.image}
          alt={event.title}
          ratio={featured ? 'aspect-[16/9]' : 'aspect-[16/10]'}
          rounded="rounded-none"
          imgClassName={past ? 'grayscale-[40%] transition-all duration-500 group-hover:grayscale-0' : ''}
          zoom
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-purpleDeep/85 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

        {badge ? (
          <span className="absolute left-4 top-4 flex h-14 w-14 flex-col items-center justify-center rounded-2xl bg-white/95 shadow-lg backdrop-blur">
            <span className={`font-black leading-none ${past ? 'text-ink-soft' : 'text-brand-purple'} ${badge.day.length > 2 ? 'text-sm' : 'text-lg'}`}>
              {badge.day}
            </span>
            <span className={`mt-0.5 text-[9px] font-bold tracking-widest ${past ? 'text-ink-muted' : 'text-brand-pink'}`}>
              {badge.mon}
            </span>
          </span>
        ) : isSpecial ? (
          <span className="absolute left-4 top-4 flex h-14 w-14 flex-col items-center justify-center rounded-2xl bg-white/95 text-brand-purple shadow-lg backdrop-blur">
            <MicIcon width="18" height="18" className="text-brand-pink" />
            <span className="mt-1 text-[9px] font-black uppercase tracking-widest text-brand-purple">Special</span>
          </span>
        ) : null}

        {past ? (
          <span
            title="Past Conference"
            className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-brand-purpleDeep/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white/90 shadow-md ring-1 ring-white/25 backdrop-blur-md"
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>Past Conference</span>
          </span>
        ) : isPodcast ? (
          <span
            title="Special Podcast Event"
            className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-pink to-brand-violet px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-lg shadow-brand-pink/35 ring-2 ring-white/60 backdrop-blur-md transition-transform duration-300 group-hover:scale-105"
          >
            <SoundWave barClass="bg-white" />
            <span>{event.badgeLabel || 'Podcast'}</span>
          </span>
        ) : isVirtual ? (
          <span
            title="Virtual Conference"
            className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-pink to-brand-violet px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-lg shadow-brand-pink/35 ring-2 ring-white/60 backdrop-blur-md transition-transform duration-300 group-hover:scale-105"
          >
            <VirtualIcon className="animate-pulse" />
            <span>Virtual</span>
          </span>
        ) : null}

        {event.location && (
          <span className="absolute bottom-4 left-4 inline-flex max-w-[calc(100%-2rem)] items-center gap-1.5 truncate rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white ring-1 ring-white/25 backdrop-blur-md">
            <Pin />
            <span className="truncate">{event.location}</span>
          </span>
        )}
      </CardLink>

      <div className="flex flex-1 flex-col p-5 xl:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {event.date && (
            <p className={`inline-flex items-center gap-1.5 text-xs font-semibold ${past ? 'text-ink-muted' : 'text-brand-pink'}`}>
              <Cal />
              {event.date}
            </p>
          )}
          {past ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-black/[0.06] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink-soft ring-1 ring-black/10">
              Completed
            </span>
          ) : isPodcast ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-pink/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-pink ring-1 ring-brand-pink/25">
              <MicIcon width="11" height="11" />
              Podcast
            </span>
          ) : isVirtual ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-pink/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-pink ring-1 ring-brand-pink/20">
              <VirtualIcon width="11" height="11" />
              Virtual
            </span>
          ) : null}
        </div>

        <h3 className={`font-extrabold leading-snug transition-colors duration-300 ${calendlyUrl && !past ? 'line-clamp-2' : ''} ${past ? 'text-ink-soft group-hover:text-brand-purple' : 'text-brand-purple group-hover:text-brand-violet'} ${featured ? 'text-xl' : 'text-[16px] xl:text-[17px]'}`}>
          <CardLink event={event}>{event.displayTitle || event.title}</CardLink>
        </h3>

        <div className="mt-auto flex flex-col gap-2 pt-4">
          {calendlyUrl && !past && (
            <button
              type="button"
              onClick={handleScheduleClick}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-brand-gradient px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glowLg"
            >
              <Cal width="12" height="12" />
              <span>Schedule a Call Now</span>
            </button>
          )}

          <CardLink
            event={event}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-full border px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.12em] transition-all duration-300 ${
              past
                ? 'border-black/10 bg-black/[0.03] text-ink-soft hover:border-brand-purple/30 hover:bg-brand-purple hover:text-white'
                : 'border-brand-purple/20 bg-brand-purple/[0.04] text-brand-purple hover:border-brand-pink hover:bg-brand-pink hover:text-white'
            }`}
          >
            <span>{past ? 'View archive' : 'View details'}</span>
            {isExternalCard ? (
              <ExternalIcon width="12" height="12" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            ) : (
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            )}
          </CardLink>
        </div>
      </div>

      {fallbackModal &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Schedule a call with Dr P Podcast"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-purpleDeep/75 p-4 backdrop-blur-sm"
            onClick={() => setFallbackModal(false)}
          >
            <div
              className="relative h-[85vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close scheduler"
                onClick={() => setFallbackModal(false)}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-brand-purpleDeep/85 text-white transition hover:bg-brand-pink"
              >
                ✕
              </button>
              <iframe
                src={`${calendlyUrl}?embed_domain=${encodeURIComponent(window.location.hostname)}&embed_type=Inline&hide_gdpr_banner=1`}
                title="Schedule a Call — Dr P Podcast"
                className="h-full w-full border-0"
              />
            </div>
          </div>,
          document.body,
        )}
    </article>
  )
}
