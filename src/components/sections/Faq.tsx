import { useEffect, useMemo, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, Minus, Phone, Plus, Search, SearchX } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { company } from '../../config/company'
import { faqs } from '../../config/faqs'
import { highlightMatch } from '../../lib/highlight'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'

function FaqIcon({ open }: { open: boolean }) {
  const reduce = usePrefersReducedMotion()
  return (
    <span
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
        open
          ? 'bg-mint-500 text-[#00102A]'
          : 'bg-ink/5 text-ink/50 group-hover:bg-mint-50 group-hover:text-mint-600 dark:bg-white/10 dark:text-slate-400 dark:group-hover:bg-mint-500/15 dark:group-hover:text-mint-400'
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={open ? 'minus' : 'plus'}
          initial={reduce ? false : { rotate: -90, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { rotate: 90, opacity: 0, scale: 0.6 }}
          transition={{ duration: reduce ? 0 : 0.2, ease: 'easeOut' }}
          className="flex"
        >
          {open ? (
            <Minus className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Plus className="h-4 w-4" aria-hidden="true" />
          )}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function FaqItem({
  faq,
  index,
  open,
  query,
  onToggle,
}: {
  faq: (typeof faqs)[number]
  index: number
  open: boolean
  query: string
  onToggle: () => void
}) {
  const panelId = `faq-panel-${index}`
  const buttonId = `faq-button-${index}`
  const reduce = usePrefersReducedMotion()
  return (
    <div
      className={`faq-item group relative overflow-hidden rounded-2xl border transition-colors duration-300 ${
        open
          ? 'border-mint-500/40 bg-mint-50 dark:border-mint-400/40 dark:bg-mint-500/10'
          : 'border-ink/10 bg-white hover:border-ink/20 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/25'
      }`}
    >
      {/* green → blue accent line on the open item */}
      <span
        aria-hidden="true"
        className={`faq-accent ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        >
          <span className="font-semibold leading-snug text-slate-900 dark:text-white">
            {highlightMatch(faq.question, query)}
          </span>
          <FaqIcon open={open} />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 leading-relaxed text-slate-600 dark:text-slate-400">
              {highlightMatch(faq.answer, query)}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [query, setQuery] = useState('')

  // accordion height + filtering change page height — re-measure scroll triggers
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 420)
    return () => clearTimeout(t)
  }, [openIndex, query])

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
    <section id="faq" className="section-pad bg-paper" aria-labelledby="faq-heading">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: heading, search, contact — sticky on desktop (no transformed ancestors) */}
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
                    className="w-full rounded-xl border border-ink/10 bg-white py-3 pl-11 pr-4 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-500/30 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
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
                      className="flex items-center gap-3 rounded-xl border border-ink/10 px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-mint-500/50 hover:text-mint-600 dark:border-white/10 dark:text-slate-200 dark:hover:text-mint-400"
                    >
                      <Phone className="h-4 w-4 text-mint-500" aria-hidden="true" />
                      {company.phone}
                    </a>
                    <a
                      href={company.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-ink/10 px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-mint-500/50 hover:text-mint-600 dark:border-white/10 dark:text-slate-200 dark:hover:text-mint-400"
                    >
                      <MessageCircle className="h-4 w-4 text-mint-500" aria-hidden="true" />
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
                    No results for &ldquo;{query.trim()}&rdquo;
                  </p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Try a different search — or reach out and we&rsquo;ll answer directly.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      className="text-sm font-semibold text-emerald-600 hover:text-emerald-500 dark:text-emerald-400"
                    >
                      Clear search
                    </button>
                    <a
                      href={company.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-mint-500 px-4 py-2 text-sm font-semibold text-[#00102A] transition-colors hover:bg-mint-400"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Ask on WhatsApp
                    </a>
                  </div>
                </motion.div>
              ) : (
                filtered.map((faq) => {
                  const originalIndex = faqs.indexOf(faq)
                  return (
                    <Reveal key={faq.question} delay={Math.min(originalIndex, 6) * 0.04}>
                      <FaqItem
                        faq={faq}
                        index={originalIndex}
                        open={openIndex === originalIndex}
                        query={query}
                        onToggle={() =>
                          setOpenIndex(openIndex === originalIndex ? null : originalIndex)
                        }
                      />
                    </Reveal>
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
