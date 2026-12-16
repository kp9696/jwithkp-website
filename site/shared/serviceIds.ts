export const SERVICE_IDS = [
  'call',
  'it-assessment',
  'it-infrastructure-assessment',
  'startup-it-launch-pack',
  'managed-it-retainer',
  'it-infrastructure',
  'cloud',
  'network-design',
  'cybersecurity',
  'virtualization',
  'backup-dr',
  'microsoft-365',
  'managed-it',
  'software-development',
  'website-development',
  'open-source',
  'commercial',
] as const

export type ServiceId = (typeof SERVICE_IDS)[number]

export function isServiceId(value: string): value is ServiceId {
  return (SERVICE_IDS as readonly string[]).includes(value)
}
