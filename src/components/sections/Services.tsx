import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, MessageCircle, X } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { company } from '../../config/company'
import { services, type Service } from '../../config/services'
import { hasServiceMockup, ServiceVisual } from '../services/ServiceVisual'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'

const MINT = {
  chip: 'bg-mint-50 text-mint-700 ring-mint-500/20 dark:bg-mint-500/10 dark:text-mint-300',
  icon: 'from-mint-400/30 to-mint-500/5 text-mint-600 ring-mint-500/25 dark:text-mint-400',
  text: 'text-mint-600 dark:text-mint-400',
  glow: 'rgba(32,190,140,0.12)',
  ring: 'hover:border-mint-500/50',
  bar: 'from-mint-400 to-mint-600',
}

function ServiceModal({ service, onClose }: { service: Service; onClose: () => void }) {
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
      aria-labelledby="service-modal-title"
    >
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="card-surface relative w-full max-w-lg overflow-hidden"
      >
        <div aria-hidden="true" className={`h-1.5 w-full bg-gradient-to-r ${MINT.bar}`} />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="absolute right-4 top-6 rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="p-8">
          <div className="flex items-center gap-4">
            <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${MINT.icon} ring-1 backdrop-blur`}>
              <service.icon className="h-7 w-7" aria-hidden="true" />
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${MINT.chip}`}>
              Service
            </span>
          </div>
          <h3 id="service-modal-title" className="mt-5 font-display text-2xl font-bold text-ink dark:text-white">
            {service.title}
          </h3>
          <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">
            {service.description}
          </p>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-500">
            Tell us about your requirements — we&rsquo;ll scope the engagement and propose an approach.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" onClick={onClose} className="btn-primary flex-1">
              Discuss this service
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

function ServiceTabs({
  selected,
  onSelect,
}: {
  selected: Service
  onSelect: (s: Service) => void
}) {
  const listRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  const onKeyDown = (e: React.KeyboardEvent) => {
    const idx = services.findIndex((s) => s.id === selected.id)
    let next = -1
    if (e.key === 'ArrowDown') next = (idx + 1) % services.length
    else if (e.key === 'ArrowUp') next = (idx - 1 + services.length) % services.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = services.length - 1
    if (next >= 0) {
      e.preventDefault()
      const svc = services[next]
      onSelect(svc)
      requestAnimationFrame(() => {
        listRef.current
          ?.querySelector<HTMLButtonElement>(`[data-svc="${svc.id}"]`)
          ?.focus()
      })
    }
  }

  return (
    <div ref={listRef} className="svc-tabs" role="tablist" aria-label="Services" onKeyDown={onKeyDown}>
      {services.map((s) => {
        const isActive = s.id === selected.id
        return (
          <button
            key={s.id}
            type="button"
            role="tab"
            data-svc={s.id}
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onSelect(s)}
            className={`svc-tab${isActive ? ' is-active' : ''}`}
          >
            {isActive && (
              <motion.span
                layoutId="svc-tab-glow"
                className="svc-tab__glow"
                transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                aria-hidden="true"
              />
            )}
            <span className="svc-tab__icon" aria-hidden="true">
              <s.icon className="h-4 w-4" />
            </span>
            <span className="svc-tab__title">{s.title}</span>
          </button>
        )
      })}
    </div>
  )
}

function ServiceStage({
  selected,
  onLearnMore,
}: {
  selected: Service
  onLearnMore: (s: Service, trigger: HTMLElement | null) => void
}) {
  const learnRef = useRef<HTMLButtonElement>(null)
  return (
    <div className="svc-stage">
      <div className="svc-visuals">
        {services.map((s) => (
          <div
            key={s.id}
            className={`svc-visual${s.id === selected.id ? ' is-active' : ''}`}
            role="tabpanel"
            aria-hidden={s.id !== selected.id}
          >
            <div
              className={`svc-visual-frame${hasServiceMockup(s) ? ` svc-visual-frame--mock${s.id === 'web' ? ' svc-visual-frame--tall' : ''}` : ''}`}
            >
              <ServiceVisual service={s} />
            </div>
          </div>
        ))}
      </div>
      <div className="svc-copy" key={selected.id}>
        <h3 className="svc-copy__title">{selected.title}</h3>
        <p className="svc-copy__desc">{selected.description}</p>
        <button
          ref={learnRef}
          type="button"
          onClick={() => onLearnMore(selected, learnRef.current)}
          className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${MINT.text}`}
        >
          Learn more
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export function Services() {
  const [active, setActive] = useState<Service | null>(null)
  const [selectedId, setSelectedId] = useState(services[0].id)
  const returnFocus = useRef<HTMLElement | null>(null)
  const rootRef = useRef<HTMLElement>(null)
  const selected = services.find((s) => s.id === selectedId) ?? services[0]

  // pause off-screen visual loops
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => el.classList.toggle('in-view', entry.isIntersecting),
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const openService = useCallback((service: Service, trigger?: HTMLElement | null) => {
    returnFocus.current = trigger ?? null
    setActive(service)
  }, [])

  const closeService = useCallback(() => {
    setActive(null)
    const trigger = returnFocus.current
    returnFocus.current = null
    if (trigger) requestAnimationFrame(() => trigger.focus())
  }, [])

  return (
    <section
      id="services"
      ref={rootRef}
      className="svc-cine section-pad bg-paper"
      aria-labelledby="services-heading"
    >
      <div className="container-x">
        <SectionHeading
          eyebrow="Services"
          title="End-to-end technology services"
          subtitle="From a single automation workflow to a full enterprise platform — one team, one standard of engineering. Select a service to learn more."
        />
        <Reveal className="mt-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <ServiceTabs selected={selected} onSelect={(s) => setSelectedId(s.id)} />
            <ServiceStage selected={selected} onLearnMore={openService} />
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {active && <ServiceModal service={active} onClose={closeService} />}
      </AnimatePresence>
    </section>
  )
}
