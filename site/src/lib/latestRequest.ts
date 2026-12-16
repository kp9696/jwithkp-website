export interface LatestRequest {
  signal: AbortSignal
  isCurrent: () => boolean
}

/** Allows only the most recently started request to update UI state. Beginning a new request aborts the previous one. */
export class LatestRequestGuard {
  private sequence = 0
  private controller: AbortController | null = null

  begin(): LatestRequest {
    this.controller?.abort()
    const controller = new AbortController()
    this.controller = controller
    const token = ++this.sequence
    return {
      signal: controller.signal,
      isCurrent: () => token === this.sequence && !controller.signal.aborted,
    }
  }

  invalidate(): void {
    this.sequence++
    this.controller?.abort()
    this.controller = null
  }
}
