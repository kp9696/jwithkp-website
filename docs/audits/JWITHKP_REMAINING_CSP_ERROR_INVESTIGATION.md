# JWithKP — Remaining Production CSP Error Investigation

**Production URL:** `https://www.jwithkp.com/`  
**Audit Date:** 2026-12-08  
**Status:** Read-only investigation complete. No source files, Cloudflare settings, or CSP headers were modified.

---

## 1. Exact Script Source & Evidence
Inspecting the raw HTML returned by `https://www.jwithkp.com/` reveals the exact inline `<script>` injected by Cloudflare right before `</body>`:

```html
<script>(function(){function c(){var b=a.contentDocument||(a.contentWindow&&a.contentWindow.document);if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'a663b513aac7f93a',t:'MTc5NjY0ODM2NA=='};...u='/cdn-cgi/challenge-platform/scripts/jsd/main.js?ray=a663b513aac7f93a'...";b.getElementsByTagName('head')[0].appendChild(d)}}...})();</script></body>
```

- **Responsible Cloudflare Feature:** **Cloudflare Bot Fight Mode** (JavaScript Detection via `/cdn-cgi/challenge-platform/scripts/jsd/main.js`).
- **Not Responsible:** Speed Brain (`/cdn-cgi/speculation`) and Continuous Script Monitoring are **not** the source of this inline `<script>`.

---

## 2. Root Cause
- **Zone-Level Injection:** Bot Fight Mode is enabled at the Cloudflare zone level for `jwithkp.com` (confirmed in the Cloudflare Security settings).
- **Why Hash-Based CSP Cannot Allowlist It:** The injected inline `<script>` embeds a per-request Ray ID (`r:'...'`) and timestamp (`t:'...'`), causing its SHA-256 hash to change on every request.
- **CSP (`site/public/_headers`):** `script-src 'self' https://challenges.cloudflare.com https://www.googletagmanager.com` intentionally blocks inline scripts.

---

## 3. Functional Impact
- **Cosmetic / Zero functional impact** on JWithKP's React/Vite application, Turnstile, GTM (`GTM-M98KB4X7`), forms, or navigation.

---

## 4. Safest Recommended Correction
1. **Do NOT add `'unsafe-inline'` to `site/public/_headers`.**
2. **Option A (Recommended if 0 console errors is desired):** Turn **Bot Fight Mode → Off** in **Cloudflare Dashboard → `jwithkp.com` → Security → Bots** (Turnstile already protects `/contact` and `/it-assessment`).
3. **Option B:** Keep Bot Fight Mode **On** and accept the cosmetic console log from the blocked edge-injected inline script.
