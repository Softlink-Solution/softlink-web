import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, MapPin, Plus } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { Counter } from '../ui/Counter'
import { company } from '../../config/company'
import { aboutIntro, mission, vision, values, aboutFacts } from '../../config/about'

/** Expandable principle row — click to reveal the full statement. */
function ValueRow({
  value,
  index,
  open,
  onToggle,
}: {
  value: (typeof values)[number]
  index: number
  open: boolean
  onToggle: () => void
}) {
  const panelId = `about-value-${index}`
  return (
    <Reveal delay={index * 0.06}>
      <div className="border-b border-slate-200 last:border-b-0 dark:border-white/10">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full items-center gap-5 py-5 text-left"
        >
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
              open
                ? 'bg-emerald-500 text-white'
                : 'bg-emerald-500/10 text-emerald-600 group-hover:bg-emerald-500/20 dark:text-emerald-400'
            }`}
          >
            <value.icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex-1">
            <span className="block font-semibold text-slate-900 transition-colors group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
              {value.title}
            </span>
            <span className="mt-0.5 block text-sm text-slate-500 dark:text-slate-400">
              {value.summary}
            </span>
          </span>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.25 }}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors group-hover:border-emerald-500 group-hover:text-emerald-600 dark:border-white/15 dark:text-slate-400"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </motion.span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <p className="pb-6 pl-[60px] pr-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {value.detail}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  )
}

export function About() {
  const [openValue, setOpenValue] = useState<number | null>(0)

  return (
    <section id="about" className="section-pad relative overflow-hidden bg-surface-light dark:bg-brand-navy" aria-labelledby="about-heading">
      {/* faint emerald ambience, light side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px] dark:bg-emerald-500/5"
      />
      <div className="container-x relative">
        {/* Editorial header: left-aligned, asymmetric */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow">{aboutIntro.eyebrow}</span>
              <h2 id="about-heading" className="section-title mt-4 max-w-xl">
                {aboutIntro.title}{' '}
                <span className="text-gradient">{aboutIntro.titleAccent}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 max-w-xl space-y-5">
                {aboutIntro.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)} className="leading-relaxed text-slate-600 dark:text-slate-400">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                  <MapPin className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                  {company.location}
                </span>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 transition-colors hover:text-emerald-500 dark:text-emerald-400"
                >
                  Work with our team
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Mission / Vision — typographic statements */}
          <div className="lg:col-span-5">
            <div className="space-y-5 lg:sticky lg:top-28">
              <Reveal delay={0.1}>
                <figure className="card-surface relative overflow-hidden p-7">
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-emerald-400 to-emerald-600"
                  />
                  <figcaption className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                    Our mission
                  </figcaption>
                  <blockquote className="mt-3 text-lg font-medium leading-relaxed text-slate-800 dark:text-slate-100">
                    {mission}
                  </blockquote>
                </figure>
              </Reveal>
              <Reveal delay={0.18}>
                <figure className="card-surface relative overflow-hidden p-7">
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-teal-400 to-emerald-500"
                  />
                  <figcaption className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                    Our vision
                  </figcaption>
                  <blockquote className="mt-3 text-lg font-medium leading-relaxed text-slate-800 dark:text-slate-100">
                    {vision}
                  </blockquote>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Principles — interactive expandable list */}
        <div className="mt-20 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                What guides how we work
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Four principles behind every system we design, build and support.
                Select one to read more.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            {values.map((v, i) => (
              <ValueRow
                key={v.title}
                value={v}
                index={i}
                open={openValue === i}
                onToggle={() => setOpenValue(openValue === i ? null : i)}
              />
            ))}
          </div>
        </div>

        {/* Facts band — real counts from site configuration */}
        <Reveal delay={0.1}>
          <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 dark:border-white/10 dark:bg-white/10 lg:grid-cols-4">
            {aboutFacts.map((f) => (
              <div
                key={f.label}
                className="bg-white px-6 py-8 text-center dark:bg-brand-navy-2"
              >
                <dt className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  {f.label}
                </dt>
                <dd className="mt-2 bg-gradient-to-br from-emerald-500 to-emerald-700 bg-clip-text text-4xl font-black tracking-tight text-transparent">
                  <Counter value={Number(f.value)} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
