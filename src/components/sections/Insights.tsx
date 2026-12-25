import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, CalendarDays, X } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { articles, articleCategories, type Article, type ArticleCategory } from '../../config/articles'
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

/* title underline that draws on hover/focus */
const TITLE_UNDERLINE =
  'bg-[length:0%_2px] bg-bottom bg-no-repeat bg-gradient-to-r from-mint-500 to-brand-navy-3 transition-[background-size] duration-300 group-hover:bg-[length:100%_2px] group-focus-visible:bg-[length:100%_2px] dark:from-mint-400 dark:to-mint-200'

function ArticleModal({ article, onClose }: { article: Article; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <div className="absolute inset-0 bg-brand-navy/75 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="card-surface relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden"
      >
        <div className="relative h-52 shrink-0 overflow-hidden sm:h-60">
          <img src={article.image} alt={article.imageAlt} className="h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-navy-2 via-brand-navy-2/30 to-transparent" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition-colors hover:bg-black/60"
          >
            <X className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
          <div className="absolute bottom-4 left-6 right-6">
            <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${CATEGORY_STYLES[article.category]}`}>
              {article.category}
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-7 sm:p-9">
          <h3 id="article-modal-title" className="font-display text-2xl font-bold leading-tight text-ink dark:text-white">
            {article.title}
          </h3>
          <div className="mt-3 flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
            <time dateTime={article.date} className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              {formatDate(article.date)}
            </time>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span>Softlink Solutions</span>
          </div>
          <div className="mt-6 space-y-4">
            {article.body.map((para, i) => (
              <p key={i} className="leading-relaxed text-slate-600 dark:text-slate-400">
                {para}
              </p>
            ))}
          </div>
          <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-6 dark:border-white/10">
            <p className="text-sm text-slate-500 dark:text-slate-500">
              Engineering insights from the Softlink team.
            </p>
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 transition-colors hover:text-emerald-500 dark:text-emerald-400"
            >
              Discuss this topic
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ---------- magazine pieces ---------- */

function FeaturedArticle({ article, onOpen }: { article: Article; onOpen: (a: Article) => void }) {
  return (
    <motion.article
      layout
      className="card-surface group relative flex cursor-pointer flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-glow lg:col-span-7"
      onClick={() => onOpen(article)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen(article)
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Read article: ${article.title}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="relative h-56 overflow-hidden sm:h-64 lg:h-72">
        <img
          src={article.image}
          alt={article.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/20 to-transparent" />
        <span className={`absolute left-5 top-5 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${CATEGORY_STYLES[article.category]}`}>
          {article.category}
        </span>
        <span className="absolute left-5 top-12 rounded-full bg-black/35 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
          Featured
        </span>
        <time
          dateTime={article.date}
          className="absolute bottom-4 left-5 flex items-center gap-1.5 text-xs font-medium text-white/90"
        >
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          {formatDate(article.date)}
        </time>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className={`w-fit font-display text-xl font-bold leading-snug text-ink dark:text-white ${TITLE_UNDERLINE}`}>
          {article.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {article.summary}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
          Read article
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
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
      className="card-surface group flex w-full cursor-pointer items-center gap-4 p-3 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-mint-500/40 sm:gap-5 sm:p-4"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 14 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      aria-label={`Read article: ${article.title}`}
    >
      <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-32">
        <img
          src={article.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-mint-600 dark:text-mint-400">
            {article.category}
          </span>
          <time dateTime={article.date} className="flex items-center gap-1 text-[11px] text-slate-400 dark:text-slate-500">
            <CalendarDays className="h-3 w-3" aria-hidden="true" />
            {formatDate(article.date)}
          </time>
        </div>
        <h3 className={`mt-1.5 font-display text-[15px] font-semibold leading-snug text-ink dark:text-white ${TITLE_UNDERLINE} w-fit`}>
          {article.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {article.summary}
        </p>
      </div>
      <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-mint-500 dark:text-slate-600" aria-hidden="true" />
    </motion.button>
  )
}

export function Insights() {
  const [filter, setFilter] = useState<ArticleCategory | 'All'>('All')
  const [expanded, setExpanded] = useState(false)
  const [active, setActive] = useState<Article | null>(null)

  // filter/expand changes section height — re-measure scroll triggers
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 420)
    return () => clearTimeout(t)
  }, [filter, expanded])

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

  return (
    <section id="insights" className="section-pad bg-paper" aria-labelledby="insights-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="Insights"
          title="Thinking from the engineering floor"
          subtitle="Articles on software engineering, security, automation and digital transformation — written by the Softlink team."
        />

        {/* filters with sliding active indicator */}
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter articles by category">
            {(['All', ...articleCategories] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => changeFilter(cat)}
                aria-pressed={filter === cat}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  filter === cat ? 'text-ink' : 'text-ink/70 hover:text-mint-600 dark:text-slate-300 dark:hover:text-mint-300'
                }`}
              >
                {filter === cat && (
                  <motion.span
                    layoutId="insights-filter-pill"
                    className="absolute inset-0 rounded-full bg-mint-500 shadow-glow"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* magazine layout — crossfades on filter change */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="mt-10"
          >
            {featured ? (
              <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                <FeaturedArticle article={featured} onOpen={setActive} />
                <div className="flex flex-col gap-4 lg:col-span-5">
                  <AnimatePresence mode="popLayout">
                    {shown.map((a) => (
                      <CompactRow key={a.id} article={a} onOpen={setActive} />
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                No articles in this category yet.
              </p>
            )}
          </motion.div>
        </AnimatePresence>

        {hiddenCount > 0 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-2.5 text-sm font-semibold text-ink transition-all hover:border-mint-500/60 hover:text-mint-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:text-mint-300"
            >
              View all {visible.length} articles
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        )}
        {expanded && rest.length > COLLAPSED_COUNT && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="text-sm font-medium text-slate-400 transition-colors hover:text-mint-600 dark:text-slate-500 dark:hover:text-mint-300"
            >
              Show less
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {active && <ArticleModal article={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}
