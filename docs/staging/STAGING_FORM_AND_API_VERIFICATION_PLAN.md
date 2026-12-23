# Staging verification plan: forms and Cloudflare Functions

Status: plan only. Nothing here has been run. Run it against a **staging** deployment, never production.

## Ground rules
- Use a separate Cloudflare Pages preview or staging project, with its **own** D1 database, Turnstile widget and secrets. Do not reuse production values and do not change production secrets or settings.
- Receive email only at a controlled sink: an inbox you own (for example a plus-address on a mailbox you control) or a mail-catching service. Set `NOTIFY_EMAIL` to it in staging only.
- Use obviously fake test data (name "QA Tester", address `qa+stage1@<your-sink-domain>`). No real customer data.
- Record the deployment URL, commit SHA, date and tester for each run.
- Do not point staging at production's D1 database or Resend domain settings.

## Setup (staging only)
1. Create a staging D1 database and apply migrations: `0001_init`, `0002_website_rate_limits`, `0003_newsletter_subscriptions`.
2. Create a Turnstile widget for the staging hostname. Set `VITE_TURNSTILE_SITE_KEY` (build time) and `TURNSTILE_SECRET` (secret) on staging only.
3. Set `IP_SALT`, `RESEND_API_KEY` (a key that can send only from the staging sender) and `FROM_EMAIL` on staging only. The functions return 503 if `IP_SALT` is missing.
4. Redeploy after changing the site key, because it is read at build time.
5. Confirm `/api/*` is served by the Functions: `GET /api/enquiry` should return 405 or similar, not the HTML shell.

## Test matrix
| # | Area | Steps | Expected |
|---|------|-------|----------|
| 1 | Functions reachable | `POST /api/enquiry` with `{}` | 400 JSON, not HTML |
| 2 | Same-origin check | POST from another origin (curl with a foreign `Origin`) | 403 "Request not allowed." |
| 3 | Turnstile renders | Open `/contact` and `/it-assessment` | Widget appears, no CSP errors in console |
| 4 | Turnstile pass | Submit valid contact form after widget completes | 200, reference number shown |
| 5 | Turnstile fail | Submit with an empty or tampered `turnstileToken` | 400 "Spam check failed", UI shows the server message |
| 6 | Turnstile test keys | Optionally repeat 4 and 5 with Cloudflare's published test site and secret keys | Always-pass and always-fail keys behave as documented |
| 7 | Contact delivery | Valid submission | D1 row saved; one notification to the sink; one acknowledgement to the submitter address (the sink) |
| 8 | Assessment submission | Valid assessment, each "focus" option | `service = it-assessment`, message starts with "Assessment focus: ...", notification received |
| 9 | Contact validation (server) | POST bad payloads: short name, bad email, empty message | 400 with `fields`; first invalid field gets focus in the UI |
| 10 | Honeypot | POST with `website` filled | 400 "Please check the form and try again." |
| 11 | Rate limit | 6 enquiries within an hour from one IP | 6th returns 429; UI shows the server message |
| 12 | Server 500 | Temporarily unbind or break D1 on **staging** only | UI shows "Sorry, that did not send..." with the email and phone fallback; no success message |
| 13 | Server 503 | Remove `IP_SALT` on staging | UI shows the failure message, not success |
| 14 | Newsletter success | Valid email plus consent | 200 `{ok:true}`; row in `newsletter_subscriptions`; one confirmation email to the sink |
| 15 | Newsletter duplicate | Submit the same email again | 200 `{ok:true}`, UI shows success, **no second row, no second email**. The server hides whether the address exists, by design |
| 16 | Newsletter validation | Missing consent, bad email, filled `trap` | 400 responses |
| 17 | Newsletter rate limit | 4 submissions in an hour from one IP | 4th returns 429; UI shows the failure message |
| 18 | Analytics gating | Submit with and without cookie consent | `enquiry_submitted` and `it_assessment_submitted` events fire only after consent |
| 19 | Admin | Sign in at `/admin` with a staging admin; open the test enquiries | Records visible; status change saves. Remove staging test admin afterwards |
| 20 | Browser pass | Repeat 4, 5, 7, 8, 14 on mobile width and with keyboard only | Same results; focus moves to the confirmation after success |

## Cleanup
- Delete test rows from the staging D1 tables, remove the staging admin, and rotate or delete the staging keys when finished.
- Confirm no email reached a real customer address (check the Resend dashboard for the staging key).

## Exit criteria
All rows pass, or each failure is logged with an owner. Open items before production:
- Production Turnstile widget and secrets set by the owner, not by this plan.
- Founder confirmation of the support-hours and "first response within 24 business hours" wording shown in the success messages.
- Legal review of Terms and Privacy.
