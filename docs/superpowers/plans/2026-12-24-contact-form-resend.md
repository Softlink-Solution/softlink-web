# Contact Form + Resend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an animated contact form that emails submissions to the admin and sends a visitor auto-reply via Resend, working in `vite dev` and on Vercel.

**Architecture:** A framework-agnostic `handleContactSubmission(input, env)` in `api/contact-handler.ts` does validation + Resend calls. `api/contact.ts` adapts it to the Vercel serverless signature; a dev-only Vite plugin in `vite.config.ts` adapts it to local middleware. `ContactForm.tsx` posts JSON to `/api/contact`.

**Tech Stack:** React 18 + TS + Tailwind 3 + Framer Motion + lucide-react (existing); `resend` SDK; Vercel serverless functions.

**Spec:** `docs/superpowers/specs/2026-12-24-contact-form-resend-design.md`

## Global Constraints

- Admin email default: `info@softlinksolution.org`; sender from `FROM_EMAIL` env.
- Never commit `.env`; `.env.example` holds placeholders only.
- All user-supplied strings HTML-escaped before interpolation into email HTML.
- Required fields: name, email, message. Honeypot field `website` — if filled, return success without sending.
- Respect `prefers-reduced-motion` in all new animation.
- Dropdown options live in `src/config/`; service options derive from `src/config/services.ts`.
- No test framework exists in this repo — verification is `npm run typecheck`, `npm run lint`, `npm run build`, plus a live `curl` POST against the dev server.

## Review Focus

1. Missing/invalid `RESEND_API_KEY` in production → handler must return 500 with a generic message, never leak env details.
2. Malformed JSON or non-object body → 400, no crash.
3. XSS via name/message fields → escaped in both emails.
4. Oversized payload → reject bodies > ~20KB before parsing/sending.
5. Visitor email invalid → 400 with field-level error the form can display.

---

### Task 1: Env files + dependency

**Files:**
- Create: `.env`, `.env.example`
- Modify: `package.json` (via `npm install`)

- [ ] **Step 1:** `npm install resend && npm install -D @vercel/node`
- [ ] **Step 2:** Create `.env`:

```
RESEND_API_KEY=
ADMIN_EMAIL=info@softlinksolution.org
FROM_EMAIL="Softlink Solutions <noreply@softlinksolution.org>"
```

- [ ] **Step 3:** Create `.env.example` with `RESEND_API_KEY=re_xxxxxxxxxxxx` placeholder and the same other lines.
- [ ] **Step 4:** Verify `.env` is gitignored: `git check-ignore .env` → prints `.env`. Do NOT commit `.env`.
- [ ] **Step 5:** Commit `.env.example` and `package.json`/lockfile only.

### Task 2: Shared submission handler (`api/contact-handler.ts`)

**Files:**
- Create: `api/contact-handler.ts`

**Interfaces:**
- Produces:
  - `interface ContactInput { name: string; email: string; phone?: string; company?: string; service?: string; projectType?: string; budget?: string; message: string; website?: string }`
  - `interface ContactEnv { RESEND_API_KEY?: string; ADMIN_EMAIL?: string; FROM_EMAIL?: string }`
  - `interface HandlerResult { status: number; body: Record<string, unknown> }`
  - `async function handleContactSubmission(input: unknown, env: ContactEnv): Promise<HandlerResult>`

- [ ] **Step 1:** Implement `escapeHtml(s: string): string` (escape `& < > " '`).
- [ ] **Step 2:** Implement validation: input must be a plain object; `name`/`email`/`message` non-empty strings (caps: name 120, email 254, message 5000); email matches `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`; optional fields capped (phone 40, company 160, service/projectType/budget 120); `website` honeypot → if non-empty return `{ status: 200, body: { ok: true } }` without sending.
- [ ] **Step 3:** If `env.RESEND_API_KEY` missing → `{ status: 500, body: { ok: false, error: 'Email service is not configured.' } }`.
- [ ] **Step 4:** `const resend = new Resend(env.RESEND_API_KEY)`; `from = env.FROM_EMAIL || 'Softlink Solutions <noreply@softlinksolution.org>'`; `admin = env.ADMIN_EMAIL || 'info@softlinksolution.org'`.
- [ ] **Step 5:** Send admin email: `to: admin`, subject `New website inquiry — ${name}`, HTML table of all fields (escaped). Then send visitor auto-reply: `to: email`, subject `We received your message — Softlink Solutions`, brief HTML confirmation (escaped name). Use `Promise.all` for both sends; on Resend error return `{ status: 502, body: { ok: false, error: 'Failed to send message. Please try again or contact us on WhatsApp.' } }`; success → `{ status: 200, body: { ok: true } }`.
- [ ] **Step 6:** Wrap everything in try/catch → 500 generic error on unexpected throw.
- [ ] **Step 7:** Verify: `npx tsc --noEmit api/contact-handler.ts` won't work standalone (no tsconfig for api) — instead run `npm run typecheck` (api/ is outside `src` include, so also verify syntax via `npx esbuild api/contact-handler.ts --bundle --platform=node --external:resend --outfile=NUL` on Windows or just rely on Task 4's curl test).

### Task 3: Vercel function (`api/contact.ts`)

**Files:**
- Create: `api/contact.ts`

**Interfaces:**
- Consumes: `handleContactSubmission` from Task 2.
- Produces: default export `(req, res) => Promise<void>` — Vercel Node signature; only `POST` allowed (else 405); reads `req.body` (Vercel parses JSON automatically; also handle string body via `JSON.parse` fallback); rejects bodies > 20KB via `Content-Length` header check → 413.

