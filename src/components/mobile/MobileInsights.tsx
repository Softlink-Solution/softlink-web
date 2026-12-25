import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, CalendarDays } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { MSection, MHeading } from './bits'
import { MobileSheet } from './Sheet'
import {
  articles,
  articleCategories,
  type Article,
  type ArticleCategory,
} from '../../config/articles'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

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

const TITLE_UNDERLINE =
  'bg-[length:0%_2px] bg-bottom bg-no-repeat bg-gradient-to-r from-mint-500 to-brand-navy-3 transition-[background-size] duration-300 group-active:bg-[length:100%_2px] dark:from-mint-400 dark:to-mint-200'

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

function FeaturedCard({ article, onOpen }: { article: Article; onOpen: (a: Article) => void }) {
  return (
    <motion.article
      layout
      className="card-surface group cursor-pointer overflow-hidden transition-all duration-300 active:border-mint-500/50"
      onClick={() => onOpen(article)}
      role="button"
      tabIndex={0}
      aria-label={`Read article: ${article.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen(article)
        }
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={article.image}
          alt={article.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-active:scale-105"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/20 to-transparent" />
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${CATEGORY_STYLES[article.category]}`}>
          {article.category}
        </span>
        <span className="absolute left-4 top-11 rounded-full bg-black/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
          Featured
        </span>
        <time
          dateTime={article.date}
          className="absolute bottom-3.5 left-4 flex items-center gap-1.5 text-xs font-medium text-white/90"
        >
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          {formatDate(article.date)}
        </time>
      </div>
      <div className="p-5">
        <h3 className={`w-fit font-display text-lg font-bold leading-snug text-ink dark:text-white ${TITLE_UNDERLINE}`}>
          {article.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {article.summary}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-mint-600 dark:text-mint-400">
          Read article
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </motion.article>
  )
}

function CompactRow({ article, onOpen }: { article: Article; onOpen: (a: Article) => void }) {
  return (
    <motion.button
      layout
      type="button"
      onClick={() => onOpen(article)}
      className="card-surface group flex w-full items-center gap-3.5 p-3 text-left transition-all duration-300 active:border-mint-500/50"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 12 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      aria-label={`Read article: ${article.title}`}
    >
      <div className="relative h-[4.5rem] w-20 shrink-0 overflow-hidden rounded-lg">
        <img src={article.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-active:scale-110" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-mint-600 dark:text-mint-400">
            {article.category}
          </span>
          <time dateTime={article.date} className="flex items-center gap-1 text-[10px] text-slate-400 dark:text-slate-500">
            <CalendarDays className="h-2.5 w-2.5" aria-hidden="true" />
            {formatDate(article.date)}
          </time>
        </div>
        <h3 className={`mt-1 w-fit font-display text-sm font-semibold leading-snug text-ink dark:text-white ${TITLE_UNDERLINE}`}>
          {article.title}
        </h3>
      </div>
      <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-active:translate-x-1 dark:text-slate-600" aria-hidden="true" />
    </motion.button>
  )
}

export function MobileInsights() {
  const [filter, setFilter] = useState<ArticleCategory | 'All'>('All')
  const [expanded, setExpanded] = useState(false)
  const [active, setActive] = useState<Article | null>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)

  const sorted = useMemo(
    () => [...articles].sort((a, b) => b.date.localeCompare(a.date)),
    [],
  )
  const visible = filter === 'All' ? sorted : sorted.filter((a) => a.category === filter)
  const featured = visible[0]
  const rest = visible.slice(1)
  const COLLAPSED_COUNT = 3
  const shown = expanded ? rest : rest.slice(0, COLLAPSED_COUNT)
  const hiddenCount = rest.length - shown.length

  const changeFilter = (cat: ArticleCategory | 'All') => {
    setFilter(cat)
    setExpanded(false)
  }

  // keep the active filter chip visible in the horizontal scroller
  useEffect(() => {
    const el = scrollerRef.current?.querySelector<HTMLElement>('[aria-pressed="true"]')
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }, [filter])

  // filter/expand changes section height — re-measure scroll triggers
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 420)
    return () => clearTimeout(t)
  }, [filter, expanded])

  return (
    <MSection id="insights" labelledBy="m-insights-heading" className="bg-paper">
      <MHeading
        eyebrow="Insights"
        title="Thinking from the engineering floor"
        subtitle="Articles on engineering, security, automation and digital transformation."
      />

      {/* horizontally scrollable filter chips with sliding pill */}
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
              onClick={() => changeFilter(cat)}
              aria-pressed={filter === cat}
              className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                filter === cat ? 'text-ink' : 'border border-ink/15 bg-white text-ink/70'
              }`}
            >
              {filter === cat && (
                <motion.span
                  layoutId="m-insights-filter-pill"
                  className="absolute inset-0 rounded-full bg-mint-500 shadow-glow"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </div>
      </Reveal>

      {/* magazine: featured first, then compact rows */}
      <div className="mx-auto mt-8 max-w-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="space-y-4"
          >
            {featured && <FeaturedCard article={featured} onOpen={setActive} />}
            <AnimatePresence mode="popLayout">
              {shown.map((a) => (
                <CompactRow key={a.id} article={a} onOpen={setActive} />
              ))}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>

        {hiddenCount > 0 && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-2.5 text-sm font-semibold text-ink active:border-mint-500/60"
            >
              View all {visible.length} articles
              <ArrowRight className="h-4 w-4 transition-transform group-active:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        )}
        {expanded && rest.length > COLLAPSED_COUNT && (
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="text-sm font-medium text-slate-400 active:text-mint-600 dark:text-slate-500"
            >
              Show less
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {active && <ArticleReader article={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </MSection>
  )
}
