import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { methodology } from '../../config/methodology'

export function Methodology() {
  return (
    <section className="section-pad bg-white dark:bg-brand-navy-2/40" aria-labelledby="methodology-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="How we work"
          title="A proven five-stage methodology"
          subtitle="A connected workflow that takes your idea from first conversation to long-term support."
        />
        <ol className="relative mt-16 grid gap-8 md:grid-cols-5 md:gap-4">
          {/* connector line */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent md:block"
          />
          {methodology.map((stage, i) => (
            <Reveal key={stage.number} delay={i * 0.12} as="li" className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/30 bg-white shadow-card dark:bg-brand-navy-2 dark:shadow-card-dark">
                  <stage.icon className="h-6 w-6 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                </div>
                <span className="mt-4 text-xs font-bold tracking-widest text-emerald-600 dark:text-emerald-400">
                  {stage.number}
                </span>
                <h3 className="mt-1 font-semibold text-slate-900 dark:text-white">{stage.title}</h3>
                <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {stage.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
