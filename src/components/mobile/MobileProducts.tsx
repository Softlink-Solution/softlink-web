import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { MSection, MHeading } from './bits'
import { MobileSheet } from './Sheet'
import { ACCENTS } from './accents'
import { company } from '../../config/company'
import { products, type Product } from '../../config/products'

function ProductSheet({ product, onClose }: { product: Product; onClose: () => void }) {
  const accent = ACCENTS[product.accent]
  return (
    <MobileSheet onClose={onClose} label={product.name}>
      <div className={`h-1.5 w-full rounded-full bg-gradient-to-r ${accent.bar}`} aria-hidden="true" />
      <div className="mt-5 flex items-center gap-4">
        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accent.icon} ring-1`}>
          <product.icon className="h-7 w-7" aria-hidden="true" />
        </div>
        <div>
          <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${accent.chip}`}>
            {product.category}
          </span>
          <p className={`mt-1 text-xs font-semibold ${accent.text}`}>
            {product.tagline}
          </p>
        </div>
      </div>
      <h3 className="mt-5 font-display text-2xl font-bold text-ink dark:text-white">{product.name}</h3>
      <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">{product.description}</p>
      <div className="mt-7 flex flex-col gap-3">
        <a href="#contact" onClick={onClose} className="btn-primary w-full">
          Start a project
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={company.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost w-full"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Ask on WhatsApp
        </a>
      </div>
    </MobileSheet>
  )
}

export function MobileProducts() {
  const [active, setActive] = useState<Product | null>(null)
  const featured = products.filter((p) => p.featured)
  const rest = products.filter((p) => !p.featured)

  const row = (p: Product, i: number) => {
    const accent = ACCENTS[p.accent]
    return (
      <Reveal key={p.id} delay={Math.min(i, 8) * 0.03} className="h-full">
        <motion.button
          type="button"
          onClick={() => setActive(p)}
          whileTap={{ scale: 0.94 }}
          whileHover={{ y: -3 }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
          className="card-surface group relative flex h-full w-full flex-col overflow-hidden p-3 text-left transition-colors duration-300 active:border-mint-500/50"
          aria-label={`View details for ${p.name}`}
        >
          {/* accent glow on press */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-active:opacity-100"
            style={{ background: `radial-gradient(120px circle at 0% 0%, ${accent.glow}, transparent 70%)` }}
          />
          <span className="relative flex items-center gap-2.5">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${accent.icon} ring-1 transition-transform duration-300 group-active:scale-110 group-active:-rotate-6`}
            >
              <p.icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-1 items-center gap-1 text-[13px] font-semibold leading-tight text-ink dark:text-white">
              <span className="truncate">{p.name}</span>
              {p.featured && (
                <Sparkles className="h-3 w-3 shrink-0 text-mint-500" aria-hidden="true" />
              )}
            </span>
          </span>
          <span className={`relative mt-2 block text-[10px] font-medium leading-snug ${accent.text}`}>
            {p.tagline}
          </span>
        </motion.button>
      </Reveal>
    )
  }

  return (
    <MSection id="products" labelledBy="m-products-heading" className="bg-paper dark:bg-brand-navy">
      <MHeading
        eyebrow="Products"
        title="Our product ecosystem"
        subtitle="Software we design, build and operate ourselves — proof of the engineering we bring to every engagement."
      />
      <div className="mx-auto mt-10 grid max-w-lg grid-cols-2 gap-3">
        {featured.map((p, i) => row(p, i))}
        {rest.map((p, i) => row(p, i + featured.length))}
      </div>

      <AnimatePresence>
        {active && <ProductSheet product={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </MSection>
  )
}
