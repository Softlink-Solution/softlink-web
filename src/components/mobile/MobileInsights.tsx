import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CalendarDays } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { MSection, MHeading } from './bits'
import { MobileSheet } from './Sheet'
import {
  articles,
  articleCategories,
  type Article,
  type ArticleCategory,
} from '../../config/articles'

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const CATEGORY_STYLES: Record<ArticleCategory, string> = {
  'Software Engineering': 'bg-mint-500 text-ink',
  Cybersecurity: 'bg-mint-500 text-ink',
  'Business Automation': 'bg-mint-500 text-ink',
  'SaaS Technology': 'bg-mint-500 text-ink',
  'Digital Transformation': 'bg-mint-500 text-ink',
}

function ArticleReader({ article, onClose }: { article: Article; onClose: () => void }) {
  return (
    <MobileSheet onClose={onClose} label={article.title}>
      <div className="relative -mx-6 -mt-2 mb-5 h-44 overflow-hidden">
        <img src={article.image} alt={article.imageAlt} className="h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-navy-2/80 to-transparent" />
        <span
          className={`absolute bottom-3 left-6 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${CATEGORY_STYLES[article.category]}`}
        >
          {article.category}
        </span>
      </div>
      <h3 className="font-display text-xl font-bold leading-tight text-ink dark:text-white">
        {article.title}
      </h3>
      <div className="mt-2 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
        <time dateTime={article.date} className="flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          {formatDate(article.date)}
        </time>
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-600" />
        <span>Softlink Solutions</span>
      </div>
      <div className="mt-5 space-y-4">
        {article.body.map((para, i) => (
          <p key={i} className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {para}
          </p>
        ))}
      </div>
      <div className="mt-7 flex items-center justify-between border-t border-slate-200 pt-5 dark:border-white/10">
        <p className="text-xs text-slate-500 dark:text-slate-500">
          Engineering insights from the Softlink team.
        </p>
        <a
          href="#contact"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-mint-600 dark:text-mint-400"
        >
          Discuss this topic
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </MobileSheet>
  )
}

export function MobileInsights() {
  const [filter, setFilter] = useState<ArticleCategory | 'All'>('All')
  const [active, setActive] = useState<Article | null>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)

  // keep the active filter chip visible in the horizontal scroller
  useEffect(() => {
    const el = scrollerRef.current?.querySelector<HTMLElement>('[aria-pressed="true"]')
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }, [filter])

  const visible = filter === 'All' ? articles : articles.filter((a) => a.category === filter)

  return (
    <MSection id="insights" labelledBy="m-insights-heading" className="bg-paper dark:bg-brand-navy">
      <MHeading
        eyebrow="Insights"
        title="Thinking from the engineering floor"
        subtitle="Articles on engineering, security, automation and digital transformation."
      />

      {/* horizontally scrollable filter chips */}
      <Reveal delay={0.1}>
        <div
          ref={scrollerRef}
          className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="group"
          aria-label="Filter articles by category"
        >
          {(['All', ...articleCategories] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                filter === cat
                  ? 'bg-mint-500 text-ink shadow-glow'
                  : 'border border-ink/15 bg-white text-ink/70 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mx-auto mt-8 max-w-md space-y-5">
        <AnimatePresence mode="popLayout">
          {visible.map((a) => (
            <motion.article
              key={a.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="card-surface group cursor-pointer overflow-hidden transition-all duration-300 active:border-mint-500/50"
              onClick={() => setActive(a)}
              role="button"
              tabIndex={0}
              aria-label={`Read article: ${a.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActive(a)
                }
              }}
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={a.image}
                  alt={a.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-active:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/10 to-transparent"
                />
                <span
                  className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${CATEGORY_STYLES[a.category]}`}
                >
                  {a.category}
                </span>
                <time
                  dateTime={a.date}
                  className="absolute bottom-3 left-4 flex items-center gap-1.5 text-xs font-medium text-white/90"
                >
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatDate(a.date)}
                </time>
              </div>
              <div className="p-5">
                <h3 className="font-display font-semibold leading-snug text-ink dark:text-white">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {a.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-mint-600 dark:text-mint-400">
                  Read more
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {active && <ArticleReader article={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </MSection>
  )
}
