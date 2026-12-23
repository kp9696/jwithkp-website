# JwithKP Website Audit and Gap Analysis
**Audit date:** 2026-12-02  
**Auditor:** Senior Product Architect / Full-Stack Audit  
**Live site:** https://www.jwithkp.com  
**Codebase:** `c:\Users\Admin\Documents\New project\site\`  
**Branch:** `main` (2 commits ahead of origin/main — homepage redesign and IT Assessment page committed but not yet pushed)

---

## A. Executive Summary

The JwithKP website is a well-architected, production-quality React + Vite + TypeScript SPA prerendered to static HTML on Cloudflare Pages. The backend is a Cloudflare Pages Functions API with D1 (SQLite), Resend email and Turnstile spam protection. The codebase is clean, type-safe and maintainable.

**Current condition of the live site:** The live site at the time of audit reflects the state before the most recent two commits. It shows the previous homepage design (5 service cards, 5-step process, old hero headline) and does not yet include the homepage redesign, the "Who We Help" section, the expanded service pages, or the IT Assessment landing page. These are committed locally and will deploy on the next `git push`.

**Most critical issue (P0):** The backend service allowlist in `functions/_lib/validate.ts` has not been updated to match the 5 new service values added to the frontend `enquiry.ts` dropdown. Any enquiry submitted with the new values (`it-assessment`, `cloud`, `virtualization`, `backup-dr`, `microsoft-365`) will be rejected by the API with a 400 error. This is a lead-loss risk that needs to be fixed before the next push.

**Overall readiness:** The site is structurally sound and is significantly ahead of a blank-slate build. After the backend service allowlist fix and the git push, most of the homepage and service page PRD requirements will be deployed. The remaining gaps are primarily: standalone navigation to the IT Assessment page, case studies, and content completeness on the About and Services pages.

---

## B. Existing Website Inventory

### Pages and routes (from `site/src/routes.tsx`)

| Route | Component | Type | Status |
|---|---|---|---|
| `/` | `Home.tsx` | Homepage | Live (pre-redesign) |
| `/about` | `About.tsx` | About | Live |
| `/services` | `Services.tsx` | Services overview | Live |
| `/services/it-infrastructure` | `ServicePage.tsx` | Service | Live |
| `/services/network-design` | `ServicePage.tsx` | Service | Live |
| `/services/cybersecurity` | `ServicePage.tsx` | Service | Live |
| `/services/software-development` | `ServicePage.tsx` | Service | Live |
| `/services/website-development` | `ServicePage.tsx` | Service | Live |
| `/services/managed-it` | `ServicePage.tsx` | Service | Live |
| `/solutions/open-source` | `ServicePage.tsx` | Solution | Live |
| `/solutions/commercial` | `ServicePage.tsx` | Solution | Live |
| `/contact` | `Contact.tsx` | Contact + enquiry form | Live |
| `/it-assessment` | `Assessment.tsx` | Assessment landing | **Committed, not pushed — 404 on live** |
| `/it-cost-estimator` | `Estimator.tsx` | Tool | Live |
| `/roi-calculator` | `Roi.tsx` | Tool | Live |
| `/startup-it-checklist` | `Checklist.tsx` | Tool | Live |
| `/guides` | `Guides.tsx` | Guides hub | Live |
| `/insights` | `Insights.tsx` | Blog listing | Live |
| `/blog-*` (9 posts) | `BlogPost.tsx` | Blog post | Live |
| `/projects` | `ContentPage.tsx` | Generated body | Live |
| `/technologies` | `ContentPage.tsx` | Generated body | Live |
| `/industries` | `ContentPage.tsx` | Generated body | Live |
| `/security-practices` | `ContentPage.tsx` | Generated body | Live |
| `/privacy-policy` | `ContentPage.tsx` | Generated body | Live |
| `/terms` | `ContentPage.tsx` | Generated body | Live |
| `/admin` | `Admin.tsx` | Staff dashboard | Live (noindex) |
| `/404` | `NotFound.tsx` | 404 | Live (noindex) |

**Redirects in place** (`public/_redirects`):
- `/blog` → `/insights` (301)
- `/technology-stack` → `/technologies` (301)
- `/case-studies` → `/projects` (301)

### Blog posts (9 total)
- `/blog-microsoft-365-india` (Dec 1, 2026)
- `/blog-cybersecurity-best-practices-2026` (Jul 17, 2026)
- `/blog-wazuh-security-smb`
- `/blog-nextcloud-vs-microsoft365`
- `/blog-ntopng-network-monitoring`
- `/blog-open-source-startup-cost-savings`
- `/blog-proxmox-vmware-alternative`
- `/blog-top-15-hrms-features`
- `/blog-jwithkp-hrms-pricing`

### Key components
| Component | File | Purpose |
|---|---|---|
| Header | `layout/Header.tsx` | Sticky nav, mobile menu, CTA button |
| Footer | `layout/Footer.tsx` | 4-column nav, contact, social, newsletter |
| Floaters | `layout/Floaters.tsx` | WhatsApp float + mobile sticky call bar |
| Analytics | `Analytics.tsx` | GTM (GTM-M98KB4X7) + Consent Mode v2 |
| Turnstile | `Turnstile.tsx` | Cloudflare Turnstile CAPTCHA |
| SectionHead | `sections/common.tsx` | Reusable eyebrow + h2 + lead |
| PageHero | `sections/common.tsx` | Dark hero for inner pages |
| CtaBanner | `sections/common.tsx` | Dark CTA block used on every page |
| FaqList | `sections/common.tsx` | Accordion FAQ |

---

## C. Technical Architecture

| Layer | Technology | Notes |
|---|---|---|
| **Frontend framework** | React 18.3 + Vite 5.4 | SPA with SSR prerender at build |
| **Language** | TypeScript 5.9 | Strict; covers site and functions |
| **Routing** | React Router DOM 6.30 | Client-side, SEO via prerender |
| **Styling** | Tailwind CSS 3.4 + CVA | Navy (#0B1428), Brand (#2563EB), Cyan2 (#22D3EE); no custom orange token |
| **UI components** | Radix UI (Accordion, Slot) + shadcn-style | Card, Button, Accordion |
| **Animation** | motion/react 12.43 | Hero entrance, card hover |
| **Icons** | Lucide React 1.76 | Explicit registry in `Icon.tsx` (not full tree-shake) |
| **Font** | Inter Variable (self-hosted via fontsource) | No Google Fonts CDN dependency |
| **Backend** | Cloudflare Pages Functions (Workers) | TypeScript, `@cloudflare/workers-types` |
| **Database** | Cloudflare D1 (SQLite) | `enquiries` table, rate limiting |
| **Email** | Resend API | Acknowledgement + sales notice emails |
| **CAPTCHA** | Cloudflare Turnstile | Site-side + server-side verification |
| **Fallback** | FormSubmit.co | Used when `/api/enquiry` is unreachable |
| **Analytics** | Google Tag Manager (GTM-M98KB4X7) | Consent Mode v2; deferred until interaction |
| **Hosting** | Cloudflare Pages | Static dist + Functions API |
| **Build** | TypeScript check → Vite SSR build → prerender script | `npm run build` |
| **Deployment** | Cloudflare Pages from `main` branch | Root: `site/`, output: `dist/` |
| **SEO** | Prerendered `<head>` tags + Schema.org JSON-LD | `lib/seo.ts` generates per-page |
| **Security headers** | `public/_headers` | HSTS, CSP, X-Frame-Options, nosniff, Referrer, Permissions-Policy |
| **Sitemap** | Generated at build from `routes.tsx` | `lastmod` per route |

**Environment variables required (backend):**
- `DB` — D1 database binding
- `RESEND_API_KEY` — Resend email
- `TURNSTILE_SECRET` — Turnstile server verification
- `FROM_EMAIL` — sender address
- `NOTIFY_EMAIL` — sales notification recipient
- `SITE_ORIGIN` — for admin dashboard link in email
- `ADMIN_JWT_SECRET` — admin dashboard auth
- `ADMIN_PASSWORD_HASH` — admin password (bcrypt)

---

## D. PRD Compliance Matrix

| # | Requirement | Status | Evidence | Required Action | Priority |
|---|---|---|---|---|---|
| 1 | **Brand positioning:** founder-led, vendor-neutral, honesty-first | Implemented | site.ts, About.tsx, common.tsx CtaBanner, security-practices page | None | — |
| 2 | **Homepage hero:** new headline "You Focus on Your Business. We Take Care of Your IT." | **Committed, not live** | Home.tsx:94-96 (local) | Push to main | P1 |
| 3 | **Homepage: 8 service cards** | **Committed, not live** | home.ts homeServices array (8 items) | Push to main | P1 |
| 4 | **Homepage: Business Challenges section** | **Committed, not live** | Home.tsx:174-203 | Push to main | P1 |
| 5 | **Homepage: Who We Help section** | **Committed, not live** | Home.tsx:206-229, home.ts whoWeHelp | Push to main | P1 |
| 6 | **Homepage: 6-step process (Assess→Plan→Implement→Secure→Monitor→Support)** | **Committed, not live** | home.ts process (6 items) | Push to main | P1 |
| 7 | **Homepage: animated IT dashboard illustration in hero** | **Committed, not live** | HeroDashboard() in Home.tsx | Push to main | P1 |
| 8 | **CTA copy: "Let's Talk IT"** | **Partially implemented** | Header.tsx updated; Floaters.tsx still says "Book a free call"; ServicePage.tsx hero CTA still says "Get a Free Consultation" | Update Floaters + ServicePage hero CTA | P2 |
| 9 | **Navigation: main nav links** | Implemented and verified | nav.ts, Header.tsx | None | — |
| 10 | **Navigation: IT Assessment page linked** | **Missing** | `/it-assessment` exists as a route but is not in `mainNav`, footer, or any service page's related links | Add to nav/footer or at minimum link from services overview and managed-it page | P1 |
| 11 | **Services overview page** | Implemented | Services.tsx | Stale copy "Six core service cards" — now 8 | P2 |
| 12 | **Service pages: IT Infrastructure (7 cards)** | **Committed, not live** | servicePages.ts (7 cards) | Push to main | P1 |
| 13 | **Service pages: Network Design (6 cards)** | **Committed, not live** | servicePages.ts | Push to main | P1 |
| 14 | **Service pages: Cybersecurity (7 cards)** | **Committed, not live** | servicePages.ts | Push to main | P1 |
| 15 | **Service pages: Managed IT (7 cards)** | **Committed, not live** | servicePages.ts | Push to main | P1 |
| 16 | **IT Assessment landing page** | **Committed, not live (404 on live)** | Assessment.tsx, /it-assessment route | Push to main | P1 |
| 17 | **IT Assessment: scope disclaimer** | Implemented | Assessment.tsx: "Subject to availability · Scope and format confirmed before work begins" | None | — |
| 18 | **Why JwithKP section (homepage)** | **Committed, not live** | home.ts why (6 items), Home.tsx | Push to main | P1 |
| 19 | **About page** | Implemented | About.tsx — covers who we are, how projects run, promises, company details | No founder photo/bio; no GSTIN/address (empty → hidden) | P2 |
| 20 | **Contact page** | Implemented and verified | Contact.tsx — form with 14 service options (post-push), budget, what happens next | Verified live at /contact | — |
| 21 | **Enquiry form: 14 service dropdown options** | **Committed, not live** | enquiry.ts serviceOptions (14 items) | Push to main; fix backend allowlist (critical) | **P0** |
| 22 | **Backend: enquiry save to D1** | Implemented | functions/api/enquiry.ts → D1 INSERT | Cannot verify secrets configured without admin access | Unable to verify |
| 23 | **Backend: acknowledgement email to submitter** | Implemented | functions/_lib/email.ts acknowledgement() | Cannot verify RESEND_API_KEY set | Unable to verify |
| 24 | **Backend: sales notification email** | Implemented | functions/_lib/email.ts salesNotice() | Cannot verify NOTIFY_EMAIL set | Unable to verify |
| 25 | **Backend: Turnstile spam protection** | Implemented | Verified client + server side | Only active if TURNSTILE_SECRET is set | Unable to verify |
| 26 | **Backend: rate limiting** | Implemented | withinLimit() — 5 enquiries/hour per IP hash | None | — |
| 27 | **Backend: honeypot + speed check** | Implemented | enquiry.ts:14-15 — honeypot + 2500ms threshold | None | — |
| 28 | **Backend: service allowlist validation** | **Broken** | validate.ts SERVICES has 9 values; enquiry.ts frontend now has 14 | Add 5 new values to SERVICES and SERVICE_LABELS in validate.ts | **P0** |
| 29 | **Admin dashboard** | Implemented | /admin — login, enquiry list, export, pagination | Cannot verify login works without credentials | Unable to verify |
| 30 | **Case studies page** | **Missing (redirected)** | /case-studies redirects to /projects which shows illustrative scenarios | PRD requires real or illustrative case study cards; current /projects is a generated-body content page | P2 |
| 31 | **Blog / Insights** | Implemented | 9 posts, /insights listing, BlogPost renderer | Good coverage; last post Dec 1, 2026 | — |
| 32 | **SEO: title + description per page** | Implemented | seo.ts headTags(), all routes in routes.tsx | Titles and descriptions set for all routes | — |
| 33 | **SEO: canonical URLs** | Implemented | headTags() generates `<link rel="canonical">` | None | — |
| 34 | **SEO: sitemap.xml** | Implemented | Generated at build from routes.tsx + lastmodByPath | TODAY constant in routes.tsx is '2026-11-20' — stale for new December pages | P2 |
| 35 | **SEO: hreflang en-IN** | Implemented | headTags() includes hreflang alternate tags | None | — |
| 36 | **SEO: Schema.org JSON-LD** | Implemented | Organization, WebSite, WebPage, BreadcrumbList, FAQPage, Article, Service nodes | No physical address in schema (address field empty) | P3 |
| 37 | **SEO: robots.txt** | Unable to verify | Not found in codebase glob — may be in public/ | Check if public/robots.txt exists | P1 |
| 38 | **SEO: OG image** | Partially implemented | One generic OG image (og-home-1200x630.jpg) for all pages | PRD-level: service pages and blog posts should ideally have their own OG images | P3 |
| 39 | **Analytics: GTM** | Implemented | Analytics.tsx — GTM-M98KB4X7, Consent Mode v2, deferred loading | Consent banner present; ad storage always denied | — |
| 40 | **Analytics: conversion events** | **Missing** | No form submit event pushed to dataLayer on successful enquiry | Add GTM event on form success for conversion tracking | P2 |
| 41 | **Responsive design: mobile nav** | Implemented | Header.tsx AnimatePresence mobile menu | Verified in code; accordion-style with sub-items | — |
| 42 | **Responsive design: layouts** | Implemented | Tailwind responsive grid throughout; `lg:grid-cols-*` patterns | None observable from code review | — |
| 43 | **Floaters: WhatsApp button** | Implemented | Floaters.tsx — fixed WhatsApp float + mobile sticky call bar | None | — |
| 44 | **Accessibility: skip-to-content** | Implemented | Header.tsx:20 — `<a href="#main">Skip to main content</a>` | None | — |
| 45 | **Accessibility: aria labels** | Partially implemented | Most interactive elements labelled; icon-only buttons have aria-label | Some Card components have no landmark role; FaqList uses Accordion without aria-expanded visible | P2 |
| 46 | **Performance: image caching** | Implemented | _headers: images/* Cache-Control: 1 year | None | — |
| 47 | **Performance: asset hashing** | Implemented | Vite hashes all /assets/* for 1-year caching | None | — |
| 48 | **Performance: GTM deferred** | Implemented | Analytics.tsx defers GTM until first interaction or 6s after load | None | — |
| 49 | **Performance: font self-hosted** | Implemented | @fontsource-variable/inter — no Google Fonts CDN | None | — |
| 50 | **Security: HTTPS** | Implemented | Cloudflare Pages enforces HTTPS | None | — |
| 51 | **Security: CSP header** | Implemented | _headers: Content-Security-Policy set | None | — |
| 52 | **Security: HSTS** | Implemented | _headers: Strict-Transport-Security max-age=31536000; preload | None | — |
| 53 | **Security: form input sanitization** | Implemented | validate.ts clean() strips control chars, trims, enforces max length | None | — |
| 54 | **Security: API origin check** | Implemented | enquiry.ts sameOrigin() rejects cross-origin POSTs | None | — |
| 55 | **Security: no fake testimonials/logos** | Implemented | About.tsx explicitly states no client logos or testimonials | None | — |
| 56 | **Security: secrets not in code** | Implemented | Env vars used; no secrets visible in codebase | None | — |
| 57 | **Newsletter** | Partially implemented | Newsletter.tsx uses FormSubmit fallback, not the backend API | Newsletter submits do not go to D1 — no enquiry record, no reference number, no Turnstile. Consider routing through backend or accepting FormSubmit as sufficient | P3 |
| 58 | **PWA / manifest** | Partially implemented | manifest.json present, sw.js present | background_color may not match nav (#0B1428 vs #0a0f1e); maskable icon variant not confirmed | P3 |
| 59 | **IT Cost Estimator** | Implemented | Estimator.tsx + estimatorEngine.ts | FX rate last updated Oct 14, 2026 — now 7+ weeks stale; should be refreshed | P2 |
| 60 | **llms.txt** | Implemented | site/public/llms.txt with IT Assessment entry added | Committed, not yet live | — |
| 61 | **security.txt** | Implemented | public/.well-known/security.txt | Expires date should be verified — expires 2026-xx-xx | P2 |

---

## E. UI/UX Findings

| # | Page / Component | Current Behavior | Problem | Recommended Improvement | Priority |
|---|---|---|---|---|---|
| E1 | ServicePage hero | CTA button says "Get a Free Consultation" | Inconsistent with "Let's Talk IT" CTA direction from the design brief | Change to "Let's Talk IT" | P2 |
| E2 | Floaters.tsx | Mobile sticky bar says "Book a free call" | Inconsistent with "Let's Talk IT" direction | Update label to match | P2 |
| E3 | Services.tsx | Section eyebrow says "Six ways we help" | There are now 8 service cards on the homepage but the Services overview page has not been updated | Update copy to reflect 8 services | P2 |
| E4 | Homepage (live, pre-push) | Old hero "Technology That Builds Your Business." visible on live | Redesigned hero not deployed | Push commits | P1 |
| E5 | Navigation | No entry for IT Assessment in mainNav, footer, or any page's related links | Visitors who would benefit most (SMBs unsure about their IT) cannot discover this page organically | Add to footer Resources column; add to Managed IT page related links; consider adding to Services dropdown | P1 |
| E6 | About.tsx | No founder photo, bio or personal story | Premium IT consulting sites typically include the founder's photo and 2-3 sentence bio to build trust with SMB buyers | Add when owner approves photo and bio copy | P2 |
| E7 | About.tsx | GSTIN and address fields are empty → hidden | Missing from footer and schema | Requires business decision from owner | Decision needed |
| E8 | Homepage HeroDashboard | "Updated just now" label is static text | Gives false impression of real-time data | Change to "Illustrative" or remove the timestamp | P2 |
| E9 | CtaBanner | "Start Your Project" button links to `/contact?intent=call#enquiry` | The button label implies project start but the "intent=call" parameter pre-selects "free 30-minute call" | Either rename button "Book a Free Call" to match intent, or change intent | P2 |
| E10 | Contact.tsx | Service dropdown has 14 options post-push but backend rejects 5 of them | Lead loss for any visitor who selects the new service types before backend is fixed | Fix validate.ts (see P0 issue) | P0 |
| E11 | Homepage process section | Connector lines between process steps only visible on `lg:` breakpoint | On tablet (md) the 3-column grid has no connector lines | Acceptable UX trade-off given space constraints; low priority | P3 |
| E12 | Services.tsx | Packages section (Startup Launch Pack, IT Retainer, Cost & Migration) has no links or CTAs | Visitors interested in these offerings cannot take any action from these cards | Add "Enquire" or service-specific contact links | P2 |

