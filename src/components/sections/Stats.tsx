import { CheckCircle2 } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { Counter } from '../ui/Counter'
import { SectionHeading } from '../ui/SectionHeading'
import { aboutFacts } from '../../config/about'

const highlights = [
  'Custom software engineered end-to-end',
  'SaaS platforms built and operated in-house',
  'Security-first development practices',
  'Local team, international standards',
  'Long-term support and maintenance',
]

export function Stats() {
  return (
    <section className="section-pad !py-16 bg-surface-light dark:bg-brand-navy" aria-labelledby="stats-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="At a glance"
          title="What we bring to every engagement"
          subtitle=""
        />

        {/* Counter cards — dark panel, real config counts */}
        <Reveal delay={0.05}>
          <div className="relative mt-12 overflow-hidden rounded-3xl bg-brand-navy p-6 shadow-card-dark sm:p-10">
            <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-50" />
            <div
              aria-hidden="true"
              className="absolute -top-24 left-1/2 h-56 w-[40rem] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[90px]"
            />
            <dl className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {aboutFacts.map((f) => (
                <div
                  key={f.label}
                  className="group relative rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/40 hover:bg-white/[0.07]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/25 transition-all duration-300 group-hover:bg-emerald-500 group-hover:text-brand-navy">
                    <f.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <Counter
                    value={Number(f.value)}
                    className="bg-gradient-to-br from-emerald-300 to-emerald-500 bg-clip-text text-5xl font-black tracking-tight text-transparent"
                  />
                  <dt className="mt-3 text-sm font-medium text-slate-400 transition-colors group-hover:text-slate-200">
                    {f.label}
                  </dt>
                </div>
              ))}
            </dl>

            {/* Capability highlights */}
            <ul className="relative mt-10 flex flex-wrap justify-center gap-2.5">
              {highlights.map((h) => (
                <li
                  key={h}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300 transition-colors duration-300 hover:border-emerald-500/40 hover:text-emerald-300"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
