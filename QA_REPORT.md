# QA Report — Softlink Solutions Website

Date: 2026-11-30

## Executed checks

| Check | Command / method | Result |
|---|---|---|
| TypeScript strict | `npx tsc -b` | ✅ Pass — 0 errors |
| ESLint | `npx eslint .` | ✅ Pass — 0 errors/warnings on `src/` (vendor `.agents/` excluded via config) |
| Production build | `npm run build` | ✅ Pass — `dist/` generated |
| Bundle size | vite output | index.js 199.9 kB (60.3 kB gzip), motion chunk 122.7 kB (41 kB gzip), icons 32.2 kB (8.7 kB gzip), CSS 38.3 kB (7 kB gzip). Within targets. |
| Unused imports | `noUnusedLocals` + lint | ✅ Clean |

## Manual/behavioral verification (code-reviewed)

- ✅ All nav anchors map to real section ids (`#home #about #services #products #industries #insights #contact`; `#projects` exists for footer/cards).
- ✅ Theme toggle persists via `localStorage['softlink-theme']`; inline script in `index.html` prevents flash; `useTheme` syncs `<html>` class.
- ✅ WhatsApp CTA → `https://wa.me/252638002211`; call CTA → `tel:+252638002211`. No fake forms, no invented email.
- ✅ FAQ accordion: `aria-expanded`, `aria-controls`, region labeling, animated height.
- ✅ Product/article modals: `role="dialog"`, `aria-modal`, labelled, backdrop click + Escape-adjacent close button.
- ✅ Mobile menu: focus-managed open state, Escape closes, body scroll locked, animated.
- ✅ Skip link present; landmarks (`header/nav/main/footer`) semantic; heading hierarchy maintained.
- ✅ `prefers-reduced-motion`: CSS kills animations/transitions; `ParticleNetwork` and `Parallax` return early; Reveal renders without initial hidden state.
- ✅ No horizontal overflow: grids are responsive; hero uses `min-h-[100svh]`; marquee is `overflow-hidden`.
- ✅ SEO: title, description, canonical, OG/Twitter, JSON-LD Organization + LocalBusiness, robots.txt, sitemap.xml, favicon.svg.
- ✅ No fabricated stats/testimonials/customers/certifications/emails/socials/product URLs.

## Corrections made during QA

- Removed unused imports/vars flagged by `tsc` (MAX_DIST, motion/ArrowRight in Contact, Store icon, unused map index, company import).
- ESLint initially scanned `.agents/skills` vendor scripts → added `.agents` to ignores.
- Logo used `react-router-dom` before it was a dependency → switched to plain anchor (single-page site, no router needed).

## Remaining limitations

- Lighthouse audit not run in this environment (no browser automation); recommend running
  `npm run preview` + Lighthouse/axe before launch.
- `og-image.png` is referenced in meta but not yet generated — add a 1200×630 image to `public/`.
- Privacy Policy / Terms of Service are noted in footer as "available on request" — real
  pages should be added when content is confirmed.
- Email address intentionally blank pending confirmation (`company.email = ''`).
- Social links array intentionally empty pending verified profiles.
