import { useCallback, useEffect, useMemo, useRef } from 'react'
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react'
import { company } from '../../config/company'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const LINE =
  'We engineer intelligent software, scalable digital platforms and innovative technology solutions that help organizations simplify operations, unlock opportunities and accelerate growth.'

/* node positions = fractions along the ribbon path, resolved to exact points */
const NODE_FRACS = [0.05, 0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.85, 0.95]

/* small satellite dots suggesting connected systems (offsets from their node) */
const SATS: Array<{ node: number; dx: number; dy: number }> = [
  { node: 0, dx: -27, dy: -42 },
  { node: 3, dx: -9, dy: -69 },
  { node: 5, dx: -22, dy: 76 },
  { node: 8, dx: -26, dy: -55 },
  { node: 9, dx: 44, dy: 68 },
]

const RIBBON_PATH =
  'M120 400 C 60 400, 50 300, 110 270 C 180 235, 240 330, 300 300 C 370 265, 350 150, 450 145 C 540 141, 600 205, 585 285'

let cachedRibbonPath: SVGPathElement | null = null
function getRibbonPathEl() {
  if (!cachedRibbonPath) {
    cachedRibbonPath = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    cachedRibbonPath.setAttribute('d', RIBBON_PATH)
  }
  return cachedRibbonPath
}

function useRibbonPoints() {
  return useMemo(() => {
    const len = getRibbonPathEl().getTotalLength()
    return NODE_FRACS.map((f) => {
      const pt = getRibbonPathEl().getPointAtLength(len * f)
      return [pt.x, pt.y] as [number, number]
    })
  }, [])
}

interface RibbonProps {
  pathRef: React.RefObject<SVGPathElement>
  nodeRefs: React.RefObject<SVGGElement>[]
  pulseRef: React.RefObject<SVGCircleElement>
  points: Array<[number, number]>
}

function Ribbon({ pathRef, nodeRefs, pulseRef, points }: RibbonProps) {
  return (
    <svg
      viewBox="0 0 640 520"
      className="h-auto w-full"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="hero-ribbon" x1="0" y1="1" x2="1" y2="0" gradientUnits="objectBoundingBox">
          <stop offset="0%" style={{ stopColor: 'var(--cine-mint-soft)' }} />
          <stop offset="45%" style={{ stopColor: 'var(--cine-mint)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--cine-blue)' }} />
        </linearGradient>
        <linearGradient id="hero-ribbon-soft" x1="0" y1="1" x2="1" y2="0" gradientUnits="objectBoundingBox">
          <stop offset="0%" style={{ stopColor: 'var(--cine-mint)' }} stopOpacity="0" />
          <stop offset="50%" style={{ stopColor: 'var(--cine-mint)' }} stopOpacity=".55" />
          <stop offset="100%" style={{ stopColor: 'var(--cine-blue)' }} stopOpacity=".35" />
        </linearGradient>
      </defs>

      {/* soft under-glow band */}
      <path d={RIBBON_PATH} stroke="url(#hero-ribbon-soft)" strokeWidth="64" strokeLinecap="round" opacity=".5" />
      {/* main ribbon band: mint → green → deep blue */}
      <path
        ref={pathRef}
        d={RIBBON_PATH}
        stroke="url(#hero-ribbon)"
        strokeWidth="30"
        strokeLinecap="round"
        className="hero-cine__main-path"
      />
      {/* center sheen */}
      <path
        d={RIBBON_PATH}
        style={{ stroke: 'var(--cine-sheen)' }}
        strokeOpacity=".28"
        strokeWidth="7"
        strokeLinecap="round"
      />

      {/* pulse: light traveling along the ribbon */}
      <circle ref={pulseRef} r="12" style={{ fill: 'var(--cine-mint-soft)' }} fillOpacity=".5" className="hero-cine__pulse" />

      {/* satellites + connectors */}
      {SATS.map((s, i) => {
        const [nx, ny] = points[s.node]
        const sx = nx + s.dx
        const sy = ny + s.dy
        return (
          <g key={i}>
            <line
              x1={nx}
              y1={ny}
              x2={sx}
              y2={sy}
              style={{ stroke: 'var(--cine-mint)' }}
              strokeOpacity="0.4"
              strokeWidth="1.5"
              className="hero-cine__sat"
            />
            <circle
              cx={sx}
              cy={sy}
              r="4"
              style={{ fill: 'var(--cine-mint)' }}
              className="hero-cine__sat hero-cine__sat--active"
            />
          </g>
        )
      })}

      {/* service nodes — exact points on the ribbon path */}
      {points.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g ref={nodeRefs[i]} className="hero-cine__node">
            <circle r="8" style={{ fill: 'var(--cine-core)', stroke: 'var(--cine-bg)' }} strokeWidth="2.5" />
            <circle r="3" style={{ fill: 'var(--cine-sheen)' }} />
          </g>
        </g>
      ))}
    </svg>
  )
}