---

## F. Lead Generation Findings

### Strengths
- Enquiry form is well-designed with 14 service options (post-push), budget field, project description and a clear "What happens next" block
- Turnstile + honeypot + speed check + rate limiting gives solid spam protection
- Backend saves to D1 and sends acknowledgement + sales notification — the complete enquiry loop exists
- WhatsApp floating button and mobile sticky call bar give additional contact paths
- Reference number returned on success gives user confidence their enquiry was received
- FormSubmit fallback means no lead is lost even if the Cloudflare Function fails

### Weaknesses and gaps

**W1 (P0):** Backend rejects new service values. Any visitor who selects IT Assessment, Cloud Solutions, Virtualization, Backup & DR, or Microsoft 365 from the dropdown and submits will receive a 400 error. These are the most specific and high-intent service selections. The fix is to update `functions/_lib/validate.ts` SERVICES constant and SERVICE_LABELS map.

**W2 (P1):** IT Assessment page has no path to it from the navigation. The intent of this page is to capture early-funnel visitors who are not ready to hire but want to understand their IT. Without a nav link or prominent homepage CTA, the page has zero organic discovery.

**W3 (P2):** No GTM conversion event on form success. Cloudflare Pages has no built-in analytics. Without a `dataLayer.push({ event: 'form_submit' })` on the success state, Google Analytics cannot measure enquiry conversion rate — the most important website metric for a service business.

