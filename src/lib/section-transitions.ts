import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Scroll-linked transitions between home page sections.
 * Scrubbed GSAP ScrollTriggers — transform / opacity / clip-path only.
 * Never pins; the Methodology section keeps its own internal pin.
 * Returns a cleanup function (gsap.context revert).
 */
export function initSectionTransitions(isMobile: boolean) {
  if (typeof window === 'undefined') return () => {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const refresh = () => ScrollTrigger.refresh()
  const onImgLoad = () => refresh()
  window.addEventListener('load', refresh, { once: true })
  document.fonts?.ready.then(refresh).catch(() => {})
  const imgs = Array.from(document.querySelectorAll('img'))
  imgs.forEach((img) => {
    if (!img.complete) img.addEventListener('load', onImgLoad, { once: true })
  })
  const raf = requestAnimationFrame(() => requestAnimationFrame(refresh))

  const ctx = gsap.context(() => {
    const dist = isMobile ? 0.55 : 1 // mobile runs lighter

    /* ---------------------------------------------------------
       1. Hero / capability strip → About
       Ribbon wipe sweeps across; About content reveals via clip-path.
       --------------------------------------------------------- */
    const about = document.getElementById('about')
    if (about) {
      const wipe = about.querySelector<HTMLElement>('.about-wipe')
      const inner = about.querySelector<HTMLElement>('.container-x')

      // desktop (≥1024px): ribbon wipe + text reveal that follows just behind it
      gsap.matchMedia().add('(min-width: 1024px)', () => {
        if (wipe) {
          const wipeTl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: about,
              start: 'top bottom',
              end: 'top 15%',
              scrub: 1,
              invalidateOnRefresh: true,
            },
          })
          wipeTl
            .fromTo(
              wipe,
              { x: () => -(wipe.offsetWidth + 80) },
              { x: () => about.offsetWidth + wipe.offsetWidth, duration: 1 },
              0
            )
            .fromTo(wipe, { opacity: 0 }, { opacity: 0.9, duration: 0.1 }, 0)
            .to(wipe, { opacity: 0, duration: 0.1 }, 0.9)
        }
        if (inner) {
          gsap.fromTo(
            inner,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              ease: 'none',
              scrollTrigger: { trigger: about, start: 'top 90%', end: 'top 30%', scrub: 1 },
            }
          )
        }
      })

      // below 1024px: original timing, unchanged
      gsap.matchMedia().add('(max-width: 1023.98px)', () => {
        if (inner) {
          gsap.fromTo(
            inner,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              ease: 'none',
              scrollTrigger: { trigger: about, start: 'top 95%', end: 'top 55%', scrub: 0.6 },
            }
          )
        }
      })
    }

    /* ---------------------------------------------------------
       2. About → Services: heading, list and preview rise in layers.
       --------------------------------------------------------- */
    const services = document.getElementById('services')
    if (services) {
      const headingKids = services.querySelectorAll('.max-w-3xl > *')
      const tabs = services.querySelector<HTMLElement>('.svc-tabs, .svc-acc')

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: services,
          start: 'top 88%',
          end: 'top 42%',
          scrub: 0.6,
        },
      })
      if (headingKids.length) {
        tl.fromTo(
          headingKids,
          { y: 40 * dist, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, stagger: 0.06 * dist },
          0
        )
      }
      if (tabs) {
        tl.fromTo(
          tabs,
          { y: 56 * dist, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.1 },
          0.15
        )
      }
      // mobile accordion already covered by `tabs` selector; stage only exists on desktop
      const stageEl = services.querySelector<HTMLElement>('.svc-stage')
      if (stageEl) {
        tl.fromTo(
          stageEl,
          { y: 56 * dist, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.1 },
          0.32
        )
      }
    }

    /* ---------------------------------------------------------
       3. Services → Products: Products slides up over Services
       (rounded top corners + overlap defined in products-cine.css).
       --------------------------------------------------------- */
    const products = document.getElementById('products')
    // tween the bg layer + inner container together; never the section itself,
    // so no transform becomes the containing block for the fixed ProductModal
    const productsTargets = [
      products?.querySelector<HTMLElement>('.prod-bg'),
      products?.querySelector<HTMLElement>('.container-x'),
    ].filter((el): el is HTMLElement => !!el)
    if (products && productsTargets.length) {
      gsap.fromTo(
        productsTargets,
        { y: (isMobile ? 48 : 96) * dist },
        {
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: products,
            start: 'top 96%',
            end: 'top 52%',
            scrub: 0.6,
          },
        }
      )
    }

    /* ---------------------------------------------------------
       4. Products → Industries: curved wipe (desktop tree only —
       the mobile tree has no .ind-wipe element).
       --------------------------------------------------------- */
    const industries = document.getElementById('industries')
    const indWipe = industries?.querySelector<SVGSVGElement>('.ind-wipe')
    if (industries && indWipe) {
      const indTl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: industries,
          start: 'top bottom',
          end: 'top 40%',
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      })
      indTl
        .fromTo(
          indWipe,
          { x: () => -(indWipe.getBoundingClientRect().width + 80) },
          {
            x: () => industries.offsetWidth + indWipe.getBoundingClientRect().width,
            duration: 1,
          },
          0
        )
        .fromTo(indWipe, { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0.05)
        .to(indWipe, { opacity: 0, duration: 0.1 }, 0.88)
    } else if (industries && isMobile) {
      // mobile: lighter fade/rise instead of the wipe
      gsap.fromTo(
        industries.querySelector('.container-x'),
        { opacity: 0, y: 24 * dist },
        {
          opacity: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: { trigger: industries, start: 'top 92%', end: 'top 55%', scrub: 0.6 },
        }
      )
    }

    /* ---------------------------------------------------------
       5. Industries → Why Softlink: Industries drifts down slightly
       as Why moves up over it (overlap + radius in index.css).
       Vertical movement only — no scale, so no edge gaps.
       --------------------------------------------------------- */
    const why = document.getElementById('why')
    const indInner = industries?.querySelector<HTMLElement>('.container-x')
    const whyInner = why?.querySelector<HTMLElement>('.container-x')
    if (indInner && why) {
      gsap.fromTo(
        indInner,
        { y: 0 },
        {
          y: isMobile ? 24 : 48,
          ease: 'none',
          scrollTrigger: {
            trigger: why,
            start: 'top 95%',
            end: 'top 45%',
            scrub: 0.6,
          },
        }
      )
    }
    if (whyInner) {
      gsap.fromTo(
        whyInner,
        { y: (isMobile ? 36 : 72) * dist, opacity: isMobile ? 1 : 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: why,
            start: 'top 96%',
            end: 'top 50%',
            scrub: 0.6,
          },
        }
      )
    }

    /* ---------------------------------------------------------
       6. Why Softlink → Methodology: join ribbon draws down and
       merges into the stage path (markup inside the pinned viewport).
       --------------------------------------------------------- */
    const methodology = document.getElementById('methodology')
    const joinSoft = methodology?.querySelector<SVGPathElement>('.mc-join__soft')
    const joinLine = methodology?.querySelector<SVGPathElement>('.mc-join__line')
    const joinWrap = methodology?.querySelector<SVGSVGElement>('.mc-join')
    if (joinSoft && joinLine && joinWrap) {
      const joinTl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: methodology,
          start: 'top 88%',
          end: 'top 40%',
          scrub: 0.6,
        },
      })
      joinTl
        .to(joinSoft, { strokeDashoffset: 0, duration: 0.7 }, 0)
        .to(joinLine, { strokeDashoffset: 0, duration: 0.9 }, 0.1)
        // fade the join ribbon out once it has merged
        .to(joinWrap, { opacity: 0, duration: 0.15 }, 0.85)
    }

    /* ---------------------------------------------------------
       7. Methodology → Insights: simple upward reveal.
       Targets .container-x — the article modal is a sibling,
       so no fixed-position ancestor is transformed.
       --------------------------------------------------------- */
    const insights = document.getElementById('insights')
    const insightsInner = insights?.querySelector<HTMLElement>('.container-x')
    if (insightsInner) {
      gsap.fromTo(
        insightsInner,
        { y: (isMobile ? 40 : 72) * dist, opacity: isMobile ? 1 : 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: insights,
            start: 'top 92%',
            end: 'top 50%',
            scrub: 0.6,
          },
        }
      )
    }

    /* ---------------------------------------------------------
       8. Insights → FAQ: diagonal clip-path reveal.
       clip-path (not transform) — the sticky column keeps working.
       --------------------------------------------------------- */
    const faq = document.getElementById('faq')
    const faqInner = faq?.querySelector<HTMLElement>('.container-x')
    if (faqInner) {
      gsap.fromTo(
        faqInner,
        { clipPath: 'polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)' },
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          ease: 'none',
          scrollTrigger: {
            trigger: faq,
            start: 'top 94%',
            end: 'top 48%',
            scrub: 0.7,
          },
        }
      )
    }

    /* ---------------------------------------------------------
       9. FAQ → Contact: two ribbon curves draw inside the left
       column — one above the "Contact" label, one below the last
       contact item (desktop only; hidden below 1024px in markup).
       --------------------------------------------------------- */
    const contact = document.getElementById('contact')
    const ribbons = contact?.querySelectorAll<SVGPathElement>('.contact-ribbon')
    if (contact && ribbons?.length) {
      gsap.to(ribbons, {
        strokeDashoffset: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: contact,
          start: 'top 88%',
          end: 'top 45%',
          scrub: 0.6,
        },
      })
    }
  })

  return () => {
    window.removeEventListener('load', refresh)
    imgs.forEach((img) => img.removeEventListener('load', onImgLoad))
    cancelAnimationFrame(raf)
    ctx.revert()
  }
}

