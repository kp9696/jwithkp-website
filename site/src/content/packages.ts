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
      'Server and infrastructure assessment',
      'Network and firewall configuration review',
      'Endpoint security review',
      'Microsoft 365 / Google Workspace security review',
      'Backup and disaster recovery review',
      'Basic vulnerability and configuration checks',
      'IT asset and access-control review',
    ],
    deliverables: [
      'IT Infrastructure Assessment Report',
      'Security Risk Findings',
      'Priority-wise recommendations: Critical, High, Medium and Low',
      'Infrastructure improvement roadmap',
      'Estimated implementation requirements',
    ],
    excluded: [
      'Actual infrastructure remediation',
      'Firewall replacement or hardware procurement',
      'Penetration testing',
      '24×7 security monitoring',
      'Third-party licence costs',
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
      'Business email setup',
      'Microsoft 365 or Google Workspace configuration',
      'User account creation',
      'Basic MFA and access policies',
      'Laptop and desktop configuration guidance',
      'Basic endpoint security setup',
      'Shared folders and permissions',
      'Initial backup recommendations',
      'Basic IT documentation',
    ],
    deliverables: [
      'Configured business email environment',
      'User and account setup checklist',
      'Basic IT security configuration',
      'Device onboarding checklist',
      'IT setup documentation',
      'Handover session',
    ],
    excluded: [
      'Hardware and laptop purchase',
      'Microsoft or Google subscription fees',
      'Advanced networking infrastructure',
      'Custom application development',
      'Continuous IT support after handover',
      'Data migration beyond the agreed scope',
    ],
    pricingBasis: 'Based on employee count, device count, email migration requirements and configuration complexity. Hardware, licences and third-party costs are separate.',
  },
  {
    id: 'managed-it-retainer',
    name: 'Managed IT Retainer',
    type: 'Recurring monthly service',
    headline: 'Your outsourced IT administration partner.',
    duration: 'Monthly contract with an agreed initial term.',
    pricingNote: 'Pricing based on requirements',
    ctaLabel: 'Discuss Managed IT',
    icon: 'Headset',
    included: [
      'Remote IT support during agreed business hours',
      'Server and network health monitoring',
      'User onboarding and offboarding',
      'Endpoint and patch-management coordination',
      'Microsoft 365 administration',
      'Firewall and VPN administration within agreed scope',
      'Backup monitoring and reporting',
      'Monthly IT status report',
      'IT asset register maintenance',
    ],
    deliverables: [
      'Monthly IT operations report',
      'Incident and support activity summary',
      'Asset and user changes report',
      'Backup status report',
      'Open issues and recommendations',
      'Periodic IT improvement plan',
    ],
    excluded: [
      '24×7 SOC monitoring',
      'Unlimited on-site visits',
      'Major infrastructure projects',
      'Hardware and software purchases',
      'Third-party licence fees',
      'Emergency after-hours support unless separately contracted',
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
  { title: '4. Handover & Reporting', description: 'Receive full documentation, checklists or ongoing monthly operations reports.' },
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
    a: 'No. Managed IT Retainer covers remote IT administration and monitoring during agreed business hours. Emergency after-hours support is only included if separately contracted.',
  },
]