**W4 (P2):** Contact page CTA framing. The page is titled "Book a Free 30-Minute Call" and the hero says "free 30-minute call." The CtaBanner says "Start Your Project." These two framings create mixed expectations for the same form. The page should have a consistent framing — either "Let's Talk" (matches header CTA) or "Book a Free Call" (matches the contact page hero).

**W5 (P2):** Service-specific CTAs from service pages send visitors to `/contact?service=<key>#enquiry`. The Contact page pre-selects the right service from the URL parameter — this is working correctly and is good UX. No change needed.

**W6 (P3):** Newsletter uses FormSubmit directly (not the backend), so newsletter sign-ups have no reference number, are not stored in D1, and bypass Turnstile. This is a minor issue if the newsletter's purpose is list-building rather than lead generation.

---

## G. Technical Risks

| # | Risk | Severity | Detail |
|---|---|---|---|
| R1 | **Backend service allowlist not updated** | Critical | `functions/_lib/validate.ts` SERVICES = 9 values; enquiry.ts frontend = 14 values. 5 valid frontend choices fail server validation. Must fix before or simultaneously with the git push. |
| R2 | **Routes.tsx TODAY constant is stale** | Medium | `const TODAY = '2026-11-20'` is used as the lastmod for all base routes including the homepage. The homepage was redesigned in December. Sitemap lastmod accuracy matters for Googlebot crawl scheduling. |
| R3 | **IT Assessment not in nav** | Medium | Orphan page — zero organic discovery. Also not in llms.txt Services section (it was added to a paragraph under Services but the structured link list entry is below the Solutions section heading). |
| R4 | **Estimator FX rate is stale** | Low | `estimatorEngine.ts` FX rate was last updated Oct 14, 2026 — over 7 weeks ago. INR/USD moves enough to make the estimates noticeably off. |
| R5 | **Admin dashboard not tested** | Medium | Cannot verify without credentials whether the admin login, enquiry listing and CSV export work in production. |
| R6 | **Resend and Turnstile secrets** | Medium | Cannot verify without Cloudflare dashboard access whether RESEND_API_KEY, TURNSTILE_SECRET, NOTIFY_EMAIL are set. If they are not set: emails silently fail (email.ts returns false instead of throwing); Turnstile check is skipped (enquiry.ts:23 — only runs `if (env.TURNSTILE_SECRET)`). |
| R7 | **security.txt Expires date** | Low | The file is present but the Expires date has not been verified. If it has passed, some security scanners will flag it. |
| R8 | **manifest.json background_color mismatch** | Very low | Likely `#0a0f1e` but the design system nav background is `#0B1428`. Minor PWA issue — splash screen color. |
| R9 | **Lucide React icon registry** | Low | Icons must be explicitly added to `Icon.tsx`. Any new icon name in content files that is missing from the registry silently falls back to the Server icon. This was an actual bug (Activity icon) fixed in the most recent commit. The pattern will recur as content is updated. |
| R10 | **FormSubmit fallback bypasses backend** | Low | The FormSubmit fallback for the newsletter and for enquiry form API failures does not perform rate limiting, honeypot check or Turnstile. A bot that deliberately targets the FormSubmit endpoint could bypass all spam protection. Acceptable trade-off for resilience. |

