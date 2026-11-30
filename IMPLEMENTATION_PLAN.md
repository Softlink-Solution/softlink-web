# IMPLEMENTATION_PLAN.md

## Phases (executed)

1. **Skill installation & verification** — `npx skills add` for obra/superpowers,
   anthropics/skills (frontend-design), vercel-labs/agent-skills
   (vercel-react-best-practices, web-design-guidelines). All SKILL.md files read.
2. **Scaffold** — hand-authored package.json/tsconfig/vite/tailwind/postcss/eslint
   + index.html with SEO metadata, theme-flash guard, JSON-LD.
3. **Design system** — Tailwind theme tokens (emerald/navy palette, Inter,
   shadows, animations) in `tailwind.config.js` + `src/styles/index.css`.
4. **Config layer** — all content in `src/config/*`.
5. **Primitives & layout** — Logo, Reveal, SectionHeading, ThemeToggle,
   AnnouncementBar, Header (scroll spy, mobile menu, theme toggle), Footer.
6. **Sections** — Hero (canvas particle network, parallax floating cards,
   staggered type), CapabilitiesStrip marquee, About, Services, Products
   (modal details), Industries, WhySoftlink, TechEcosystem, Methodology,
   Projects, Stats (capability highlights), Insights (filter + modal),
   FAQ (accessible accordion), Contact, Footer.
7. **QA** — `tsc -b`, `eslint`, `vite build` all pass.

## Testing strategy

- TypeScript strict mode (`noUnusedLocals` etc.) as static verification.
- ESLint recommended + typescript-eslint.
- Production build as smoke test.
- Manual checklist for runtime behavior (see QA_REPORT.md).

## Deployment

GitHub repo → Vercel (framework: Vite, build `npm run build`, output `dist`).
Custom domain www.softlinksolution.org + apex redirect via Vercel domain settings.
