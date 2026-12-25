import { useEffect, useMemo, useRef } from 'react'
import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { MSection, MHeading } from './bits'
import { methodology } from '../../config/methodology'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* gentle vertical ribbon in the left gutter, beside the stage icons */
const M_PATH = 'M14 0 C 30 140, 2 260, 14 400 C 26 500, 4 580, 14 660'
const NODE_FRACS = [0.1, 0.3, 0.5, 0.7, 0.9]

let cachedMPath: SVGPathElement | null = null
function getMPathEl() {
  if (!cachedMPath) {
    cachedMPath = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    cachedMPath.setAttribute('d', M_PATH)
  }
  return cachedMPath
}

export function MobileMethodology() {
  const reduce = usePrefersReducedMotion()
  const listRef = useRef<HTMLOListElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  const nodes = useMemo(() => {
    const len = getMPathEl().getTotalLength()
    return NODE_FRACS.map((f) => {
      const pt = getMPathEl().getPointAtLength(len * f)
      return [pt.x, pt.y] as [number, number]
    })
  }, [])

  /* ribbon draws as the list scrolls; nodes light along it */
  useEffect(() => {
    if (reduce) return
    const svg = svgRef.current
    const list = listRef.current
    const path = svg?.querySelector<SVGPathElement>('.mc-m-path')
    if (!svg || !list || !path) return

    const len = path.getTotalLength()
    const nodeEls = Array.from(svg.querySelectorAll<SVGGElement>('.mc-m-node'))
    const ctx = gsap.context(() => {
      gsap.fromTo(
        path,
        { strokeDasharray: len, strokeDashoffset: len },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: list,
            start: 'top 78%',
            end: 'bottom 55%',
            scrub: 0.4,
          },
        },
      )
      ScrollTrigger.create({
        trigger: list,
        start: 'top 78%',
        end: 'bottom 55%',
        scrub: true,
        onUpdate: (self) => {
          nodeEls.forEach((n, i) => {
            const lit = self.progress >= NODE_FRACS[i] - 0.05
            n.classList.toggle('mc-m-node--lit', lit)
          })
        },
      })
    }, svg)
    return () => ctx.revert()
  }, [reduce])

  return (
    <MSection id="methodology" labelledBy="m-methodology-heading" className="bg-white">
      <MHeading
        eyebrow="How we work"
        title="A proven five-stage methodology"
        subtitle="A connected workflow that takes your idea from first conversation to long-term support."
      />
      <ol ref={listRef} className="relative mx-auto mt-12 max-w-md pl-7">
        {/* vertical ribbon — draws on scroll */}
        <svg
          ref={svgRef}
          viewBox="0 0 40 660"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-6 left-0 top-6 w-10"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mc-m-ribbon" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" style={{ stopColor: 'var(--cine-mint-soft)' }} />
              <stop offset="55%" style={{ stopColor: 'var(--cine-mint)' }} />
              <stop offset="100%" style={{ stopColor: 'var(--cine-blue)' }} />
            </linearGradient>
          </defs>
          <path
            className="mc-m-path"
            d={M_PATH}
            stroke="url(#mc-m-ribbon)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {nodes.map(([x, y], i) => (
            <g key={i} className="mc-m-node" transform={`translate(${x} ${y})`}>
              <circle r="6" style={{ fill: 'var(--cine-core)', stroke: 'var(--cine-bg)' }} strokeWidth="1.5" opacity=".35" />
            </g>
          ))}
        </svg>

        {methodology.map((stage, i) => (
          <Reveal key={stage.number} delay={i * 0.08} as="li" className="relative">
            <motion.div
              initial={reduce ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="relative flex gap-5 pb-8 last:pb-0"
            >
              <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-mint-500/30 bg-white shadow-card dark:bg-brand-navy-2 dark:shadow-card-dark">
                <img src="/main-icon.png" alt="" className="h-6 w-6 text-mint-600 dark:text-mint-400" aria-hidden="true" />
                <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-mint-500 text-[9px] font-bold text-ink">
                  {stage.number}
                </span>
              </div>
              <div className="pt-1">
                <h3 className="font-display font-semibold text-ink">{stage.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {stage.description}
                </p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </ol>
    </MSection>
  )
}