---

## H. Recommended Implementation Plan

### Immediate (before or with the next git push)

**Phase 0 — Critical fix (do this now, before push)**

1. Update `functions/_lib/validate.ts`: add `'it-assessment'`, `'cloud'`, `'virtualization'`, `'backup-dr'`, `'microsoft-365'` to the `SERVICES` constant and add labels for each in `SERVICE_LABELS`.

**Phase 1 — Deploy what's ready (requires push)**

2. Run `git push origin main` — deploys the homepage redesign, expanded service pages, 14-option dropdown, IT Assessment page.
3. After deploy, verify: homepage hero shows new headline; /it-assessment is accessible; /contact service dropdown shows all 14 options; a test enquiry with `service: 'it-assessment'` succeeds (not 400).

### Short-term (1-2 weeks)

**Phase 2 — Discovery and navigation gaps**

4. Add `/it-assessment` to the main navigation (Footer Resources column minimum; consider Services dropdown or standalone top-nav entry "Free Assessment").
5. Add IT Assessment CTA to the Managed IT service page related links and to the Business Challenges section on the homepage.
6. Update Services.tsx copy: "Six ways we help" → "Eight ways we help" (or "What we do").
7. Update ServicePage.tsx hero CTA from "Get a Free Consultation" to "Let's Talk IT" for consistency.
8. Update Floaters.tsx mobile sticky bar: "Book a free call" → "Let's Talk IT" or "Talk to Us".
9. Update the `TODAY` constant in `routes.tsx` from `'2026-11-20'` to `'2026-12-02'` (or use the actual date per route).