export function Hero() {
  const reduce = usePrefersReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const pulseRef = useRef<SVGCircleElement>(null)
  const nodeRefs = useRef(Array.from({ length: NODE_FRACS.length }, () => useRef<SVGGElement>(null)))
  const points = useRibbonPoints()

  useEffect(() => {
    if (reduce) return
    // scope all hero GSAP work to this section — revert() only kills the
    // hero's own tweens/ScrollTriggers, never other sections'
    const ctx = gsap.context(() => {
      const path = pathRef.current
      const pulse = pulseRef.current
      if (!path || !pulse) return

      const nodes = nodeRefs.current.map((r) => r.current).filter(Boolean) as SVGGElement[]

      // Step 1: draw the ribbon path
      gsap.fromTo(
        path,
        { strokeDasharray: path.getTotalLength(), strokeDashoffset: path.getTotalLength() },
        { strokeDashoffset: 0, duration: 1.4, ease: 'power2.out' },
      )

      // Step 2: light up nodes sequentially along the path (~2s total)
      nodes.forEach((node, i) => {
        gsap.to(node, {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: 'back.out(1.4)',
          delay: 0.8 + i * 0.12,
        })
      })

      // Step 2: pulse travels continuously along the ribbon (simplified: loop through node positions)
      const pulseTl = gsap.timeline({ repeat: -1 })
      pulseTl.set(pulse, { opacity: 1, attr: { cx: points[0][0], cy: points[0][1] } })
      points.forEach(([x, y]) => {
        pulseTl.to(pulse, {
          attr: { cx: x, cy: y },
          duration: 0.4,
          ease: 'power1.inOut',
        })
      })
      pulseTl.delay(1.2) // wait for ribbon draw

      // Stop pulse when hero is off screen
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onEnter: () => pulseTl.resume(),
        onLeave: () => pulseTl.pause(),
        onEnterBack: () => pulseTl.resume(),
        onLeaveBack: () => pulseTl.pause(),
      })

      // Step 4: scroll parallax — ribbon, glow, headline at different speeds
      gsap.to('.hero-cine__ribbon', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hero-cine__glow', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hero-cine__line', {
        yPercent: -5,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduce, points])

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (reduce || !window.matchMedia('(pointer: fine)').matches) return
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5
      el.style.setProperty('--px', nx.toFixed(3))
      el.style.setProperty('--py', ny.toFixed(3))
    },
    [reduce],
  )

  const onPointerLeave = useCallback(() => {
    const el = sectionRef.current
    if (!el) return
    el.style.setProperty('--px', '0')
    el.style.setProperty('--py', '0')
  }, [])

  // Step 5: magnetic hover on primary button (desktop only)
  const btnRef = useRef<HTMLAnchorElement>(null)
  const onBtnMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return
    const btn = btnRef.current
    if (!btn) return
    const rect = btn.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(btn, { x: x * 0.15, y: y * 0.15, duration: 0.3, ease: 'power2.out' })
  }, [reduce])

  const onBtnLeave = useCallback(() => {
    const btn = btnRef.current
    if (!btn) return
    gsap.to(btn, { x: 0, y: 0, duration: 0.3, ease: 'power2.out' })
  }, [])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="hero-cine relative flex min-h-[100svh] flex-col overflow-hidden bg-paper"
      aria-label="Introduction"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {/* layer 1 — soft background light + grid */}
      <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
      <div className="hero-cine__glow" aria-hidden="true" />

      {/* layer 2 — ribbon visual (right on desktop, faint behind content on mobile) */}
      <div className="hero-cine__ribbon" aria-hidden="true">
        <div className="hero-cine__ribbon-inner">
          <Ribbon pathRef={pathRef} nodeRefs={nodeRefs.current} pulseRef={pulseRef} points={points} />
        </div>
      </div>

      {/* layer 3 — content */}
      <div className="container-x relative z-10 flex flex-1 flex-col justify-center pb-10 pt-32 lg:pt-36">
        <div className="max-w-3xl">
          <p className="hero-cine__fade hero-cine__fade--1 inline-flex w-fit items-center gap-2 rounded-full border border-mint-500/30 bg-mint-50 px-4 py-1.5 text-xs font-semibold text-mint-700">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Engineering what&rsquo;s next
          </p>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[5.25rem]">
            <span className="hero-cine__line block">Technology That</span>
            <span className="hero-cine__line hero-cine__line--2 text-gradient block">
              Moves Your Business
            </span>
            <span className="hero-cine__line hero-cine__line--3 block">Forward.</span>
          </h1>

          {/* supporting line */}
          <div className="hero-cine__fade hero-cine__fade--2 mt-6 max-w-2xl">
            <p className="line-clamp-3 text-base leading-relaxed text-slate-600 sm:text-lg">
              {LINE}
            </p>
          </div>

          <div className="hero-cine__fade hero-cine__fade--3 mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a
              ref={btnRef}
              href="#products"
              className="btn-primary group relative !overflow-hidden !px-5 !py-3.5 text-base sm:!px-7"
              onMouseMove={onBtnMove}
              onMouseLeave={onBtnLeave}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <span className="relative">Explore Our Solutions</span>
              <ArrowRight
                className="relative h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost group !px-5 !py-3.5 !text-base sm:!px-7"
            >
              <MessageCircle
                className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              />
              Talk to Our Team
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
