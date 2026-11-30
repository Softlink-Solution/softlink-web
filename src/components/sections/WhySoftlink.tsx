import { useCallback, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { whySoftlink, type WhyAccent } from '../../config/why'

const ACCENT: Record<WhyAccent, { chip: string; icon: string; text: string; glow: string; ring: string }> = {
  emerald: {
    chip: 'bg-emerald-500/10 text-emerald-300',
    icon: 'from-emerald-500/25 to-emerald-500/5 text-emerald-300 ring-emerald-400/25',
    text: 'text-emerald-300',
    glow: 'rgba(16,185,129,0.13)',
    ring: 'hover:border-emerald-400/40',
  },
  sky: {
    chip: 'bg-sky-500/10 text-sky-300',
    icon: 'from-sky-500/25 to-sky-500/5 text-sky-300 ring-sky-400/25',
    text: 'text-sky-300',
    glow: 'rgba(14,165,233,0.13)',
    ring: 'hover:border-sky-400/40',
  },
  violet: {
    chip: 'bg-violet-500/10 text-violet-300',
    icon: 'from-violet-500/25 to-violet-500/5 text-violet-300 ring-violet-400/25',
    text: 'text-violet-300',
    glow: 'rgba(139,92,246,0.13)',
    ring: 'hover:border-violet-400/40',
  },
  amber: {
    chip: 'bg-amber-500/10 text-amber-300',
    icon: 'from-amber-500/25 to-amber-500/5 text-amber-300 ring-amber-400/25',
    text: 'text-amber-300',
    glow: 'rgba(245,158,11,0.13)',
    ring: 'hover:border-amber-400/40',
  },
  rose: {
    chip: 'bg-rose-500/10 text-rose-300',
    icon: 'from-rose-500/25 to-rose-500/5 text-rose-300 ring-rose-400/25',
    text: 'text-rose-300',
    glow: 'rgba(244,63,94,0.13)',
    ring: 'hover:border-rose-400/40',
  },
  cyan: {
    chip: 'bg-cyan-500/10 text-cyan-300',
    icon: 'from-cyan-500/25 to-cyan-500/5 text-cyan-300 ring-cyan-400/25',
    text: 'text-cyan-300',
    glow: 'rgba(6,182,212,0.13)',
    ring: 'hover:border-cyan-400/40',
  },
  orange: {
    chip: 'bg-orange-500/10 text-orange-300',
    icon: 'from-orange-500/25 to-orange-500/5 text-orange-300 ring-orange-400/25',
    text: 'text-orange-300',
    glow: 'rgba(249,115,22,0.13)',
    ring: 'hover:border-orange-400/40',
  },
  teal: {
    chip: 'bg-teal-500/10 text-teal-300',
    icon: 'from-teal-500/25 to-teal-500/5 text-teal-300 ring-teal-400/25',
    text: 'text-teal-300',
    glow: 'rgba(20,184,166,0.13)',
    ring: 'hover:border-teal-400/40',
  },
}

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
  const accent = ACCENT[item.accent]

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = cardRef.current
      const glow = glowRef.current
      if (!el || !glow) return
      const rect = el.getBoundingClientRect()
      glow.style.background = `radial-gradient(380px circle at ${e.clientX - rect.left}px ${
        e.clientY - rect.top
      }px, ${accent.glow}, transparent 65%)`
    },
    [accent.glow],
  )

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
        className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.05] ${accent.ring} ${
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
            className={`flex items-center justify-center rounded-2xl bg-gradient-to-br ${accent.icon} ring-1 backdrop-blur transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${
              large ? 'h-14 w-14' : 'h-11 w-11'
            }`}
          >
            <item.icon className={large ? 'h-7 w-7' : 'h-5 w-5'} aria-hidden="true" />
          </div>
        </div>
        <h3 className={`relative font-semibold text-white ${large ? 'mt-6 text-xl' : 'mt-4'}`}>
          {item.title}
        </h3>
        <p className="relative mt-2 flex-1 text-sm leading-relaxed text-slate-400">
          {item.description}
        </p>
        <span
          className={`relative mt-4 inline-flex items-center gap-1.5 text-xs font-semibold ${accent.text} opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:gap-2.5`}
        >
          Learn more
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Reveal>
  )
}

export function WhySoftlink() {
  return (
    <section className="section-pad relative overflow-hidden bg-brand-navy" aria-labelledby="why-heading">
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-emerald-500/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-teal-500/10 blur-[110px]"
      />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <span className="eyebrow">Why Softlink</span>
            <h2 id="why-heading" className="section-title mt-4 max-w-xl !text-white">
              The difference is in the details
            </h2>
            <p className="section-subtitle mt-4 !text-slate-400">
              What organizations can expect when they work with Softlink Solutions.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a href="#contact" className="btn-ghost !border-white/20 !text-white hover:!border-emerald-400 hover:!text-emerald-400">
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
