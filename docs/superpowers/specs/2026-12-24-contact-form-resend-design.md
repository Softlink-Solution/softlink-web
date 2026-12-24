# Contact Form + Resend Email — Design

## Intent
Replace the static "call us" contact card with a modern animated contact form that
forwards submissions to the admin inbox via Resend. No data storage — messages are
emailed directly and discarded.

## Goals
- Animated, accessible contact form with dropdowns (service, project type, budget).
- Two emails per submission via Resend: admin notification + visitor auto-reply.
- Works locally (`vite dev`) and in production (Vercel serverless function).
- API key stays server-side; nothing secret ships to the browser.

## Non-goals
- No database/storage, no auth, no CRM integration.
- No change to phone/WhatsApp contact channels (kept as secondary CTAs).

## Constraints
- Static Vite + React 18 + TS + Tailwind 3 + Framer Motion site.
- Admin inbox: `info@softlinksolution.org` (configurable via `ADMIN_EMAIL`).
- All site copy/content lives in `src/config/`.
- Respect `prefers-reduced-motion`; semantic HTML, keyboard-accessible controls.
- `.env` stays gitignored (API key must never be committed); `.env.example` documents vars.

## How (approved approach: Vercel function)
- `api/contact.ts` — Vercel serverless handler wrapping shared logic.
- `api/contact-handler.ts` — framework-agnostic `handleContactSubmission(input, env)`:
  validates input, escapes HTML, sends both emails via `resend`, returns
  `{ status, body }`. Used by both the Vercel handler and the dev middleware.
- `vite.config.ts` — dev-only plugin intercepting `POST /api/contact`, loading env
  via `loadEnv`, calling the shared handler. No effect on production build.
- `src/components/sections/ContactForm.tsx` — the form UI.
- `src/config/contact.ts` — dropdown option lists (project types, budgets).
- `src/components/sections/Contact.tsx` — embeds `ContactForm`, keeps contact info column.

## Env vars
- `RESEND_API_KEY` — Resend API key (required).
- `ADMIN_EMAIL` — default `info@softlinksolution.org`.
- `FROM_EMAIL` — verified Resend sender, e.g. `Softlink Solutions <noreply@softlinksolution.org>`.
