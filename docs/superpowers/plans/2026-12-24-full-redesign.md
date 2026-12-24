# Full-Site Redesign Implementation Plan

> **For agentic workers:** execute task-by-task in session order. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Rebuild the entire Softlink Solutions site into a light-first, navy+mint, editorial "Precision Light" design — all desktop sections, chrome, and mobile components.

**Architecture:** Keep all content in `src/config/`; rebuild visuals per component. New tokens in `tailwind.config.js` + `src/styles/index.css`; Space Grotesk display + Inter body fonts; default theme light.

**Spec:** `docs/superpowers/specs/2026-12-24-full-redesign-design.md`

## Global Constraints

- Palette: paper `#F6F7F9`, ink `#0A1B33`, navy `#0B2545`, navy-2 `#12315C`, mint `#1FD08C`, mint-soft `#E4F9F0`.
- Fonts: Space Grotesk (display, 700) + Inter (body). Google Fonts link in `index.html`.
- Default theme: **light** — update `useTheme` default, `index.html` inline script, remove `class="dark"`.
- Map `emerald` Tailwind scale onto mint values so legacy `emerald-*` classes keep working mid-migration; new code uses `mint`/`ink`/`navy` tokens.
- Logo: `public/logo-light.png` (dark navy + mint, transparent) on light surfaces; on navy surfaces wrap in a white rounded chip (`bg-white/95 rounded-xl px-3 py-1.5`).
- Footer legal: `Privacy Policy` and `Terms of Service` → `href="#"` placeholders; copyright line includes `https://www.softlinksolution.org`.
- No content changes; no new deps besides fonts; a11y + reduced-motion preserved.
- Verify per task: `npm run typecheck && npm run lint`; final: `npm run build` + dev-server visual pass.

## Review Focus

1. Dark theme must not look broken after token remap (navy surfaces, mint accents).
2. `glow-border`, `bg-grid`, `card-surface`, `btn-primary/ghost`, `eyebrow`, `section-title` utilities are used across sections — update them in `index.css` once, consistently.
3. Mobile components duplicate section markup — every visual change must be mirrored there.
4. Header `isDarkHero` logic assumed dark hero; hero becomes light → simplify header variant logic.
5. Logo PNG aspect ratio 2013×428 — size by height (`h-5 md:h-7`), never stretch.

---

### Task 1: Design tokens, fonts, theme default

**Files:**
- Modify: `tailwind.config.js`
- Modify: `src/styles/index.css`
- Modify: `index.html`
- Modify: `src/hooks/useTheme.ts` (default light)

- [ ] Add colors: `paper`, `ink`, `navy` (replace brand-navy values), `navy-2`, `mint` scale, `mint-soft`; remap `emerald` scale to mint-family hexes; add `font-display` (Space Grotesk) to fontFamily.
- [ ] `index.html`: add Space Grotesk to the Google Fonts URL; remove `class="dark"`; inline script default `dark = t ? t === 'dark' : false`; theme-color → `#F6F7F9`.
- [ ] `index.css`: rewrite component/utility layer for light-first — `body` bg paper/ink text; `card-surface` flat border style; `btn-primary` mint bg ink text? (mint bg + `#0A1B33` text for contrast); `section-title` uses font-display; soften `glow-border` to mint; `bg-grid` lighter ink lines.
- [ ] `useTheme`: default `'light'` when nothing stored.
- [ ] Verify typecheck+lint; eyeball dev server homepage.

### Task 2: Chrome — AnnouncementBar, Header, Footer, Logo

**Files:**
- Modify: `src/components/layout/AnnouncementBar.tsx`, `Header.tsx`, `Footer.tsx`
- Modify: `src/components/ui/Logo.tsx`, `ThemeToggle.tsx` (if colors hardcoded)
- Modify: `src/components/ui/SectionHeading.tsx`, `Reveal.tsx` (token alignment)

- [ ] AnnouncementBar: ink navy bg, mint link hover, tighter type.
- [ ] Header: light glass (`bg-paper/80 backdrop-blur`), ink text, mint active underline; remove `isDarkHero` dark-hero branches (hero is light now); mobile menu restyled.
- [ ] Footer: navy `#0B2545` bg (keeps logo legible via white chip), mint accents, hairline dividers; bottom bar adds `© {year} Softlink Solutions · softlinksolution.org` + `Privacy Policy`/`Terms of Service` `href="#"` links + back-to-top.
- [ ] Logo: simplify — PNG on light, PNG-in-white-chip on dark; keep `LogoMark` for favicon-sized contexts.
- [ ] Verify typecheck+lint.

### Task 3: Hero + CapabilitiesStrip

**Files:** `src/components/sections/Hero.tsx`, `CapabilitiesStrip.tsx`, `src/components/animations/ParticleNetwork.tsx`, `Parallax.tsx`

- [ ] Hero: light bg, Space Grotesk display headline (largest type on site), mint accent on key phrase, logo PNG shown as brand object, CTA pair (primary mint + ghost ink outline), stats row if config has them, keep particle network recolored mint/ink at low opacity.
- [ ] CapabilitiesStrip: marquee restyled — ink text on paper with mint separators, or inverted ink band with mint text (pick one, keep consistent).
- [ ] Verify typecheck+lint.

### Task 4: About + WhySoftlink

**Files:** `src/components/sections/About.tsx`, `WhySoftlink.tsx`

- [ ] About: editorial split layout — sticky left heading, right content; image/visual treatment per existing config assets; hairline dividers.
- [ ] WhySoftlink: bento/grid restyled to flat bordered cells, mint icon chips, ink headings.
- [ ] Verify typecheck+lint.

### Task 5: Services + Products

**Files:** `src/components/sections/Services.tsx`, `Products.tsx`

- [ ] Services: keep bento+modal structure; flat cards, mint accent icons, ink borders, hover = mint border + lift (no glow blobs).
- [ ] Products: same language; ensure modal matches new tokens.
- [ ] Verify typecheck+lint.

### Task 6: Industries + Methodology + Insights + Faq

**Files:** `src/components/sections/Industries.tsx`, `Methodology.tsx`, `Insights.tsx`, `Faq.tsx`

- [ ] Industries: compact grid/logos-style rows restyled.
- [ ] Methodology: keep numbered sequence (real sequence — numbering appropriate), mint step markers, connector line mint.
- [ ] Insights: article cards flat-bordered, mint tags.
- [ ] Faq: accordion restyled — hairline dividers, mint plus-icon rotation, ink text.
- [ ] Verify typecheck+lint.

### Task 7: Contact

**Files:** `src/components/sections/Contact.tsx`, `ContactForm.tsx`

- [ ] Contact band → navy `#0B2545` section (keeps form card dark OR invert form to light card on navy — pick light card for contrast and logo-safe); form inputs restyled to light tokens; success/error states updated.
- [ ] Verify typecheck+lint.

### Task 8: Mobile suite

**Files:** `src/components/mobile/MobileHome.tsx` + all `Mobile*.tsx` + `Sheet.tsx`, `bits.tsx`

- [ ] Mirror every section's new visual language in the mobile components (they're separate markup): hero, about, services, products, industries, why, methodology, insights, faq, contact.
- [ ] Verify typecheck+lint.

### Task 9: Final verification

- [ ] `npm run typecheck && npm run lint && npm run build` — all clean.
- [ ] Dev-server pass: check hero, each section, mobile viewport, theme toggle, contact form render.
- [ ] Commit per task as work lands.
