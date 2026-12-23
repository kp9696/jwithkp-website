export interface HomeItem {
  icon: string
  title: string
  text: string
  to?: string
  featured?: boolean
}

export const homeServices: (HomeItem & { to: string })[] = [
  { icon: 'Server', title: 'IT infrastructure', text: 'Stable, documented servers and directory services. Tools: Windows Server, Linux, Active Directory, DNS and DHCP.', to: '/services/it-infrastructure', featured: true },
  { icon: 'Mail', title: 'Microsoft 365 & cloud', text: 'Secure tenant, MFA, Intune and business email. Tools: Microsoft 365, Azure, Google Workspace.', to: '/solutions/commercial', featured: true },
  { icon: 'Cloud', title: 'Cloud & virtualization', text: 'Planned, documented moves to the cloud or Proxmox. Tools: Azure, AWS, Proxmox.', to: '/services/it-infrastructure' },
  { icon: 'Network', title: 'Network & firewall', text: 'VLANs, VPN and failover that keep your offices connected safely. Tools: pfSense, Fortinet.', to: '/services/network-design', featured: true },
  { icon: 'ShieldCheck', title: 'Cybersecurity', text: 'Hardening, endpoint protection and monitoring, so you see what happens on your network. Tools: Wazuh SIEM.', to: '/services/cybersecurity', featured: true },
  { icon: 'HardDrive', title: 'Backup & disaster recovery', text: '3-2-1 backups with tested restores, so you know recovery works. Tools: Proxmox Backup Server, Veeam.', to: '/services/it-infrastructure' },
  { icon: 'AppWindow', title: 'Software development', text: 'Custom web apps, ERP, CRM, HRMS and SaaS platforms built around your workflows.', to: '/services/software-development', featured: true },
  { icon: 'Headset', title: 'Managed IT & monitoring', text: 'Business-hours support, monitoring and advice. Tools: Zabbix.', to: '/services/managed-it' },
]

export const why: HomeItem[] = [
  { icon: 'Handshake', title: 'One technology partner', text: 'Infrastructure, networking, security and software from one team, so no gaps open between providers.', featured: true },
  { icon: 'Wallet', title: 'Practical cost planning', text: 'We agree written scope and price first, then recommend open-source or commercial solutions to fit.', featured: true },
  { icon: 'Target', title: 'Business-first mindset', text: 'Every recommendation starts with your business requirements, not our preferred tools.' },
  { icon: 'Lock', title: 'Security and backup planning', text: 'We plan security and backup into every project and test restores, so you see them work.', featured: true },
  { icon: 'FileText', title: 'Documentation and handover', text: 'You receive written documentation and admin access at handover, so you never depend on us.', featured: true },
  { icon: 'LifeBuoy', title: 'Continued support', text: 'Business-hours support, Monday to Saturday, first response within 24 business hours.' },
]

export const whoWeHelp: HomeItem[] = [
  { icon: 'Briefcase', title: 'Small and medium businesses', text: 'You want to modernize infrastructure and control technology spend. We compare open-source and commercial options, then build and hand over.', featured: true },
  { icon: 'Zap', title: 'Startups', text: 'You are building your first IT foundation: email, cloud, devices, networking and security from day one.', featured: true },
  { icon: 'TrendingUp', title: 'Established businesses', text: 'You run a larger or older environment. We improve security, architecture and operational efficiency.', featured: true },
  { icon: 'RefreshCw', title: 'Businesses modernizing IT', text: 'You are leaving legacy systems. We migrate to cloud and replace aging firewalls and servers.' },
  { icon: 'Network', title: 'Multi-site organizations', text: 'You run several offices. You get connected networks, VPN and consistent security across sites.' },
  { icon: 'Headset', title: 'Businesses without IT teams', text: 'You have no IT function. We act as your external IT team, from daily support to infrastructure planning.' },
]

export const challenges: HomeItem[] = [
  { icon: 'AlertTriangle', title: 'Unreliable infrastructure', text: 'Servers, switches or firewalls run unmonitored until they fail. We add monitoring and fix weak points.', featured: true },
  { icon: 'Eye', title: 'Security blind spots', text: 'You cannot see what happens on your network, endpoints or email. We add monitoring and hardening.', featured: true },
  { icon: 'FileX', title: 'No IT documentation', text: 'A previous provider left no runbooks, admin access or handover. We document your setup and hand over admin access.' },
  { icon: 'TrendingUp', title: 'Rising cloud costs', text: 'Cloud spend grows and nobody knows what is running. We review what you run and what it costs.' },
  { icon: 'HardDrive', title: 'Backup uncertainty', text: 'Backups never restore-tested may fail. We set up backups and test restores.', featured: true },
  { icon: 'Clock', title: 'IT support gaps', text: 'Support is slow to reach and only fixes breaks. We offer business-hours support with proactive monitoring.' },
]

export const homeFaq = [
  { q: 'How much does IT setup cost?', a: 'It depends on team size, your tools and how much needs setting up. Our cost estimator shows rough ranges for commercial and open-source options. We agree scope and price in writing before work starts.' },
  { q: 'Should I use the cloud or an office server?', a: 'Most small teams do better in the cloud: no hardware to buy and low starting costs. An office server fits steady workloads, data that must stay on-site, or large cloud bills.' },
  { q: 'Google Workspace or Microsoft 365?', a: 'Google Workspace suits teams that work in the browser and want simple administration. Microsoft 365 suits teams that use desktop Word, Excel and Outlook or need built-in device management.' },
  { q: 'Do I need a firewall?', a: 'For a remote, cloud-based team, endpoint security and strong sign-in matter most. Add a business-grade firewall once you have an office, shared servers or a VPN.' },
  { q: 'What happens at night or on weekends?', a: 'We provide managed IT support Monday to Saturday, 10 AM to 7 PM IST, with first response within 24 business hours. We do not offer 24x7 cover. Your agreement states exact hours.' },
  { q: 'What kinds of projects do you take on?', a: 'IT infrastructure and cloud, networks and firewalls, cybersecurity, custom software, websites and e-commerce, and managed IT. We also handle cost and migration work for what you run today.' },
]
