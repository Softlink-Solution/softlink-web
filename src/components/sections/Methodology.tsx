import { useEffect, useMemo, useRef, useState } from 'react'
import { Compass, PenTool, Code2, Rocket, LifeBuoy } from 'lucide-react'
import { methodology } from '../../config/methodology'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import ScrollToPlugin from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

const SCROLL_DIST = 3600

/* wide S-ribbon across the stage; nodes sit exactly on the path */
const MC_PATH =
  'M-40 620 C 220 560, 320 760, 560 640 C 800 520, 900 300, 1180 340 C 1330 362, 1420 300, 1500 260'
const NODE_FRACS = [0.08, 0.26, 0.46, 0.66, 0.86]
const VIEW_W = 1500
const VIEW_H = 800

let cachedPathEl: SVGPathElement | null = null
function getPathEl() {
  if (!cachedPathEl) {
    cachedPathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    cachedPathEl.setAttribute('d', MC_PATH)
  }
  return cachedPathEl
}

function pointOnPath(len: number, f: number) {
  const pt = getPathEl().getPointAtLength(len * f)
  return [pt.x, pt.y] as [number, number]
}

function usePathPoints() {
  return useMemo(() => {
    const len = getPathEl().getTotalLength()
    return NODE_FRACS.map((f) => pointOnPath(len, f))
  }, [])
}

/* ---------- per-stage animated visuals ---------- */

function StageVisual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div className="mc-visual-frame" aria-hidden="true">
          <div className="mc-radar">
            <div className="mc-radar-sweep mc-anim" />
            <span className="mc-radar-blip mc-anim" />
            <Compass className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-mint-600 dark:text-mint-300" />
          </div>
        </div>
      )
    case 1:
      return (
        <div className="mc-visual-frame" aria-hidden="true">
          <svg viewBox="0 0 200 140" className="mc-wire">
            <rect x="14" y="14" width="172" height="34" rx="6" />
            <rect x="14" y="56" width="120" height="34" rx="6" />
            <rect x="14" y="98" width="150" height="28" rx="6" />
          </svg>
          <PenTool className="absolute bottom-5 right-5 h-5 w-5 text-mint-600 dark:text-mint-300/70" />
        </div>
      )
    case 2:
      return (
        <div className="mc-visual-frame" aria-hidden="true">
          <div className="mc-code">
            <span className="mc-code-line mc-anim" />
            <span className="mc-code-line mc-anim" />
            <span className="mc-code-line mc-anim" />
            <span className="mc-code-line mc-anim" />
          </div>
          <Code2 className="absolute bottom-5 right-5 h-5 w-5 text-mint-600 dark:text-mint-300/70" />
        </div>
      )
    case 3:
      return (
        <div className="mc-visual-frame" aria-hidden="true">
          <div className="mc-deploy">
            <div className="mc-deploy-bar"><i className="mc-anim" /></div>
            <Rocket className="mc-deploy-rocket mc-anim h-9 w-9 text-mint-600 dark:text-mint-300" />
          </div>
        </div>
      )
    default:
      return (
        <div className="mc-visual-frame" aria-hidden="true">
          <div className="mc-support">
            <span className="mc-support-ring mc-anim" />
            <span className="mc-support-ring mc-anim" />
            <span className="mc-support-ring mc-anim" />
            <span className="mc-support-core mc-anim" />
            <LifeBuoy className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-[color:var(--cine-on-core)]" />
          </div>
        </div>
      )
  }
}

/* ---------- stacked fallback (reduced motion / <1024px) ---------- */

