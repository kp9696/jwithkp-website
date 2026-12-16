export const STALE_PRICING_AFTER_DAYS = 30

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/

export function pricingAgeDays(asOf: string | null | undefined, now: Date): number | null {
  if (!asOf) return null
  const match = ISO_DATE.exec(asOf)
  if (!match) return null

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const asOfUtc = Date.UTC(year, month - 1, day)
  const parsed = new Date(asOfUtc)
  if (parsed.getUTCFullYear() !== year || parsed.getUTCMonth() !== month - 1 || parsed.getUTCDate() !== day) return null
  if (Number.isNaN(now.getTime())) return null

  const nowUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.max(0, Math.floor((nowUtc - asOfUtc) / 86400000))
}

export function pricingAgeWarning(ageDays: number | null): string | null {
  if (ageDays === null || ageDays <= STALE_PRICING_AFTER_DAYS) return null
  return `Prices and exchange rate were last updated ${ageDays} days ago. Verify figures on vendor pages before making purchasing decisions.`
}

export function currentYear(now: Date): number | null {
  return Number.isNaN(now.getTime()) ? null : now.getFullYear()
}
