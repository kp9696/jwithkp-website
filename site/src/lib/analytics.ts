export interface DataLayerEvent {
  event: string
  [key: string]: unknown
}

/** Push a non-personal event to the GTM dataLayer. Never call with names, emails, phone numbers, messages or reference numbers. */
export function pushEvent(payload: DataLayerEvent): void {
  try {
    window.dataLayer = window.dataLayer || []
    ;(window.dataLayer as DataLayerEvent[]).push(payload)
  } catch {
    // Swallow — dataLayer push should never throw in normal operation
  }
}
