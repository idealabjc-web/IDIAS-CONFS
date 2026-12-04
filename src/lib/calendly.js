const WIDGET_CSS = 'https://assets.calendly.com/assets/external/widget.css'
const WIDGET_JS = 'https://assets.calendly.com/assets/external/widget.js'

let scriptPromise = null

function ensureCalendlyLoaded() {
  if (typeof window === 'undefined') return Promise.resolve(false)
  if (window.Calendly?.initPopupWidget) return Promise.resolve(true)
  if (scriptPromise) return scriptPromise

  scriptPromise = new Promise((resolve) => {
    if (!document.querySelector(`link[href="${WIDGET_CSS}"]`)) {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = WIDGET_CSS
      document.head.appendChild(link)
    }

    const existing = document.querySelector(`script[src="${WIDGET_JS}"]`)
    if (existing) {
      const check = () => resolve(Boolean(window.Calendly?.initPopupWidget))
      existing.addEventListener('load', check, { once: true })
      existing.addEventListener('error', () => resolve(false), { once: true })
      setTimeout(check, 2500)
      return
    }

    const script = document.createElement('script')
    script.src = WIDGET_JS
    script.async = true
    script.onload = () => resolve(Boolean(window.Calendly?.initPopupWidget))
    script.onerror = () => resolve(false)
    document.head.appendChild(script)
  })

  return scriptPromise
}

/**
 * Opens Calendly's interactive booking widget directly on the page.
 * Returns true if the official popup widget opened, false otherwise.
 */
export async function openCalendlyWidget(url) {
  if (!url) return false
  const ready = await ensureCalendlyLoaded()
  if (ready && window.Calendly?.initPopupWidget) {
    window.Calendly.initPopupWidget({ url })
    return true
  }
  return false
}
