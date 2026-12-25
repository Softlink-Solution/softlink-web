import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { whySoftlink } from '../../config/why'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'

/* ellipse geometry shared by SVG connectors and HTML node buttons */
const VB_W = 1000
const VB_H = 660
const CX = VB_W / 2
const CY = VB_H / 2
const RX = 375
const RY = 205

function nodePoint(i: number) {
  const a = ((-90 + i * 45) * Math.PI) / 180
  return { x: CX + RX * Math.cos(a), y: CY + RY * Math.sin(a) }
}

function connectorPath(i: number) {
  const { x, y } = nodePoint(i)
  const mx = (CX + x) / 2
  const my = (CY + y) / 2
  const dx = x - CX
  const dy = y - CY
  const len = Math.hypot(dx, dy) || 1
  // push the control point outward so the line bows away from the core
  const bow = 34
  return `M ${CX} ${CY} Q ${mx + (dx / len) * bow} ${my + (dy / len) * bow} ${x} ${y}`
}

export function WhySoftlink() {
  const [active, setActive] = useState(0)
  const nodeRefs = useRef<Array<HTMLButtonElement | null>>([])
  const sectionRef = useRef<HTMLElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const reduce = usePrefersReducedMotion()

  // gate float animation + pause connector pulses when off screen
  useEffect(() => {
    const section = sectionRef.current
    const svg = svgRef.current
    if (!section) return
    const io = new IntersectionObserver(
      ([e]) => {
        section.classList.toggle('in-view', e.isIntersecting)
        if (svg) {
          if (e.isIntersecting) svg.unpauseAnimations()
          else svg.pauseAnimations()
        }
      },
      { threshold: 0.1 }
    )
    io.observe(section)
    return () => io.disconnect()
  }, [])

  const onKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft']
    if (!keys.includes(e.key)) return
    e.preventDefault()
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1
    const next = (active + dir + whySoftlink.length) % whySoftlink.length
    setActive(next)
    nodeRefs.current[next]?.focus()
  }, [active])

  const item = whySoftlink[active]

  return (
    <section ref={sectionRef} id="why" className="why-core section-pad bg-paper" aria-labelledby="why-heading">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mint-600 dark:text-mint-300">
              Why Softlink
            </span>
            <h2
              id="why-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              The difference is in the details
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              What organizations can expect when they work with Softlink Solutions.
            </p>
          </div>
          <a
            href="#contact"
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-mint-500 px-6 py-3 text-sm font-semibold text-[#00102A] transition-colors duration-300 hover:bg-mint-400"
          >
            Start a project
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>

        {/* connected-core diagram */}
        <div className="why-diagram mt-12">
          <div className="why-diagram__stage">
            <svg
              ref={svgRef}
              className="why-diagram__lines"
              viewBox={`0 0 ${VB_W} ${VB_H}`}
              aria-hidden="true"
            >
              {whySoftlink.map((_, i) => (
                <path
                  key={i}
                  d={connectorPath(i)}
                  pathLength={1}
                  className={`why-line${i === active ? ' is-active' : ''}`}
                />
              ))}
              {/* light pulses travelling the connectors (skipped for reduced motion) */}
              {!reduce &&
                whySoftlink.map((_, i) => (
                  <circle key={`pulse-${i}`} r="3.5" opacity=".9" style={{ fill: 'var(--cine-mint)' }}>
                    <animateMotion
                      dur={`${2.8 + (i % 3) * 0.5}s`}
                      begin={`${-i * 0.45}s`}
                      repeatCount="indefinite"
                      path={connectorPath(i)}
                    />
                  </circle>
                ))}
              {/* node anchor dots */}
              {whySoftlink.map((_, i) => {
                const p = nodePoint(i)
                return (
                  <circle
                    key={i}
                    cx={p.x}
                    cy={p.y}
                    r={4}
                    className="why-line__pulse"
                    style={i === active ? { opacity: 0.9 } : undefined}
                  />
                )
              })}
            </svg>

            <div className="why-core-mark" aria-hidden="true">
              <img src="/favicon.svg" alt="" width={54} height={54} className="why-float" />
            </div>

            <div className="absolute inset-0" onKeyDown={onKeyDown}>
              {whySoftlink.map((w, i) => {
                const p = nodePoint(i)
                return (
                  <button
                    key={w.title}
                    ref={(el) => {
                      nodeRefs.current[i] = el
                    }}
                    type="button"
                    className={`why-node${i === active ? ' is-active' : ''}`}
                    style={{
                      left: `${(p.x / VB_W) * 100}%`,
                      top: `${(p.y / VB_H) * 100}%`,
                    }}
                    aria-pressed={i === active}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                  >
                    <span className="why-node__icon">
                      <w.icon aria-hidden="true" />
                    </span>
                    <span className="why-node__title">{w.title}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* fixed description area below the core */}
          <div className="why-desc" aria-live="polite">
            <div className="flex items-center justify-center gap-2">
              <img src="/main-icon.png" alt="" className="why-desc__icon h-4 w-4" aria-hidden="true" />
              <p className="why-desc__title">{item.title}</p>
            </div>
            <p className="why-desc__text">{item.description}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
