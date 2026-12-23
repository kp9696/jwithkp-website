# JwithKP Technology website (jwithkp.com)

React + Vite + TypeScript + Tailwind site in `site/`, prerendered to static HTML at build, with Cloudflare Pages Functions for enquiries and the staff dashboard. Cloudflare Pages builds `site/` from `main` (root directory `site`, build `npm run build`, output `dist`).

## Workflow
- Setup once: `cd site && npm ci`. Check with `npm run typecheck` (covers the site and `functions/`) and `npm run build`. Local API test: `npm run build`, then `npx wrangler pages dev dist` (see `site/BACKEND.md`).
- Develop on the assigned branch. `main` deploys to production: push or merge to `main` only when asked (the owner merges pull requests).
- Be economical: no screenshots or browser checks unless asked, read only the lines needed, grep before reading.

## Structure
- Pages: `site/src/pages`. Routes and SEO metadata (title, description, schema) per URL: `site/src/routes.tsx`. Shared UI: `src/components` (Shadcn-style primitives in `ui/`). Icons: add the Lucide name to `src/components/Icon.tsx`.
- Content: `src/content/*.ts` (site facts in `site.ts`, service and solution pages in `servicePages.ts`, home sections in `home.ts`, nav in `nav.ts`). Do not hard-code phone, email, address or GSTIN elsewhere; empty `address`/`gstin` are hidden.
- Home sections choose items by `featured` flags in `src/content/home.ts`, never by matching display text.
- Long-form pages (blog posts, projects, technologies, industries, security, privacy, terms): body HTML in `src/content/generated/<slug>.json`, metadata in `generated/index.json`. Edit those JSON files directly. Bodies load on demand (`src/lib/content.ts`).
- Adding a page: add a route in `routes.tsx` (and `content` slug if it has a generated body); the sitemap and prerender pick it up. Also add it to `public/llms.txt` and nav/footer if needed. Title at most 60 chars, description 120-160.
- Keep every existing URL (extensionless). Renames are 301s in `public/_redirects`: `/blog`, `/technology-stack`, `/case-studies`. Blog posts stay `/blog-*`. `public/_headers` holds security headers and cache rules.
- Backend: `site/functions/` (enquiries API, Turnstile, Resend email, D1, admin dashboard at `/admin`). Database migration in `site/migrations/`. Setup and secrets: `site/BACKEND.md`.
- Tools: `src/pages/Estimator.tsx` uses `src/lib/estimatorEngine.ts` (vendor prices and exchange rate live there; refresh them), `Roi.tsx`, `Checklist.tsx`.
- Enquiry forms: shared field component `src/components/ui/form-field.tsx` (FormField + formFieldClass) and hook `src/lib/useEnquiryForm.ts`. Contact prefills `service` from `?service=`/`?intent=call` URL params. Assessment hardcodes `service: 'it-assessment'` and prepends an area prefix to the message. Each page fires its own analytics event (`enquiry_submitted` / `it_assessment_submitted`) via the `onTracked` callback.
- Animations: `motion/react` (Framer Motion). All animated components call `useReducedMotion()` and skip positional transforms when the OS preference is set. The global CSS rule in `index.css` covers CSS animations and transitions; `useReducedMotion()` covers WAAPI/JS-driven animations. Motion is split into its own chunk (`manualChunks` in `vite.config.ts`) for cache efficiency; MobileMenu is lazy-loaded so it does not block the initial parse.

## Assets
- Images in `public/images` are cached for a year: add a new filename, never replace one in place. Logo files: `jk-mark.webp` (light backgrounds), `jk-mark-on-dark.webp` (navy header/footer).
- Font: Inter (self-hosted via `@fontsource-variable/inter`). Icons: Lucide.

## Content rules (honesty)
- No fake client logos, testimonials, certifications, project results, prices or numbers.
- No absolute guarantees; no "24x7 SOC"; support wording is "first response within 24 business hours".
- Projects page scenarios are labelled illustrative.

## SEO and sitemap
- `sitemap.xml` is generated at build from `routes.tsx`; set `lastmod` per route (blog posts use `dateModified`). `/admin` and `/404` are noindex and excluded.
- `public/.well-known/security.txt` has an Expires date: renew it yearly.

## Illustrations
- All SVG illustration components live in `site/src/components/illustrations/` (with motion rules in `hrms-motion.css`).
- To add a new illustration, extract only the needed spot component into a tree-shakable library file using the shared `Spot` primitives, and mark decorative containers `aria-hidden="true"`.
- Keep all animations compliant with `@media (prefers-reduced-motion: reduce)` (`hrms-motion.css` and `index.css`).
- Follow honesty rules: never use illustrations to imply fake certifications, SLAs, guarantees, or unverified metrics.

## Wording standards
- Primary CTA: "Book a free call" (everywhere opening `/contact?intent=call`). Secondary CTA for the assessment: "Request an IT assessment"; general contact: "Contact us". Retire "Book a Call", "Book a free 30-minute call" (as button), "Talk to us", "Get in touch", "Free consultation", and "start a conversation" ("free 30-minute call" is allowed in body copy and `/contact` H1/title).
- Open source: lowercase "open-source" as an adjective ("open-source tools") and "open source" as a noun ("we use open source"); use sentence case in headings/nav ("Open-source solutions"), never "Open-Source" or "Opensource" in prose.
- Microsoft naming: "Microsoft 365" everywhere (keep "formerly Office 365" for historical context and official SKUs/commands/URLs).
- Audience: "startups and growing businesses" site-wide; "SMBs" in technical blogs; replace "SME(s)" with "SMBs" (keep "MSME" only for Indian government classification).
- Products: "Proxmox VE", "Proxmox Backup Server" ("PBS" only after first full mention on a page), "VMware".
- Titles and descriptions: every title ends with " | JwithKP" (Home excepted) and stays <= 60 chars; descriptions stay 120-160 chars (decoded).
- Spelling: American English in all prose (headings, body, meta descriptions, `llms.txt`): license, organization, optimize, stabilize, virtualization, center, aging, color, authorized, prioritize, modeled, utilization. Apply to prose only, never code, commands, product names, URLs or quoted text.
- Headings: sentence case for every H2/H3 on marketing pages (first word plus proper nouns and acronyms only). Blog post titles/H1 may keep their case; leave numbered headings in blog posts, convert un-numbered Title Case ones.
- Punctuation: typographic apostrophe ’ in rendered prose, never mixed with straight '; spaced em dash " — ". Do not change inside code, JSON keys, attribute values or product names.
- Related posts: share a topic or tag with the current post; showing two is fine, never fill slots with unrelated posts just to reach three.
- Support wording: business-hours support only; "first response within 24 business hours"; never imply a 24x7 SOC.
- Voice: write to the reader ("we" and "you"), short sentences (aim for under 22 words), active verbs, plain words. Say what happens and what the reader gets. Avoid buzzwords and unsupported superlatives.
- Fixed terms (use exactly): "IT assessment", "written scope", "handover", "business-hours support", "open-source solutions", "commercial solutions", "managed IT".
- Labels: navigation, footer, breadcrumb, button and link labels use sentence case ("IT cost estimator", "Privacy policy", "Accept all"). Estimator CTA: "Get a cost estimate". Generic labels ("Learn more", "Read more", "Click here", "Submit", "Get started") are not allowed; name the object instead ("See backup services").
- Banned phrases and labels live in `site/src/content/conventions.ts` (`BANNED_PHRASES`, `BANNED_LABELS`) and are enforced by `npm test` (`src/lib/wording.test.mjs`). Add to those lists instead of repeating them here.
