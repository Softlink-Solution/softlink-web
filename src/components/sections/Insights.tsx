import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CalendarDays, X } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { articles, articleCategories, type Article, type ArticleCategory } from '../../config/articles'

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const CATEGORY_STYLES: Record<ArticleCategory, string> = {
  'Software Engineering': 'bg-blue-500/90 text-white',
  Cybersecurity: 'bg-emerald-500/90 text-white',
  'Business Automation': 'bg-amber-500/90 text-white',
  'SaaS Technology': 'bg-violet-500/90 text-white',
  'Digital Transformation': 'bg-teal-500/90 text-white',
}

function ArticleCard({ article, onOpen }: { article: Article; onOpen: (a: Article) => void }) {
  return (
    <motion.article
      layout
      className="card-surface group flex h-full cursor-pointer flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-500/40 hover:shadow-glow"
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
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={article.image}
          alt={article.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/10 to-transparent"
        />
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${CATEGORY_STYLES[article.category]}`}>
          {article.category}
        </span>
        <time
          dateTime={article.date}
          className="absolute bottom-3 left-4 flex items-center gap-1.5 text-xs font-medium text-white/90"
        >
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          {formatDate(article.date)}
        </time>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-semibold leading-snug text-slate-900 transition-colors group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
          {article.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {article.summary}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
          Read more
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
        </span>
      </div>
    </motion.article>
  )
}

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
        {/* hero image */}
        <div className="relative h-52 shrink-0 overflow-hidden sm:h-60">
          <img
            src={article.image}
            alt={article.imageAlt}
            className="h-full w-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-navy-2 via-brand-navy-2/30 to-transparent" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition-colors hover:bg-black/60"
          >
            <X className="h-4.5 w-4.5 h-[18px] w-[18px]" aria-hidden="true" />
          </button>
          <div className="absolute bottom-4 left-6 right-6">
            <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${CATEGORY_STYLES[article.category]}`}>
              {article.category}
            </span>
          </div>
        </div>

        {/* body */}
        <div className="flex-1 overflow-y-auto p-7 sm:p-9">
          <h3 id="article-modal-title" className="text-2xl font-bold leading-tight text-slate-900 dark:text-white">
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

export function Insights() {
  const [filter, setFilter] = useState<ArticleCategory | 'All'>('All')
  const [active, setActive] = useState<Article | null>(null)

  const visible = filter === 'All' ? articles : articles.filter((a) => a.category === filter)

  return (
    <section id="insights" className="section-pad bg-white dark:bg-brand-navy-2/40" aria-labelledby="insights-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="Insights"
          title="Thinking from the engineering floor"
          subtitle="Articles on software engineering, security, automation and digital transformation — written by the Softlink team."
        />
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter articles by category">
            {(['All', ...articleCategories] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  filter === cat
                    ? 'bg-emerald-500 text-white shadow-glow'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-500/50 hover:text-emerald-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-emerald-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>
        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((a) => (
              <ArticleCard key={a.id} article={a} onOpen={setActive} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {active && <ArticleModal article={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}
