export interface DataLayerEvent {
  event: string
  [key: string]: unknown
}

const CONSENT_KEY = 'jwkp-cookie-consent'
const recentEvents = new Map<string, number>()

export function hasAnalyticsConsent(): boolean {
  try {
    return typeof window !== 'undefined' && window.localStorage.getItem(CONSENT_KEY) === 'granted'
  } catch {
    return false
  }
}

/** Push a non-personal event to the GTM dataLayer only when analytics consent is granted. */
export function pushEvent(payload: DataLayerEvent, dedupeMs = 600): void {
  try {
    if (!hasAnalyticsConsent()) return
    const key = JSON.stringify(payload)
    const now = Date.now()
    const prev = recentEvents.get(key)
    if (prev !== undefined && now - prev < dedupeMs) return
    recentEvents.set(key, now)

    window.dataLayer = window.dataLayer || []
    ;(window.dataLayer as DataLayerEvent[]).push(payload)
  } catch {
    // Swallow — dataLayer push should never throw in normal operation
  }
}

export function trackGenerateLead(source: 'contact_form' | 'it_assessment'): void {
  pushEvent({ event: 'generate_lead', source }, 2000)
}

export function trackContactClick(method: 'whatsapp' | 'phone' | 'email', location: string): void {
  pushEvent({ event: 'contact_click', method, location })
}

export function trackToolInteraction(
  tool: 'it_cost_estimator' | 'roi_calculator' | 'startup_it_checklist',
  action = 'complete',
): void {
  pushEvent({ event: 'tool_interaction', tool, action }, 1500)
}

export function trackCtaClick(location: 'hero' | 'challenges' | 'faq' | 'bottom_cta', label: string): void {
  pushEvent({ event: 'cta_click', location, label })
}
