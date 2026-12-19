/**
 * Centralized Christmas Theme Configuration & Schedule Evaluator.
 *
 * Toggle CHRISTMAS_THEME_ENABLED to false to disable the theme immediately,
 * OR update /public/christmas-theme.json on the live server to enable/disable
 * or change start/end dates at runtime WITHOUT rebuilding the application.
 */

export const CHRISTMAS_THEME_ENABLED = true
export const CHRISTMAS_THEME_START = '2026-12-01T00:00:00'
export const CHRISTMAS_THEME_END = '2027-01-05T23:59:59'
export const CHRISTMAS_THEME_TIMEZONE = 'Asia/Kolkata'

export const DEFAULT_CHRISTMAS_CONFIG = {
  enabled: CHRISTMAS_THEME_ENABLED,
  start: CHRISTMAS_THEME_START,
  end: CHRISTMAS_THEME_END,
  timezone: CHRISTMAS_THEME_TIMEZONE,
}

/**
 * Formats a Date into a comparable "YYYY-MM-DDTHH:mm:ss" wall-clock string
 * inside the configured IANA timezone so schedule comparisons are timezone-accurate.
 */
function wallClockInZone(date, timeZone) {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).formatToParts(date)

    const map = {}
    for (const p of parts) {
      if (p.type !== 'literal') map[p.type] = p.value
    }
    const hour = map.hour === '24' ? '00' : map.hour
    return `${map.year}-${map.month}-${map.day}T${hour}:${map.minute}:${map.second}`
  } catch {
    // Fallback to local ISO-like wall clock if timezone is invalid
    const pad = (n) => String(n).padStart(2, '0')
    return (
      `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
      `T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
    )
  }
}

/** Normalizes "YYYY-MM-DD" or "YYYY-MM-DDTHH:mm:ss" into "YYYY-MM-DDTHH:mm:ss". */
function normalizeBoundary(value, isEnd = false) {
  if (!value || typeof value !== 'string') return null
  const trimmed = value.trim()
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return `${trimmed}T${isEnd ? '23:59:59' : '00:00:00'}`
  }
  const match = trimmed.match(/^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2})(?::(\d{2}))?/)
  if (!match) return null
  return `${match[1]}T${match[2]}:${match[3] || (isEnd ? '59' : '00')}`
}

/**
 * Evaluates whether `now` falls within [start, end] in `timezone`.
 */
export function isWithinChristmasWindow(config = DEFAULT_CHRISTMAS_CONFIG, now = new Date()) {
  const start = normalizeBoundary(config.start, false)
  const end = normalizeBoundary(config.end, true)
  const current = wallClockInZone(now, config.timezone || CHRISTMAS_THEME_TIMEZONE)

  if (start && current < start) return false
  if (end && current > end) return false
  return true
}

/**
 * Optional URL query override for instant QA/preview:
 *   ?christmas=off     -> force disable (verify original design)
 *   ?christmas=on      -> force enable preview
 *   ?christmas=preview -> force enable preview
 */
export function getPreviewOverride() {
  if (typeof window === 'undefined') return null
  try {
    const params = new URLSearchParams(window.location.search)
    const flag = (params.get('christmas') || '').toLowerCase()
    if (flag === 'off' || flag === 'false' || flag === '0') return false
    if (flag === 'on' || flag === 'true' || flag === '1' || flag === 'preview') return true
  } catch {
    // ignore malformed query strings
  }
  return null
}

/**
 * Determines final active boolean for the Christmas theme.
 */
export function evaluateChristmasActive(config = DEFAULT_CHRISTMAS_CONFIG, now = new Date()) {
  const override = getPreviewOverride()
  if (override !== null) return override
  if (!config?.enabled) return false
  return isWithinChristmasWindow(config, now)
}

/**
 * Fetches /christmas-theme.json at runtime (no-store) so administrators can
 * enable, disable, or change dates in production without rebuilding.
 */
export async function fetchRuntimeChristmasConfig() {
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return DEFAULT_CHRISTMAS_CONFIG
  }
  try {
    const res = await fetch('/christmas-theme.json', { cache: 'no-store' })
    if (!res.ok) return DEFAULT_CHRISTMAS_CONFIG
    const json = await res.json()
    return {
      enabled: typeof json.enabled === 'boolean' ? json.enabled : DEFAULT_CHRISTMAS_CONFIG.enabled,
      start: typeof json.start === 'string' ? json.start : DEFAULT_CHRISTMAS_CONFIG.start,
      end: typeof json.end === 'string' ? json.end : DEFAULT_CHRISTMAS_CONFIG.end,
      timezone: typeof json.timezone === 'string' ? json.timezone : DEFAULT_CHRISTMAS_CONFIG.timezone,
    }
  } catch {
    return DEFAULT_CHRISTMAS_CONFIG
  }
}
