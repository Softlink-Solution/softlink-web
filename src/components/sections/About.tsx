import { ArrowRight, MapPin } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { Counter } from '../ui/Counter'
import { company } from '../../config/company'
import { aboutIntro, aboutFacts } from '../../config/about'

/* ---------- Stats band ---------- */

function StatsBand() {
  return (
    <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {aboutFacts.map((f, i) => (
        <Reveal key={f.label} delay={i * 0.07} className="h-full">
          <div className="card-surface group relative flex h-full flex-col overflow-hidden p-6 text-center transition-all duration-300 hover:-translate-y-1.5">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-mint-400 to-mint-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <div className="flex items-center justify-center gap-3">
              <f.icon
                className="h-7 w-7 shrink-0 text-mint-500 transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              />
              <dd className="font-display text-4xl font-bold tracking-tight text-ink dark:text-white">
                <Counter value={Number(f.value)} />
                {'suffix' in f && f.suffix}
              </dd>
            </div>
            <dt className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-400">
              {f.label}
            </dt>
          </div>
        </Reveal>
      ))}
    </dl>
  )
}

const capabilities = [
  ['Software Engineering', 'Custom & product'],
  ['SaaS Platforms', 'Multi-tenant systems'],
  ['Cybersecurity', 'Secure by design'],
] as const

/* ---------- Section ---------- */

export function About() {
  return (
    <section
      id="about"
      className="section-pad relative overflow-hidden bg-paper"
      aria-labelledby="about-heading"
    >
      {/* ribbon wipe — animated by section-transitions.ts on scroll */}
      <div className="about-wipe" aria-hidden="true" />

      {/* ambient background */}
      <div className="bg-grid-light pointer-events-none absolute inset-0 dark:bg-grid" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-mint-500/10 blur-[120px] dark:bg-mint-500/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-mint-300/15 blur-[120px] dark:bg-mint-500/5"
      />

      <div className="container-x relative">
        {/* Header */}
        <div className="max-w-3xl">
          <Reveal>
            <span className="eyebrow">{aboutIntro.eyebrow}</span>
            <h2 id="about-heading" className="section-title mt-4">
              {aboutIntro.title}{' '}
              <span className="text-gradient">{aboutIntro.titleAccent}</span>
            </h2>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div className="mt-6 max-w-3xl space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            {aboutIntro.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-medium text-ink">
              <MapPin className="h-4 w-4 text-mint-500" aria-hidden="true" />
              {company.location}
            </span>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-mint-600 transition-colors hover:text-mint-500"
            >
              Work with our team
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
          <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-ink/10 pt-6 sm:grid-cols-3 sm:gap-8">
            {capabilities.map(([k, v]) => (
              <div key={k} className="min-w-0">
                <dt className="truncate text-[10px] font-medium uppercase tracking-wider text-slate-400 sm:text-xs dark:text-slate-500">
                  {k}
                </dt>
                <dd className="mt-0.5 truncate text-xs font-semibold text-ink sm:text-sm dark:text-slate-200">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Stats band */}
        <div className="mt-20">
          <StatsBand />
        </div>
      </div>
    </section>
  )
}
