# Full-Site Redesign — "Precision Light" — Design

## Intent
Rebuild the entire Softlink Solutions template into a fully modern, more
brand-forward design. The brand logo (`main logo.png` = `public/logo-light.png`,
byte-identical, already in repo) is dark navy `#00193C` + mint `#5DFAA5` on
transparent — it is built for light backgrounds, so the site goes **light-first**.

## Goals
- Light-first theme, deeply branded to the logo's navy + mint palette.
- Modern editorial design language across every section, desktop AND mobile
  (`Mobile*` components are separate files — both get rebuilt).
- Footer gains Terms / Privacy placeholder links (`href="#"`) and a copyright
  line including the main URL `https://www.softlinksolution.org`.
- Logo used throughout header/footer; dark sections get a light chip treatment.

## Non-goals
- No content changes — all copy stays in `src/config/`.
- No new pages (Terms/Privacy are `#` placeholders for now).
- No router; site remains a single page.
- Contact form API/backend untouched (restyle only).

## Constraints
- React 18 + TS + Tailwind 3 (`dark` class strategy stays for the toggle) +
  Framer Motion + lucide-react. No new runtime deps except fonts.
- `prefers-reduced-motion` respected; a11y landmarks/focus states preserved.
- Do NOT fabricate stats/testimonials; config content is the source of truth.
- Verification: `npm run typecheck`, `npm run lint`, `npm run build`.

## Design plan

### Color tokens (tailwind.config.js + index.css)
- `paper` `#F6F7F9` — page background (cool off-white, not cream)
- `ink` `#0A1B33` — primary text / deep navy (lifted from logo navy)
- `navy` `#0B2545` — dark sections, footer, contact band
- `navy-2` `#12315C` — elevated dark surfaces
- `mint` `#1FD08C` — primary accent/CTA (deepened from logo mint for AA on white)
- `mint-soft` `#E4F9F0` — accent tint fills
- Slate neutrals for secondary text; keep `emerald` scale mapped onto mint so
  existing `emerald-*` classes keep working during transition.

### Typography
- Display: **Space Grotesk** (700) — technical, distinctive, pairs with the
  "engineering" brand. Body/UI: **Inter** (existing). Load both via Google Fonts
  in `index.html`; `font-display` utility + `font-sans` body.

### Layout concept
- Light canvas, generous whitespace, hairline `ink/10` rules, asymmetric
  editorial headlines (left-aligned, oversized display type).
- Section headers: small mint index marker + title + rule — no tracked-out
  ALL-CAPS eyebrow chrome.
- Cards: flat with 1px borders and subtle mint hover lift — not blurred shadows.
- Numbered markers ONLY in Methodology (a real sequence).
- Hero: light background, huge Space Grotesk headline, mint accent word,
  logo PNG as a brand object, particle network kept but recolored to mint/navy.
- One orchestrated motion moment (hero load); section reveals stay subtle.

### Theme
- Default theme becomes **light** (`useTheme` default + index.html inline
  script + `class="dark"` removed). Toggle still works; dark theme restyled
  to navy surfaces so it doesn't look broken.

### Footer / legal
- Bottom bar: `© {year} Softlink Solutions — Engineering what's next.` ·
  `softlinksolution.org` link · `Privacy Policy` (`#`) · `Terms of Service` (`#`)
  · back-to-top button.

## Approaches considered
- **A. Evolutionary restyle (chosen):** keep section structure/config, rebuild
  visuals per section. Lowest risk, content untouched.
- **B. Full IA restructure:** new sections/order. Rejected — user asked for a
  visual rebuild, not content re-architecture.
- **C. Template swap:** rejected — must stay on-brand with real content.

## Task breakdown (see plan)
1. Tokens/base: tailwind config, index.css utilities, fonts, theme default.
2. Chrome: AnnouncementBar, Header, Footer (legal links + copyright/URL), Logo.
3. Hero + CapabilitiesStrip.
4. About + WhySoftlink.
5. Services + Products.
6. Industries + Methodology + Insights + Faq.
7. Contact (light restyle of form card).
8. Mobile suite (MobileHome + all Mobile*).
9. Verify: typecheck/lint/build + visual pass via dev server.
