# JwithKP Technology Website — Complete Human Audit

**Site:** https://www.jwithkp.com  
**Preview audited:** http://localhost:4173/ (`vite preview`, `site/dist`)  
**Audit date:** 14 December 2026, 13:24–13:35 IST  
**Build snapshot:** current 41-route build, regenerated externally at 13:24:06; 1440/390 crawl completed 13:26  
**Scope:** 41 public URLs from `sitemap.xml` at 1440×900, 1366×768, 768×1024, 390×844 and 360×740, plus keyboard and real-interaction testing  
**Mode:** read-only. No source, CSS, JSON, image, config or existing report was modified. One new report was added.

---

## 1. Executive summary

**Overall score: 82/100 — good, with two fix-before-promotion defects.**

This is a credible, well-built small-business IT consultancy site. The content is unusually honest, the SEO foundation is consistent across all 41 URLs, the security posture is above average for this size of site, and the forms, calculators and checklist are real working tools rather than decoration. There were **no P0 issues**, no broken internal links, no broken images, no console errors and no HTTP failures in the current build.

The two P1 defects are narrow but visible:

1. **`/projects` client logos render at full card width**, expanding the mobile layout and squeezing the case-study badge.
2. **`/blog-install-configure-nextcloud-ubuntu` has a long inline SHA-256 code string** that forces a 610px layout on a 390px/360px phone, causing horizontal scrolling and a clipped checksum.

Both have small, low-risk CSS/HTML fixes. After those, the main work is accessibility contrast, performance on slow mobile, offer clarity between the assessment and packages, and keeping the Guides hub in sync with the 16 published blog posts.

### Issue count

| Priority | Count | Meaning |
|---|---:|---|
| P0 | 0 | Release blocker; data loss, security breach, site unusable |
| P1 | 2 | High-impact visible defect; fix before promotion |
| P2 | 5 | Medium; fix in the next release |
| P3 | 8 | Low/polish; fix when convenient |

**Recommendation:** fix the two P1s first, then the contrast and offer-clarity items. The site is otherwise ready to show to prospects. Do not treat the local performance numbers as production numbers; they were measured without Cloudflare’s CDN.

---

## 2. Scorecard

| Area | Score | Why |
|---|---:|---|
| Visual design and responsive UX | 8/10 | Coherent, professional, responsive; two real mobile width defects on Projects and one blog post. |
| Content, honesty and trust | 9/10 | Clear scope, exclusions, timelines and support wording; no fake logos, testimonials or guarantees. Two real client engagements are shown. |
| SEO and discoverability | 9/10 | 41/41 pages 200, one H1 each, unique titles/descriptions, canonical/robots/OG/Twitter, complete JSON-LD, valid sitemap and robots. A few title/description length outliers. |
| Accessibility | 7/10 | Good semantics, labels, errors, skip link, focus visibility and reduced-motion handling; four contrast failures and two interaction nits. |
| Performance | 6.5/10 | Fast cold desktop (LCP 248 ms locally), but ~993 KB and 607 KB of JS on first load; throttled mobile LCP 4.25 s. Local-only measurement. |
| Security and technical quality | 9/10 | Strong headers config, hardened APIs, rate limits, honeypots, prepared SQL, secure cookies; production controls untested locally. |
| Conversion and clarity | 8/10 | Strong CTAs and useful tools; “no lock-in” conflicts with an initial term, and the assessment offer is ambiguous. |

The overall 82 is a judgement across the seven areas, not a mechanical average.

---

## 3. What works well

- **41/41 routes return 200**, with no page exceptions, failed requests or console errors in the current build.
- **One H1 per page**, unique title/description, canonical, robots, OG and Twitter metadata, and parseable JSON-LD on every audited page.
- **Structured data is appropriate**: Organization, ProfessionalService, WebSite, WebPage, BreadcrumbList, Service, FAQPage and Article, with matching FAQ content.
- **Honest content**: “first response within 24 business hours”, no 24×7 SOC claim, no fake certifications, no invented metrics. Projects clearly separates two verified client engagements from labelled illustrative scenarios.
- **Strong legal/security writing**: DPDP Act 2023 privacy policy effective 7 December 2026; security page explains controls and limits; `security.txt` is valid and expires 14 October 2027.
- **Security engineering**: same-origin checks, honeypot plus elapsed-time trap, IP-hash rate limits, optional Turnstile, prepared D1 statements, PBKDF2-SHA256 (100,000 iterations), constant-time comparison, HttpOnly/Secure/SameSite session cookies, CSRF/XHR headers, escaped email HTML.
- **Forms and tools work**: inline validation, useful errors, service prefill via URL, working checklist persistence, working estimators, newsletter consent checkbox, graceful API-failure messages.
- **Accessibility fundamentals**: skip link, visible focus, semantic header/nav/main/footer, labels and `aria-invalid`, Radix FAQ buttons with `aria-expanded`, reduced-motion handling for CSS and JS motion.
- **Clean link and image health**: no broken internal links; all 97 unique image URLs return 200; external links reachable (LinkedIn returns 999 to automated clients by design, not a broken link).
- **No horizontal overflow** on the other 39 pages at 390px.

---

## 4. Issues, prioritised

### P0 — none

No release-blocking defect was found.

**Verification pass (14 Dec 2026):** 12 DONE, 3 PENDING. The current source and the 13:54 build were inspected; each finding below carries its own status and evidence.

---

### P1-01 — Projects client logos render full-width and expand the mobile page

