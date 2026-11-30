import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { techCategories, type TechAccent } from '../../config/tech'

const ACCENT: Record<
  TechAccent,
  { tabActive: string; icon: string; chip: string; bar: string; text: string }
> = {
  emerald: {
    tabActive: 'border-emerald-500/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    icon: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    chip: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-700 dark:text-emerald-300',
    bar: 'from-emerald-400 to-emerald-600',
    text: 'text-emerald-600 dark:text-emerald-400',
  },
  sky: {
    tabActive: 'border-sky-500/60 bg-sky-500/10 text-sky-700 dark:text-sky-300',
    icon: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
    chip: 'border-sky-500/30 bg-sky-500/5 text-sky-700 dark:text-sky-300',
    bar: 'from-sky-400 to-sky-600',
    text: 'text-sky-600 dark:text-sky-400',
  },
  violet: {
    tabActive: 'border-violet-500/60 bg-violet-500/10 text-violet-700 dark:text-violet-300',
    icon: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
    chip: 'border-violet-500/30 bg-violet-500/5 text-violet-700 dark:text-violet-300',
    bar: 'from-violet-400 to-violet-600',
    text: 'text-violet-600 dark:text-violet-400',
  },
  amber: {
    tabActive: 'border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300',
    icon: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    chip: 'border-amber-500/30 bg-amber-500/5 text-amber-700 dark:text-amber-300',
    bar: 'from-amber-400 to-amber-600',
    text: 'text-amber-600 dark:text-amber-400',
  },
  rose: {
    tabActive: 'border-rose-500/60 bg-rose-500/10 text-rose-700 dark:text-rose-300',
    icon: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
    chip: 'border-rose-500/30 bg-rose-500/5 text-rose-700 dark:text-rose-300',
    bar: 'from-rose-400 to-rose-600',
    text: 'text-rose-600 dark:text-rose-400',
  },
}

export function TechEcosystem() {
  const [activeId, setActiveId] = useState(techCategories[0].id)
  const active = techCategories.find((c) => c.id === activeId) ?? techCategories[0]
  const accent = ACCENT[active.accent]

  return (
    <section className="section-pad bg-surface-light dark:bg-brand-navy" aria-labelledby="tech-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="Technology Ecosystem"
          title="The stack we engineer with"
          subtitle="A modern, proven technology ecosystem — selected for reliability, performance and long-term maintainability. Explore each layer."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Category tabs */}
          <Reveal className="lg:col-span-4">
            <div role="tablist" aria-label="Technology categories" className="flex flex-col gap-3">
              {techCategories.map((cat) => {
                const isActive = cat.id === activeId
                const a = ACCENT[cat.accent]
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`tech-panel-${cat.id}`}
                    id={`tech-tab-${cat.id}`}
                    onClick={() => setActiveId(cat.id)}
                    className={`group flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                      isActive
                        ? `border-slate-900/10 bg-white shadow-card dark:border-white/15 dark:bg-brand-navy-2 dark:shadow-card-dark ${a.tabActive}`
                        : 'border-slate-200 bg-white/60 hover:border-slate-300 hover:bg-white dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/20 dark:hover:bg-white/[0.05]'
                    }`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                        isActive ? a.icon : 'bg-slate-100 text-slate-500 group-hover:text-slate-700 dark:bg-white/5 dark:text-slate-400 dark:group-hover:text-slate-200'
                      }`}
                    >
                      <cat.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-slate-900 dark:text-white">
                        {cat.title}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-slate-500 dark:text-slate-400">
                        {cat.items.length} technologies
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full transition-all duration-300 ${
                        isActive ? `bg-current ${a.text}` : 'bg-slate-300 dark:bg-white/20'
                      }`}
                    />
                  </button>
                )
              })}
            </div>
          </Reveal>

          {/* Detail panel */}
          <Reveal delay={0.1} className="lg:col-span-8">
            <div
              role="tabpanel"
              id={`tech-panel-${active.id}`}
              aria-labelledby={`tech-tab-${active.id}`}
              className="card-surface relative flex min-h-[380px] flex-col overflow-hidden p-8 sm:p-10"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent.bar}`}
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="flex flex-1 flex-col"
                >
                  <div className="flex items-center gap-4">
                    <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${accent.icon}`}>
                      <active.icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <div>
                      <p className={`text-xs font-bold uppercase tracking-[0.18em] ${accent.text}`}>
                        {active.focus}
                      </p>
                      <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                        {active.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-5 max-w-xl leading-relaxed text-slate-600 dark:text-slate-400">
                    {active.description}
                  </p>
                  <ul className="mt-8 flex flex-wrap gap-3">
                    {active.items.map((item, i) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.08 + i * 0.05, duration: 0.3 }}
                        className={`rounded-xl border px-4 py-2.5 text-sm font-semibold ${accent.chip}`}
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-slate-500 dark:text-slate-500">
            Technologies are chosen per project based on requirements. This ecosystem
            represents Softlink Solutions&rsquo; engineering capabilities — not vendor
            partnerships or certifications.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
