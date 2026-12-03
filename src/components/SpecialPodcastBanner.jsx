export function SoundWave({ barClass = 'bg-brand-pink', className = '' }) {
  return (
    <span className={`inline-flex items-end gap-[2px] ${className}`} aria-hidden="true">
      <span className={`h-2 w-[2px] rounded-full ${barClass}`} />
      <span className={`h-3.5 w-[2px] rounded-full ${barClass}`} />
      <span className={`h-2.5 w-[2px] rounded-full ${barClass}`} />
      <span className={`h-3 w-[2px] rounded-full ${barClass}`} />
    </span>
  )
}

export function MicIcon({ className = '', ...props }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="22" />
    </svg>
  )
}

export function ExternalIcon({ className = '', ...props }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  )
}

export default function SpecialPodcastBanner() {
  return null
}