**Page:** `/projects`  
**Files:** `site/src/index.css:39-40`, `site/src/content/generated/projects.json`  
**Priority:** P1

**Verification status (14 Dec 2026):** [x] DONE — Both client images now carry `c-logo`. At 390px the rendered logos are 102×40 and 40×40, `scrollWidth` equals `clientWidth` (390), and both badges fit inside the cards (right edge 343px). At 1440px the logos are 102×40 and 40×40 with no overflow.

**Evidence**

- The two client logos use `class="h-9 w-auto object-contain"`, but the legacy card rule overrides them:

  ```css
  .legacy .c-card img { @apply mb-4 h-auto max-h-72 w-full rounded-lg object-cover; }
  .legacy .c-card img.c-logo { @apply mb-3 h-10 max-h-10 w-auto max-w-[8rem] object-contain; }
  ```

- The client images do **not** have the `c-logo` class, so the second rule never applies.
- At 1440px, the Zhivo logo renders **320×125px** instead of the intended ~36px-high mark; the ZeroBS logo is similarly oversized. The per-card badge is squeezed beside it.
- At 390px, the logo is **308×120px**, the page’s layout viewport expands from **390 to 415px**, and the card badge is cut/squeezed at the right edge.
- At 360px, the layout expands to **385px**.
- The 1440px page heading badge “Client Case Studies” measures normally; the defect is the logo sizing and the mobile expansion, not a clipped section heading.

**Impact**

Mobile users get a horizontally scrollable card, a cramped badge and client logos that dominate the page. On desktop the oversized logos look accidental and weaken an otherwise credible case-study section.

**Reproduction**

1. Open `/projects` at 390px wide.
2. Inspect either client image: computed width ~308px, height ~120px.
3. Check `document.documentElement.scrollWidth` vs the 390px viewport: 415px.
4. Repeat at 360px: 385px.

**Fix**

- Add `c-logo` to both client `<img>` tags in `site/src/content/generated/projects.json`, for example `class="c-logo h-9 w-auto object-contain"`.
- Or change the generic rule to exclude logos (`.legacy .c-card img:not(.c-logo)`) and keep the existing `c-logo` rule.
- Add intrinsic `width`/`height` attributes to prevent layout shift, and verify at 360/390/768/1440 that `scrollWidth === clientWidth`.
- The existing `c-logo` rule already caps at 40px high / 128px wide and uses `object-contain`, which is the intended treatment.

---

### P1-02 — Nextcloud post’s inline SHA-256 checksum forces 610px layout on phones

**Page:** `/blog-install-configure-nextcloud-ubuntu`  
**File:** `site/src/content/generated/blog-install-configure-nextcloud-ubuntu.json`  
**Priority:** P1

**Verification status (14 Dec 2026):** [x] DONE — At 390px the page now reports `innerWidth`, `clientWidth` and `scrollWidth` all as 390. The checksum inline code is 350px wide (x=16, right=366), and the post renders 11 code blocks with 11 Copy buttons. The new `.legacy :not(pre) > code` wrap rule is present in `index.css:65`.

**Evidence**

- The technical note contains a 64-character inline code checksum, `58401440ce81b7f8d445a8c2a8027572b616ef83592f96b121fd15ec8a1aed35`, inside a paragraph.
- At a 390px viewport, the layout viewport becomes **610px**; at 360px it also becomes **610px**. The page scrolls horizontally by ~220px.
- The inline code box measures **581px** wide at x=23 while the article column is only ~358px wide.
- Computed styles on the code are `white-space: normal`, `word-break: normal`, `overflow-wrap: normal`; nothing allows the 64-character token to break.
- The `<pre>` code blocks are **not** the cause: they already have `overflow-x: auto`, and hiding only `pre` does not fix the page. Hiding all `<code>` elements does.
- The screenshot shows the checksum clipped at the right edge of the phone viewport.

**Impact**

One of the newest, most technical guides becomes horizontally scrollable on mobile, with content cut off at the right edge. That is a poor first impression for a page aimed at technical evaluators.

**Reproduction**

1. Open the Nextcloud post at 390px.
2. Check `window.innerWidth` and `document.documentElement.scrollWidth`: both report 610px.
3. Locate the checksum in “Verify the download”; its inline code box is ~581px wide.

**Fix**

Add a legacy-content rule that allows long inline tokens to break without affecting block code:

```css
.legacy :not(pre) > code {
  overflow-wrap: anywhere;
  word-break: break-word;
}
```

Then re-test at 360px and 390px. Alternatively, render the checksum as its own scrollable block, but the CSS rule is the smaller fix. Re-check the other 15 posts for horizontal scroll after the change.

---

### P2-01 — Four text/background combinations fail WCAG AA contrast

**Pages:** Home, Insights (and the “Worked with” strip)  
**Priority:** P2

**Verification status (14 Dec 2026):** [x] DONE — Current computed ratios: “Facing any of these IT challenges?” 7.58:1, “Worked with” 7.58:1, “Let’s discuss how we can help” 5.17:1, Insights read time 7.58:1. The dark-section slate-400 copy also measures 7.15:1. All four reported failures now pass AA.

**Evidence**

