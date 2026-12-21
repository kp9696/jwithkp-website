export interface GuideCard { title: string; text: string; to: string; cta: string; to2?: string; cta2?: string }
export interface GuideGroup { title: string; intro: string; cards: GuideCard[] }

export const guideGroups: GuideGroup[] = [
  { title: 'Start here: tools you can use today', intro: 'Three free tools to get a first picture before you talk to anyone. Each one is a planning aid, not a quote.', cards: [
    { title: 'Checklist: startup IT basics', text: 'Thirty plain-language items for founders: owning your accounts, email sign-in, devices, backups and everyday security. Tick them off as you go.', to: '/startup-it-checklist', cta: 'Open the checklist', to2: '/services/managed-it', cta2: 'Managed IT services' },
    { title: 'Tool: IT cost estimator', text: 'A first idea of what your IT could cost, with enterprise and open-source options side by side.', to: '/it-cost-estimator', cta: 'Open the estimator', to2: '/services/it-infrastructure', cta2: 'IT infrastructure' },
    { title: 'Tool: IT cost and ROI calculator', text: 'Compare what you pay for licenses today with what could change, in rupees.', to: '/roi-calculator', cta: 'Open the calculator', to2: '/solutions/open-source', cta2: 'Open-source solutions' },
  ] },
  { title: 'Infrastructure and cost', intro: 'Decisions about servers, virtualization, monitoring and licensing, where open source can lower recurring cost when it is set up and looked after properly.', cards: [
    { title: 'Guide: Open-source stack for early stage startups', text: 'A low-licensing architecture using Linux, Proxmox, PostgreSQL and Wazuh, with options for scaling later.', to: '/blog-open-source-startup-cost-savings', cta: 'Read guide', to2: '/solutions/open-source', cta2: 'Open-source solutions' },
    { title: 'Guide: VMware to Proxmox migration planning', text: 'A phased migration approach that reduces downtime risk, validates backups and plans rollback before cutover.', to: '/blog-proxmox-vmware-alternative', cta: 'Read guide', to2: '/services/it-infrastructure', cta2: 'Migration support' },
    { title: 'Guide: Network traffic monitoring with ntopng', text: 'How to see what is using your bandwidth, spot unusual activity and improve visibility across your network.', to: '/blog-ntopng-network-monitoring', cta: 'Read guide', to2: '/services/network-design', cta2: 'Network design' },
  ] },
  { title: 'Security', intro: 'Practical security for small teams: what to do first, and how to get visibility without an enterprise budget.', cards: [
    { title: 'Guide: 10 cybersecurity best practices for 2026', text: 'Multi-factor sign-in, endpoint security, ransomware protection, network security and monitoring, in plain language.', to: '/blog-cybersecurity-best-practices-2026', cta: 'Read guide', to2: '/services/cybersecurity', cta2: 'Cybersecurity services' },
    { title: 'Guide: Affordable security monitoring with Wazuh', text: 'Define alert ownership, tune rules and set dashboard priorities so a SIEM stays useful instead of noisy.', to: '/blog-wazuh-security-smb', cta: 'Read guide', to2: '/services/cybersecurity', cta2: 'Security services' },
    { title: 'Deploy a FortiGate firewall for an SMB', text: 'FortiOS 8.0 deployment for up to 200 users: model sizing, VLANs, firewall policy, IPsec, SD-WAN, HA and operations.', to: '/blog-deploy-fortigate-firewall-smb-200-users', cta: 'Read guide', to2: '/services/network-design', cta2: 'Network design' },
  ] },
  { title: 'Collaboration and HR software', intro: 'Choosing how your team shares files and manages people, with the trade-offs laid out.', cards: [
    { title: 'Guide: Nextcloud vs Microsoft 365', text: 'Compare recurring cloud licenses with self-hosted collaboration across cost, control, maintenance and support.', to: '/blog-nextcloud-vs-microsoft365', cta: 'Read guide', to2: '/roi-calculator', cta2: 'Estimate savings' },
    { title: 'Guide: Top 15 HRMS features every company needs', text: 'The payroll, attendance, leave and compliance features worth checking in any HRMS.', to: '/blog-top-15-hrms-features', cta: 'Read guide', to2: '/blog-jwithkp-hrms-pricing', cta2: 'HRMS pricing' },
  ] },
  { title: 'Step-by-step installation guides', intro: 'Practical deployment and hardening walkthroughs for self-hosted infrastructure, backup and security monitoring.', cards: [
    { title: 'Install and configure Proxmox VE on bare metal', text: 'Bare-metal Proxmox VE 9.3 setup, vmbr0 Linux bridges, LVM-thin/ZFS storage, VM templates, PBS backups and 3-node HA.', to: '/blog-install-proxmox-ve-bare-metal-server', cta: 'Read guide', to2: '/services/it-infrastructure', cta2: 'Virtualization services' },
    { title: 'Install and configure Proxmox Backup Server', text: 'PBS 4.2 on Debian 13 (Trixie), dedicated datastores, Proxmox VE integration, encryption, verify/prune/GC and remote sync.', to: '/blog-install-configure-proxmox-backup-server', cta: 'Read guide', to2: '/services/it-infrastructure', cta2: 'Backup & DR' },
    { title: 'Install and configure Wazuh SIEM on Ubuntu 24.04', text: 'All-in-one Wazuh 4.14 setup on Ubuntu 24.04 LTS, Linux & Windows agents, FIM, SCA, vulnerability detection and hardening.', to: '/blog-install-configure-wazuh-siem-ubuntu-server', cta: 'Read guide', to2: '/services/cybersecurity', cta2: 'Cybersecurity services' },
    { title: 'Install and configure Nextcloud on Ubuntu Server', text: 'Step-by-step Nextcloud 35.0.3 deployment on Ubuntu 24.04 LTS with Apache, PHP, MariaDB, Redis caching and HTTPS.', to: '/blog-install-configure-nextcloud-ubuntu', cta: 'Read guide', to2: '/solutions/open-source', cta2: 'Open-source solutions' },
    { title: 'Install and configure Zabbix on Ubuntu Server 24.04', text: 'Zabbix 8.0 LTS setup on Ubuntu 24.04 with MariaDB, Apache, Linux & Windows Agent, triggers, dashboards and hardening.', to: '/blog-install-configure-zabbix-ubuntu-server', cta: 'Read guide', to2: '/services/managed-it', cta2: 'Managed IT' },
  ] },
  { title: 'Microsoft 365 and Azure', intro: 'Planning, licensing, DNS configuration and hybrid networking for Microsoft cloud environments.', cards: [
    { title: 'How to set up Microsoft 365 in your organization', text: 'Step-by-step setup for domain verification, MX/SPF/DKIM/DMARC DNS records, Exchange Online, Teams, OneDrive and MFA.', to: '/blog-how-to-setup-microsoft-365-in-your-organization', cta: 'Read guide', to2: '/solutions/commercial', cta2: 'Commercial solutions' },
    { title: 'Microsoft 365 vs Google Workspace', text: 'Compare Outlook vs Gmail, Docs, Teams, Drive, security, licensing tiers and migration trade-offs for small businesses.', to: '/blog-microsoft-365-vs-google-workspace', cta: 'Read guide', to2: '/it-cost-estimator', cta2: 'Estimate IT cost' },
    { title: 'Microsoft 365 for Indian businesses', text: 'Compare Business Basic, Standard and Premium in INR, GST billing, tenant setup and Gmail migration.', to: '/blog-microsoft-365-india', cta: 'Read guide', to2: '/services/it-infrastructure', cta2: 'Microsoft 365 setup support' },
    { title: 'Azure network connection for Windows 365', text: 'Configure an Azure Network Connection (ANC) in Microsoft Intune — prerequisites, VNet/subnet setup, Hybrid Join and health checks.', to: '/blog-create-azure-network-connection-windows-365', cta: 'Read guide', to2: '/solutions/commercial', cta2: 'Azure solutions' },
  ] },
]

