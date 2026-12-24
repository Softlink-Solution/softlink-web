import { useCallback, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { whySoftlink } from '../../config/why'

const GLOW = 'rgba(32, 190, 140, 0.10)'

function WhyCard({
  item,
  index,
  large,
}: {
  item: (typeof whySoftlink)[number]
  index: number
  large?: boolean
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    const glow = glowRef.current
    if (!el || !glow) return
    const rect = el.getBoundingClientRect()
    glow.style.background = `radial-gradient(380px circle at ${e.clientX - rect.left}px ${
      e.clientY - rect.top
    }px, ${GLOW}, transparent 65%)`
  }, [])

  const onLeave = useCallback(() => {
    if (glowRef.current) glowRef.current.style.background = 'transparent'
  }, [])

  return (
    <Reveal
      delay={(index % 3) * 0.08}
      className={large ? 'lg:col-span-3' : 'lg:col-span-2'}
    >
      <div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={`card-surface group relative flex h-full flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-mint-500/50 ${
          large ? 'sm:p-8' : ''
        }`}
      >
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <div className="relative">
          <div
            className={`flex items-center justify-center rounded-2xl bg-mint-50 text-mint-600 ring-1 ring-mint-500/20 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 dark:bg-mint-500/10 dark:text-mint-400 ${
              large ? 'h-14 w-14' : 'h-11 w-11'
            }`}
          >
            <item.icon className={large ? 'h-7 w-7' : 'h-5 w-5'} aria-hidden="true" />
          </div>
        </div>
        <h3 className={`relative mt-4 font-display font-semibold text-ink dark:text-white ${large ? 'text-xl' : ''}`}>
          {item.title}
        </h3>
        <p className="relative mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {item.description}
        </p>
        <span className="relative mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-mint-600 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:gap-2.5 dark:text-mint-400">
          Learn more
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Reveal>
  )
}

export function WhySoftlink() {
  return (
    <section className="section-pad relative overflow-hidden bg-white dark:bg-brand-navy-2/40" aria-labelledby="why-heading">
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <span className="eyebrow">Why Softlink</span>
            <h2 id="why-heading" className="section-title mt-4 max-w-xl">
              The difference is in the details
            </h2>
            <p className="section-subtitle mt-4">
              What organizations can expect when they work with Softlink Solutions.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a href="#contact" className="btn-ghost">
              Start a project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {whySoftlink.map((item, i) => (
            <WhyCard key={item.title} item={item} index={i} large={i < 2} />
          ))}
        </div>
      </div>
    </section>
  )
}