| Location | Text colour | Background | Ratio | AA normal text |
|---|---|---|---:|---|
| Home, dark challenge section body copy | `text-slate-600` `#475569` | navy `#0b1428` | **2.42:1** | fail (4.5 needed) |
| Home, “Let’s discuss how we can help” link | `text-brand` `#2563eb` | navy `#0b1428` | **3.55:1** | fail |
| Home, “Worked with” label, 12px | `text-slate-400` `#94a3b8` | white | **2.56:1** | fail |
| Insights, “16 min read” card meta, 12px | `text-slate-400` `#94a3b8` | white | **2.56:1** | fail |

The same “Facing any of these IT challenges?” line on light sections passes (7.24:1 / 7.58:1). The failure is specific to the dark section and the 12px grey labels.

**Impact**

Low-vision users cannot reliably read challenge copy, the inline call to action, or card metadata. This is a genuine WCAG 2.1 AA failure, not a subjective design complaint.

**Fix**

- On navy, use `text-slate-300` or white for body copy, and a lighter link treatment (white underlined, or a lighter blue with ≥4.5:1).
- On white cards and the “Worked with” strip, use `text-slate-600` (`#475569`, ~7:1) for 12px labels; avoid `text-slate-400` for text.
- Re-check all small grey labels and dark-section links with a contrast tool after the change.

---

### P2-02 — “No lock-in” conflicts with the managed retainer’s initial term

**Pages:** `/it-consultancy-packages`  
**Files:** `site/src/pages/ConsultancyPackages.tsx`, `site/src/content/packages.ts`  
**Priority:** P2

**Verification status (14 Dec 2026):** [x] DONE — The lead now reads “no proprietary-platform lock-in (the Managed IT Retainer has an agreed initial term defined in your written proposal)”, and the retainer copy points to the same written proposal. The contradiction is resolved; the exact term length remains proposal-specific by design.

**Evidence**

- The page lead says: “Clear, structured consultancy packages … with written scope, transparent exclusions and **no lock-in**.”
- The Managed IT Retainer package says: “Monthly contract with an **agreed initial term**.”
- Neither sentence explains what “no lock-in” means or how long the initial term is.

**Impact**

A buyer comparing vendors will read “no lock-in” as “cancel any time”, then discover an initial term. That reads as a contradiction and erodes trust at the decision point.

**Fix**

Use precise wording, for example: “No proprietary-platform lock-in; the managed retainer has a short agreed initial term, then renews monthly.” State the term length and cancellation notice, or remove “no lock-in” from the lead.

---

### P2-03 — The assessment offer is duplicated and unclear on price, duration and what happens next

**Pages:** `/it-assessment`, `/it-consultancy-packages`, `/contact`  
**Files:** `site/src/pages/Assessment.tsx`, `site/src/content/packages.ts`, `site/src/pages/Contact.tsx`  
**Priority:** P2

**Verification status (14 Dec 2026):** [ ] PENDING — The assessment page now states a typical 3–5 working-day turnaround, a quote confirmed in writing after scope discussion, next steps, and links to the packages page; the contact options are renamed “IT Infrastructure Assessment (Custom Scope Review)” and “IT Infrastructure & Security Assessment (3–5 Day Package)”. However, the page still does not say whether the assessment is free or paid, and both assessment options remain in the dropdown. The duplicate/price ambiguity is reduced but not fully resolved.

**Evidence**

- `/it-assessment` offers “Request an Assessment”, covers six areas and promises a written overview with prioritised recommendations, but gives no price, duration or whether it is free.
- `/it-consultancy-packages` sells “IT Infrastructure & Security Assessment” as a one-time service, 3–5 working days, “Request a Custom Quote”, with a named report and deliverables.
- The contact form’s service dropdown contains both “IT Assessment” and “IT Infrastructure & Security Assessment (Package)”, so a visitor cannot tell which one they are choosing.
- Draft internal price ranges exist in `packages.ts` but are intentionally not published.

**Impact**

The visitor cannot tell whether the assessment is a free lead magnet, a paid 3–5 day engagement, or both. That stalls the highest-intent conversion path and creates avoidable back-and-forth.

**Fix**

Pick one canonical explanation and link the two pages:

- State whether the assessment is free or paid, the expected turnaround and what the visitor receives.
- If it is a paid package, show a “from” price or explain that the quote is confirmed after a short scoping call.
- Remove the duplicate contact-form option, or rename them explicitly (for example “Free 30-minute IT review” vs “Paid infrastructure & security assessment”).
- Add a clear next-step sentence after form submission: who replies, within what time, and what information to prepare.

---

### P2-04 — Guides hub links only 8 of the 16 published posts

**Page:** `/guides`  
**File:** `site/src/content/guides.ts`  
**Priority:** P2

**Verification status (14 Dec 2026):** [x] DONE — `/guides` now renders 16 unique blog links, including all four install guides, the HRMS pricing guide, and all four Microsoft 365/Azure guides.

**Evidence**

- The site has 16 blog posts. `/guides` links 8 of them (7 guide cards plus the HRMS pricing post via a situation card).
- Missing from the hub:
  - `/blog-how-to-setup-microsoft-365-in-your-organization`
  - `/blog-microsoft-365-vs-google-workspace`
  - `/blog-microsoft-365-india`
  - `/blog-create-azure-network-connection-windows-365`
  - `/blog-install-configure-nextcloud-ubuntu`
  - `/blog-install-proxmox-ve-bare-metal-server`
  - `/blog-install-configure-wazuh-siem-ubuntu-server`
  - `/blog-install-configure-proxmox-backup-server`
- The four install guides are the most practical, search-friendly content on the site.
- The hub is otherwise well organised into “Start here”, “Infrastructure and cost”, “Security” and “Collaboration and HR software”.

