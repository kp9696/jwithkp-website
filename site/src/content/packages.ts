import { CTA_LABELS } from './conventions.ts'

export interface ConsultancyPackage {
  id: 'it-infrastructure-assessment' | 'startup-it-launch-pack' | 'managed-it-retainer'
  name: string
  type: string
  headline: string
  duration: string
  ctaLabel: string
  icon: string
  included: string[]
  deliverables: string[]
  excluded: string[]
  pricingBasis: string
}

// Draft pricing ranges (kept internal until business-owner approval; not published while false):
// - it-infrastructure-assessment: ₹15,000–₹25,000
// - startup-it-launch-pack: ₹25,000–₹50,000
// - managed-it-retainer: ₹20,000–₹40,000 per month
export const showPublishedPricing = false

export const consultancyPackages: ConsultancyPackage[] = [
  {
    id: 'it-infrastructure-assessment',
    name: 'IT Infrastructure & Security Assessment',
    type: 'One-time service',
    headline: 'Best for spotting IT risks before they cause problems.',
    duration: '3–5 working days, depending on environment complexity and access.',
    ctaLabel: CTA_LABELS.discoveryCall,
    icon: 'Search',
    included: [
      'Server, network, firewall and endpoint security review',
      'Microsoft 365 or Google Workspace security and access audit',
      'Backup and disaster recovery readiness review',
      'Baseline vulnerability, configuration and IT asset checks',
    ],
    deliverables: [
      'IT Infrastructure Assessment Report with security risk findings',
      'Priority-ranked recommendations (Critical, High, Medium, Low)',
      'Infrastructure improvement roadmap and implementation estimate',
    ],
    excluded: [
      'Hands-on remediation or hardware/firewall procurement',
      'Penetration testing or 24x7 security monitoring',
      'Third-party software licenses',
    ],
    pricingBasis: 'Based on infrastructure size, employees, servers, network complexity and scope. Hardware, licenses and third-party costs are separate.',
  },
  {
    id: 'startup-it-launch-pack',
    name: 'Startup IT Launch Pack',
    type: 'One-time setup',
    headline: 'Best for new businesses setting up IT.',
    duration: '5–10 working days, depending on employee count, licensing and migration needs.',
    ctaLabel: CTA_LABELS.discoveryCall,
    icon: 'Zap',
    included: [
      'Microsoft 365 or Google Workspace business email, user accounts and shared folders',
      'Baseline multi-factor sign-in, access policies and endpoint security',
      'Laptop and desktop onboarding guidance',
      'Initial backup recommendations and baseline IT documentation',
    ],
    deliverables: [
      'Configured business email environment with baseline security',
      'User account and device onboarding checklists',
      'IT setup documentation and handover session',
    ],
    excluded: [
      'Hardware purchases and Microsoft/Google subscription fees',
      'Advanced networking, custom development or out-of-scope data migration',
      'Ongoing post-handover IT support',
    ],
    pricingBasis: 'Based on employees, devices, email migration needs and setup complexity. Hardware, licenses and third-party costs are separate.',
  },
  {
    id: 'managed-it-retainer',
    name: 'Managed IT Retainer',
    type: 'Recurring monthly service',
    headline: 'Best for teams outsourcing IT administration.',
    duration: 'Monthly contract with an initial term agreed in your written proposal.',
    ctaLabel: CTA_LABELS.discoveryCall,
    icon: 'Headset',
    included: [
      'Remote business-hours support (Monday to Saturday, 10 AM to 7 PM IST) and user onboarding/offboarding',
      'Server, network, firewall, VPN and Microsoft 365 administration',
      'Endpoint, patch-management and backup monitoring',
      'Monthly IT operations report and IT asset register maintenance',
    ],
    deliverables: [
      'Monthly IT operations, incident and backup status report',
      'Asset and user-change summary',
      'Open issues log and periodic improvement plan',
    ],
    excluded: [
      'Around-the-clock SOC monitoring or uncontracted emergency after-hours support',
      'Unlimited on-site visits or major infrastructure projects',
      'Hardware, software purchases and third-party license fees',
    ],
    pricingBasis: 'Based on users, devices, locations, infrastructure complexity, support hours and agreed scope. Hardware, licenses and third-party costs are separate.',
  },
]

export const packageComparison = [
  { feature: 'Payment', assessment: 'One-time', startup: 'One-time', managed: 'Monthly' },
  { feature: 'IT audit', assessment: 'Yes', startup: 'Basic', managed: 'Initial onboarding' },
  { feature: 'IT setup', assessment: 'Recommendations', startup: 'Yes', managed: 'Existing environment' },
  { feature: 'Security review', assessment: 'Yes', startup: 'Basic', managed: 'Ongoing administration' },
  { feature: 'Documentation', assessment: 'Yes', startup: 'Yes', managed: 'Monthly updates' },
  { feature: 'Support', assessment: 'No', startup: 'Handover', managed: 'Agreed support' },
  { feature: 'Duration', assessment: '3–5 days', startup: '5–10 days', managed: 'Recurring' },
]

export const packageProcess = [
  { title: '1. Discovery call', description: 'Tell an engineer your team size, current systems and business priorities.' },
  { title: '2. Written scope', description: 'You get a written scope with inclusions, exclusions, timeline and pricing.' },
  { title: '3. Phased execution', description: 'We deliver the assessment, setup or onboarding in stages and check each.' },
  { title: '4. Handover and reporting', description: 'You get documentation, checklists or monthly operations reports, as set out in the written scope.' },
]

export const packageFaq = [
  {
    q: 'How is pricing set, and what costs extra?',
    a: 'Price depends on employees, servers, devices, network complexity, migration volume and support hours. We confirm the exact fee in writing before work starts. Hardware, licenses and cloud costs are separate.',
  },
  {
    q: 'Can we start with an assessment before a Managed IT Retainer?',
    a: 'Yes. Many teams start with the IT Infrastructure & Security Assessment to map risks and priorities. Then you decide whether to fix issues yourselves or move to a retainer.',
  },
  {
    q: 'Does the Managed IT Retainer include security operations center (SOC) monitoring?',
    a: 'No. It covers remote IT administration and monitoring, Monday to Saturday, 10 AM to 7 PM IST. Emergency after-hours support is included only if you contract it separately.',
  },
  {
    q: 'Is there a contract term for the Managed IT Retainer?',
    a: 'It is a monthly contract with an initial term agreed in your written proposal.',
  },
  {
    q: 'Does the Startup IT Launch Pack include ongoing support?',
    a: 'No. It ends with a handover session. Ongoing IT support after handover is not included.',
  },
]