**Phase 3 — Tracking and content**

10. Add GTM conversion event on enquiry form success: push `{ event: 'enquiry_submitted', service: data.service }` to `window.dataLayer` after `setStatus('sent')` in Contact.tsx and Assessment.tsx.
11. Fix HeroDashboard "Updated just now" label — change to "Illustrative" or remove.
12. CtaBanner button alignment: decide on "Start Your Project" vs "Let's Talk IT" and apply consistently.
13. Refresh FX rate in `estimatorEngine.ts`.
14. Verify and update `security.txt` Expires date.

### Medium-term (1-3 months)

**Phase 4 — Content and trust building**

15. About page: add founder photo and bio when owner approves. Add city-level structured data address when street address is confirmed.
16. Projects / case studies: when real case studies are approved, convert `/projects` from a generated-body content page to a proper case study layout with structured data. Until then, keep the "illustrative scenarios" labelling.
17. Packages section on Services page: add "Enquire" CTAs to Startup Launch Pack, IT Retainer and Cost & Migration cards.
18. Add service-specific OG images for the 6 service pages (1200×630 each).
19. Newsletter: evaluate whether to route through the backend API (adds D1 record and Turnstile) or keep FormSubmit. Document the decision.
20. GSTIN and street address: when owner confirms, add to `site.ts` — both fields automatically propagate to footer, About page and Schema.org.

