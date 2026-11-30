import { ArrowRight } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { services } from '../../config/services'

export function Services() {
  return (
    <section id="services" className="section-pad bg-white dark:bg-brand-navy-2/40" aria-labelledby="services-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="Services"
          title="End-to-end technology services"
          subtitle="From a single automation workflow to a full enterprise platform — one team, one standard of engineering."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 4) * 0.08}>
              <article className="card-surface group relative flex h-full flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-500/40 hover:shadow-glow">
                <div
                  aria-hidden="true"
                  className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-emerald-500/0 blur-2xl transition-all duration-500 group-hover:bg-emerald-500/15"
                />
                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/15 to-emerald-500/5 text-emerald-600 ring-1 ring-emerald-500/20 dark:text-emerald-400">
                    <s.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-semibold text-slate-900 dark:text-white">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {s.description}
                  </p>
                  <a
                    href={s.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 transition-colors hover:text-emerald-500 dark:text-emerald-400"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
