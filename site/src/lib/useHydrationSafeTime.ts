import { useEffect, useState } from 'react'
import { currentYear, pricingAgeDays } from './pricingFreshness.ts'

export function useClientPricingAge(asOf: string): number | null {
  const [ageDays, setAgeDays] = useState<number | null>(null)

  useEffect(() => {
    setAgeDays(pricingAgeDays(asOf, new Date()))
  }, [asOf])

  return ageDays
}

export function useClientYear(): number | null {
  const [year, setYear] = useState<number | null>(null)

  useEffect(() => {
    setYear(currentYear(new Date()))
  }, [])

  return year
}
