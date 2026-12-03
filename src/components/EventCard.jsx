import { Link } from 'react-router-dom'
import Img from './Img.jsx'
import { SoundWave, MicIcon, ExternalIcon } from './SpecialPodcastBanner.jsx'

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

/** Splits "20 Jul 2026 - 23 Jul 2026" into a compact day/month badge. */
function dateBadge(date) {
  if (!date) return null
  const m = date.match(/^(\d{1,2})\s+([A-Za-z]{3})/)
  if (!m) return null
  return { day: m[1], mon: m[2].toUpperCase() }
}

export function VirtualIcon(props) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" {...props}>
      <polygon points="23 7 16 12 23 17 23 7" />
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
    </svg>
  )
}

function PodcastEventCard({ event, featured = false }) {
  const href = event.externalUrl || 'https://www.drppodcastseries.com/event'

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${event.title} — opens external event page`}
      className="group relative block h-full rounded-3xl bg-gradient-to-br from-brand-pink via-brand-violet to-brand-purpleLight p-[2px] shadow-[0_20px_50px_-14px_rgba(255,0,122,0.42)] transition-all duration-500 ease-smooth hover:-translate-y-2 hover:shadow-[0_30px_70px_-12px_rgba(255,0,122,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink focus-visible:ring-offset-2"
    >
      <article className="relative flex h-full flex-col overflow-hidden rounded-[22px] bg-gradient-to-b from-[#1e0f42] via-[#170b35] to-[#110727] text-white">
        {/* Subtle ambient studio glow */}
        <span className="pointer-events-none absolute -bottom-16 -right-14 h-48 w-48 rounded-full bg-brand-pink/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
        <span className="pointer-events-none absolute -left-16 top-1/2 h-40 w-40 rounded-full bg-brand-violet/20 blur-3xl" />

        {/* Cover image */}
        <div className="relative overflow-hidden">
          <Img
            src={event.image}
            alt={event.title}
            ratio={featured ? 'aspect-[16/9]' : 'aspect-[16/10]'}
            rounded="rounded-none"
            zoom
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1e0f42] via-[#1e0f42]/30 to-transparent" />

          {/* Featured podcast pill */}
          <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-brand-purpleDeep/80 px-3.5 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-white ring-1 ring-brand-pink/60 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulseRing rounded-full bg-brand-pink" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-pink" />
            </span>
            {event.badgeLabel || 'Featured Podcast'}
          </span>

          {/* Studio mic emblem */}
          <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-pink/80 group-hover:ring-brand-pink">
            <MicIcon />
          </span>
        </div>

        {/* Simple, focused body */}
        <div className="relative flex flex-1 flex-col p-7">
          <p className="mb-2.5 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.22em] text-brand-pink">
            <span className="inline-flex items-end gap-[2px]" aria-hidden="true">
              <span className="h-2 w-[2px] rounded-full bg-brand-pink" />
              <span className="h-3.5 w-[2px] rounded-full bg-brand-pink" />
              <span className="h-2.5 w-[2px] rounded-full bg-brand-pink" />
            </span>
            Special Podcast Series
          </p>

          <h3 className={`font-extrabold leading-snug text-white transition-colors duration-300 group-hover:text-pink-200 ${featured ? 'text-2xl' : 'text-xl'}`}>
            {event.title}
          </h3>

          {event.subtitle && (
            <p className="mt-2.5 text-sm leading-relaxed text-white/75">
              {event.subtitle}
            </p>
          )}

          <div className="mt-auto pt-6">
            <span className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-pink to-brand-violet px-5 py-3 text-[12px] font-extrabold uppercase tracking-[0.14em] text-white shadow-glow transition-all duration-300 group-hover:brightness-110">
              {event.ctaLabel || 'Explore Podcast Event'}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </span>
          </div>
        </div>
      </article>
    </a>
  )
}

export default function EventCard({ event, featured = false }) {
  if (event?.isPodcast) {
    return <PodcastEventCard event={event} featured={featured} />
  }

  const badge = dateBadge(event.date)
  const isSpecial = Boolean(event.isSpecial || event.eventType === 'podcast')
  const isPodcast = event.eventType === 'podcast' || Boolean(event.podcast)
  const isVirtual = Boolean(event.isVirtual || event.virtual)

  return (
    <article className="card group flex h-full flex-col">
      <Link to={`/events/${event.slug}`} className="relative block">
        <Img
          src={event.image}
          alt={event.title}
          ratio={featured ? 'aspect-[16/9]' : 'aspect-[16/10]'}
          rounded="rounded-none"
          zoom
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-purpleDeep/85 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

        {badge ? (
          <span className="absolute left-5 top-5 flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-white/95 shadow-lg backdrop-blur">
            <span className="text-xl font-black leading-none text-brand-purple">{badge.day}</span>
            <span className="mt-0.5 text-[10px] font-bold tracking-widest text-brand-pink">{badge.mon}</span>
          </span>
        ) : isSpecial ? (
          <span className="absolute left-5 top-5 flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-white/95 text-brand-purple shadow-lg backdrop-blur">
            <MicIcon width="20" height="20" className="text-brand-pink" />
            <span className="mt-1 text-[9px] font-black uppercase tracking-widest text-brand-purple">Special</span>
          </span>
        ) : null}

        {isPodcast ? (
          <span
            title="Special Podcast Event"
            className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-pink to-brand-violet px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wider text-white shadow-lg shadow-brand-pink/35 ring-2 ring-white/60 backdrop-blur-md transition-transform duration-300 group-hover:scale-105"
          >
            <SoundWave barClass="bg-white" />
            <span>Podcast</span>
          </span>
        ) : isVirtual ? (
          <span
            title="Virtual Conference"
            className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-pink to-brand-violet px-3 py-1.5 text-[11px] font-black uppercase tracking-wider text-white shadow-lg shadow-brand-pink/35 ring-2 ring-white/60 backdrop-blur-md transition-transform duration-300 group-hover:scale-105"
          >
            <VirtualIcon className="animate-pulse" />
            <span>Virtual</span>
          </span>
        ) : null}

        {event.location && (
          <span className="absolute bottom-5 left-5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-white ring-1 ring-white/25 backdrop-blur-md">
            <Pin />
            {event.location}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-7">
        <div className="mb-3.5 flex flex-wrap items-center gap-2.5">
          {event.date && (
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-brand-pink">
              <Cal />
              {event.date}
            </p>
          )}
          {isPodcast ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-pink/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-pink ring-1 ring-brand-pink/25">
              <MicIcon width="12" height="12" />
              Special Event
            </span>
          ) : isVirtual ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-pink/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-pink ring-1 ring-brand-pink/20">
              <VirtualIcon width="12" height="12" />
              Virtual Summit
            </span>
          ) : null}
        </div>

        <h3 className={`font-extrabold leading-snug text-brand-purple transition-colors duration-300 group-hover:text-brand-violet ${featured ? 'text-2xl' : 'text-lg'}`}>
          <Link to={`/events/${event.slug}`}>{event.title}</Link>
        </h3>

        {isSpecial && event.summary && (
          <p className="mt-3 line-clamp-2 text-[13.5px] leading-relaxed text-ink-soft">
            {event.summary}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-4 pt-7">
          <Link
            to={`/events/${event.slug}`}
            className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-brand-purple transition-colors hover:text-brand-pink"
          >
            View details
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
          </Link>

          {event.externalUrl && (
            <a
              href={event.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[12px] font-bold text-brand-pink transition-colors hover:text-brand-violet"
            >
              <span>{event.externalLabel || 'Website'}</span>
              <ExternalIcon width="12" height="12" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
