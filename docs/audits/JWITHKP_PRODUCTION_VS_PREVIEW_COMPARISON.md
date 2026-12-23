# JWithKP Technology — Production vs. Preview Comparison

**Production:** `https://www.jwithkp.com/`  
**Preview:** `https://jwithkp-website.pages.dev/` (baseline `bc818e9` prior to `ca55f62`)  
**Audit Date:** 2026-12-07

---

## Route & Feature Comparison

| Area / Route | Production (`www.jwithkp.com`) | Preview (`jwithkp-website.pages.dev`) | Difference & Priority |
|---|---|---|---|
| `/services` H2 | `"Nine ways we help"` (9 cards) | `"Eight ways we help"` (9 cards, pre-`ca55f62`) | **Resolved on Production** (`ca55f62` deployed) |
| `/contact` & `/it-assessment` Turnstile | Loads cleanly (no `110200`) | `Error: 110200` (hostname scoped to `www.jwithkp.com`) | **Preview-only** — set `VITE_TURNSTILE_SITE_KEY` test key in Preview env (P1) |
| `/contact` Google Ads CSP | No `pagead2.googlesyndication.com` error | 2 `connect-src` CSP errors | **Preview-only / intermittent** — verify GTM `GTM-M98KB4X7` tag |
| Inline Script CSP | 1 inline-script CSP error per page | 0 inline-script errors observed | **Production-only** (likely Cloudflare/edge injection) — P1 |
| `/privacy-policy` & `/terms` | No visible effective date | No visible effective date | **Both** — add visible effective date (P2) |

---

## Release Readiness Recommendation
- **Production Status:** Live and serving `ca55f62` cleanly; Turnstile works on `www.jwithkp.com`.
- **Next Actions:** Investigate the production-only inline script CSP error (P1) and apply the P2 legal effective-date & wording refinements in a future release.
