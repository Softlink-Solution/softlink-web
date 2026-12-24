import { ArrowRight, MapPin } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { Counter } from '../ui/Counter'
import { company } from '../../config/company'
import { products } from '../../config/products'
import { aboutIntro, aboutFacts } from '../../config/about'

/* ---------- Product marquee ---------- */

function ProductMarquee() {
  const items = [...products, ...products]
  return (
    <div className="group relative overflow-hidden" aria-label="Softlink product ecosystem">
      {/* edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-paper to-transparent dark:from-brand-navy"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-paper to-transparent dark:from-brand-navy"
      />
      <div className="animate-marquee-x flex w-max gap-4 pr-4 group-hover:[animation-play-state:paused]">
        {items.map((p, i) => (
          <a
            key={`${p.id}-${i}`}
            href="#products"
            className="card-surface flex shrink-0 items-center gap-3 px-5 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint-500/50"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-mint-50 text-mint-600 ring-1 ring-mint-500/20 dark:bg-mint-500/10 dark:text-mint-400">
              <p.icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-ink dark:text-white">
                {p.name}
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400">
                {p.category}
              </span>
            </span>
          </a>
        ))}
      </div>
    </div>
  )
}

/* ---------- Stats band ---------- */

function StatsBand() {
  return (
    <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {aboutFacts.map((f, i) => (
        <Reveal key={f.label} delay={i * 0.07} className="h-full">
          <div className="card-surface group relative flex h-full flex-col items-center overflow-hidden p-6 text-center transition-all duration-300 hover:-translate-y-1.5">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-mint-400 to-mint-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <f.icon
              className="h-6 w-6 text-mint-500 transition-transform duration-300 group-hover:scale-110"
              aria-hidden="true"
            />
            <dt className="order-2 mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
              {f.label}
            </dt>
            <dd className="order-1 mt-3 font-display text-4xl font-bold tracking-tight text-ink dark:text-white">
              <Counter value={Number(f.value)} />
            </dd>
          </div>
        </Reveal>
      ))}
    </dl>
  )
}

/* ---------- Section ---------- */

export function About() {
  return (
    <section
      id="about"
      className="section-pad relative overflow-hidden bg-paper dark:bg-brand-navy"
      aria-labelledby="about-heading"
    >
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
          <div className="mt-6 max-w-3xl space-y-5 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            {aboutIntro.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-medium text-ink dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              <MapPin className="h-4 w-4 text-mint-500" aria-hidden="true" />
              {company.location}
            </span>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-mint-600 transition-colors hover:text-mint-500 dark:text-mint-400"
            >
              Work with our team
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* Product marquee */}
        <Reveal delay={0.1} className="mt-20">
          <p className="mb-5 text-sm font-semibold text-ink dark:text-slate-200">
            Built in-house — our product ecosystem
          </p>
          <ProductMarquee />
        </Reveal>

        {/* Stats band */}
        <div className="mt-20">
          <StatsBand />
        </div>
      </div>
    </section>
  )
}
