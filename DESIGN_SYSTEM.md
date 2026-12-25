# DESIGN_SYSTEM.md

## Color

| Token | Value | Use |
|---|---|---|
| brand.emerald | `#0EC276` | Primary accent, CTAs, highlights |
| brand.emerald-dark | `#0BA85F` | Hover/gradient depth |
| brand.navy | `#002858` | Dark theme base, hero, footer |
| brand.navy-2 | `#0A3D74` | Elevated dark surfaces |
| surface.light | `#F8FAFC` | Light theme background |
| slate text | `#475569` / slate-800 | Body text (light) |

Dark sections use navy + emerald glow gradients + `bg-grid` texture.
Light sections use white / slate-50 surfaces with slate borders.

## Typography

- Family: Inter (400–800), system fallback.
- Display: `text-4xl→7xl`, bold, tight tracking (`tracking-tight`,
  `leading-[1.08]`) for hero; `section-title` = 3xl→5xl bold.
- Body: 15–18px, `leading-relaxed`, slate-600/400.
- Eyebrow labels: emerald, semibold, small — used sparingly per
  frontend-design guidance (content-relevant, not decorative chrome).

## Layout

- Container: `max-w-7xl`, responsive padding `px-5 sm:px-8 lg:px-12`.
- Section padding: `py-20 sm:py-24 lg:py-28`.
- Grids: services/products/industries use 2→4 col responsive grids with
  staggered Reveal animations.

## Components

- `card-surface`: rounded-2xl, subtle border, themed shadow, hover lift +
  emerald border/glow.
- `btn-primary` (emerald) / `btn-ghost` (outline) — shared component classes.
- `glow-border`: animated conic-gradient border for featured elements.
- Logo: SVG mark (emerald rounded square, node-"S" glyph) + wordmark.

## Motion

- Framer Motion `Reveal` (whileInView, once, -60px margin, 0.7s ease).
- Hero: staggered headline lines, particle canvas network, parallax cards.
- Marquee capabilities strip; FAQ height animation; modal scale/fade.
- All motion disabled under `prefers-reduced-motion` (CSS + hook checks).

## Themes

- `dark` class on `<html>`; default dark; `localStorage['softlink-theme']`.
- Inline script in `index.html` applies class before paint (no flash).