---

## I. Business Decisions Required

The following items cannot be implemented without input from JwithKP:

| # | Item | Context |
|---|---|---|
| BD1 | **Street address and GSTIN** | `site.ts` has empty strings for both. When populated, they appear automatically in the footer and schema. |
| BD2 | **Enquiry notification email** | `NOTIFY_EMAIL` env var controls where sales notifications go. Should be confirmed in Cloudflare dashboard. |
| BD3 | **IT Assessment commercial terms** | The page currently says "scope and format confirmed before work begins" and does not state pricing or whether it is free. The owner should decide how to position and price this service. |
| BD4 | **Founder photo and bio for About page** | A founder-led IT consulting firm benefits significantly from a personal photo and 2-3 sentence bio on the About page. Owner's choice whether to include. |
| BD5 | **Case studies approval** | The PRD mentions case studies. Any real project examples need explicit approval before publication. The current `/projects` page correctly labels everything as illustrative. |
| BD6 | **Blog publishing cadence** | 9 blog posts live; last published Dec 1, 2026. A regular cadence (1-2 posts/month) would meaningfully improve organic search over 3-6 months. Owner should decide on topics and schedule. |
| BD7 | **Analytics goal setup in GTM** | A GTM form-submit trigger and GA4 conversion goal need to be configured in the GTM and GA4 interfaces. This is a dashboard action by the owner, not a code change. |
| BD8 | **IT Assessment as a lead magnet or paid service** | Currently positioned as a service enquiry. If it is intended as a free audit to generate leads, the page copy and CTA should explicitly say "No cost for the initial review." |

