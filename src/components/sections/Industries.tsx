import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { industries } from '../../config/industries'

export function Industries() {
  return (
    <section id="industries" className="ind-cine section-pad relative overflow-hidden bg-white" aria-labelledby="industries-heading">
      {/* curved wipe — animated by section-transitions.ts on scroll */}
      <svg className="ind-wipe" viewBox="0 0 1440 320" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="ind-wipe-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" style={{ stopColor: 'var(--cine-mint)' }} stopOpacity="0" />
            <stop offset="45%" style={{ stopColor: 'var(--cine-mint)' }} stopOpacity=".5" />
            <stop offset="100%" style={{ stopColor: 'var(--cine-blue)' }} stopOpacity=".4" />
          </linearGradient>
        </defs>
        <path d="M-80 320 C 320 40, 1120 40, 1520 320" stroke="url(#ind-wipe-grad)" strokeWidth="150" strokeLinecap="round" opacity=".55" />
        <path d="M-80 320 C 320 40, 1120 40, 1520 320" stroke="url(#ind-wipe-grad)" strokeWidth="26" strokeLinecap="round" opacity=".8" />
      </svg>
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Industries"
          title="Experience across sectors"
          subtitle="Domain-aware engineering for organizations in every sector we serve."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => (
            <Reveal key={ind.name} delay={(i % 4) * 0.07}>
              <article className="card-surface group flex h-full flex-col items-start p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-glow">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint-50 text-mint-600 ring-1 ring-mint-500/20 transition-colors group-hover:bg-mint-500 group-hover:text-ink dark:bg-mint-500/10 dark:text-mint-400 dark:group-hover:text-ink">
                  <img src="/main-icon.png" alt="" className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display font-semibold text-ink dark:text-white">{ind.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {ind.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
