import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { techCategories } from '../../config/tech'

export function TechEcosystem() {
  return (
    <section className="section-pad bg-surface-light dark:bg-brand-navy" aria-labelledby="tech-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="Technology Ecosystem"
          title="The stack we engineer with"
          subtitle="A modern, proven technology ecosystem — selected for reliability, performance and long-term maintainability."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {techCategories.map((cat, i) => (
            <Reveal key={cat.title} delay={(i % 5) * 0.07}>
              <article className="card-surface flex h-full flex-col p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <cat.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{cat.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {cat.items.map((t) => (
                    <li
                      key={t}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-slate-500 dark:text-slate-500">
            Technologies are chosen per project based on requirements. The list above represents
            Softlink Solutions&rsquo; engineering ecosystem — not vendor partnerships or certifications.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