**Impact**

A visitor who lands on Guides to find implementation instructions cannot reach the newest install guides, and internal links that should pass authority to those pages are missing.

**Fix**

Add a “Step-by-step install guides” group (Nextcloud, Proxmox VE, Wazuh SIEM, Proxmox Backup Server) and a “Microsoft 365 / Azure” group. Ideally generate the cards from the same index as Insights so new posts cannot be missed again.

---

### P2-05 — Slow-mobile performance risk: heavy JS payload and 4.25 s LCP

**Page:** Home (worst case), all pages share the shell  
**Priority:** P2 (risk, not a functional bug)

**Verification status (14 Dec 2026):** [ ] PENDING — The current build still transfers ~922–935 KB and ~611 KB of JS with cache disabled, and a 390px Fast 3G/4× CPU run measured LCP 3.78 s (desktop LCP 176 ms locally). This is not materially improved, and no production Lighthouse/PageSpeed measurement is available.

**Evidence (local preview, no CDN)**

- Cold desktop 1440px: FCP 248 ms, LCP 248 ms, load 279 ms, CLS 0.042.
- Initial home transfer: **~993 KB**, including **~607 KB JS** (`index` 438 KB, `motion` 132 KB, `generated` 41 KB) and ~203 KB images.
- Throttled mobile (Fast 3G: 1.6 Mbps, 150 ms RTT, 4× CPU): FCP 2.4 s, **LCP 4.25 s**, load 5.5 s, CLS 0.042.
- 12 initial resources. The LCP element is the hero SVG/illustration rather than a text block.

**Caveat**

`vite preview` is not Cloudflare Pages, so there is no CDN, Brotli at the edge, or production caching. The observer setup may also duplicate some entries. Treat these as directional, not a production Lighthouse score.

**Impact**

On a mid-range phone on a slow connection, the main hero may take over four seconds to paint. That is enough to lose a meaningful share of first-time visitors, especially for a site selling responsiveness and IT competence.

**Fix**

- Confirm production numbers with PageSpeed Insights/Lighthouse against `https://www.jwithkp.com`.
- Preload the hero image/SVG and serve a compressed, correctly sized asset.
- Consider not shipping the full motion chunk on first load, or render a static hero until interaction/idle.
- Keep the SVG illustration accessible, but check whether it needs to be the LCP element at all.
- Re-measure after P1 fixes; avoid optimizing from local preview alone.

---

### P3-01 — Cookie consent steals focus from a form 1.2 s after load

**Component:** `site/src/components/Analytics.tsx`  
**Priority:** P3

**Verification status (14 Dec 2026):** [x] DONE — The auto-open banner is now a non-modal `role="region"` with no `aria-modal`; on a first visit to `/contact` it opened while `document.activeElement` remained `#name`. Only the manual Cookie Settings path focuses the panel.

**Evidence**

- On a first visit with no saved choice, the consent dialog opens after 1.2 s and calls `dialogRef.current?.focus()`.
- While typing “A” into `#name` on `/contact`, the dialog opened and moved focus to the dialog; the typed input stopped.
- The dialog is otherwise well built: `role="dialog"`, `aria-modal="true"`, accessible label, focus trap, Accept All / Necessary Only, Escape chooses “Necessary Only”, and focus is restored on choice.
- Mobile footprint is 390×141 px at the bottom (~17% of a 844px screen); desktop is 69px high.

**Impact**

A first-time visitor who starts the contact form immediately is interrupted mid-keystroke. This is recoverable but feels intrusive.

**Fix**

Do not auto-focus a consent banner that is not the result of a user action. Either leave focus on the page and treat it as a non-modal banner, or delay opening until the visitor interacts with a consent-related control. If it must be modal, do not open it while an editable field has focus.

---

### P3-02 — Mobile menu does not close on Escape and has no focus/scroll management

**Component:** `site/src/components/layout/MobileMenu.tsx`  
**Priority:** P3

**Verification status (14 Dec 2026):** [x] DONE — At 390px, opening the menu sets `aria-expanded="true"` and `body.style.overflow="hidden"`. Escape closes it, restores the body overflow, and returns focus to the “Open menu” toggle.

**Evidence**

- Open the mobile menu at 390px and press Escape: the panel stays open.
- The toggle exposes `aria-expanded` / `aria-controls`, and links are real links; this is a disclosure, not a modal, so the lack of `role="dialog"` is acceptable.
- After closing via the toggle, focus handling is inconsistent; a programmatic close left focus on `BODY` in one test.
- The menu panel is 781px tall at 390×844 and has its own `overflow-y-auto`, but the page behind it is not scroll-locked.
- 19 links are present.

**Impact**

Keyboard and switch users expect Escape to dismiss an expanded navigation panel; without it they must tab back to the toggle. Background scroll can also move the page behind the open panel.

**Fix**

Add an Escape handler that closes the menu and returns focus to the toggle. On route change, close the menu and move focus to the new page’s H1/main (or at least the top of main). Add a body scroll lock while the panel is open, or ensure the panel’s own scroll area is clearly bounded.

---

### P3-03 — Insights skips from H1 to H3

**Page:** `/insights`  
**Priority:** P3

**Verification status (14 Dec 2026):** [x] DONE — The rendered order is H1 → visually hidden H2 “Latest guides and articles” → card H3s. The heading-level gap is closed.

**Evidence**