function MethodologyFallback() {
  return (
    <section id="methodology" className="methodology-cine__fallback section-pad" aria-labelledby="methodology-heading">
      <div className="container-x">
        <p className="eyebrow">How we work</p>
        <h2 id="methodology-heading" className="section-title mt-4 !text-ink">
          A proven five-stage methodology
        </h2>
        <p className="mt-4 max-w-2xl text-slate-600">
          A connected workflow that takes your idea from first conversation to long-term support.
        </p>
        <ol className="mc-fallback-list mt-12">
          {methodology.map((stage) => (
            <li key={stage.number} className="mc-fallback-item">
              <span className="mc-num">{stage.number}</span>
              <div>
                <h3 className="mc-title">{stage.title}</h3>
                <p className="mc-desc">{stage.description}</p>
              </div>
              <div className="mc-fallback-visual">
                <StageVisual index={methodology.indexOf(stage)} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- cinematic pinned section ---------- */

export function Methodology() {
  const reduce = usePrefersReducedMotion()
  const isXL = useMediaQuery('(min-width: 1024px)')
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
  const stRef = useRef<ScrollTrigger | null>(null)
  const points = usePathPoints()

  /* pause decorative loops when section leaves viewport */
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  /* pinned scroll sequence (desktop ≥1024 only, motion allowed) */
  useEffect(() => {
    if (reduce || !isXL) return
    const el = sectionRef.current
    if (!el) return

    const path = el.querySelector<SVGPathElement>('.mc-path')
    const pulse = el.querySelector<SVGCircleElement>('.mc-pulse')
    const len = path ? path.getTotalLength() : 0
    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: `+=${SCROLL_DIST}`,
        pin: '.methodology-cine__viewport',
        scrub: 0.5,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress
          setActive(Math.min(methodology.length - 1, Math.floor(p * methodology.length)))
          if (path && pulse && len) {
            path.style.strokeDashoffset = String(len * (1 - p))
            const pt = pointOnPath(len, Math.min(0.98, Math.max(0.02, p)))
            pulse.setAttribute('cx', String(pt[0]))
            pulse.setAttribute('cy', String(pt[1]))
            pulse.style.opacity = p > 0.01 && p < 0.99 ? '1' : '0'
          }
          el.querySelectorAll<SVGGElement>('.mc-node').forEach((n, i) => {
            const lit = p >= NODE_FRACS[i] - 0.02
            n.classList.toggle('methodology-cine__node--lit', lit)
            n.classList.toggle('methodology-cine__node--dim', !lit)
          })
        },
      })
      stRef.current = st
    }, el)

    return () => {
      ctx.revert()
      stRef.current = null
    }
  }, [reduce, isXL])

  const goToStage = (i: number) => {
    const st = stRef.current
    if (!st) return
    const pos = st.start + ((i + 0.5) / methodology.length) * (st.end - st.start)
    gsap.to(window, { duration: 0.9, ease: 'power2.inOut', scrollTo: pos })
  }

  if (reduce || !isXL) return <MethodologyFallback />

  return (
    <section
      id="methodology"
      ref={sectionRef}
      className={`methodology-cine ${inView ? 'in-view' : ''}`}
      aria-labelledby="methodology-heading"
    >
      <div className="methodology-cine__viewport">
        {/* join ribbon — drawn on scroll by section-transitions.ts */}
        <svg className="mc-join" viewBox="0 0 1440 200" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="mc-join-grad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" style={{ stopColor: 'var(--cine-mint-soft)' }} />
              <stop offset="50%" style={{ stopColor: 'var(--cine-mint)' }} />
              <stop offset="100%" style={{ stopColor: 'var(--cine-blue)' }} />
            </linearGradient>
          </defs>
          <path className="mc-join__soft" d="M-60 210 C 340 210, 1100 -30, 1500 -30" stroke="url(#mc-join-grad)" strokeWidth="60" strokeLinecap="round" opacity=".35" />
          <path className="mc-join__line" d="M-60 210 C 340 210, 1100 -30, 1500 -30" stroke="url(#mc-join-grad)" strokeWidth="10" strokeLinecap="round" pathLength={1} />
        </svg>
        <div className="methodology-cine__glow" aria-hidden="true" />
        <div className="methodology-cine__grid" aria-hidden="true" />

        {/* ribbon */}
        <svg
          className="methodology-cine__ribbon"
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mc-ribbon" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" style={{ stopColor: 'var(--cine-mint-soft)' }} />
              <stop offset="45%" style={{ stopColor: 'var(--cine-mint)' }} />
              <stop offset="100%" style={{ stopColor: 'var(--cine-blue)' }} />
            </linearGradient>
            <linearGradient id="mc-ribbon-soft" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" style={{ stopColor: 'var(--cine-mint)' }} stopOpacity="0" />
              <stop offset="50%" style={{ stopColor: 'var(--cine-mint)' }} stopOpacity=".4" />
              <stop offset="100%" style={{ stopColor: 'var(--cine-blue)' }} stopOpacity=".3" />
            </linearGradient>
          </defs>
          <path className="methodology-cine__path" d={MC_PATH} stroke="url(#mc-ribbon-soft)" strokeWidth="110" strokeLinecap="round" opacity=".5" />
          <path
            className="methodology-cine__path mc-path"
            d={MC_PATH}
            stroke="url(#mc-ribbon)"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <path className="methodology-cine__path" d={MC_PATH} style={{ stroke: 'var(--cine-sheen)' }} strokeOpacity=".25" strokeWidth="7" strokeLinecap="round" />
          <circle className="methodology-cine__pulse-dot mc-pulse" r="14" style={{ fill: 'var(--cine-mint-soft)' }} opacity="0" />
          {points.map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <g className="mc-node methodology-cine__node methodology-cine__node--dim">
                <circle r="14" fill="none" style={{ stroke: 'var(--cine-mint-soft)' }} strokeOpacity=".4" strokeWidth="1.5" />
                <circle r="9" style={{ fill: 'var(--cine-core)', stroke: 'var(--cine-text)' }} strokeWidth="2.5" />
                <circle r="3.2" style={{ fill: 'var(--cine-sheen)' }} />
              </g>
            </g>
          ))}
        </svg>

        {/* header */}
        <div className="container-x absolute left-0 right-0 top-0 z-10 pt-24">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint-600 dark:text-mint-300">How we work</p>
          <h2 id="methodology-heading" className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            A proven five-stage methodology
          </h2>
          <p className="mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
            A connected workflow that takes your idea from first conversation to long-term support.
          </p>
        </div>

        {/* stage copy + visual */}
        <div className="container-x absolute inset-0 z-10 flex flex-col justify-center pt-40 pb-28 lg:flex-row lg:items-center lg:gap-10">
          <div className="relative w-full lg:w-[46%] lg:min-h-[24rem]">
            {methodology.map((stage, i) => (
              <div key={stage.number} className={`mc-copy ${i === active ? 'is-active' : ''}`}>
                <span className="mc-num">{stage.number}</span>
                <h3 className="mc-title">{stage.title}</h3>
                <p className="mc-desc">{stage.description}</p>
              </div>
            ))}
          </div>
          <div className="mc-visuals mt-10 hidden h-[22rem] flex-1 lg:mt-0 lg:block">
            {methodology.map((stage, i) => (
              <div key={stage.number} className={`mc-visual ${i === active ? 'is-active' : ''}`}>
                <StageVisual index={i} />
              </div>
            ))}
          </div>
        </div>

        {/* progress control */}
        <nav className="mc-progress" aria-label="Methodology stages">
          {methodology.map((stage, i) => (
            <button
              key={stage.number}
              type="button"
              onClick={() => goToStage(i)}
              aria-current={i === active ? 'step' : undefined}
              className={i === active ? 'is-active' : ''}
            >
              <span className="mc-progress-num">{stage.number}</span>
              <span className="hidden sm:inline">{stage.title}</span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  )
}
