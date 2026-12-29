// Service and solution pages. Each entry renders one page at its URL.
export interface DeliverCard { icon: string; svg?: string; title: string; text: string }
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
  howWeWork?: string
  cards: DeliverCard[]
  open: string[] | null
  comm: string[] | null
  faq: { q: string; a: string }[]
  related: { label: string; to: string }[]
  cta: string
  parent?: { label: string; to?: string }
  deliverySteps?: { title: string; description: string }[]
}

export const servicePages: ServicePageData[] = [
  {
    "kind": "services",
    "slug": "it-infrastructure",
    "deliverySteps": [
          {
                "title": "Discovery & assessment",
                "description": "We review your servers, virtualization, storage, backups and workloads."
          },
          {
                "title": "Architecture & written scope",
                "description": "We agree server sizing, redundancy, migration order and fixed scope in writing."
          },
          {
                "title": "Implementation & validation",
                "description": "We deploy or migrate in planned windows, with restore testing and rollback readiness."
          },
          {
                "title": "Handover & support",
                "description": "We hand over runbooks, network/VM maps and admin credentials, with optional ongoing support."
          }
    ],
    "path": "/services/it-infrastructure",
    "key": "it-infrastructure",
    "crumb": "IT infrastructure",
    "icon": "Server",
    "title": "IT Infrastructure and Cloud Services | JwithKP",
    "description": "We set up, migrate and document virtualization, cloud, Microsoft 365, backup and monitoring for startups and growing businesses in India. Book a free call.",
    "badge": "IT Infrastructure & Cloud",
    "h1": [
      "IT infrastructure",
      "built to last"
    ],
    "lede": "Hard-to-manage servers, rising VMware costs or an unclear migration path hold your team back. We set up, migrate and document Proxmox or VMware virtualization (several servers on one machine), cloud, Microsoft 365, backup and monitoring.",
    "h2": [
      "Infrastructure that",
      "runs reliably"
    ],
    "sub": "From a first server to a move off VMware, we plan the work, build it in stages and hand it over with documentation that matches the written scope.",
    "cards": [
      {
        "icon": "Server",
        "svg": "/images/icons/platform-and-it/settings-admin-icon-rich.svg",
        "title": "Servers & infrastructure",
        "text": "Windows Server and Linux setup, hardening, patching, Active Directory, DNS and DHCP clean-up, cutover plan."
      },
      {
        "icon": "Layers",
        "title": "Virtualization & private cloud",
        "text": "Proxmox VE and VMware-to-Proxmox migrations with workload compatibility checks, downtime planning and possible licensing savings."
      },
      {
        "icon": "Cloud",
        "svg": "/images/icons/platform-and-it/cloud-infrastructure-icon-rich.svg",
        "title": "Cloud solutions",
        "text": "Microsoft Azure and AWS deployment, with resources sized to actual use, access controls and monthly spend control."
      },
      {
        "icon": "HardDrive",
        "svg": "/images/icons/platform-and-it/enterprise-audit-center-icon-rich.svg",
        "title": "Backup & disaster recovery",
        "text": "3-2-1 backups with Proxmox Backup Server or Veeam, recovery-time and data-loss targets and scheduled restore tests."
      },
      {
        "icon": "Mail",
        "title": "Microsoft 365 & business IT",
        "text": "Entra ID, MFA, Conditional Access and Intune for clean user onboarding/offboarding and email/data security."
      },
      {
        "icon": "Activity",
        "svg": "/images/icons/project-core/dashboard-icon-rich.svg",
        "title": "Infrastructure monitoring",
        "text": "Zabbix and ntopng monitoring tuned to cut alert noise while catching capacity and outage risks early."
      },
      {
        "icon": "FileText",
        "svg": "/images/icons/people-and-admin/document-library-icon-rich.svg",
        "title": "Documentation & handover",
        "text": "We hand over runbooks (step-by-step guides), network and VM diagrams, and admin credentials, so your team can run things without us."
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
        "a": "We match plans by user role rather than putting everyone on one tier — Business Basic for web and mobile users, Business Standard for desktop Office apps, and Business Premium for Defender endpoint security and Entra ID Conditional Access. See our Microsoft 365 for Indian businesses guide below for current INR pricing and plan comparisons."
      },
      {
        "q": "Can you migrate our email from Gmail to Microsoft 365?",
        "a": "Yes. We set up the tenant and accounts first, run email migration in the background, then switch your mail routing (the MX record) once everyone is ready. A clean migration for a 10–20 person team usually takes one to two days, depending on mailbox sizes and how much history is moved."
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
        "label": "IT ROI calculator",
        "to": "/roi-calculator"
      }
    ],
    "cta": "Planning a new office, a migration or a cloud move? Tell us what you need and we will tell you what to do first."
  },
  {
    "kind": "services",
    "slug": "network-design",
    "deliverySteps": [
          {
                "title": "Discovery & assessment",
                "description": "Map internet lines, switches, Wi-Fi coverage, VLANs and current firewall rules."
          },
          {
                "title": "Architecture & written scope",
                "description": "Design segmented networks, VPN access and WAN failover with clear deliverables."
          },
          {
                "title": "Implementation & validation",
                "description": "Configure firewalls, switches and access points with planned cutover testing."
          },
          {
                "title": "Handover & support",
                "description": "Provide network diagrams, rule documentation and business-hours support."
          }
    ],
    "path": "/services/network-design",
    "key": "network-design",
    "crumb": "Network design",
    "icon": "Network",
    "title": "Network Design and Firewall Services | JwithKP",
    "description": "We design and install wired and wireless networks, firewalls, VPNs and dual-ISP failover for offices and branches, planned and documented. Book a free call.",
    "badge": "Network Design & Security",
    "h1": [
      "Networks and firewalls",
      "planned and secured"
    ],
    "lede": "Dropped connections, unclear firewall rules and unsafe guest Wi-Fi disrupt growing offices. We design and install wired and wireless networks split into safe zones, plus firewalls, VPNs and dual-ISP failover for offices and branches.",
    "h2": [
      "Secure networks for",
      "offices and branches"
    ],
    "sub": "We design first and install second, so the network fits your business, not the other way round.",
    "cards": [
      {
        "icon": "Network",
        "title": "Network architecture",
        "text": "Network diagram, IP and subnet plan and structured cabling layout for offices and multi-site links."
      },
      {
        "icon": "Shield",
        "title": "Firewall installation & management",
        "text": "Rule audit, address-translation (NAT) and VPN policies, hardening and firmware updates on pfSense, OPNsense, Fortinet or Sophos."
      },
      {
        "icon": "GitFork",
        "title": "VLAN & network segmentation",
        "text": "Isolate guest Wi-Fi, staff, servers/NAS, CCTV/IoT and management interfaces to limit how far a problem can spread."
      },
      {
        "icon": "Lock",
        "title": "VPN & secure connectivity",
        "text": "IPsec site-to-site tunnels and SSL/WireGuard remote access with MFA and restricted routing."
      },
      {
        "icon": "ArrowLeftRight",
        "title": "WAN failover & optimization",
        "text": "Dual-ISP load balancing, automatic failover triggers and 4G/5G or leased-line backup continuity."
      },
      {
        "icon": "Activity",
        "title": "Network monitoring & traffic analysis",
        "text": "Visibility into bandwidth hogs, packet loss, link drops and proactive alerts via Zabbix and ntopng."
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
        "a": "Fortinet or Sophos suit teams that want a vendor support contract and a management console. pfSense or OPNsense suit teams that want flexibility without per-device licenses. We recommend based on your requirements and budget."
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
      },
      {
        "q": "Who supports the network after handover?",
        "a": "We hand over network diagrams and rule documentation. Business-hours support is available, with a first response within 24 business hours."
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
        "label": "Request an IT assessment",
        "to": "/it-assessment"
      }
    ],
    "cta": "Setting up a new office, replacing an aging firewall, or need WAN failover? Let’s discuss your requirements."
  },
  {
    "kind": "services",
    "slug": "cybersecurity",
    "deliverySteps": [
          {
                "title": "Discovery & assessment",
                "description": "Identify endpoints, exposed services, identity gaps and logging visibility."
          },
          {
                "title": "Architecture & written scope",
                "description": "Plan Wazuh SIEM, hardening baselines and alert ownership in writing."
          },
          {
                "title": "Implementation & validation",
                "description": "Deploy agents, tune alert rules and validate file integrity and endpoint logs."
          },
          {
                "title": "Handover & support",
                "description": "Hand over runbooks, dashboards and ongoing security review workflows."
          }
    ],
    "path": "/services/cybersecurity",
    "key": "cybersecurity",
    "crumb": "Cybersecurity",
    "icon": "ShieldCheck",
    "title": "Cybersecurity and Security Monitoring | JwithKP",
    "description": "Endpoint security, Wazuh SIEM, file integrity monitoring, hardening and access control, with clear alert and response boundaries. Book a free call.",
    "badge": "Cybersecurity",
    "h1": [
      "Security planned in,",
      "not bolted on"
    ],
    "lede": "Most small teams have no security staff and need practical controls first. We set up endpoint security, Wazuh SIEM (log collection and alerting), file integrity monitoring, vulnerability hardening and access control, with clear alert and response boundaries.",
    "h2": [
      "Practical security for",
      "growing businesses"
    ],
    "sub": "We focus on the controls that reduce real risk first, and tell you plainly what each one does and does not cover.",
    "cards": [
      {
        "icon": "Laptop",
        "title": "Endpoint security",
        "text": "Microsoft Defender baseline, antivirus and endpoint detection (EDR) policy, device hardening. Unmanaged personal devices are scoped separately."
      },
      {
        "icon": "Eye",
        "title": "Wazuh SIEM deployment",
        "text": "Agent deployment, log ingestion, alert tuning and dashboard handover. Support is during business hours; we do not run a security operations center."
      },
      {
        "icon": "FileCheck",
        "title": "File integrity monitoring",
        "text": "Spot unauthorized changes to system settings, web and app folders and logs before they escalate."
      },
      {
        "icon": "KeyRound",
        "title": "Access control & identity",
        "text": "Multi-factor sign-in (MFA), minimum-privilege role-based access and admin account clean-up across SSH, RDP and cloud accounts (IAM)."
      },
      {
        "icon": "ShieldAlert",
        "title": "Vulnerability assessment & hardening",
        "text": "CIS-aligned hardening and patch priorities. This is internal hardening, not third-party pen-testing."
      },
      {
        "icon": "Search",
        "title": "Security event investigation",
        "text": "Triage, root-cause timeline, containment steps and documented after-action notes for security incidents."
      },
      {
        "icon": "BookOpen",
        "title": "Security policies & baseline",
        "text": "Practical, enforceable policies for passwords/MFA, access approval, incident reporting and a baseline checklist."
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
        "q": "What is file integrity monitoring and do we need it?",
        "a": "File integrity monitoring (FIM) watches critical system files and settings for unauthorized changes, which can signal intrusion, misconfiguration or insider activity. It is a high-value, low-cost control for teams running servers, and Wazuh includes it."
      },
      {
        "q": "Is Wazuh enough for a small business?",
        "a": "For many small teams it is a strong, affordable start for visibility and alerting. It needs to be set up and tuned properly to be useful, which is where we help."
      },
      {
        "q": "Do you hold security certifications?",
        "a": "We do not claim certifications we do not hold. Our security practices are described on our Security Practices page."
      },
      {
        "q": "Do you run a security operations center?",
        "a": "No. We do not run a security operations center (SOC). Support is during business hours, with a first response within 24 business hours."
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
    "deliverySteps": [
      {
        "title": "Discover & map",
        "description": "We learn your bottleneck, users, data sources and unusual cases before writing code."
      },
      {
        "title": "Scope & architecture",
        "description": "Lock in a written scope, system design, milestones, and deliverables so expectations stay clear."
      },
      {
        "title": "Build, test & cutover",
        "description": "Build in stages, test with your users, check migrated data and go live cleanly."
      },
      {
        "title": "Hand over & support",
        "description": "Deliver source code, documentation, credentials/access notes, and optional ongoing support."
      }
    ],
    "path": "/services/software-development",
    "key": "software-development",
    "crumb": "Software development",
    "icon": "GitBranch",
    "title": "Custom Software and Web App Development | JwithKP",
    "description": "We build web applications, internal systems and integrations from a written scope, and hand over the source and documentation. Book a free call.",
    "badge": "Software Development",
    "h1": [
      "Custom Software Built Around Real Workflows —",
      "Without Vendor Lock-In"
    ],
    "lede": "Scattered spreadsheets, manual handoffs and rigid off-the-shelf tools slow your team down. We build web applications, internal systems and integrations with a written scope, and hand over the source and documentation.",
    "h2": [
      "Applications that",
      "fit how you work"
    ],
    "sub": "We replace spreadsheets and manual steps with tools your team will actually use.",
    "cards": [
      {
        "icon": "AppWindow",
        "title": "Custom web applications",
        "text": "Internal portals and workflow apps with role-based access, clean UI, API/database setup and written handover documentation."
      },
      {
        "icon": "Database",
        "title": "ERP & CRM systems",
        "text": "Connect sales, inventory, and billing with configured workflows, migrated master data, user roles, and operational runbooks."
      },
      {
        "icon": "Users",
        "title": "HRMS (ready-made or custom)",
        "text": "Automate attendance, leave and payroll using JwithKP HRMS or custom modules for unique rules, with admin guides."
      },
      {
        "icon": "Layers",
        "title": "SaaS platforms",
        "text": "Multi-tenant products (one platform, many customers) with isolation, authentication, permissions, core modules and deployment notes."
      },
      {
        "icon": "Plug",
        "title": "Integrations & APIs",
        "text": "Cut manual re-entry between accounting, CRM and messaging using documented API connectors, webhooks and error handling."
      },
      {
        "icon": "Wrench",
        "title": "Maintenance & support",
        "text": "Keep live applications stable with bug fixes, dependency and security updates, performance tuning, and clear escalation notes."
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
      },
      {
        "q": "What technologies do you use?",
        "a": "We build with open-source tools such as Python, FastAPI, Node.js, PostgreSQL and React, and can work with Odoo or ERPNext. For hosting we use Microsoft Azure, AWS or Cloudflare."
      },
      {
        "q": "Do you support the software after launch?",
        "a": "Yes. Maintenance and support covers bug fixes, dependency and security updates and performance tuning."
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
        "label": "JwithKP HRMS Pricing",
        "to": "/blog-jwithkp-hrms-pricing"
      },
      {
        "label": "Top 15 HRMS Features",
        "to": "/blog-top-15-hrms-features"
      }
    ],
    "cta": "Have a workflow or product idea to scope out? Start with a practical scoping call."
  },
  {
    "kind": "services",
    "deliverySteps": [
      { "title": "Discovery", "description": "Agree the goals, the pages or products needed, and who signs off content." },
      { "title": "Scope in writing", "description": "Confirm the pages, features, integrations and handover items before design starts." },
      { "title": "Build and review", "description": "Build in stages and review each one with you before moving on." },
      { "title": "Launch and handover", "description": "Go live with the agreed checks, then hand over documentation and access." }
    ],
    "slug": "website-development",
    "path": "/services/website-development",
    "key": "website-development",
    "crumb": "Website development",
    "icon": "ShoppingCart",
    "title": "Business Website and E-commerce Development | JwithKP",
    "description": "Corporate websites, online stores and business portals built to load quickly, work on every device and be found in search. Book a free call.",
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
    "howWeWork": "At launch we hand over the source files, admin access and documentation for your site. We also agree what ongoing care you need, whether that is updates, backups and small changes or a full handover to your team.",
    "cards": [
      {
        "icon": "Building2",
        "title": "Corporate websites",
        "text": "Clear, fast company websites that explain what you do and make it easy to contact you."
      },
      {
        "icon": "ShoppingCart",
        "title": "E-commerce",
        "text": "Online stores on Shopify, WooCommerce or custom builds, set up around your catalog and payments."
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
        "text": "Pages built for speed, with optimized images, lean code and HTTPS. Hosting is agreed for each project."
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
        "a": "Yes. We set up e-commerce with the platform that suits your catalog, payments and budget."
      },
      {
        "q": "Who looks after the site after launch?",
        "a": "We can help on a small support plan, or you can take it over with written documentation."
      },
      {
        "q": "What do you build websites with?",
        "a": "We use open-source tools such as WordPress, React and Node.js, and platforms such as Shopify and Cloudflare where they fit."
      },
      {
        "q": "Who owns the website?",
        "a": "You do. At handover you receive the source files, admin access and documentation, and ownership terms are agreed in writing before work starts."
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
    "deliverySteps": [
          {
                "title": "Discovery & assessment",
                "description": "Audit devices, Microsoft 365/cloud accounts, backups and support issues."
          },
          {
                "title": "Architecture & written scope",
                "description": "Define covered systems, monitoring scope and support terms for Monday to Saturday, 10 AM to 7 PM IST."
          },
          {
                "title": "Implementation & validation",
                "description": "Onboard Zabbix monitoring, backup checks and documented ticket workflows."
          },
          {
                "title": "Handover & support",
                "description": "Provide ongoing maintenance, patching and periodic infrastructure reviews."
          }
    ],
    "path": "/services/managed-it",
    "key": "managed-it",
    "crumb": "Managed IT services",
    "icon": "Headset",
    "title": "Managed IT Services and Monitoring | JwithKP",
    "description": "IT assessment, remote support, Zabbix monitoring, AMC support and consulting, with business-hours support. First response within 24 business hours.",
    "badge": "Managed IT Services",
    "h1": [
      "Ongoing IT support,",
      "without a full-time team"
    ],
    "lede": "You need dependable IT help without hiring a full-time team. We handle IT assessment, remote support, Zabbix monitoring, annual maintenance contract (AMC) support and IT consulting, and we monitor your systems during business hours.",
    "h2": [
      "Support that keeps",
      "your business moving"
    ],
    "sub": "Support runs Monday to Saturday, 10 AM to 7 PM IST. Coverage and response times are agreed in writing.",
    "cards": [
      {
        "icon": "Search",
        "title": "IT infrastructure assessment",
        "text": "We audit your IT: what works, what is a risk, what is undocumented and what to fix first. It is the starting point for any engagement."
      },
      {
        "icon": "Headset",
        "title": "Remote support",
        "text": "Help for your team with everyday IT problems by phone, email or remote session, with response within agreed terms."
      },
      {
        "icon": "ScrollText",
        "title": "Annual maintenance",
        "text": "Annual maintenance contracts (AMC) with a clearly defined scope, covered systems, response times and what is included."
      },
      {
        "icon": "Activity",
        "title": "Monitoring & alerting",
        "text": "Zabbix server and network monitoring, ntopng traffic analysis, uptime checks and alerts, reviewed during business hours, to catch issues before they cause outages."
      },
      {
        "icon": "RefreshCw",
        "title": "Patching & maintenance",
        "text": "Regular OS and application patching, backup verification and infrastructure health checks on a defined schedule."
      },
      {
        "icon": "Briefcase",
        "title": "IT consulting & migration planning",
        "text": "Technology planning, vendor evaluation, migration planning, security and configuration reviews. A part-time IT head for teams that do not need a full-time one."
      },
      {
        "icon": "Users",
        "title": "Onboarding & offboarding",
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
        "a": "Support and monitoring run Monday to Saturday, 10 AM to 7 PM IST. First response is within 24 business hours. Escalation paths and response targets go in your support agreement."
      },
      {
        "q": "What does an IT infrastructure assessment cover?",
        "a": "We review your servers, network, security controls, backup configuration, documentation and access management. We produce a written findings report with prioritized recommendations, which also serves as the starting point for any ongoing engagement."
      },
      {
        "q": "Can you act as our part-time IT head?",
        "a": "Yes. Our retainer covers ongoing help, planning, vendor evaluation and security reviews without the cost of hiring a full-time IT team."
      },
      {
        "q": "Do you monitor outside business hours?",
        "a": "No. Monitoring and support happen during business hours only, Monday to Saturday, 10 AM to 7 PM IST. We do not respond to alerts outside those hours."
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
        "label": "Startup IT checklist",
        "to": "/startup-it-checklist"
      },
      {
        "label": "IT cost estimator",
        "to": "/it-cost-estimator"
      }
    ],
    "cta": "Want a reliable partner to look after your IT, with monitoring during business hours?"
  },
  {
    "kind": "solutions",
    "slug": "open-source",
    "path": "/solutions/open-source",
    "key": "open-source",
    "crumb": "Open-source solutions",
    "icon": "GitMerge",
    "title": "Open-Source IT Solutions for Business | JwithKP",
    "description": "We set up and support open-source tools for virtualization, firewalls, monitoring, security and collaboration, so you avoid per-seat licensing where it fits.",
    "badge": "Open-source solutions",
    "h1": [
      "Open source that is",
      "flexible and cost-effective"
    ],
    "lede": "We set up and support open-source tools for virtualization, firewalls, monitoring, security and collaboration. You avoid per-seat licensing where it makes sense.",
    "h2": [
      "How open-source",
      "solutions work"
    ],
    "sub": "You avoid per-seat license fees while planning realistically for hosting, setup, updates, and ongoing maintenance.",
    "howWeWork": "Before deployment, we agree in writing which open-source platforms we will set up, where they will be hosted, and how updates and backups will be handled. At handover you receive full admin access, architecture notes, and step-by-step runbooks.",
    "cards": [
      {
        "icon": "Wallet",
        "title": "No per-seat licensing",
        "text": "Community editions of tools such as Proxmox VE, Zabbix, Wazuh, and Nextcloud carry no per-user license fees, while optional paid enterprise subscriptions and vendor support plans remain separate if you need them."
      },
      {
        "icon": "KeyRound",
        "title": "Direct ownership & portability",
        "text": "You own your servers, configurations, and data formats, so you can move workloads or switch support providers without proprietary lock-in."
      },
      {
        "icon": "Server",
        "title": "Flexible hosting options",
        "text": "Run workloads on your own office servers, colocation hardware, or rented cloud VMs, sized to actual CPU, RAM, and storage requirements."
      },
      {
        "icon": "Wrench",
        "title": "Setup & ongoing maintenance",
        "text": "Open-source software still requires hardening, patching, backup verification, and version upgrades, which we scope cleanly before work starts."
      },
      {
        "icon": "Headset",
        "title": "Business-hours support",
        "text": "Optional managed support covers monitoring, alert review, and troubleshooting Monday to Saturday, 10 AM to 7 PM IST, with a first response within 24 business hours."
      },
      {
        "icon": "GitMerge",
        "title": "When open source fits",
        "text": "Best suited to teams that want lower recurring licensing, control over where data lives, and a documented stack their staff or partner can maintain."
      }
    ],
    "open": null,
    "comm": null,
    "faq": [
      {
        "q": "Is open source really free?",
        "a": "The license is free or low cost, but setup, hardening, updates and support take time and skill. We help you weigh the total cost, not just the license."
      },
      {
        "q": "Will we be locked into you?",
        "a": "No. You keep every configuration, runbook and admin access, and the software is open and portable."
      },
      {
        "q": "When should we choose commercial instead?",
        "a": "When you want a vendor support contract, a management console or built-in compliance features. See our commercial solutions."
      },
      {
        "q": "What happens after the setup is finished?",
        "a": "You receive the documentation, runbooks and admin access. You can maintain it with your own team or ask us for business-hours support, with a first response within 24 business hours."
      },
      {
        "q": "Do we have to pay per user?",
        "a": "No. The open-source software has no per-seat license fee. You pay for our time to design, set up and support it, plus the servers or hosting it runs on."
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
    "cta": "Not sure if open source or commercial fits? We will give an honest recommendation."
  },
  {
    "kind": "solutions",
    "slug": "commercial",
    "parent": { "label": "Solutions" },
    "path": "/solutions/commercial",
    "key": "commercial",
    "crumb": "Commercial solutions",
    "icon": "Building2",
    "title": "Commercial IT Solutions and Support | JwithKP",
    "description": "We deploy, configure, migrate and support Microsoft 365, Azure, VMware, Fortinet, Sophos and Cisco, based on the scope you agree. Book a free call.",
    "badge": "Commercial Technology",
    "h1": [
      "Commercial Technology",
      "Implementation & Support"
    ],
    "lede": "JwithKP is an independent IT consultancy. We deploy, configure, migrate and support Microsoft 365, Azure, VMware, Fortinet, Sophos and Cisco, based on the scope you agree.",
    "h2": [
      "Evaluating and supporting",
      "commercial platforms"
    ],
    "sub": "You buy licenses directly from the vendor or an authorized reseller; we are an independent consultancy, not an authorized partner or reseller of these vendors.",
    "howWeWork": "We review your existing subscriptions, hardware, and integration needs before recommending tiers or changes. Work proceeds under a written scope with clear deliverables, and you retain full tenant and device admin access at handover, with optional business-hours support afterward.",
    "cards": [
      {
        "icon": "Wallet",
        "title": "Transparent licensing costs",
        "text": "Licensing models vary by vendor and product — commonly per user, device, socket, or usage; we size plans to each role and workload so you do not overpay for unused tiers."
      },
      {
        "icon": "Building2",
        "title": "Direct vendor ownership",
        "text": "You purchase licenses directly from Microsoft, Fortinet, Sophos, Cisco, or an authorized reseller in your own company name — we never resell or mark up licenses."
      },
      {
        "icon": "LifeBuoy",
        "title": "Vendor-backed support & SLAs",
        "text": "Appropriate when your operations require manufacturer hardware replacement, vendor TAC escalation, or published product roadmaps."
      },
      {
        "icon": "Layers",
        "title": "Native ecosystem integrations",
        "text": "Ideal when teams depend on desktop Office apps, Entra ID, Intune device policies, or native integrations across cloud and branch hardware."
      },
      {
        "icon": "Plug",
        "title": "Independent implementation",
        "text": "We configure, migrate, harden, and troubleshoot commercial platforms to an agreed written scope, without vendor sales pressure."
      },
      {
        "icon": "ShieldCheck",
        "title": "When commercial fits best",
        "text": "Best suited to organizations standardizing on Microsoft 365, Azure, or enterprise firewalls where vendor support contracts and vendor-managed workflows outweigh license cost."
      }
    ],
    "open": null,
    "comm": null,
    "faq": [
      {
        "q": "When is commercial a fit?",
        "a": "When you need a vendor support contract, purpose-built hardware or specific compliance features, and the license cost fits your budget. We help you assess that."
      },
      {
        "q": "Which Microsoft 365 plan is right for an Indian business?",
        "a": "It depends on each role’s need for desktop Office apps, device management, identity and endpoint security. We size Business Basic, Standard and Premium across your team so you do not overpay for unused features. We configure MFA and tenant security baselines, with Conditional Access where the selected license supports it. See our Microsoft 365 for Indian businesses guide below for current INR pricing."
      },
      {
        "q": "Can you help us reduce licensing costs?",
        "a": "Yes. We review what you pay for and what you use, then suggest matching resources to actual use, or alternatives where they make sense."
      },
      {
        "q": "What happens after our project is handed over?",
        "a": "You keep the configuration, documentation and admin access. You can continue with business-hours support from us, with a first response within 24 business hours, or run it with your own team."
      },
      {
        "q": "Do you resell licenses or sell vendor support?",
        "a": "No. You buy licenses and vendor support directly from the vendor or an authorized reseller. We advise on which fit your team and help set them up. All trademarks belong to their owners."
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
        "label": "Request an IT assessment",
        "to": "/it-assessment"
      }
    ],
    "cta": "Comparing commercial and open-source options? We will help you choose on facts."
  }
]
