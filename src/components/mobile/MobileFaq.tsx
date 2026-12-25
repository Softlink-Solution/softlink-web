import { useEffect, useMemo, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, Minus, Phone, Plus, Search, SearchX } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { MSection, MHeading } from './bits'
import { company } from '../../config/company'
import { faqs } from '../../config/faqs'
import { highlightMatch } from '../../lib/highlight'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'

function FaqIcon({ open }: { open: boolean }) {
  const reduce = usePrefersReducedMotion()
  return (
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
        open
          ? 'bg-mint-500 text-[#00102A]'
          : 'bg-ink/5 text-ink/50 dark:bg-white/10 dark:text-slate-400'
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
  const panelId = `m-faq-panel-${index}`
  const buttonId = `m-faq-button-${index}`
  const reduce = usePrefersReducedMotion()
  return (
    <div
      className={`faq-item group relative overflow-hidden rounded-2xl border transition-colors duration-300 ${
        open
          ? 'border-mint-500/40 bg-mint-50 dark:border-mint-400/40 dark:bg-mint-500/10'
          : 'border-ink/10 bg-white dark:border-white/10 dark:bg-white/[0.03]'
      }`}
    >
      <span aria-hidden="true" className={`faq-accent ${open ? 'opacity-100' : 'opacity-0'}`} />
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-[3.5rem] w-full items-center justify-between gap-4 px-5 py-4 text-left"
        >
          <span className="text-[15px] font-semibold leading-snug text-slate-900 dark:text-white">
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
            <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {highlightMatch(faq.answer, query)}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function MobileFaq() {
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
      (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <MSection id="faq" labelledBy="m-faq-heading" className="bg-paper">
      <MHeading
        eyebrow="FAQ"
        title="Questions, answered"
        subtitle="Quick answers about working with Softlink Solutions — or search below."
      />

      <Reveal delay={0.1}>
        <div className="relative mx-auto mt-8 max-w-md">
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
            className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-500/30 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
          />
        </div>
      </Reveal>

      <div className="mx-auto mt-8 max-w-md space-y-3" aria-live="polite">
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-surface flex flex-col items-center px-6 py-12 text-center"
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
                className="text-sm font-semibold text-mint-600 hover:text-mint-500 dark:text-mint-400"
              >
                Clear search
              </button>
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-mint-500 px-4 py-2.5 text-sm font-semibold text-[#00102A]"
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
              <FaqItem
                key={faq.question}
                faq={faq}
                index={originalIndex}
                open={openIndex === originalIndex}
                query={query}
                onToggle={() => setOpenIndex(openIndex === originalIndex ? null : originalIndex)}
              />
            )
          })
        )}
      </div>

      <Reveal delay={0.1}>
        <div className="card-surface mx-auto mt-10 max-w-md p-5">
          <h3 className="font-semibold text-slate-900 dark:text-white">Still have questions?</h3>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Talk to the team directly — we respond to every serious inquiry.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a
              href={company.phoneHref}
              className="flex min-h-[3rem] items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition-colors active:border-mint-500/50 active:text-mint-600 dark:border-white/10 dark:text-slate-200"
            >
              <Phone className="h-4 w-4 text-mint-500" aria-hidden="true" />
              Call
            </a>
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[3rem] items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition-colors active:border-mint-500/50 active:text-mint-600 dark:border-white/10 dark:text-slate-200"
            >
              <MessageCircle className="h-4 w-4 text-mint-500" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </Reveal>
    </MSection>
  )
}
