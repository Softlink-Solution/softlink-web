import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react'
import { MSection, MHeading } from './bits'
import { MobileSheet } from './Sheet'
import { ACCENTS } from './accents'
import { company } from '../../config/company'
import { services, type Service } from '../../config/services'
import { hasServiceMockup, ServiceVisual } from '../services/ServiceVisual'

function ServiceSheet({ service, onClose }: { service: Service; onClose: () => void }) {
  const accent = ACCENTS[service.accent]
  return (
    <MobileSheet onClose={onClose} label={service.title}>
      <div className={`h-1.5 w-full rounded-full bg-gradient-to-r ${accent.bar}`} aria-hidden="true" />
      <div className="mt-5 flex items-center gap-4">
        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accent.icon} ring-1`}>
          <service.icon className="h-7 w-7" aria-hidden="true" />
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${accent.chip}`}>
          Service
        </span>
      </div>
      <h3 className="mt-5 font-display text-2xl font-bold text-ink dark:text-white">{service.title}</h3>
      <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">{service.description}</p>
      <p className="mt-4 text-sm text-slate-500 dark:text-slate-500">
        Tell us about your requirements — we&rsquo;ll scope the engagement and propose an approach.
      </p>
      <div className="mt-7 flex flex-col gap-3">
        <a href="#contact" onClick={onClose} className="btn-primary w-full">
          Discuss this service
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

function ServiceAccordionItem({
  service,
  open,
  onToggle,
  onLearnMore,
}: {
  service: Service
  open: boolean
  onToggle: () => void
  onLearnMore: () => void
}) {
  return (
    <div className={`svc-acc__item${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="svc-acc__btn"
        aria-expanded={open}
        aria-controls={`svc-acc-${service.id}`}
        onClick={onToggle}
      >
        <span className="svc-acc__icon" aria-hidden="true">
          <service.icon className="h-4 w-4" />
        </span>
        <span className="svc-acc__title">{service.title}</span>
        <ChevronDown className="svc-acc__chev h-4 w-4" aria-hidden="true" />
      </button>
      <div
        id={`svc-acc-${service.id}`}
        className="svc-acc__panel"
        role="region"
        aria-hidden={!open}
      >
        <div className="svc-acc__panel-inner">
          <div className="svc-acc__body">
            <p className="svc-acc__desc">{service.description}</p>
            <div className="svc-acc__visual">
              <div
                className={`svc-visual-frame${hasServiceMockup(service) ? ` svc-visual-frame--mock${service.id === 'web' ? ' svc-visual-frame--tall' : ''}` : ''}`}
              >
                <ServiceVisual service={service} />
              </div>
            </div>
            <button
              type="button"
              onClick={onLearnMore}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-mint-600 dark:text-mint-400"
            >
              Learn more
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function MobileServices() {
  const [openId, setOpenId] = useState<string | null>(services[0].id)
  const [sheet, setSheet] = useState<Service | null>(null)

  // pause loops when accordion scrolled away — gate via .in-view on section
  const sectionRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => el.classList.toggle('in-view', entry.isIntersecting),
      { threshold: 0.1 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <MSection
      id="services"
      labelledBy="m-services-heading"
      className="bg-paper"
    >
      <MHeading
        eyebrow="Services"
        title="End-to-end technology services"
        subtitle="From a single automation workflow to a full enterprise platform. Tap a service to learn more."
      />
      <div ref={sectionRef} className="svc-cine">
        <div className="svc-acc mx-auto mt-10 max-w-lg">
          {services.map((s) => (
            <ServiceAccordionItem
              key={s.id}
              service={s}
              open={openId === s.id}
              onToggle={() => setOpenId(openId === s.id ? null : s.id)}
              onLearnMore={() => setSheet(s)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {sheet && <ServiceSheet service={sheet} onClose={() => setSheet(null)} />}
      </AnimatePresence>
    </MSection>
  )
}
