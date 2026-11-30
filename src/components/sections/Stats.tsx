import { CheckCircle2 } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

// Verified company metrics go here. Do not fabricate numbers — capability
// highlights are shown until confirmed figures are provided.
const highlights = [
  'Custom software engineered end-to-end',
  'SaaS platforms built and operated in-house',
  'Security-first development practices',
  'Local team, international standards',
  'Long-term support and maintenance',
]

export function Stats() {
  return (
    <section className="section-pad !py-16 bg-white dark:bg-brand-navy-2/40" aria-labelledby="stats-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="At a glance"
          title="What we bring to every engagement"
          subtitle=""
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((h, i) => (
            <Reveal key={h} delay={i * 0.08}>
              <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50 p-5 dark:border-white/10 dark:bg-white/[0.03]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" aria-hidden="true" />
                <span className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">
                  {h}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
