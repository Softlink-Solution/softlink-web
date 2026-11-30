import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, Phone, Plus, Search, SearchX } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { company } from '../../config/company'
import { faqs } from '../../config/faqs'

function FaqItem({
  faq,
  index,
  open,
  onToggle,
}: {
  faq: (typeof faqs)[number]
  index: number
  open: boolean
  onToggle: () => void
}) {
  const panelId = `faq-panel-${index}`
  const buttonId = `faq-button-${index}`
  return (
    <Reveal delay={Math.min(index, 6) * 0.04}>
      <div
        className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
          open
            ? 'border-emerald-500/40 bg-emerald-500/[0.04] dark:bg-emerald-500/[0.06]'
            : 'border-slate-200 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/20'
        }`}
      >
        <h3>
          <button
            type="button"
            id={buttonId}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={onToggle}
            className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
          >
            <span className="font-semibold leading-snug text-slate-900 dark:text-white">
              {faq.question}
            </span>
            <motion.span
              animate={{ rotate: open ? 45 : 0 }}
              transition={{ duration: 0.25 }}
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                open
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-100 text-slate-500 group-hover:bg-emerald-500/10 dark:bg-white/5 dark:text-slate-400'
              }`}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </button>
        </h3>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <p className="px-6 pb-6 leading-relaxed text-slate-600 dark:text-slate-400">
                {faq.answer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  )
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return faqs
    return faqs.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <section className="section-pad bg-surface-light dark:bg-brand-navy" aria-labelledby="faq-heading">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: intro, search, contact */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <span className="eyebrow">FAQ</span>
                <h2 id="faq-heading" className="section-title mt-4">
                  Questions, answered
                </h2>
                <p className="section-subtitle !mt-4">
                  Quick answers about working with Softlink Solutions — or search below.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="relative mt-8">
                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search questions…"
                    aria-label="Search FAQ questions"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:placeholder:text-slate-500"
                  />
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="card-surface mt-8 p-6">
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    Still have questions?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    Talk to the team directly — we respond to every serious inquiry.
                  </p>
                  <div className="mt-5 space-y-3">
                    <a
                      href={company.phoneHref}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-600 dark:border-white/10 dark:text-slate-200 dark:hover:text-emerald-400"
                    >
                      <Phone className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                      {company.phone}
                    </a>
                    <a
                      href={company.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-600 dark:border-white/10 dark:text-slate-200 dark:hover:text-emerald-400"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                      WhatsApp us
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right: accordion */}
          <div className="lg:col-span-8">
            <div className="space-y-3" aria-live="polite">
              {filtered.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card-surface flex flex-col items-center px-6 py-14 text-center"
                >
                  <SearchX className="h-10 w-10 text-slate-300 dark:text-slate-600" aria-hidden="true" />
                  <p className="mt-4 font-semibold text-slate-900 dark:text-white">
                    No matching questions
                  </p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Try a different search — or reach out and we&rsquo;ll answer directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="mt-5 text-sm font-semibold text-emerald-600 hover:text-emerald-500 dark:text-emerald-400"
                  >
                    Clear search
                  </button>
                </motion.div>
              ) : (
                filtered.map((faq) => {
                  const originalIndex = faqs.indexOf(faq)
                  return (
                    <FaqItem
                      key={faq.question}
                      faq={faq}
                      index={originalIndex}
                      open={openIndex === originalIndex}
                      onToggle={() =>
                        setOpenIndex(openIndex === originalIndex ? null : originalIndex)
                      }
                    />
                  )
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
