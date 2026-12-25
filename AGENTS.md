# AGENTS.md — Softlink Solutions Website

## Project

Single-page, static, responsive corporate website for **Softlink Solutions**
(software technology company, Hargeisa, Somaliland).
Domain: https://www.softlinksolution.org · Phone: +252 63 8002211

## Stack

- React 18 + TypeScript + Vite 6
- Tailwind CSS 3 (dark mode via `class` strategy)
- Framer Motion (scroll reveals, hero animation, modals)
- Lucide React (icons)
- No backend, no database, no auth. Fully static; deploys to Vercel.

## Commands

```bash
npm install
npm run dev        # local dev server
npm run build      # tsc -b && vite build → dist/
npm run preview    # serve production build
npm run lint       # ESLint
npm run typecheck  # tsc -b --noEmit
```

## Required agent skills (installed in `.agents/skills/`)

| Skill | Path | When to use |
|---|---|---|
| Superpowers (`using-superpowers` + process skills) | `.agents/skills/` | Governs ALL engineering workflow: brainstorming → planning → TDD → systematic-debugging → verification-before-completion |
| `frontend-design` | `.agents/skills/frontend-design/` | All visual/UI work: sections, components, typography, layout, animation design |
| `vercel-react-best-practices` | `.agents/skills/vercel-react-best-practices/` | React implementation & performance review (read `AGENTS.md` inside for the 70 rules) |
| `web-design-guidelines` | `.agents/skills/web-design-guidelines/` | Accessibility/usability audit — read `references/command.md` then review files |

### Skill precedence

1. Superpowers → engineering workflow (how to work)
2. frontend-design → visual design decisions (what it looks like)
3. vercel-react-best-practices → React implementation quality
4. web-design-guidelines → accessibility & interface QA

Invoke the relevant skill BEFORE acting on any task in its domain.
Do not substitute skills without user approval.

## Architecture

- `src/config/` — ALL content lives here (company, services, products, projects,
  articles, faqs, industries, tech, methodology, why, navigation). Edit these to
  change site content; components stay untouched.
- `src/components/ui/` — Logo, Reveal, SectionHeading, ThemeToggle primitives.
- `src/components/layout/` — AnnouncementBar, Header, Footer.
- `src/components/sections/` — one file per page section.
- `src/components/animations/` — ParticleNetwork (canvas), Parallax.
- `src/hooks/` — useTheme (localStorage + no-flash), useScrolled,
  useActiveSection, usePrefersReducedMotion.
- `src/styles/index.css` — Tailwind layers + custom utilities.
- `public/` — favicon.svg, robots.txt, sitemap.xml.

## Conventions

- Theme: `dark` class on `<html>`; default dark; persisted in
  `localStorage['softlink-theme']`; inline script in `index.html` prevents flash.
- Colors: brand emerald `#0EC276`, navy `#002858`, navy-2 `#0A3D74`
  (extracted from `public/logo-light.png`).
- Do NOT fabricate: company stats, testimonials, customers, certifications,
  founding dates, emails, social links, or product URLs.
- Contact CTAs: `tel:+252638002211` and `https://wa.me/252638002211` only.
- Respect `prefers-reduced-motion` (CSS media query + `usePrefersReducedMotion`).
- Accessibility: semantic landmarks, skip link, aria on accordions/modals,
  keyboard-accessible controls, visible focus states.

## Verification before claiming done

Run `npm run typecheck`, `npm run lint`, `npm run build`. Report real results.
