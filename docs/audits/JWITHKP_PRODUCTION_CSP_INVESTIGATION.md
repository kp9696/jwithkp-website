# JWithKP — Production CSP Inline Script Error Investigation

**Production URL:** `https://www.jwithkp.com/`  
**Audit Date:** 2026-12-07  
**Status:** Read-only investigation complete. No source files, Cloudflare settings, GTM tags, or CSP headers were modified.

---

## 1. Exact Console Error & Evidence
Observed on `https://www.jwithkp.com/` (and across production routes):
```text
Executing inline script violates the following Content Security Policy directive 'script-src 'self' https://challenges.cloudflare.com https://www.googletagmanager.com'. Either the 'unsafe-inline' keyword, a hash ('sha256-vbbGufsRB3bkpAH34A9ovLW7hfbU71tKNaI8KkVLHuI='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked.
```

### Network Requests Observed
- `https://www.jwithkp.com/cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js` (`200`) — **Cloudflare Email Address Obfuscation**
- `https://www.jwithkp.com/assets/index-DCygvYLu.js` (`200`)
- `https://www.jwithkp.com/assets/motion-DSj2mfQM.js` (`200`)
- `https://www.jwithkp.com/assets/generated-CJy1PqqB.js` (`200`)

---

## 2. Root Cause
- **Origin:** **Cloudflare Zone-level Edge Injection** (specifically **Cloudflare Scrape Shield → Email Address Obfuscation**, plus `Speculation-Rules: "/cdn-cgi/speculation"` on `www.jwithkp.com`).
- **Why Production-Only:** `www.jwithkp.com` is proxied through the Cloudflare zone where Scrape Shield / Email Address Obfuscation is enabled, whereas `jwithkp-website.pages.dev` does not have that zone-level injection.
- **CSP Configuration (`site/public/_headers`):**
  `script-src 'self' https://challenges.cloudflare.com https://www.googletagmanager.com` — intentionally omits `'unsafe-inline'`, which blocks the Cloudflare-injected inline script.

---

## 3. Functional Impact
- **Impact:** **Cosmetic / Zero functional impact** on JWithKP's own application.
- React/Vite bundles, Turnstile, GTM (`GTM-M98KB4X7`), forms, navigation, and accordions all function normally.

---

## 4. Safest Recommended Correction
1. **Do NOT add `'unsafe-inline'` to `site/public/_headers`.**
2. **Disable Cloudflare Email Address Obfuscation** in **Cloudflare Dashboard → `jwithkp.com` → Scrape Shield → Email Address Obfuscation → Off** (since `info@jwithkp.com` is already intentionally public in the footer and `/contact` page).
3. Re-test `https://www.jwithkp.com/` in Chrome to confirm **0** inline-script CSP errors.