export const situations = [
  { q: 'Just starting a company?', a: [['Startup IT Checklist', '/startup-it-checklist'], ['open-source startup guide', '/blog-open-source-startup-cost-savings']] },
  { q: 'Paying too much for licenses?', a: [['ROI calculator', '/roi-calculator'], ['moving from VMware to Proxmox', '/blog-proxmox-vmware-alternative'], ['Nextcloud versus Microsoft 365', '/blog-nextcloud-vs-microsoft365']] },
  { q: 'Worried about security?', a: [['2026 best-practices guide', '/blog-cybersecurity-best-practices-2026'], ['Wazuh monitoring', '/blog-wazuh-security-smb']] },
  { q: 'Network feels slow or opaque?', a: [['ntopng traffic monitoring', '/blog-ntopng-network-monitoring'], ['network design', '/services/network-design']] },
  { q: 'Choosing HR software?', a: [['the features that matter', '/blog-top-15-hrms-features'], ['HRMS plans and costs', '/blog-jwithkp-hrms-pricing']] },
] as const

export const guidesFaq = [
  { q: 'Are the guides free?', a: 'Yes. The guides, the checklist and the calculators are free to read and use, and they do not require you to sign up.' },
  { q: 'Are the cost figures quotes?', a: 'No. The estimator and calculator give planning baselines based on public list prices and your inputs. Actual costs depend on your environment, and we agree scope and price in writing before any work starts.' },
  { q: 'Can you help me apply a guide to my business?', a: 'Yes. Book a free 30-minute call and we will map the guide to your team, tools and budget, and tell you honestly what to do first.' },
]