- The page has one H1, “Plain-language notes on IT cost, security and tools”.
- Every card title is an H3; there is no H2 between the H1 and the first card.
- Screen-reader heading navigation therefore shows a level gap, and the page has no section heading for the card grid.

**Fix**

Make card titles H2, or add a visible/visually hidden H2 such as “Latest guides and articles” above the grid. Keep the visual size unchanged if desired.

---

### P3-04 — A few titles and descriptions exceed or undershoot SEO display lengths

**Priority:** P3 (CTR, not indexing)

**Verification status (14 Dec 2026):** [x] DONE — Current rendered titles: packages 58 characters, Azure W365 60, Nextcloud 56, PBS 49, Security Practices 51. The Azure description is 145 characters. All now fall within the 30–60 title and ≤160 description ranges.

**Evidence**

| Route | Issue | Current length |
|---|---|---:|
| `/it-consultancy-packages` | title > 60 | 67 |
| `/blog-create-azure-network-connection-windows-365` | title > 60; description > 160 | 67; 189 |
| `/blog-install-configure-nextcloud-ubuntu` | title > 60 | 65 |
| `/blog-install-configure-proxmox-backup-server` | title > 60 | 61 |
| `/security-practices` | title < 30 | 28 |

All pages otherwise have unique titles/descriptions within range, canonical/robots/OG/Twitter, and valid JSON-LD. The Azure description is long enough to be truncated in search results; shorten it to 150–160 characters and move the detail into the page.

**Fix**

Rewrite the four long titles to ≤60 characters (keep the primary keyword first) and trim the Azure description to ≤160. Optionally expand the Security Practices title with a benefit descriptor, still within 60.

---

### P3-05 — `llms.txt` says Projects are illustrative, contradicting the verified client cases

**File:** `site/public/llms.txt`  
**Priority:** P3

**Verification status (14 Dec 2026):** [x] DONE — The old “not past client work” sentence is gone. The file now says “The projects page includes two verified client engagements alongside clearly labelled illustrative scenarios.”

**Evidence**

- `llms.txt` currently says: “The projects page shows clearly labelled illustrative scenarios, not past client work.”
- `/projects` now contains a “Verified client engagements” section with Zhivo Consulting and ZeroBS Products, followed by labelled illustrative scenarios.
- The same file correctly links the two new install guides.

**Impact**

AI crawlers and assistants may repeat an inaccurate summary and fail to surface the real client work. It also contradicts the page a human visitor sees.

**Fix**

Update the line to: “The projects page includes two verified client engagements plus clearly labelled illustrative scenarios.” Review the adjacent “we will add real, attributable case studies” wording so it does not imply the two case studies are not real; say “more detailed case studies” if that is the intent.

---

### P3-06 — Code-block treatment is inconsistent between guides

**Files:** `site/src/pages/BlogPost.tsx` (`ENHANCED_CODE_SLUGS`), `site/src/components/HtmlContent.tsx`  
**Priority:** P3

**Verification status (14 Dec 2026):** [x] DONE — The Nextcloud slug is now in `ENHANCED_CODE_SLUGS`; the rendered post has 11 `.code-block` wrappers and 11 Copy buttons, matching its 11 `<pre>` blocks.

**Evidence**

- The Proxmox VE post, Wazuh SIEM post and Proxmox Backup Server post are enhanced: 26/16/13 `<pre>` blocks respectively, each with a labelled toolbar and Copy button.
- The Nextcloud post has 11 `<pre>` blocks but **0** `.code-block` wrappers and **0** Copy buttons; its code is readable and scrolls correctly, but it lacks the copy affordance.
- Other older install-style posts are not enhanced either.

**Impact**

Readers copying commands get a worse experience on one of the flagship technical guides, and the site looks inconsistent between adjacent guides.

**Fix**

Add the Nextcloud slug (and later the Microsoft 365/Azure guides) to the enhanced set, or derive enhancement from the presence of `<pre data-code-label>` rather than a hard-coded slug list.

---

### P3-07 — Home repeats the same challenge line four times

**Page:** `/`  
**Priority:** P3

**Verification status (14 Dec 2026):** [x] DONE — The rendered home page now contains “Facing any of these IT challenges?” once, not four times.

**Evidence**

“Facing any of these IT challenges?” appears four times on the home page, once per scenario group. The text is identical each time; only the supporting scenarios change.

**Impact**

The repetition makes a long page feel templated and dilutes the impact of the question. It is a copy/polish issue, not a functional defect.

**Fix**

Give each group a specific heading (“If your team is growing…”, “If your network is aging…”, etc.) or keep the question once and let the group headings carry the rest.

---

### P3-08 — Trust signals could be stronger for a founder-led consultancy

**Pages:** `/about`, `/projects`, `/contact`, footer  
**Priority:** P3 (optional)

**Verification status (14 Dec 2026):** [ ] PENDING — The case-study intro now says scope and services were confirmed with each client, which explains “verified”. The other trust gaps remain: `/about` still has no named founder or photo, `site.ts` address/GSTIN are still empty, and the two case studies still lack dates, outcomes and client quotes.

**Evidence**

- The site describes itself as founder-led but does not name the founder, show a photo, or give a short bio.
- `site.ts` has `city: 'Kanpur'` but `address` and `gstin` are intentionally empty, so no street address or tax registration appears.
- The two client case studies state scope and services, but not dates, outcomes, durations or client quotes.
- The “Verified client engagements” heading asserts verification without showing what was verified.

