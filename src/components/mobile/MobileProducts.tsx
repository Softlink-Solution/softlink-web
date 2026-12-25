import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react'
import { MSection, MHeading } from './bits'
import { MobileSheet } from './Sheet'
import { ACCENTS } from './accents'
import { company } from '../../config/company'
import { products, type Product } from '../../config/products'
import { ProductShot } from '../products/ProductShot'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'

function ProductSheet({ product, onClose }: { product: Product; onClose: () => void }) {
  const accent = ACCENTS[product.accent]
  return (
    <MobileSheet onClose={onClose} label={product.name}>
      <div className={`h-1.5 w-full rounded-full bg-gradient-to-r ${accent.bar}`} aria-hidden="true" />
      <div className="mt-5 flex items-center gap-4">
        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accent.icon} ring-1`}>
          <img src="/main-icon.png" alt="" className="h-7 w-7" aria-hidden="true" />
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
  const [sheet, setSheet] = useState<Product | null>(null)
  const [index, setIndex] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  const goTo = useCallback(
    (i: number) => {
      const track = trackRef.current
      if (!track) return
      const clamped = Math.max(0, Math.min(products.length - 1, i))
      const slide = track.children[clamped] as HTMLElement | undefined
      slide?.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest',
      })
    },
    [reduced]
  )

  // keep dot index in sync with scroll position
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const slides = Array.from(track.children) as HTMLElement[]
        const center = track.scrollLeft + track.clientWidth / 2
        let best = 0
        let bestDist = Infinity
        slides.forEach((el, i) => {
          const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - center)
          if (d < bestDist) {
            bestDist = d
            best = i
          }
        })
        setIndex(best)
      })
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      track.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <MSection
      id="products"
      labelledBy="m-products-heading"
      backdrop={<div className="prod-bg bg-white" aria-hidden="true" />}
    >
      <MHeading
        eyebrow="Products"
        title="Our product ecosystem"
        subtitle="Software we design, build and operate ourselves — proof of the engineering we bring to every engagement."
      />

      <div className="prod-carousel prod-cine mx-auto mt-10 max-w-lg">
        <div
          ref={trackRef}
          className="prod-track"
          role="list"
          aria-label="Product showcase"
        >
          {products.map((p) => (
            <article key={p.id} className="prod-slide" role="listitem">
              <div className="prod-slide__screen">
                <ProductShot product={p} variant="mobile" />
              </div>
              <div className="prod-slide__body">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-mint-600 dark:text-mint-400">
                  {p.category}
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-ink dark:text-white">{p.name}</h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{p.tagline}</p>
                <button
                  type="button"
                  onClick={() => setSheet(p)}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-mint-600 dark:text-mint-400"
                >
                  View details
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="prod-dots" aria-hidden="true">
          {products.map((p, i) => (
            <span key={p.id} className={`prod-dot${i === index ? ' is-active' : ''}`} />
          ))}
        </div>

        <button
          type="button"
          className="prod-nav prod-nav--prev"
          aria-label="Previous product"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="prod-nav prod-nav--next"
          aria-label="Next product"
          onClick={() => goTo(index + 1)}
          disabled={index === products.length - 1}
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <AnimatePresence>
        {sheet && <ProductSheet product={sheet} onClose={() => setSheet(null)} />}
      </AnimatePresence>
    </MSection>
  )
}
