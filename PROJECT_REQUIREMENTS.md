# PROJECT_REQUIREMENTS.md

## Objective

Premium single-page corporate website for Softlink Solutions — a software
technology company in Hargeisa, Somaliland — with the visual quality bar of
Linear / Vercel / Stripe / Framer.

## Functional requirements

- 17 sections: announcement bar, navigation, hero, capabilities strip, about,
  services (10), products (8), industries (8), why-softlink, tech ecosystem,
  methodology (5 stages), projects, stats, insights/articles, FAQ, contact, footer.
- Light + dark themes, persisted, no flash.
- Fully responsive (desktop → small mobile), no horizontal overflow.
- WCAG 2.2 AA: keyboard nav, focus states, semantics, reduced motion.
- SEO: title, meta, OG/Twitter, canonical, JSON-LD (Organization +
  LocalBusiness), robots.txt, sitemap.xml, favicon.
- Contact via click-to-call and WhatsApp only; no fake forms/emails.

## Non-functional

- Static output (`vite build` → `dist/`), Vercel-ready.
- Fast: code-split motion/icons chunks, lazy-free single page, canvas particles
  pause offscreen.
- Maintainable: content centralized in `src/config/*`.
- No fabricated data: stats show capability highlights; no testimonials,
  customers, certifications, invented emails/socials/URLs.

## Verified company facts (from brief)

- Name: Softlink Solutions · Hargeisa, Somaliland
- Phone: +252 63 8002211 · WhatsApp: wa.me/252638002211
- Domain: https://www.softlinksolution.org
- Products: Soft Attendance, Soft Finance, SoftFX, TravelPro, Raac, Kaariye,
  Rola Cafe, Soft Truck AI

## Requires confirmation (documented, not fabricated)

- Official email address
- Verified social media profiles
- Verified company metrics (stats section uses capability highlights instead)
- Client case studies / project URLs
- Privacy Policy / Terms of Service page content
