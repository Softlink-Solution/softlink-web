# Softlink Solutions — Corporate Website

<div align="center">
  <img src="public/favicon.svg" alt="Softlink Solutions Logo" width="120" height="120">
</div>

Premium single-page corporate website for **Softlink Solutions**, a software
technology company based in Hargeisa, Somaliland.

**Domain:** https://www.softlinksolution.org · **Phone:** +252 63 8002211

## Stack

React 18 · TypeScript · Vite 6 · Tailwind CSS 3 · Framer Motion · Lucide React

Fully static — no backend, no database, no auth. Builds to `dist/` and deploys
to Vercel via GitHub integration.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

## Production

```bash
npm run build      # outputs dist/
npm run preview    # serve the production build locally
```

## Quality checks

```bash
npm run typecheck  # strict TypeScript
npm run lint       # ESLint
npm run build      # production build
```

## Editing content

All site content lives in `src/config/` — edit these files, not components:

| File | Controls |
|---|---|
| `company.ts` | Name, phone, WhatsApp, location, email (currently empty — needs confirmation) |
| `navigation.ts` | Nav links + announcement bar text |
| `services.ts` | Service cards (10) |
| `products.ts` | Product cards + modal content (8) |
| `industries.ts` | Industry cards (8) |
| `why.ts` | "Why Softlink" items |
| `methodology.ts` | Discover → Support stages |
| `about.ts` | About intro, mission, vision, principles, fact counts |
| `articles.ts` | Insights articles (title, summary, category, date, body) |
| `faqs.ts` | FAQ accordion items |

## Images

Articles and projects use CSS-generated covers — drop real images into
`public/images/` and reference them in the config when available.

## Brand colors

Edit `tailwind.config.js` → `theme.extend.colors.brand` (emerald `#0EC276`,
navy `#002858` — extracted from `public/logo-light.png`). Fonts in `index.html` (Inter).

## Contact links

- Call: `tel:+252638002211` (set in `company.ts`)
- WhatsApp: `https://wa.me/252638002211` (set in `company.ts`)

## Deployment

### Vercel

1. Push this repo to GitHub.
2. Import the repo in Vercel.
3. Framework preset: **Vite** — build `npm run build`, output `dist`,
   install `npm install` (all auto-detected).
4. Deploy.

### Custom domain

In Vercel → Project → Settings → Domains, add:

- `www.softlinksolution.org` (primary)
- `softlinksolution.org` (apex — Vercel offers automatic redirect to www)

Then update DNS at your registrar: for apex, an `A` record to `76.76.21.21`
or the CNAME Vercel provides; for `www`, a `CNAME` to `cname.vercel-dns.com`.
DNS changes are **not** automated by this repo — configure them in Vercel's
domain settings and your registrar.

## Agent skills

This project uses four agent skills installed under `.agents/skills/` —
see `AGENTS.md` for the required workflow and skill precedence.
A verification report is in `SKILL_VERIFICATION.md`; QA results in `QA_REPORT.md`.

---

© 2025 Softlink Solutions. All rights reserved.
