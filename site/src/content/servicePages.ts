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
                "title": "Discovery & Assessment",
                "description": "Review existing servers, virtualization, storage, backup status and workloads."
          },
          {
                "title": "Architecture & Written Scope",
                "description": "Define server sizing, redundancy, migration sequence and fixed scope in writing."
          },
          {
                "title": "Implementation & Validation",
                "description": "Deploy or migrate in planned windows with restore testing and rollback readiness."
          },
          {
                "title": "Handover & Support",
                "description": "Hand over runbooks, network/VM maps and admin credentials, with optional ongoing support."
          }
    ],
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
    "lede": "Reliable servers, Proxmox/VMware virtualization, cloud, Microsoft 365, backup and monitoring — built for predictable costs, reliable operation and clean migrations, with documentation aligned to the agreed scope.",
    "h2": [
      "Infrastructure that",
      "runs without drama"
    ],
    "sub": "From a first server setup to moving off VMware, we plan it, build it in stages and hand it over with documentation aligned to the agreed scope.",
    "cards": [
      {
        "icon": "Server",
        "svg": "/images/icons/platform-and-it/settings-admin-icon-rich.svg",
        "title": "Servers & Infrastructure",
        "text": "Windows Server and Linux setup with hardening, patching, AD/DNS/DHCP hygiene and a clean cutover plan."
      },
      {
        "icon": "Layers",
        "title": "Virtualization & Private Cloud",
        "text": "Proxmox VE and VMware-to-Proxmox migrations with workload compatibility checks, downtime planning and licensing savings."
      },
      {
        "icon": "Cloud",
        "svg": "/images/icons/platform-and-it/cloud-infrastructure-icon-rich.svg",
        "title": "Cloud Solutions",
        "text": "Microsoft Azure and AWS deployment focused on right-sizing, governance and monthly cloud spend control."
      },
      {
        "icon": "HardDrive",
        "svg": "/images/icons/platform-and-it/enterprise-audit-center-icon-rich.svg",
        "title": "Backup & Disaster Recovery",
        "text": "3-2-1 backup architecture with Proxmox Backup Server or Veeam, defined RPO/RTO targets and scheduled restore testing."
      },
      {
        "icon": "Mail",
        "title": "Microsoft 365 & Business IT",
        "text": "Entra ID, MFA, Conditional Access and Intune for clean user onboarding/offboarding and email/data security."
      },
      {
        "icon": "Activity",
        "svg": "/images/icons/project-core/dashboard-icon-rich.svg",
        "title": "Infrastructure Monitoring",
        "text": "Zabbix and ntopng monitoring tuned to avoid alert fatigue while catching capacity and outage risks early."
      },
      {
        "icon": "FileText",
        "svg": "/images/icons/people-and-admin/document-library-icon-rich.svg",
        "title": "Documentation & Handover",
        "text": "Runbooks, network/VM diagrams and admin credentials handed over in full so your team retains complete control."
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
        "a": "Business Basic (₹170/user/month) covers email, Teams and web apps — enough for teams that work in the browser. Business Standard (₹860/user/month) adds desktop Word, Excel and Outlook, which most office-based staff need. Business Premium (₹1,830/user/month) includes Defender for Business endpoint security and Entra ID P1 for Conditional Access. We recommend based on your roles, not a default plan for everyone. Prices are Microsoft India list rates for annual commitments, paid yearly, checked on 18 December 2026. GST extra. Microsoft may change pricing and plan availability."
      },
      {
        "q": "Can you migrate our email from Gmail to Microsoft 365?",
        "a": "Yes. We set up the tenant and accounts first, run email migration in the background, then switch the MX record once everyone is ready. A clean migration for a 10–20 person team usually takes one to two days, depending on mailbox sizes and how much history is moved."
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
    "deliverySteps": [
          {
                "title": "Discovery & Assessment",
                "description": "Map internet lines, switches, Wi-Fi coverage, VLANs and current firewall rules."
          },
          {
                "title": "Architecture & Written Scope",
                "description": "Design segmented networks, VPN access and WAN failover with clear deliverables."
          },
          {
                "title": "Implementation & Validation",
                "description": "Configure firewalls, switches and access points with planned cutover testing."
          },
          {
                "title": "Handover & Support",
                "description": "Provide network diagrams, rule documentation and business-hours support."
          }
    ],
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
    "lede": "Reliable, segmented wired and wireless networks, firewalls, VPNs and dual-ISP WAN failover — designed to reduce downtime, strengthen security posture and scale across offices, with documentation aligned to the agreed scope.",
    "h2": [
      "Secure networks for",
      "offices and branches"
    ],
    "sub": "Design first, then installation, so the network fits the business and not the other way round.",
    "cards": [
      {
        "icon": "Network",
        "title": "Network Architecture",
        "text": "Complete network topology diagram, IP/subnet plan and structured cabling layout for offices and multi-site links."
      },
      {
        "icon": "Shield",
        "title": "Firewall Installation & Management",
        "text": "Rule audit, NAT and VPN policies, firewall hardening and firmware hygiene using pfSense, OPNsense, Fortinet or Sophos."
      },
      {
        "icon": "GitFork",
        "title": "VLAN & Network Segmentation",
        "text": "Isolate guest Wi-Fi, staff, servers/NAS, CCTV/IoT and management interfaces to shrink blast radius."
      },
      {
        "icon": "Lock",
        "title": "VPN & Secure Connectivity",
        "text": "IPsec site-to-site tunnels and SSL/WireGuard remote access with MFA and least-privilege routing."
      },
      {
        "icon": "ArrowLeftRight",
        "title": "WAN Failover & Optimization",
        "text": "Dual-ISP load balancing, automatic failover triggers and 4G/5G or leased-line backup continuity."
      },
      {
        "icon": "Activity",
        "title": "Network Monitoring & Traffic Analysis",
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
        "a": "Fortinet or Sophos suit teams that want a vendor support contract and a management console. pfSense or OPNsense suit teams that want flexibility without per-device licences. We recommend based on your requirements and budget."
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
    "cta": "Setting up a new office, replacing an aging firewall, or need WAN failover? Let’s discuss your requirements."
  },
  {
    "kind": "services",
    "slug": "cybersecurity",
    "deliverySteps": [
          {
                "title": "Discovery & Assessment",
                "description": "Identify endpoints, exposed services, identity gaps and logging visibility."
          },
          {
                "title": "Architecture & Written Scope",
                "description": "Plan Wazuh SIEM, hardening baselines and alert ownership in writing."
          },
          {
                "title": "Implementation & Validation",
                "description": "Deploy agents, tune alert rules and validate file integrity and endpoint logs."
          },
          {
                "title": "Handover & Support",
                "description": "Hand over runbooks, dashboards and ongoing security review workflows."
          }
    ],
    "path": "/services/cybersecurity",
    "key": "cybersecurity",
    "crumb": "Cybersecurity",
    "icon": "ShieldCheck",
    "title": "Cybersecurity & Security Monitoring Services",
    "description": "Wazuh SIEM, endpoint security, file integrity monitoring, vulnerability hardening and access control for growing businesses in India. Start with a free call.",
    "badge": "Cybersecurity",
    "h1": [
      "Security planned in,",
      "not bolted on"
    ],
    "lede": "Endpoint security, Wazuh SIEM, file integrity monitoring, vulnerability hardening and access control — practical controls with clear alert and response boundaries, without false \"100% unhackable\" promises.",
    "h2": [
      "Practical security for",
      "growing businesses"
    ],
    "sub": "We focus on the controls that reduce real risk first, and tell you plainly what each one does and does not cover.",
    "cards": [
      {
        "icon": "Laptop",
        "title": "Endpoint Security",
        "text": "Microsoft Defender baseline, AV/EDR policy and device hardening; unmanaged personal or BYOD devices are scoped separately."
      },
      {
        "icon": "Eye",
        "title": "Wazuh SIEM Deployment",
        "text": "Agent deployment, log ingestion, alert tuning and dashboard handover (business-hours support; no 24x7 live SOC claim)."
      },
      {
        "icon": "FileCheck",
        "title": "File Integrity Monitoring",
        "text": "Detect unauthorized changes to critical system configs, web/app directories and logs before they escalate."
      },
      {
        "icon": "KeyRound",
        "title": "Access Control & Identity",
        "text": "MFA, RBAC least-privilege and privileged account hygiene across admin accounts, SSH/RDP and cloud IAM."
      },
      {
        "icon": "ShieldAlert",
        "title": "Vulnerability Assessment & Hardening",
        "text": "CIS-aligned configuration hardening and patch prioritization (internal hardening, distinct from third-party pen-testing)."
      },
      {
        "icon": "Search",
        "title": "Security Event Investigation",
        "text": "Triage, root-cause timeline, containment steps and documented after-action notes for security incidents."
      },
      {
        "icon": "BookOpen",
        "title": "Security Policies & Baseline",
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
    "deliverySteps": [
      {
        "title": "Discover & Map",
        "description": "Understand your current bottleneck, users, data sources, and edge cases before writing code."
      },
      {
        "title": "Scope & Architecture",
        "description": "Lock in a written scope, system design, milestones, and deliverables so expectations stay clear."
      },
      {
        "title": "Build, Test & Cutover",
        "description": "Develop in stages, run UAT with your team, verify data migration, and go live cleanly."
      },
      {
        "title": "Hand Over & Support",
        "description": "Deliver source code, documentation, credentials/access notes, and optional ongoing support."
      }
    ],
    "path": "/services/software-development",
    "key": "software-development",
    "crumb": "Software Development",
    "icon": "GitBranch",
    "title": "Custom Software & Web App Development",
    "description": "Custom web applications, ERP, CRM, HRMS and SaaS platforms built around your workflow, from a written scope to handover. Book a free consultation.",
    "badge": "Software Development",
    "h1": [
      "Custom Software Built Around Real Workflows —",
      "Without Vendor Lock-In"
    ],
    "lede": "Replace scattered spreadsheets, manual handoffs, and rigid off-the-shelf tools with web apps, internal systems, and integrations scoped clearly upfront and handed over with documentation aligned to the agreed scope.",
    "h2": [
      "Applications that",
      "fit how you work"
    ],
    "sub": "We replace spreadsheets and manual steps with tools your team will actually use.",
    "cards": [
      {
        "icon": "AppWindow",
        "title": "Custom Web Applications",
        "text": "Internal portals and workflow apps with role-based access, clean UI, API/database setup, and handover documentation aligned to the agreed scope."
      },
      {
        "icon": "Database",
        "title": "ERP & CRM Systems",
        "text": "Connect sales, inventory, and billing with configured workflows, migrated master data, user roles, and operational runbooks."
      },
      {
        "icon": "Users",
        "title": "HRMS (Ready-Made or Custom)",
        "text": "Automate attendance, leave, and payroll using JwithKP HRMS or custom modules for unique rules, complete with admin guides."
      },
      {
        "icon": "Layers",
        "title": "SaaS Platforms",
        "text": "Multi-tenant products built with tenant isolation, authentication and permissions, core modules, and deployment notes."
      },
      {
        "icon": "Plug",
        "title": "Integrations & APIs",
        "text": "Eliminate manual re-entry across accounting, CRM, and messaging using documented API connectors, webhooks, and error handling."
      },
      {
        "icon": "Wrench",
        "title": "Maintenance & Support",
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
        "text": "Pages built for speed, with optimised images, lean code and HTTPS. Hosting is agreed for each project."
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
        "a": "We can, on a small support plan, or you can take it over with documentation aligned to the agreed scope."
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
                "title": "Discovery & Assessment",
                "description": "Audit devices, Microsoft 365/cloud accounts, backups and support pain points."
          },
          {
                "title": "Architecture & Written Scope",
                "description": "Define covered systems, monitoring scope and support terms for Monday to Saturday, 10 AM to 7 PM."
          },
          {
                "title": "Implementation & Validation",
                "description": "Onboard Zabbix monitoring, backup checks and documented ticket workflows."
          },
          {
                "title": "Handover & Support",
                "description": "Provide ongoing maintenance, patching and periodic infrastructure reviews."
          }
    ],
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
        "a": "Support runs Monday to Saturday, 10 AM to 7 PM. Support terms include a first response within 24 business hours. Escalation paths and response targets are set out in your support agreement."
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
        "a": "When you want a vendor support contract, a management console or built-in compliance features. See our commercial solutions."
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
    "parent": { "label": "Solutions" },
    "path": "/solutions/commercial",
    "key": "commercial",
    "crumb": "Commercial Solutions",
    "icon": "Building2",
    "title": "Commercial Technology Implementation & Support | JwithKP",
    "description": "Deployment, migration and support for Microsoft 365, Azure, VMware, Fortinet, Sophos and Cisco. JwithKP is an independent IT consultancy.",
    "badge": "Commercial Technology",
    "h1": [
      "Commercial Technology",
      "Implementation & Support"
    ],
    "lede": "We deploy, configure, migrate, integrate, troubleshoot and support commercial platforms, based on the scope agreed with you.",
    "h2": [
      "What we do",
      "for commercial platforms"
    ],
    "sub": "Deployment and configuration, migration and integration, troubleshooting, technical consulting and ongoing support based on agreed scope. JwithKP is an independent IT consultancy and is not an authorized partner of these vendors. All trademarks belong to their respective owners.",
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
        "text": "Firewall and secure networking: deployment, configuration, troubleshooting and support."
      },
      {
        "icon": "ShieldCheck",
        "title": "Sophos",
        "text": "Firewall and endpoint protection: deployment, configuration and support."
      },
      {
        "icon": "Network",
        "title": "Cisco & Aruba",
        "text": "Enterprise switching and wireless networks: deployment, configuration and troubleshooting."
      }
    ],
    "open": null,
    "comm": null,
    "faq": [
      {
        "q": "Why choose a commercial platform?",
        "a": "Some organizations need a vendor support contract, purpose-built hardware or specific compliance features. The licence cost needs to fit your budget, and we help you assess that."
      },
      {
        "q": "Which Microsoft 365 plan is right for an Indian business?",
        "a": "Business Basic (₹170/user/month) covers email, Teams and web apps. Business Standard (₹860/user/month) adds desktop Office apps. Business Premium (₹1,830/user/month) includes Defender for Business endpoint security and Entra ID P1 for Conditional Access. We help you match the plan to each role rather than putting everyone on the same tier. Prices are Microsoft India list rates for annual commitments, paid yearly, checked on 18 December 2026. GST extra. Microsoft may change pricing and plan availability."
      },
      {
        "q": "Can you help us reduce licensing costs?",
        "a": "Yes. We review what you pay for and what you use, and suggest right-sizing or alternatives where they make sense."
      },
      {
        "q": "Do you resell licences?",
        "a": "No. JwithKP is not an authorized reseller. We advise on which licences to buy and help set them up; licences are purchased through the vendor or an authorized reseller. Ask us on a free call."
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