**Impact**

For a new practice, buyers look for a real person and a real business behind the site. The current transparency is good, but this is the remaining trust gap.

**Fix**

Add a named founder with a short, factual bio and optional photo. Add delivery dates and honest outcomes to the two case studies (without inventing numbers). Once a real address/GSTIN exists, publish it. If “verified” means “scope confirmed with the client”, say that explicitly.

---

## 5. Page-by-page results

Legend: **Pass** = no defect found beyond site-wide notes; **Pass with notes** = usable but has an issue above; **Fail** = P1 layout defect.

### Core pages

| Route | Result | Notes |
|---|---|---|
| `/` | Pass with notes | Strong hero and clear services; P2 contrast on dark challenge copy and small grey labels; P3 cookie focus; P2 performance; repeated challenge line P3. |
| `/about` | Pass with notes | Clear positioning and honest “new practice” framing; no founder name/photo/address (P3 trust). |
| `/services` | Pass | Clear service map and CTAs; no broken links. |
| `/contact` | Pass with notes | Validation/prefill work; error messages clear; success path untested locally; duplicate assessment options (P2); no address/hours. |
| `/it-assessment` | Pass with notes | Six-area scope and written report are clear; price/turnaround/free-vs-paid status unclear (P2). |
| `/it-consultancy-packages` | Pass with notes | Detailed inclusions/exclusions and pricing basis; “no lock-in” vs initial term (P2); title 67 chars (P3). |
| `/guides` | Pass with notes | Useful curated hub; links only 8 of 16 posts and omits all four install guides (P2). |
| `/insights` | Pass with notes | 16 cards, filters and lazy images work; H1→H3 heading gap (P3); 12px read-time contrast fails (P2). |
| `/projects` | **Fail (P1)** | Client logos full-width; 390→415px and 360→385px page expansion; badge squeezed/cut on mobile. Illustrative labels are clear. |
| `/technologies` | Pass | Comprehensive stack, honest note that logos are descriptive; no broken images. |
| `/industries` | Pass | Honest “new practice” wording, no invented sector track record. |
| `/security-practices` | Pass with notes | Transparent controls and limits; title only 28 chars (P3). |
| `/privacy-policy` | Pass | DPDP Act 2023, effective 7 Dec 2026, cookies/analytics, retention and rights covered; legal entity named. |
| `/terms` | Pass | Clear scope, payment, IP, liability and termination language; no address/GSTIN displayed. |

### Tools

| Route | Result | Notes |
|---|---|---|
| `/it-cost-estimator` | Pass | Inputs, vendor prices and disclaimer render; recalculation works. |
| `/roi-calculator` | Pass | 10 inputs; results and comparison bars recalculate correctly; assumptions are visible. |
| `/startup-it-checklist` | Pass | 30 checklist items plus newsletter checkbox; ticks persist after reload; clear/print work. |

### Solutions

| Route | Result | Notes |
|---|---|---|
| `/solutions/open-source` | Pass | Clear open-source positioning, honest trade-offs; no lock-in claim is contextualised here. |
| `/solutions/commercial` | Pass | Clear commercial stack and support boundaries. |

### Service detail pages

| Route | Result | Notes |
|---|---|---|
| `/services/it-infrastructure` | Pass | Scope, process, FAQs and CTAs consistent. |
| `/services/network-design` | Pass | Scope and exclusions clear. |
| `/services/cybersecurity` | Pass | 4-item FAQ works (Radix buttons, `aria-expanded`); FAQPage JSON-LD matches visible content. |
| `/services/software-development` | Pass | Scope and process clear; no invented portfolio metrics. |
| `/services/website-development` | Pass | Scope and deliverables clear; no fake performance numbers. |
| `/services/managed-it` | Pass | Support wording is “first response within 24 business hours”; no 24×7 claim. |

### Blog posts (16)

| Route | Result | Notes |
|---|---|---|
| `/blog-how-to-setup-microsoft-365-in-your-organization` | Pass | Metadata and images valid; not linked from `/guides` (P2-04). |
| `/blog-microsoft-365-vs-google-workspace` | Pass | Comparison content; not linked from `/guides`. |
| `/blog-microsoft-365-india` | Pass | India-specific plans/setup; not linked from `/guides`. |
| `/blog-cybersecurity-best-practices-2026` | Pass | Linked from Guides; images/links valid. |
| `/blog-jwithkp-hrms-pricing` | Pass | Linked from Guides via situation card; transparent pricing. |
| `/blog-nextcloud-vs-microsoft365` | Pass | Linked from Guides; comparison content. |
| `/blog-ntopng-network-monitoring` | Pass | Linked from Guides; code renders. |
| `/blog-open-source-startup-cost-savings` | Pass | Linked from Guides. |
| `/blog-proxmox-vmware-alternative` | Pass | Linked from Guides; migration planning. |
| `/blog-top-15-hrms-features` | Pass | Linked from Guides. |
| `/blog-wazuh-security-smb` | Pass | Linked from Guides; SMB security monitoring. |
| `/blog-create-azure-network-connection-windows-365` | Pass with notes | Title 67 and description 189 (P3); not linked from `/guides`. |
| `/blog-install-configure-nextcloud-ubuntu` | **Fail (P1)** | 610px layout at 390/360 due inline SHA-256; code blocks not enhanced (P3); title 65 (P3). |
| `/blog-install-proxmox-ve-bare-metal-server` | Pass | 26 code blocks, all enhanced with Copy; not linked from `/guides`. |
| `/blog-install-configure-wazuh-siem-ubuntu-server` | Pass | 16 code blocks enhanced; 8 FAQ buttons; FAQPage+Article JSON-LD; images 200; not linked from `/guides`. |
| `/blog-install-configure-proxmox-backup-server` | Pass with notes | 13 code blocks enhanced; 8 FAQ buttons; title 61 (P3); not linked from `/guides`. |