/**
 * Why Softlink connected-core animation.
 * Desktop: connector lines draw on scroll + light pulses travel them
 * (pulses are SVG animateMotion, paused off-screen by the component).
 * Mobile/tablet: the vertical spine draws on scroll, items fade in behind it.
 */
export function initWhyAnimations() {
  if (typeof window === 'undefined') return () => {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const ctx = gsap.context(() => {
    // desktop ellipse connectors — pathLength=1 normalizes dash math
    const lines = gsap.utils.toArray<SVGPathElement>('.why-diagram__lines .why-line')
    if (lines.length) {
      gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 })
      gsap.to(lines, {
        strokeDashoffset: 0,
        duration: 1,
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: {
          trigger: '.why-diagram',
          start: 'top 82%',
          end: 'top 45%',
          scrub: 0.5,
        },
      })
    }

    // mobile/tablet vertical spine + items
    const spine = document.querySelector<HTMLElement>('.why-tree__spine')
    if (spine) {
      gsap.fromTo(
        spine,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: '50% 0%',
          ease: 'none',
          scrollTrigger: {
            trigger: '.why-tree',
            start: 'top 88%',
            end: 'top 40%',
            scrub: 0.5,
          },
        }
      )
      const items = gsap.utils.toArray<HTMLElement>('.why-tree__item')
      if (items.length) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.why-tree',
              start: 'top 85%',
              end: 'top 45%',
              scrub: 0.5,
            },
          }
        )
      }
    }
  })

  return () => ctx.revert()
}
