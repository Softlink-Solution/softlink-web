import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, MessageCircle, X } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { company } from '../../config/company'
import { products, type Product } from '../../config/products'
import { ProductShot, shotSrc } from '../products/ProductShot'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'

const EASE = [0.21, 0.47, 0.32, 0.98] as const

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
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
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="card-surface relative w-full max-w-lg overflow-hidden"
      >
        <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-mint-400 to-mint-600" />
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
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-mint-400/30 to-mint-500/5 text-mint-600 ring-1 ring-mint-500/25 backdrop-blur dark:text-mint-400">
              <img src="/main-icon.png" alt="" className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <span className="inline-block rounded-full bg-mint-50 px-2.5 py-0.5 text-xs font-semibold text-mint-700 ring-1 ring-mint-500/20 dark:bg-mint-500/10 dark:text-mint-300">
                {product.category}
              </span>
              <p className="mt-1 text-xs font-semibold text-mint-600 dark:text-mint-400">
                {product.tagline}
              </p>
            </div>
          </div>
          <h3 id="product-modal-title" className="mt-5 font-display text-2xl font-bold text-ink dark:text-white">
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

/** Browser-framed screenshot with ≤5° pointer tilt + soft green glow. */
function ProductFrame({ product }: { product: Product }) {
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [hasMobileShot, setHasMobileShot] = useState(false)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 180, damping: 22 })
  const sry = useSpring(ry, { stiffness: 180, damping: 22 })
  const rotateX = useTransform(srx, (v) => `${v}deg`)
  const rotateY = useTransform(sry, (v) => `${v}deg`)

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      if (reduced) return
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      ry.set(px * 5) // max 5deg
      rx.set(-py * 5)
    },
    [reduced, rx, ry]
  )
  const onLeave = useCallback(() => {
    rx.set(0)
    ry.set(0)
  }, [rx, ry])

  return (
    <div
      ref={ref}
      className="prod-frame-wrap"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <motion.div
        className="prod-frame"
        style={reduced ? undefined : { rotateX, rotateY }}
      >
        <div className="prod-frame__bar" aria-hidden="true">
          <span className="prod-frame__dot" />
          <span className="prod-frame__dot" />
          <span className="prod-frame__dot" />
          <span className="prod-frame__url" />
        </div>
        <div className="prod-frame__screen">
          <ProductShot product={product} />
        </div>
      </motion.div>

      {/* optional phone frame — only when a mobile screenshot exists */}
      {hasMobileShot && (
        <div className="prod-phone" aria-hidden="true">
          <div className="prod-phone__screen">
            <img
              src={shotSrc(product, 'mobile')}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      )}
      {/* probe: reveals the phone frame only if the mobile shot loads */}
      <img
        src={shotSrc(product, 'mobile')}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="hidden"
        onLoad={() => setHasMobileShot(true)}
        onError={() => setHasMobileShot(false)}
      />
    </div>
  )
}

function Showcase({ product, onViewDetails }: { product: Product; onViewDetails: () => void }) {
  return (
    <div className="prod-showcase">
      <div>
        <span className="eyebrow">{product.category}</span>
        <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink dark:text-white sm:text-4xl">
          {product.name}
        </h3>
        <p className="mt-2 text-sm font-semibold text-mint-600 dark:text-mint-400">{product.tagline}</p>
        <p className="mt-4 max-w-md leading-relaxed text-slate-600 dark:text-slate-400">
          {product.description}
        </p>
        <button type="button" onClick={onViewDetails} className="btn-primary mt-7">
          View details
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <ProductFrame product={product} />
    </div>
  )
}

export function Products() {
  const [active, setActive] = useState<Product | null>(null)
  const [selectedId, setSelectedId] = useState(products[0].id)
  const [category, setCategory] = useState<string>('All')
  const reduced = usePrefersReducedMotion()

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(products.map((p) => p.category)))],
    []
  )
  const visible = useMemo(
    () => (category === 'All' ? products : products.filter((p) => p.category === category)),
    [category]
  )
  const selected = visible.find((p) => p.id === selectedId) ?? visible[0]

  // keep selection valid when filters change
  useEffect(() => {
    if (visible.length && !visible.some((p) => p.id === selectedId)) {
      setSelectedId(visible[0].id)
    }
  }, [visible, selectedId])

  const openDetails = useCallback((p: Product) => setActive(p), [])

  return (
    <section id="products" className="prod-cine section-pad" aria-labelledby="products-heading">
      {/* themed background layer — slides with content, keeps rounded top corners */}
      <div className="prod-bg bg-white" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Products"
          title="Our product ecosystem"
          subtitle="Software we design, build and operate ourselves — proof of the engineering we bring to every engagement."
        />

        <Reveal className="mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={reduced ? false : { opacity: 0, x: 48, rotateY: -8, transformPerspective: 1200 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, x: -48, rotateY: 8, transition: { duration: 0.25 } }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <Showcase product={selected} onViewDetails={() => openDetails(selected)} />
            </motion.div>
          </AnimatePresence>

          {/* category filters */}
          <div className="prod-filters" role="group" aria-label="Filter products by category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={`prod-filter${category === c ? ' is-active' : ''}`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* product selector — accessible tabs */}
          <div className="prod-selector" role="tablist" aria-label="Select a product">
            {visible.map((p) => {
              const isActive = p.id === selected.id
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedId(p.id)}
                  className={`prod-chip${isActive ? ' is-active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="prod-chip-glow"
                      className="prod-chip__glow"
                      transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  {p.name}
                </button>
              )
            })}
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {active && <ProductModal product={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}

