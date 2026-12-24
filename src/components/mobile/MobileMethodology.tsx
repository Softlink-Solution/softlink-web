import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { MSection, MHeading } from './bits'
import { methodology } from '../../config/methodology'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'

export function MobileMethodology() {
  const reduce = usePrefersReducedMotion()
  return (
    <MSection labelledBy="m-methodology-heading" className="bg-white dark:bg-brand-navy-2/40">
      <MHeading
        eyebrow="How we work"
        title="A proven five-stage methodology"
        subtitle="A connected workflow that takes your idea from first conversation to long-term support."
      />
      <ol className="relative mx-auto mt-12 max-w-md space-y-0">
        {/* vertical connector line */}
        <div
          aria-hidden="true"
          className="absolute bottom-8 left-[27px] top-8 w-px bg-gradient-to-b from-mint-500/60 via-mint-500/25 to-transparent"
        />
        {methodology.map((stage, i) => (
          <Reveal key={stage.number} delay={i * 0.08} as="li" className="relative">
            <motion.div
              initial={reduce ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="relative flex gap-5 pb-8 last:pb-0"
            >
              <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-mint-500/30 bg-white shadow-card dark:bg-brand-navy-2 dark:shadow-card-dark">
                <stage.icon className="h-6 w-6 text-mint-600 dark:text-mint-400" aria-hidden="true" />
                <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-mint-500 text-[9px] font-bold text-ink">
                  {stage.number}
                </span>
              </div>
              <div className="pt-1">
                <h3 className="font-display font-semibold text-ink dark:text-white">{stage.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {stage.description}
                </p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </ol>
    </MSection>
  )
}