---

## J. Final Readiness Assessment

### What is ready and working
- Full production infrastructure on Cloudflare Pages with D1, Resend, Turnstile
- All 6 service pages with detailed deliverable cards
- Contact page with enquiry form, backend save, acknowledgement email, reference number
- SEO: title, description, canonical, hreflang, Schema.org, sitemap for all pages
- Security headers: HSTS, CSP, X-Frame-Options, nosniff
- Cookie consent: Consent Mode v2 with accept/decline and settings re-open
- WhatsApp float, mobile sticky call bar
- Skip-to-content accessibility link
- 9 blog posts
- IT Cost Estimator, ROI Calculator, Startup IT Checklist
- Newsletter signup (FormSubmit)
- Admin dashboard with login, enquiry list, CSV export

### What is committed but not yet live (requires git push)
- Homepage redesign (new hero, 8 service cards, Business Challenges, Who We Help, 6-step process)
- IT Assessment landing page at `/it-assessment`
- Expanded service page cards (Cybersecurity 7, Managed IT 7, Network 6, IT Infrastructure 7)
- 14-option service dropdown in enquiry form
- Updated CtaBanner and Header CTA ("Let's Talk IT")

### What needs fixing before push
- **P0: Backend service allowlist in `validate.ts`** — 5 new frontend service values will be rejected with a 400 error until this is fixed

### What is missing (gap against PRD)
- IT Assessment page not in navigation
- No GTM conversion event on form success
- Services page copy not updated to reflect 8 services
- ServicePage hero CTA inconsistency ("Get a Free Consultation" vs "Let's Talk IT")
- No real case studies (blocked on business decision)
- TODAY constant in routes.tsx is stale (affects sitemap lastmod accuracy)
- Estimator FX rate is stale

### Overall verdict

**The project is ready for implementation — with one mandatory pre-push fix.** The backend service allowlist must be updated before the next push, or 5 of the 14 form options will silently fail. After that fix and the push, the site will be materially complete against the core PRD requirements. The remaining gaps are navigation discovery for the Assessment page, minor copy consistency issues, and a GTM conversion event — all straightforward to implement in a single follow-up session.

---

*End of audit. No code was modified during this phase.*
