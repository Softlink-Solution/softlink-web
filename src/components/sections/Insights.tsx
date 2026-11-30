import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CalendarDays } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { articles, articleCategories, type ArticleCategory } from '../../config/articles'

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const CATEGORY_STYLES: Record<ArticleCategory, string> = {
  'Software Engineering': 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Cybersecurity: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  'Business Automation': 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  'SaaS Technology': 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
  'Digital Transformation': 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
}

function ArticleCard({ article, onOpen }: { article: (typeof articles)[number]; onOpen: (a: (typeof articles)[number]) => void }) {
  return (
    <article className="card-surface group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-glow">
      <div className="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-brand-navy via-brand-navy-2 to-brand-navy-3">
        <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <span className="relative text-4xl font-black tracking-tight text-white/10 transition-colors duration-300 group-hover:text-emerald-400/20">
          {article.title.charAt(0)}
        </span>
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${CATEGORY_STYLES[article.category]}`}>
          {article.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <time dateTime={article.date} className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-500">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          {formatDate(article.date)}
        </time>
        <h3 className="mt-3 font-semibold leading-snug text-slate-900 dark:text-white">
          {article.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {article.summary}
        </p>
        <button
          type="button"
          onClick={() => onOpen(article)}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 transition-colors hover:text-emerald-500 dark:text-emerald-400"
        >
          Read more
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}

function ArticleModal({ article, onClose }: { article: (typeof articles)[number]; onClose: () => void }) {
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
      <div className="absolute inset-0 bg-brand-navy/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="card-surface relative max-h-[85vh] w-full max-w-2xl overflow-y-auto p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close article"
          className="absolute right-4 top-4 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-white/10 dark:hover:text-white"
        >
          Close
        </button>
        <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${CATEGORY_STYLES[article.category]}`}>
          {article.category}
        </span>
        <h3 id="article-modal-title" className="mt-4 pr-16 text-2xl font-bold leading-tight text-slate-900 dark:text-white">
          {article.title}
        </h3>
        <time dateTime={article.date} className="mt-2 block text-sm text-slate-500 dark:text-slate-500">
          {formatDate(article.date)}
        </time>
        <div className="mt-6 space-y-4">
          {article.body.map((para, i) => (
            <p key={i} className="leading-relaxed text-slate-600 dark:text-slate-400">{para}</p>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Insights() {
  const [filter, setFilter] = useState<ArticleCategory | 'All'>('All')
  const [active, setActive] = useState<(typeof articles)[number] | null>(null)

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
              <motion.div
                key={a.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <ArticleCard article={a} onOpen={setActive} />
              </motion.div>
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
