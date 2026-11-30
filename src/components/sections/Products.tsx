import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, MessageCircle, Sparkles, X } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { company } from '../../config/company'
import { products, type Product, type ProductAccent } from '../../config/products'

/** Tailwind-safe class maps keyed by accent — keeps JIT happy. */
const ACCENT: Record<
  ProductAccent,
  { chip: string; icon: string; text: string; glow: string; ring: string }
> = {
  emerald: {
    chip: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    icon: 'from-emerald-500/25 to-emerald-500/5 text-emerald-600 ring-emerald-500/25 dark:text-emerald-400',
    text: 'text-emerald-600 dark:text-emerald-400',
    glow: 'rgba(16,185,129,0.14)',
    ring: 'group-hover:border-emerald-500/50',
  },
  teal: {
    chip: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
    icon: 'from-teal-500/25 to-teal-500/5 text-teal-600 ring-teal-500/25 dark:text-teal-400',
    text: 'text-teal-600 dark:text-teal-400',
    glow: 'rgba(20,184,166,0.14)',
    ring: 'group-hover:border-teal-500/50',
  },
  sky: {
    chip: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
    icon: 'from-sky-500/25 to-sky-500/5 text-sky-600 ring-sky-500/25 dark:text-sky-400',
    text: 'text-sky-600 dark:text-sky-400',
    glow: 'rgba(14,165,233,0.14)',
    ring: 'group-hover:border-sky-500/50',
  },
  violet: {
    chip: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
    icon: 'from-violet-500/25 to-violet-500/5 text-violet-600 ring-violet-500/25 dark:text-violet-400',
    text: 'text-violet-600 dark:text-violet-400',
    glow: 'rgba(139,92,246,0.14)',
    ring: 'group-hover:border-violet-500/50',
  },
  amber: {
    chip: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    icon: 'from-amber-500/25 to-amber-500/5 text-amber-600 ring-amber-500/25 dark:text-amber-400',
    text: 'text-amber-600 dark:text-amber-400',
    glow: 'rgba(245,158,11,0.14)',
    ring: 'group-hover:border-amber-500/50',
  },
  rose: {
    chip: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
    icon: 'from-rose-500/25 to-rose-500/5 text-rose-600 ring-rose-500/25 dark:text-rose-400',
    text: 'text-rose-600 dark:text-rose-400',
    glow: 'rgba(244,63,94,0.14)',
    ring: 'group-hover:border-rose-500/50',
  },
  cyan: {
    chip: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
    icon: 'from-cyan-500/25 to-cyan-500/5 text-cyan-600 ring-cyan-500/25 dark:text-cyan-400',
    text: 'text-cyan-600 dark:text-cyan-400',
    glow: 'rgba(6,182,212,0.14)',
    ring: 'group-hover:border-cyan-500/50',
  },
  orange: {
    chip: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
    icon: 'from-orange-500/25 to-orange-500/5 text-orange-600 ring-orange-500/25 dark:text-orange-400',
    text: 'text-orange-600 dark:text-orange-400',
    glow: 'rgba(249,115,22,0.14)',
    ring: 'group-hover:border-orange-500/50',
  },
}

function ProductCard({
  product,
  onOpen,
  index,
}: {
  product: Product
  onOpen: (p: Product) => void
  index: number
}) {
  const cardRef = useRef<HTMLButtonElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const accent = ACCENT[product.accent]

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const el = cardRef.current
      const glow = glowRef.current
      if (!el || !glow) return
      const rect = el.getBoundingClientRect()
      glow.style.background = `radial-gradient(420px circle at ${e.clientX - rect.left}px ${
        e.clientY - rect.top
      }px, ${accent.glow}, transparent 65%)`
    },
    [accent.glow],
  )

  const onLeave = useCallback(() => {
    if (glowRef.current) glowRef.current.style.background = 'transparent'
  }, [])

  return (
    <Reveal delay={(index % 4) * 0.07} className="h-full">
      <button
        ref={cardRef}
        type="button"
        onClick={() => onOpen(product)}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={`card-surface group relative flex h-full w-full flex-col overflow-hidden p-6 text-left transition-all duration-300 hover:-translate-y-1.5 ${accent.ring} ${
          product.featured ? 'glow-border' : ''
        }`}
        aria-haspopup="dialog"
        aria-label={`View details for ${product.name}`}
      >
        {/* cursor spotlight */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {/* oversized watermark icon */}
        <product.icon
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-6 -right-6 h-28 w-28 opacity-[0.05] transition-all duration-500 group-hover:opacity-[0.09] group-hover:scale-110 dark:opacity-[0.08] dark:group-hover:opacity-[0.14] ${accent.text}`}
        />

        <div className="relative flex items-start justify-between">
          <div
            className={`flex h-13 w-13 h-[52px] w-[52px] items-center justify-center rounded-2xl bg-gradient-to-br ${accent.icon} ring-1 backdrop-blur transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6`}
          >
            <product.icon className="h-6 w-6" aria-hidden="true" />
          </div>
          {product.featured ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Featured
            </span>
          ) : (
            <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${accent.chip}`}>
              {product.category}
            </span>
          )}
        </div>

        <h3 className="relative mt-5 font-semibold text-slate-900 dark:text-white">{product.name}</h3>
        <p className={`relative mt-1 text-xs font-semibold uppercase tracking-wide ${accent.text}`}>
          {product.category}
        </p>
        <p className="relative mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
          {product.tagline}
        </p>
        <p className="relative mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {product.description}
        </p>
        <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
          View details
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
        </span>
      </button>
    </Reveal>
  )
}

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const accent = ACCENT[product.accent]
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
      aria-labelledby="product-modal-title"
    >
      <div className="absolute inset-0 bg-brand-navy/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="card-surface relative w-full max-w-lg overflow-hidden"
      >
        {/* accent header band */}
        <div
          aria-hidden="true"
          className={`h-1.5 w-full bg-gradient-to-r ${
            product.accent === 'emerald' ? 'from-emerald-400 to-emerald-600'
            : product.accent === 'teal' ? 'from-teal-400 to-teal-600'
            : product.accent === 'sky' ? 'from-sky-400 to-sky-600'
            : product.accent === 'violet' ? 'from-violet-400 to-violet-600'
            : product.accent === 'amber' ? 'from-amber-400 to-amber-600'
            : product.accent === 'rose' ? 'from-rose-400 to-rose-600'
            : product.accent === 'cyan' ? 'from-cyan-400 to-cyan-600'
            : 'from-orange-400 to-orange-600'
          }`}
        />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-6 rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="p-8">
          <div className="flex items-center gap-4">
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accent.icon} ring-1`}
            >
              <product.icon className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${accent.chip}`}>
                {product.category}
              </span>
              <p className={`mt-1 text-xs font-semibold uppercase tracking-wide ${accent.text}`}>
                {product.tagline}
              </p>
            </div>
          </div>
          <h3 id="product-modal-title" className="mt-5 text-2xl font-bold text-slate-900 dark:text-white">
            {product.name}
          </h3>
          <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">
            {product.description}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" onClick={onClose} className="btn-primary flex-1">
              Start a project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex-1"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Products() {
  const [active, setActive] = useState<Product | null>(null)

  return (
    <section id="products" className="section-pad bg-surface-light dark:bg-brand-navy" aria-labelledby="products-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="Products"
          title="Our product ecosystem"
          subtitle="Software we design, build and operate ourselves — proof of the engineering we bring to every engagement."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} onOpen={setActive} index={i} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && <ProductModal product={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}