**Out of public scope:** `/admin` is `noindex`, excluded from the sitemap and disallowed in `robots.txt`; login/auth was code-reviewed only, not exercised.

---

## 6. Cross-cutting checks

### 6.1 Navigation and interaction

- Desktop header, mega menu, mobile disclosure and footer links work; mobile menu has 19 links and its own scroll area.
- Skip link works and focus order is sensible; visible UA focus outline (`auto 2px` blue).
- Mobile menu Escape/focus/scroll-lock nits: P3-02.
- Cookie consent focus steal: P3-01; otherwise the dialog, focus trap and restore are well implemented.
- FAQ accordion works and exposes `aria-expanded`; content is present and matches structured data.
- No broken internal links: 40 internal paths resolved; the only non-route reference is `/.well-known/security.txt`, which returns 200.
- External links reachable; LinkedIn returns 999 to automation, which is anti-bot behaviour, not a broken link.

### 6.2 Forms, email and conversion

- Contact empty-submit errors: “Please enter your name.”, “Please enter a valid business email.”, “Please choose a service.”; invalid ids `name,email,service,message`; messages are announced.
- Contact prefill via `?service=` and `?intent=call` works; assessment hardcodes `it-assessment` and prefixes the selected area.
- Newsletter requires consent and shows a failure message when the local API is absent; no double opt-in was observed in code (confirmation email is sent, but the subscriber is stored immediately).
- Checklist persistence, ROI recalculation and estimator recalculation verified.
- **Not verified:** real submission success, Resend delivery, D1 write, Turnstile challenge, admin login/session, production rate limits. Local preview has no `/api/*`, so failures here are expected.

### 6.3 SEO and metadata

- 41/41 pages return 200; one H1 each; canonical, robots, OG and Twitter present; no duplicate titles/descriptions.
- Noindex: `/admin` (and `/404` excluded); sitemap excludes both.
- Sitemap: 41 URLs, no admin/404; robots points to it; `llms.txt` allows AI crawlers and lists key pages.
- JSON-LD parses on all pages; types are appropriate and FAQ markup matches visible FAQ content.
- OG images: 15 unique files, all exist and return 200.
- Title/description length outliers: P3-04.
- `security.txt` valid: 200 `text/plain`, Expires 2027-10-14, canonical and policy URLs correct.

### 6.4 Security and privacy

- `_headers` config includes HSTS preload, a restrictive CSP (with the required Cloudflare/GTM allowances), X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy and long-lived asset caching.
- `_redirects` preserves legacy URLs for `/blog`, `/technology-stack` and `/case-studies`.
- APIs use same-origin checks, honeypots, elapsed-time traps, IP-hash rate limits (5/hour enquiries, 3/hour newsletter), optional Turnstile, prepared D1 statements, PBKDF2-SHA256 100k, constant-time compare, secure session cookies and CSRF/XHR headers; email HTML is escaped.
- No P0/P1 static security defect found. Production headers, actual 404 status, APIs and auth remain unverified from local preview.
- Privacy policy and consent behaviour are consistent: analytics storage defaults to denied; ad storage is always denied; GTM is loaded late but consent-gated.

### 6.5 Performance

- Desktop cold home: FCP/LCP 248 ms, load 279 ms, 12 resources, CLS 0.042.
- Throttled mobile: FCP 2.4 s, LCP 4.25 s, load 5.5 s, CLS 0.042; ~993 KB transfer, ~607 KB JS.
- No layout shift beyond a low 0.042; fonts self-hosted (one WOFF2); images lazy-load below the fold.
- Directional only: local preview without Cloudflare CDN. Re-measure production before committing to major optimisation.

### 6.6 Accessibility details

- Pass: skip link, landmarks, labels, `aria-invalid`, error text, focus visibility, reduced-motion CSS/JS, decorative logo `alt=""` inside labelled links, FAQ buttons, form fieldset/legend where used.
- Fail: four contrast combinations (P2-01).
- Interaction nits: cookie focus steal (P3-01), mobile-menu Escape/focus (P3-02), Insights heading gap (P3-03).
- Tap targets: 47 of 63 home-page interactive elements measure under 44px, but most are inline text links; this is not counted as a defect because WCAG 2.5.8 allows spacing exceptions for inline links. Spot-check dense footer links on touch if desired.

### 6.7 Content and trust

- Strong: clear scope, exclusions, timelines, honest “new practice” framing, no fake logos/testimonials/certifications, explicit “first response within 24 business hours” wording, DPDP privacy policy, security transparency.
- Two real client engagements (Zhivo Consulting, ZeroBS Products) are clearly separated from labelled illustrative scenarios.
- Gaps: no named founder/photo, no street address/GSTIN (intentionally empty until real), case studies lack dates/outcomes, “verified” is not explained, assessment/package ambiguity (P2-03), Guides staleness (P2-04).
- The “24×7” exclusion in Packages is correct in source (`24×7`, U+00D7); console mojibake made it look like “24A-7”. Not an issue.

