export interface ConsultancyPackage {
  id: 'it-infrastructure-assessment' | 'startup-it-launch-pack' | 'managed-it-retainer'
  name: string
  type: string
  headline: string
  duration: string
  pricingNote: string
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
    headline: 'Understand your IT risks before they become business problems.',
    duration: '3–5 working days, subject to environment complexity and customer access.',
    pricingNote: 'Request a Custom Quote',
    ctaLabel: 'Request Assessment',
    icon: 'Search',
    included: [
      'Server, network, firewall and endpoint security review',
      'Microsoft 365 / Google Workspace security and access-control audit',
      'Backup and disaster recovery readiness review',
      'Baseline vulnerability, configuration and IT asset checks',
    ],
    deliverables: [
      'IT Infrastructure Assessment Report and security risk findings',
      'Priority-ranked recommendations (Critical, High, Medium, Low)',
      'Infrastructure improvement roadmap and implementation estimate',
    ],
    excluded: [
      'Hands-on remediation or hardware/firewall procurement',
      'Penetration testing or 24×7 security monitoring',
      'Third-party software licences',
    ],
    pricingBasis: 'Based on infrastructure size, employee count, number of servers, network complexity and assessment scope. Hardware, licences and third-party costs are separate.',
  },
  {
    id: 'startup-it-launch-pack',
    name: 'Startup IT Launch Pack',
    type: 'One-time setup',
    headline: 'Get your business IT ready from day one.',
    duration: '5–10 working days, subject to employee count, licensing and migration requirements.',
    pricingNote: 'Request a Custom Quote',
    ctaLabel: 'Discuss Startup Setup',
    icon: 'Zap',
    included: [
      'Microsoft 365 or Google Workspace business email, user accounts and shared folders',
      'Baseline MFA, access policies and endpoint security configuration',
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
    pricingBasis: 'Based on employee count, device count, email migration requirements and configuration complexity. Hardware, licences and third-party costs are separate.',
  },
  {
    id: 'managed-it-retainer',
    name: 'Managed IT Retainer',
    type: 'Recurring monthly service',
    headline: 'Your outsourced IT administration partner.',
    duration: 'Monthly contract with an agreed initial term specified in your written proposal.',
    pricingNote: 'Pricing based on requirements',
    ctaLabel: 'Discuss Managed IT',
    icon: 'Headset',
    included: [
      'Remote IT support Monday to Saturday, 10 AM to 7 PM, and user onboarding/offboarding',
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
      '24×7 SOC monitoring or uncontracted emergency after-hours support',
      'Unlimited on-site visits or major infrastructure projects',
      'Hardware, software purchases and third-party licence fees',
    ],
    pricingBasis: 'Based on users, devices, locations, infrastructure complexity, support hours and agreed service scope. Hardware, licences and third-party costs are separate.',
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
  { title: '1. Discovery Call', description: 'Discuss your team size, current systems and business priorities with an engineer.' },
  { title: '2. Written Scope', description: 'Receive a clear written scope detailing inclusions, exclusions, timeline and pricing.' },
  { title: '3. Phased Execution', description: 'Deliver the assessment, setup or onboarding in structured stages with validation.' },
  { title: '4. Handover & Reporting', description: 'Receive documentation, checklists or monthly operations reports, as aligned with the agreed scope.' },
]

export const packageFaq = [
  {
    q: 'Are Microsoft 365, Google Workspace or hardware licences included in the package fee?',
    a: 'No. Third-party software licences, cloud consumption and hardware purchases are billed separately or procured directly by your organization.',
  },
  {
    q: 'How is pricing determined for each package?',
    a: 'Pricing depends on employee count, server and device count, network complexity, migration volume and agreed support hours. We confirm the exact fee in writing before work starts.',
  },
  {
    q: 'Can we start with an Assessment before committing to a Managed IT Retainer?',
    a: 'Yes. Many teams start with the IT Infrastructure & Security Assessment to map risks and priorities, then decide whether to handle remediation internally or move to a retainer.',
  },
  {
    q: 'Does Managed IT Retainer include 24×7 SOC monitoring?',
    a: 'No. Managed IT Retainer covers remote IT administration and monitoring Monday to Saturday, 10 AM to 7 PM. Emergency after-hours support is only included if separately contracted.',
  },
]