- [ ] **Step 1:** Write handler:

```ts
import type { VercelRequest, VercelResponse } from '@vercel/node'
import { handleContactSubmission } from './contact-handler'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }
  const len = Number(req.headers['content-length'] ?? 0)
  if (len > 20_000) return res.status(413).json({ ok: false, error: 'Payload too large' })
  const input = typeof req.body === 'string' ? safeJsonParse(req.body) : req.body
  const result = await handleContactSubmission(input, process.env)
  return res.status(result.status).json(result.body)
}
```

- [ ] **Step 2:** Verify file parses: `npx esbuild api/contact.ts --bundle --platform=node --external:resend --external:@vercel/node --outfile=api/.check.js` then delete `api/.check.js`.

### Task 4: Dev middleware in `vite.config.ts`

**Files:**
- Modify: `vite.config.ts`

**Interfaces:**
- Consumes: `handleContactSubmission` from Task 2; `loadEnv` from 'vite'.

- [ ] **Step 1:** Convert config to function form `defineConfig(({ mode }) => { const env = loadEnv(mode, process.cwd(), ''); ... })` and add plugin:

```ts
function contactApiDevPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'contact-api-dev',
    configureServer(server) {
      server.middlewares.use('/api/contact', (req, res, next) => {
        if (req.method !== 'POST') return next()
        if (Number(req.headers['content-length'] ?? 0) > 20_000) {
          res.statusCode = 413
          res.setHeader('content-type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: 'Payload too large' }))
          return
        }
        let raw = ''
        req.on('data', (c) => { raw += c })
        req.on('end', async () => {
          let input: unknown = {}
          try { input = JSON.parse(raw) } catch { /* handled below */ }
          const result = await handleContactSubmission(input, env)
          res.statusCode = result.status
          res.setHeader('content-type', 'application/json')
          res.end(JSON.stringify(result.body))
        })
      })
    },
  }
}
```

- [ ] **Step 2:** Add `contactApiDevPlugin(env)` to `plugins` array (dev only — `configureServer` never runs in build, so production is unaffected).
- [ ] **Step 3:** Verify: with dev server running, `curl -X POST http://localhost:5173/api/contact -H "content-type: application/json" -d "{\"name\":\"Test\",\"email\":\"t@example.com\",\"message\":\"hi\"}"` → without `RESEND_API_KEY` set expect `{"ok":false,"error":"Email service is not configured."}` with status 500; with a valid key expect `{"ok":true}`.

### Task 5: Contact form config + component

**Files:**
- Create: `src/config/contact.ts`
- Create: `src/components/sections/ContactForm.tsx`
- Modify: `src/components/sections/Contact.tsx`

**Interfaces:**
- Produces: `ContactForm` (default export, no props); `contactOptions` in config with `projectTypes: string[]` and `budgets: string[]`.

- [ ] **Step 1:** `src/config/contact.ts`:

```ts
export const projectTypes = ['New project', 'Existing system / support', 'Product demo', 'Partnership', 'Other'] as const
export const budgets = ['Under $5,000', '$5,000 – $15,000', '$15,000 – $50,000', '$50,000+', 'Not sure yet'] as const
```

Service options derive from `services` in `src/config/services.ts` (`id` → `title`), plus `'other'` → `'Other / not listed'`.

- [ ] **Step 2:** `ContactForm.tsx` — fields in a 2-col grid on `sm:`: Full name*, Email*, Phone, Company, Service (select), Project type (select), Budget (select), Message* (textarea, 2-col span). Each input: icon (lucide: User, Mail, Phone, Building2, Briefcase/Layers, ClipboardList, Wallet, MessageSquareText), `bg-white/[0.04]`, `border-white/10`, `rounded-xl`, focus `border-emerald-400` + glow ring, `aria-label`/associated `<label>` (visually hidden or floating), `required` on the three required fields, honeypot `<input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />`.
- [ ] **Step 3:** Animation — wrap fields in `motion.div` with staggered `initial/whileInView` (respect `usePrefersReducedMotion`); submit button `btn-primary`-style with `Loader2` spin while `status === 'sending'`; on success show `CheckCircle2` success panel ("Message sent — we'll reply soon.") and reset form; on error show inline `AlertCircle` message with retry.
- [ ] **Step 4:** Submit handler: `fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) })`; parse JSON; treat `res.ok && body.ok` as success; surface `body.error` otherwise; network failure → generic error.
- [ ] **Step 5:** In `Contact.tsx`, replace the right-column card's inner content with `<ContactForm />` (keep the section wrapper, heading column, and contact-info list untouched). Add a small footer row inside the form card: "Prefer to talk? Call / WhatsApp" linking to `company.phoneHref` / `company.whatsapp`.
- [ ] **Step 6:** Verify: `npm run typecheck && npm run lint && npm run build` all pass.

### Task 6: End-to-end verification

- [ ] **Step 1:** Ensure dev server running; `curl` a valid POST with `RESEND_API_KEY` set in `.env` → expect `{"ok":true}` and two emails in Resend dashboard (admin + visitor).
- [ ] **Step 2:** `curl` with missing email field → 400. `curl` with `website` honeypot filled → 200 `{"ok":true}` and NO email sent.
- [ ] **Step 3:** `npm run build && npm run preview` — confirm the form still posts (will hit 404 on `/api/contact` under `vite preview` since there's no serverless runtime; that's expected — production target is Vercel. Confirm no build warnings about the api folder).
- [ ] **Step 4:** Final report with real command outputs.