---

## 7. Evidence and reproduction notes

### 7.1 Method

- Real Chromium (cached Playwright build 1255) via CDP, fresh profile per viewport, JavaScript enabled.
- Routes discovered from the current `sitemap.xml` (41), crawled at 1440×900 and 390×844; targeted re-checks at 360×740 and 1366×768.
- Captured console errors, page exceptions, failed requests, HTTP status, DOM/text, headings, images, links, metadata, JSON-LD and viewport overflow.
- Interaction tests: cookie consent, mega menu, mobile menu, keyboard Tab/Escape, FAQ, contact/assessment validation, newsletter, checklist reload persistence, estimator/ROI recalculation, Insights filters, copy buttons.
- Screenshots reviewed for Home, Packages, Contact, Assessment, Insights, Projects, Nextcloud post, Wazuh/PBS posts and mobile variants.

### 7.2 Key measurements

- Projects 1440: client image 320×125; intended 36px-high mark; mobile layout 415px at 390, 385px at 360.
- Nextcloud 390/360: layout 610px; inline SHA code box 581px; `<pre>` blocks scroll internally and are not the cause.
- Home 1440: 993 KB transfer, 607 KB JS, 13 requests, LCP 248 ms, CLS 0.042.
- Throttled mobile: LCP 4.25 s, load 5.5 s.
- Insights: 16 cards / 32 blog links; read-time colour `rgb(148,163,184)` at 12px on white.
- Guides: 8/16 blog posts linked; all four install guides missing.
- 97 unique image URLs, all 200; 40 internal paths, no unknown routes.

### 7.3 Corrections to earlier working notes

These were checked and are **not** defects:

- The “24A-7” text is a console encoding artifact; the source contains `24×7` (U+00D7).
- The Insights Proxmox thumbnail is a normal grid card in a white panel; it is not a huge blurry orange wordmark. Dropped.
- About page cards fit at 390px in the current build; the earlier 398px clipping was not reproduced. Dropped.
- The Proxmox post has no “On this page” TOC; that phrase belongs to the ROI page. Dropped.
- The sitemap is present with 41 URLs; an earlier missing-sitemap observation was a transient external rebuild artifact. Dropped.
- The 1440 “Client Case Studies” section badge is not clipped; the earlier measurement selected the section heading badge by mistake. The real defect is logo sizing and mobile overflow.

---

## 8. Limitations and untested items

- **Local preview only:** `vite preview` serves `site/dist`; it does not run Cloudflare Pages Functions. `/api/*` is absent locally, so form/newsletter success paths, rate limiting, Turnstile, D1, Resend, session auth and admin dashboard were not exercised end to end.
- **Production edge behaviour untested:** `_headers` CSP/HSTS, `_redirects` 301s, real 404 status, Cloudflare caching and TLS/DNS. `vite preview` uses SPA fallback, so a local `/404` may return 200; that is not evidence about production.
- **Performance:** CDP throttling on a local preview, no CDN. Numbers are directional; verify with production Lighthouse/PageSpeed Insights.
- **Accessibility:** manual checks and computed contrast; no screen-reader session (VoiceOver/TalkBack/NVDA) and no automated axe/WAVE scan. A real screen-reader pass is still advisable.
- **External links:** LinkedIn returns 999 to automated clients; treat as unverified rather than broken.
- **Lazy images:** some below-the-fold images report zero natural width before loading; this is lazy-loading behaviour, not a broken image.
- **Build drift:** `dist` was regenerated externally during the audit at 13:24:06. Findings reflect the 41-route build served at 13:25–13:26. Re-run the P1 checks after any rebuild.
- **No fixes applied:** this is a read-only audit. All fixes below are recommendations.

---

## 9. Recommended sequence

1. **Fix P1s.** Add `c-logo` to the two Projects client images; add the inline-code wrap rule and re-test Nextcloud at 360/390. Rebuild and confirm `scrollWidth === clientWidth` on both pages.
2. **Fix P2 contrast.** Dark-section copy/link and the two 12px grey labels. Re-check with a contrast tool.
3. **Clarify the offer.** Resolve “no lock-in”, consolidate the assessment offer, and state price/turnaround/next step.
4. **Update Guides and `llms.txt`.** Add the four install guides and Microsoft 365/Azure group; correct the Projects description.
5. **Measure production performance.** Then decide whether to change the hero/motion loading. Do not optimise from local preview alone.
6. **P3 polish.** Escape/focus handling, Insights headings, metadata lengths, cookie focus, code-block consistency, Home copy, trust signals.
7. **Production smoke test.** Submit contact, assessment and newsletter with test data; verify Turnstile, Resend, D1, admin login, rate limits, headers, redirects and 404 status.
8. **Re-audit** the two P1 pages and the four contrast locations, then archive this report.

---

## 10. Final verification

- Pre-report `git status --porcelain` baseline was captured before this file was created.
- No site source, CSS, JSON, image, config or existing report was edited during the audit.
- The only repository change made by this audit is the addition of `JWITHKP_COMPLETE_HUMAN_WEBSITE_AUDIT.md`.
- Existing modified/untracked files (including `site/public/llms.txt`, generated JSON/images and the other `JWITHKP_*.md` reports) were left exactly as found.
- The post-report `git status --porcelain` comparison confirmed exactly one change: `?? JWITHKP_COMPLETE_HUMAN_WEBSITE_AUDIT.md`. No other path changed.

**Audit status: complete.**
