// Service and solution pages. Each entry renders one page at its URL.
export interface DeliverCard { icon: string; title: string; text: string }
export interface ServicePageData {
  kind: 'services' | 'solutions'
  slug: string
  path: string
  key: string
  crumb: string
  icon: string
  title: string
  description: string
  badge: string
  h1: [string, string]
  lede: string
  h2: [string, string]
  sub: string
  cards: DeliverCard[]
  open: string[] | null
  comm: string[] | null
  faq: { q: string; a: string }[]
  related: { label: string; to: string }[]
  cta: string
}

export const servicePages: ServicePageData[] = [
  {
    "kind": "services",
    "slug": "it-infrastructure",
    "path": "/services/it-infrastructure",
    "key": "it-infrastructure",
    "crumb": "IT Infrastructure",
    "icon": "Server",
    "title": "IT Infrastructure, Cloud & Server Management",
    "description": "Server setup, virtualization, cloud, Microsoft 365, backup and monitoring for startups and growing businesses in India. Book a free consultation.",
    "badge": "IT Infrastructure & Cloud",
    "h1": [
      "IT infrastructure",
      "built to last"
    ],
    "lede": "Servers, virtualization, cloud, Microsoft 365, backup and monitoring — set up around how your business works and documented so you are never dependent on us to understand it.",
    "h2": [
      "Infrastructure that",
      "runs without drama"
    ],
    "sub": "From a first server setup to moving off VMware, we plan it, build it in stages and hand it over with full documentation.",
    "cards": [
      {
        "icon": "Server",
        "title": "Servers & Infrastructure",
        "text": "Windows Server and Linux installation, administration and hardening. Active Directory, DNS, DHCP and identity infrastructure. Infrastructure modernization and consolidation."
      },
      {
        "icon": "Layers",
        "title": "Virtualization & Private Cloud",
        "text": "Proxmox VE implementation, VMware to Proxmox migration, VM deployment and management, high availability where appropriate, and virtualization cost optimization."
      },
      {
        "icon": "Cloud",
        "title": "Cloud Solutions",
        "text": "Microsoft Azure and AWS workloads, cloud migration and deployment, hybrid cloud infrastructure, and ongoing cloud resource optimization."
      },
      {
        "icon": "HardDrive",
        "title": "Backup & Disaster Recovery",
        "text": "3-2-1 backup strategy, Proxmox Backup Server, Veeam and other suitable tools, ransomware-resilient backup architecture, DR planning and restore testing."
      },
      {
        "icon": "Mail",
        "title": "Microsoft 365 & Business IT",
        "text": "Microsoft 365 administration, Exchange Online, Teams, SharePoint and OneDrive, Microsoft Entra ID, MFA and Conditional Access, Intune device management and Microsoft 365 security configuration."
      },
      {
        "icon": "Activity",
        "title": "Infrastructure Monitoring",
        "text": "Zabbix monitoring, ntopng network traffic analysis, server health and performance monitoring, uptime monitoring, and operational alerts so issues are found before they become outages."
      },
      {
        "icon": "FileText",
        "title": "Documentation & handover",
        "text": "Configurations, runbooks and admin access handed over at the end of every project."
      }
    ],
    "open": [
      "Proxmox VE",
      "Proxmox Backup Server",
      "Linux",
      "Zabbix",
      "ntopng",
      "Nextcloud"
    ],
    "comm": [
      "Microsoft 365",
      "Microsoft Azure",
      "AWS",
      "VMware",
      "Windows Server",
      "Hyper-V",
      "Veeam"
    ],
    "faq": [
      {
        "q": "Should we use the cloud or our own servers?",
        "a": "It depends on how predictable your workloads are and who will look after the hardware. Cloud suits fast-changing or unpredictable demand; your own servers often cost less for steady workloads. We recommend based on your numbers, not a default."
      },
      {
        "q": "Can you migrate us off VMware?",
        "a": "Yes. We plan VMware to Proxmox migrations in phases, validate backups first and agree a rollback plan before any production cutover."
      },
      {
        "q": "Do we keep control of our systems?",
        "a": "Yes. You keep every configuration, runbook and admin access. Credentials are handed over securely at the end of the project."
      },
      {
        "q": "Which Microsoft 365 plan should we choose?",
        "a": "Business Basic (₹170/user/month) covers email, Teams and web apps — enough for teams that work in the browser. Business Standard (₹860/user/month) adds desktop Word, Excel and Outlook, which most office-based staff need. Business Premium (₹1,830/user/month) includes endpoint security and device management. We recommend based on your roles, not a default plan for everyone."
      },
      {
        "q": "Can you migrate our email from Gmail to Microsoft 365?",
        "a": "Yes. We set up the tenant and accounts first, run email migration in the background, then switch the MX record once everyone is ready. A clean migration for a 10–20 person team usually takes one to two days with no lost email."
      }
    ],
    "related": [
      {
        "label": "Microsoft 365 for Indian businesses",
        "to": "/blog-microsoft-365-india"
      },
      {
        "label": "Managed IT Services",
        "to": "/services/managed-it"
      },
      {
        "label": "Open-source solutions",
        "to": "/solutions/open-source"
      },
      {
        "label": "Commercial solutions",
        "to": "/solutions/commercial"
      },
      {
        "label": "VMware to Proxmox Guide",
        "to": "/blog-proxmox-vmware-alternative"
      },
      {
        "label": "IT ROI Calculator",
        "to": "/roi-calculator"
      }
    ],
    "cta": "Planning a new office, a migration or a cloud move? Tell us what you need and we will tell you what to do first."
  },
  {
    "kind": "services",
    "slug": "network-design",
    "path": "/services/network-design",
    "key": "network-design",
    "crumb": "Network Design",
    "icon": "Network",
    "title": "Network Design, Firewall & Security",
    "description": "LAN, WAN, Wi-Fi, firewall, VPN, VLAN and WAN failover for offices and multi-site businesses. Planned, staged and documented. Book a free consultation.",
    "badge": "Network Design & Security",
    "h1": [
      "Networks and firewalls",
      "planned and secured"
    ],
    "lede": "Wired and wireless networks, firewalls, VPN, WAN failover and links between sites, designed around your layout and team, built in stages and fully documented.",
    "h2": [
      "Secure networks for",
      "offices and branches"
    ],
    "sub": "Design first, then installation, so the network fits the business and not the other way round.",
    "cards": [
      {
        "icon": "Network",
        "title": "Network Architecture",
        "text": "LAN and WAN design for offices and multi-site environments. Network documentation, structured cabling planning and infrastructure modernization."
      },
      {
        "icon": "Flame",
        "title": "Firewall Installation & Management",
        "text": "pfSense, OPNsense, Fortinet and Sophos firewall installation, configuration and management. Firewall rules documented and reviewed regularly."
      },
      {
        "icon": "Workflow",
        "title": "VLAN & Network Segmentation",
        "text": "Separating staff, guest, server, IoT and management traffic on logical networks to limit the impact of any one compromise or failure."
      },
      {
        "icon": "Lock",
        "title": "VPN & Secure Connectivity",
        "text": "Site-to-site VPN for branch offices and remote-access VPN for staff working from home or on the road."
      },
      {
        "icon": "Wifi",
        "title": "WAN Failover & Optimization",
        "text": "Dual-ISP and 4G/5G failover, WAN link balancing and optimization so your business keeps running when the primary internet line fails."
      },
      {
        "icon": "LineChart",
        "title": "Network Monitoring & Traffic Analysis",
        "text": "Zabbix monitoring for network devices, ntopng for traffic visibility, uptime monitoring and operational alerts for early detection of issues."
      }
    ],
    "open": [
      "pfSense",
      "OPNsense",
      "Zabbix",
      "ntopng"
    ],
    "comm": [
      "Fortinet",
      "Sophos",
      "Cisco",
      "Aruba",
      "Omada"
    ],
    "faq": [
      {
        "q": "Which firewall should we choose?",
        "a": "Fortinet or Sophos suit teams that want a vendor support contract and a polished management console. pfSense or OPNsense suit teams that want flexibility without per-device licences. We recommend based on your requirements and budget."
      },
      {
        "q": "Can you set up WAN failover so we stay online if our ISP fails?",
        "a": "Yes. We configure dual-ISP or 4G failover on firewalls that support it. When the primary line drops, traffic shifts to the backup automatically, usually within seconds."
      },
      {
        "q": "Can you secure our branch offices and remote staff?",
        "a": "Yes. We design site-to-site VPN links and remote-access VPN, then document how each connection is configured and what traffic it carries."
      },
      {
        "q": "Will the cutover disrupt work?",
        "a": "We plan cutovers to avoid business-hours downtime and agree a rollback plan before any production change."
      }
    ],
    "related": [
      {
        "label": "Cybersecurity",
        "to": "/services/cybersecurity"
      },
      {
        "label": "IT infrastructure",
        "to": "/services/it-infrastructure"
      },
      {
        "label": "Commercial solutions",
        "to": "/solutions/commercial"
      },
      {
        "label": "ntopng Network Monitoring",
        "to": "/blog-ntopng-network-monitoring"
      },
      {
        "label": "Request an IT Assessment",
        "to": "/it-assessment"
      }
    ],
    "cta": "Setting up a new office, replacing an ageing firewall, or need WAN failover? Let’s discuss your requirements."
  },
  {
    "kind": "services",
    "slug": "cybersecurity",
    "path": "/services/cybersecurity",
    "key": "cybersecurity",
    "crumb": "Cybersecurity",
    "icon": "ShieldCheck",
    "title": "Cybersecurity & Security Monitoring Services",
    "description": "Wazuh SIEM, endpoint security, file integrity monitoring, vulnerability hardening and access control for growing businesses in India. Start with a free call.",
    "badge": "Cybersecurity",
    "h1": [
      "Security built in,",
      "not bolted on"
    ],
    "lede": "Endpoint security, Wazuh SIEM, file integrity monitoring, vulnerability hardening and access control — practical controls that reduce real risk and are honest about what they do and do not cover.",
    "h2": [
      "Practical security for",
      "growing businesses"
    ],
    "sub": "We focus on the controls that reduce real risk first, and tell you plainly what each one does and does not cover.",
    "cards": [
      {
        "icon": "Laptop",
        "title": "Endpoint Security",
        "text": "Endpoint protection, management and hardening for laptops, desktops and servers. Microsoft Defender configuration and device security baseline."
      },
      {
        "icon": "Eye",
        "title": "Wazuh SIEM Deployment",
        "text": "Wazuh SIEM installation, configuration and tuning. Centralised log collection, security event correlation, alerting and dashboards across your environment."
      },
      {
        "icon": "ShieldCheck",
        "title": "File Integrity Monitoring",
        "text": "Detecting unauthorized changes to critical system files, configurations and audit logs — an early warning for intrusion attempts or insider activity."
      },
      {
        "icon": "KeyRound",
        "title": "Access Control & Identity",
        "text": "Multi-factor authentication, least-privilege access, privileged account controls and sensible admin practices across on-premises and cloud systems."
      },
      {
        "icon": "SearchCheck",
        "title": "Vulnerability Assessment & Hardening",
        "text": "Identifying and prioritising weaknesses in your systems. CIS benchmark hardening, OS and application patching review, and security configuration improvements."
      },
      {
        "icon": "ClipboardList",
        "title": "Security Event Investigation",
        "text": "Review and triage of security events from your SIEM, endpoint tools or network devices. Investigation, response workflow documentation and after-action notes."
      },
      {
        "icon": "Database",
        "title": "Security Policies & Baseline",
        "text": "Plain-language security policies, acceptable use guidelines and a documented security baseline your team can follow and audit against."
      }
    ],
    "open": [
      "Wazuh",
      "pfSense",
      "OPNsense"
    ],
    "comm": [
      "Fortinet",
      "Sophos",
      "Microsoft Defender",
      "Microsoft 365 security"
    ],
    "faq": [
      {
        "q": "Do you guarantee we will not be breached?",
        "a": "No. No one can. We reduce risk, improve visibility and help you respond faster. We are clear about what each control does and does not cover."
      },
      {
        "q": "What is File Integrity Monitoring and do we need it?",
        "a": "FIM watches critical system files and configurations for unauthorized changes — a sign of intrusion, misconfiguration or insider activity. For teams running servers, it is a high-value, low-cost control. Wazuh includes FIM as part of its agent."
      },
      {
        "q": "Is Wazuh enough for a small business?",
        "a": "For many small teams it is a strong, affordable start for visibility and alerting. It needs to be set up and tuned properly to be useful, which is where we help."
      },
      {
        "q": "Do you hold security certifications?",
        "a": "We do not claim certifications we do not hold. Our security practices are described on our Security Practices page."
      }
    ],
    "related": [
      {
        "label": "Network design",
        "to": "/services/network-design"
      },
      {
        "label": "Wazuh for small businesses",
        "to": "/blog-wazuh-security-smb"
      },
      {
        "label": "Security practices",
        "to": "/security-practices"
      },
      {
        "label": "Open-source solutions",
        "to": "/solutions/open-source"
      },
      {
        "label": "Cybersecurity Best Practices 2026",
        "to": "/blog-cybersecurity-best-practices-2026"
      }
    ],
    "cta": "Want to know where your biggest security gaps are? Let’s start with a conversation."
  },
  {
    "kind": "services",
    "slug": "software-development",
    "path": "/services/software-development",
    "key": "software-development",
    "crumb": "Software Development",
    "icon": "GitBranch",
    "title": "Custom Software & Web App Development",
    "description": "Custom web applications, ERP, CRM, HRMS and SaaS platforms built around your workflow, from a written scope to handover. Book a free consultation.",
    "badge": "Software Development",
    "h1": [
      "Software built",
      "around your workflow"
    ],
    "lede": "Custom web applications, ERP, CRM, HRMS and SaaS platforms, built from a written scope and handed over with documentation.",
    "h2": [
      "Applications that",
      "fit how you work"
    ],
    "sub": "We replace spreadsheets and manual steps with tools your team will actually use.",
    "cards": [
      {
        "icon": "AppWindow",
        "title": "Custom web applications",
        "text": "Business applications designed around your process, from scope to handover."
      },
      {
        "icon": "Workflow",
        "title": "ERP & CRM",
        "text": "ERP and CRM set up or extended around your sales, stock, finance and customer processes."
      },
      {
        "icon": "UserCog",
        "title": "HRMS",
        "text": "Payroll and attendance tooling, including our own product, JwithKP HRMS."
      },
      {
        "icon": "Boxes",
        "title": "SaaS platforms",
        "text": "Multi-tenant products designed to scale from the first customer."
      },
      {
        "icon": "Plug",
        "title": "Integrations & APIs",
        "text": "Connecting your tools so data is entered once."
      },
      {
        "icon": "Wrench",
        "title": "Maintenance & support",
        "text": "Updates, fixes and improvements after launch."
      }
    ],
    "open": [
      "Python",
      "FastAPI",
      "Node.js",
      "PostgreSQL",
      "React",
      "Odoo",
      "ERPNext"
    ],
    "comm": [
      "Microsoft Azure",
      "AWS",
      "Cloudflare"
    ],
    "faq": [
      {
        "q": "How do you scope a project?",
        "a": "We agree a written scope, timeline and cost estimate before work starts, and build in stages so you see progress early."
      },
      {
        "q": "Do we own the code?",
        "a": "Ownership and handover terms are agreed in writing before work starts. You receive the source and documentation as agreed."
      },
      {
        "q": "Do you also offer a ready-made HRMS?",
        "a": "Yes. JwithKP HRMS is our own payroll and attendance product, available at hrms.jwithkp.com."
      }
    ],
    "related": [
      {
        "label": "Website development",
        "to": "/services/website-development"
      },
      {
        "label": "Technologies",
        "to": "/technologies"
      },
      {
        "label": "Managed IT",
        "to": "/services/managed-it"
      },
      {
        "label": "ZeroBS Products Case Study",
        "to": "/projects"
      },
      {
        "label": "JWithKP HRMS Pricing",
        "to": "/blog-jwithkp-hrms-pricing"
      },
      {
        "label": "Top 15 HRMS Features",
        "to": "/blog-top-15-hrms-features"
      }
    ],
    "cta": "Planning a custom application or replacing spreadsheets with a proper tool? Let’s discuss your requirements."
  },
  {
    "kind": "services",
    "slug": "website-development",
    "path": "/services/website-development",
    "key": "website-development",
    "crumb": "Website Development",
    "icon": "ShoppingCart",
    "title": "Business Website & E-commerce Development",
    "description": "Corporate websites, e-commerce stores and business portals that load fast and are built to be found. Book a free consultation with JwithKP Technology.",
    "badge": "Website Development",
    "h1": [
      "Websites that",
      "work for your business"
    ],
    "lede": "Corporate websites, online stores and business portals, built to load quickly, work on every device and be found in search.",
    "h2": [
      "Websites, stores and",
      "portals"
    ],
    "sub": "Designed around what your customers need to do, then built and handed over cleanly.",
    "cards": [
      {
        "icon": "Building2",
        "title": "Corporate websites",
        "text": "Clear, fast company websites that explain what you do and make it easy to get in touch."
      },
      {
        "icon": "ShoppingCart",
        "title": "E-commerce",
        "text": "Online stores on Shopify, WooCommerce or custom builds, set up around your catalogue and payments."
      },
      {
        "icon": "DoorOpen",
        "title": "Business portals",
        "text": "Customer and partner portals with sign-in and role-based access."
      },
      {
        "icon": "Search",
        "title": "SEO foundations",
        "text": "Page structure, metadata and speed that give search engines what they need."
      },
      {
        "icon": "Gauge",
        "title": "Performance & hosting",
        "text": "Fast hosting with a CDN and HTTPS from day one."
      },
      {
        "icon": "Wrench",
        "title": "Ongoing care",
        "text": "Updates, backups and small changes after launch."
      }
    ],
    "open": [
      "WordPress",
      "React",
      "Node.js"
    ],
    "comm": [
      "Shopify",
      "Cloudflare"
    ],
    "faq": [
      {
        "q": "Will my website be found on Google?",
        "a": "We build in the technical SEO foundations: structure, metadata, speed and mobile layout. Rankings also depend on content and competition, so we cannot promise a position."
      },
      {
        "q": "Can you build an online store?",
        "a": "Yes. We set up e-commerce with the platform that suits your catalogue, payments and budget."
      },
      {
        "q": "Who looks after the site after launch?",
        "a": "We can, on a small support plan, or you can take it over with full documentation."
      }
    ],
    "related": [
      {
        "label": "Software development",
        "to": "/services/software-development"
      },
      {
        "label": "IT infrastructure",
        "to": "/services/it-infrastructure"
      },
      {
        "label": "Projects",
        "to": "/projects"
      }
    ],
    "cta": "Need a new website or an online store? Tell us about your business and we will suggest the right approach."
  },
  {
    "kind": "services",
    "slug": "managed-it",
    "path": "/services/managed-it",
    "key": "managed-it",
    "crumb": "Managed IT Services",
    "icon": "Headset",
    "title": "Managed IT Services, Monitoring & Consulting",
    "description": "IT assessment, remote support, Zabbix monitoring, AMC, maintenance and IT consulting for startups and growing teams. First response within 24 business hours.",
    "badge": "Managed IT Services",
    "h1": [
      "Ongoing IT support,",
      "without a full-time team"
    ],
    "lede": "IT assessment, remote support, Zabbix monitoring, annual maintenance and IT consulting — so your team has someone to call and your systems are actively watched.",
    "h2": [
      "Support that keeps",
      "your business moving"
    ],
    "sub": "Support terms are agreed in writing: what is covered, how to reach us and how quickly we respond.",
    "cards": [
      {
        "icon": "Search",
        "title": "IT Infrastructure Assessment",
        "text": "An audit of your current IT environment: what is working, what is a risk, what is undocumented and what to prioritize. The starting point for any engagement."
      },
      {
        "icon": "Headset",
        "title": "Remote Support",
        "text": "Help for your team with everyday IT problems by phone, email or remote session, with response within agreed terms."
      },
      {
        "icon": "ScrollText",
        "title": "Annual Maintenance",
        "text": "Annual maintenance contracts with clearly agreed scope, covered systems, response times and what is included — no surprises."
      },
      {
        "icon": "Activity",
        "title": "Monitoring & Alerting",
        "text": "Zabbix server and network monitoring, ntopng traffic analysis, uptime monitoring and operational alerts so issues are found before they cause outages."
      },
      {
        "icon": "RefreshCw",
        "title": "Patching & Maintenance",
        "text": "Regular OS and application patching, backup verification and infrastructure health checks on a defined schedule."
      },
      {
        "icon": "Briefcase",
        "title": "IT Consulting & Migration Planning",
        "text": "Technology planning, vendor evaluation, migration planning, security and configuration reviews. A part-time IT head for teams that do not need a full-time one."
      },
      {
        "icon": "Users",
        "title": "Onboarding & Offboarding",
        "text": "User accounts, device setup and access provisioning when people join, and clean removal of access when they leave."
      }
    ],
    "open": [
      "Zabbix",
      "ntopng",
      "GLPI",
      "Wazuh"
    ],
    "comm": [
      "Microsoft 365",
      "Fortinet",
      "Cisco"
    ],
    "faq": [
      {
        "q": "How fast do you respond?",
        "a": "Support terms include a first response within 24 business hours. Exact hours, escalation paths and response targets are set out in your support agreement."
      },
      {
        "q": "What does an IT infrastructure assessment cover?",
        "a": "We review your servers, network, security posture, backup configuration, documentation and access management. We produce a written findings report with prioritized recommendations, which also serves as the starting point for any ongoing engagement."
      },
      {
        "q": "Can you act as our part-time IT head?",
        "a": "Yes. Our retainer covers ongoing help, planning, vendor evaluation and security reviews without the cost of hiring a full-time IT team."
      },
      {
        "q": "What is covered under AMC?",
        "a": "The scope is agreed in writing before you sign: which systems are covered, what maintenance is included, response time targets and how requests are handled."
      }
    ],
    "related": [
      {
        "label": "IT Infrastructure Assessment",
        "to": "/it-assessment"
      },
      {
        "label": "IT infrastructure",
        "to": "/services/it-infrastructure"
      },
      {
        "label": "Cybersecurity",
        "to": "/services/cybersecurity"
      },
      {
        "label": "Services overview",
        "to": "/services"
      },
      {
        "label": "Startup IT Checklist",
        "to": "/startup-it-checklist"
      },
      {
        "label": "IT Cost Estimator",
        "to": "/it-cost-estimator"
      }
    ],
    "cta": "Want someone reliable to look after your IT and keep your systems actively monitored? Let’s talk about what you need covered."
  },
  {
    "kind": "solutions",
    "slug": "open-source",
    "path": "/solutions/open-source",
    "key": "open-source",
    "crumb": "Open-Source Solutions",
    "icon": "GitMerge",
    "title": "Open-Source IT Solutions for Business",
    "description": "Proxmox, pfSense, Zabbix, Wazuh, Nextcloud and GLPI: flexible, cost-effective open-source IT solutions, implemented and supported by JwithKP Technology.",
    "badge": "Open-Source Solutions",
    "h1": [
      "Open source that is",
      "flexible and cost-effective"
    ],
    "lede": "We deploy and support open-source platforms for virtualization, firewalls, monitoring, security and collaboration, so you avoid per-seat licensing where it makes sense.",
    "h2": [
      "The open-source stack",
      "we implement"
    ],
    "sub": "Licensing costs are lower or nil, but you still need setup, updates and support. We provide that.",
    "cards": [
      {
        "icon": "Layers",
        "title": "Proxmox VE",
        "text": "Virtualization and backup on your own hardware, a common alternative to VMware."
      },
      {
        "icon": "Flame",
        "title": "pfSense / OPNsense",
        "text": "Flexible firewall and VPN on standard hardware."
      },
      {
        "icon": "LineChart",
        "title": "Zabbix",
        "text": "Monitoring for servers, network devices and services."
      },
      {
        "icon": "ShieldCheck",
        "title": "Wazuh",
        "text": "Security monitoring, log analysis and alerting."
      },
      {
        "icon": "Cloud",
        "title": "Nextcloud",
        "text": "File sync, sharing and collaboration on servers you control."
      },
      {
        "icon": "Ticket",
        "title": "GLPI",
        "text": "IT asset management and a service desk."
      }
    ],
    "open": null,
    "comm": null,
    "faq": [
      {
        "q": "Is open source really free?",
        "a": "The software licence is free or low cost, but setup, hardening, updates and support take time and skill. We help you weigh the total cost, not just the licence."
      },
      {
        "q": "Will we be locked into you?",
        "a": "No. You keep every configuration, runbook and admin access, and the software is open and portable."
      },
      {
        "q": "When should we choose commercial instead?",
        "a": "When you want a vendor support contract, a polished console or built-in compliance features. See our commercial solutions."
      }
    ],
    "related": [
      {
        "label": "Commercial solutions",
        "to": "/solutions/commercial"
      },
      {
        "label": "Technologies",
        "to": "/technologies"
      },
      {
        "label": "IT infrastructure",
        "to": "/services/it-infrastructure"
      }
    ],
    "cta": "Not sure whether open source fits? We will give you an honest recommendation."
  },
  {
    "kind": "solutions",
    "slug": "commercial",
    "path": "/solutions/commercial",
    "key": "commercial",
    "crumb": "Commercial Solutions",
    "icon": "Building2",
    "title": "Commercial IT Solutions & Enterprise Support",
    "description": "Microsoft 365, Azure, VMware, Fortinet, Sophos and Cisco: licensed platforms with vendor support, implemented by JwithKP Technology. Book a free call.",
    "badge": "Commercial Solutions",
    "h1": [
      "Enterprise platforms,",
      "with vendor support"
    ],
    "lede": "When a licensed platform and a vendor support contract are the right call, we help you choose, implement and run it.",
    "h2": [
      "Commercial platforms",
      "we implement"
    ],
    "sub": "Licensed platforms with vendor support and enterprise capabilities, chosen to fit your budget and requirements.",
    "cards": [
      {
        "icon": "Mail",
        "title": "Microsoft 365",
        "text": "Email, collaboration, identity and device management."
      },
      {
        "icon": "Cloud",
        "title": "Microsoft Azure",
        "text": "Cloud infrastructure and services for fast-changing workloads."
      },
      {
        "icon": "Layers",
        "title": "VMware",
        "text": "Virtualization where an existing environment or vendor requirement calls for it."
      },
      {
        "icon": "Flame",
        "title": "Fortinet",
        "text": "Firewalls and secure networking with a polished console."
      },
      {
        "icon": "ShieldCheck",
        "title": "Sophos",
        "text": "Firewall and endpoint protection."
      },
      {
        "icon": "Network",
        "title": "Cisco & Aruba",
        "text": "Enterprise switching and wireless networks."
      }
    ],
    "open": null,
    "comm": null,
    "faq": [
      {
        "q": "Why choose a commercial platform?",
        "a": "For a vendor support contract, purpose-built hardware, a polished console, or compliance features. The licence cost needs to fit your budget."
      },
      {
        "q": "Which Microsoft 365 plan is right for an Indian business?",
        "a": "Business Basic (₹170/user/month) covers email, Teams and web apps. Business Standard (₹860/user/month) adds desktop Office apps. Business Premium (₹1,830/user/month) includes endpoint security and device management. We help you match the plan to each role rather than putting everyone on the same tier."
      },
      {
        "q": "Can you help us reduce licensing costs?",
        "a": "Yes. We review what you pay for and what you use, and suggest right-sizing or alternatives where they make sense."
      },
      {
        "q": "Do you resell licences?",
        "a": "Pricing and licensing arrangements are agreed in writing per project. Ask us on a free call."
      }
    ],
    "related": [
      {
        "label": "Microsoft 365 for Indian businesses",
        "to": "/blog-microsoft-365-india"
      },
      {
        "label": "Open-source solutions",
        "to": "/solutions/open-source"
      },
      {
        "label": "Technologies",
        "to": "/technologies"
      },
      {
        "label": "Network design",
        "to": "/services/network-design"
      },
      {
        "label": "Microsoft 365 vs Google Workspace",
        "to": "/blog-microsoft-365-vs-google-workspace"
      },
      {
        "label": "How to Setup Microsoft 365",
        "to": "/blog-how-to-setup-microsoft-365-in-your-organization"
      },
      {
        "label": "Request an IT Assessment",
        "to": "/it-assessment"
      }
    ],
    "cta": "Comparing platforms or planning a purchase? We will help you choose on facts."
  }
]
