import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { products, type Product } from '../../config/products'

function ProductCard({
  product,
  onOpen,
  index,
}: {
  product: Product
  onOpen: (p: Product) => void
  index: number
}) {
  return (
    <Reveal delay={(index % 4) * 0.07}>
      <button
        type="button"
        onClick={() => onOpen(product)}
        className={`card-surface group relative flex h-full w-full flex-col p-6 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-500/40 hover:shadow-glow ${
          product.featured ? 'glow-border' : ''
        }`}
        aria-haspopup="dialog"
      >
        {product.featured && (
          <span className="absolute right-4 top-4 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Featured
          </span>
        )}
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/15 to-emerald-500/5 text-emerald-600 ring-1 ring-emerald-500/20 dark:text-emerald-400">
          <product.icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-semibold text-slate-900 dark:text-white">{product.name}</h3>
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
          {product.category}
        </p>
        <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">{product.tagline}</p>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {product.description}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
          View details
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </button>
    </Reveal>
  )
}

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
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
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="card-surface relative w-full max-w-lg p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/15 to-emerald-500/5 text-emerald-600 ring-1 ring-emerald-500/20 dark:text-emerald-400">
          <product.icon className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
          {product.category}
        </p>
        <h3 id="product-modal-title" className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
          {product.name}
        </h3>
        <p className="mt-1 font-medium text-slate-700 dark:text-slate-300">{product.tagline}</p>
        <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">{product.description}</p>
        <a href="#contact" onClick={onClose} className="btn-primary mt-6">
          Ask about {product.name}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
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
