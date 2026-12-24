import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, Phone, Plus, Search, SearchX } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { MSection, MHeading } from './bits'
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
  const panelId = `m-faq-panel-${index}`
  const buttonId = `m-faq-button-${index}`
  return (
    <div
      className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
        open
          ? 'border-mint-500/40 bg-mint-50 dark:bg-mint-500/[0.06]'
          : 'border-ink/10 bg-white dark:border-white/10 dark:bg-white/[0.02]'
      }`}
    >
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        >
          <span className="text-sm font-semibold leading-snug text-slate-900 dark:text-white">
            {faq.question}
          </span>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.25 }}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
              open
                ? 'bg-mint-500 text-ink'
                : 'bg-ink/5 text-ink/50 dark:bg-white/5 dark:text-slate-400'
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
            <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {faq.answer}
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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return faqs
    return faqs.filter(
      (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <MSection labelledBy="m-faq-heading" className="bg-paper dark:bg-brand-navy">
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
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-500/30 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:placeholder:text-slate-500"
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
            <p className="mt-4 font-semibold text-slate-900 dark:text-white">No matching questions</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Try a different search — or reach out and we&rsquo;ll answer directly.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-5 text-sm font-semibold text-mint-600 hover:text-mint-500 dark:text-mint-400"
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
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition-colors active:border-mint-500/50 active:text-mint-600 dark:border-white/10 dark:text-slate-200"
            >
              <Phone className="h-4 w-4 text-mint-500" aria-hidden="true" />
              Call
            </a>
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition-colors active:border-mint-500/50 active:text-mint-600 dark:border-white/10 dark:text-slate-200"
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
