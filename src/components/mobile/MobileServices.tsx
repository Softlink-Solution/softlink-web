import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { MSection, MHeading } from './bits'
import { MobileSheet } from './Sheet'
import { ACCENTS } from './accents'
import { company } from '../../config/company'
import { services, type Service } from '../../config/services'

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

export function MobileServices() {
  const [active, setActive] = useState<Service | null>(null)

  return (
    <MSection id="services" labelledBy="m-services-heading" className="bg-white dark:bg-brand-navy-2/40">
      <MHeading
        eyebrow="Services"
        title="End-to-end technology services"
        subtitle="From a single automation workflow to a full enterprise platform. Tap a service to learn more."
      />
      <div className="mx-auto mt-10 grid max-w-lg grid-cols-2 gap-3">
        {services.map((s, i) => {
          const accent = ACCENTS[s.accent]
          return (
            <Reveal key={s.id} delay={Math.min(i, 8) * 0.03} className="h-full">
              <motion.button
                type="button"
                onClick={() => setActive(s)}
                whileTap={{ scale: 0.94 }}
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                className="card-surface group relative flex h-full w-full flex-col overflow-hidden p-3 text-left transition-colors duration-300 active:border-mint-500/50"
                aria-label={`View details for ${s.title}`}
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
                    <s.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1 text-[13px] font-semibold leading-tight text-ink dark:text-white">
                    {s.title}
                  </span>
                </span>
                <span className="relative mt-2 line-clamp-2 block text-[10px] leading-snug text-slate-500 dark:text-slate-400">
                  {s.description}
                </span>
              </motion.button>
            </Reveal>
          )
        })}
      </div>

      <AnimatePresence>
        {active && <ServiceSheet service={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </MSection>
  )
}
