import { useState } from 'react'
import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { methodology } from '../../config/methodology'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'

export function Methodology() {
  const reduce = usePrefersReducedMotion()
  const [hovered, setHovered] = useState<number | null>(null)
  return (
    <section className="section-pad bg-white dark:bg-brand-navy-2/40" aria-labelledby="methodology-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="How we work"
          title="A proven five-stage methodology"
          subtitle="A connected workflow that takes your idea from first conversation to long-term support."
        />
        <ol className="relative mt-16 grid gap-8 md:grid-cols-5 md:gap-4">
          {/* animated connector: base line + flowing shimmer + node dots */}
          <div aria-hidden="true" className="absolute inset-x-0 top-7 hidden md:block">
            <motion.div
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: 'easeInOut', delay: 0.3 }}
              className="h-px origin-left bg-slate-200 dark:bg-white/15"
            />
            <motion.div
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: 'easeInOut', delay: 0.3 }}
              className="absolute inset-0 h-px origin-left bg-gradient-to-r from-emerald-500/70 via-emerald-400/70 to-emerald-500/70"
            />
            {/* flowing highlight traveling along the line */}
            {!reduce && (
              <div
                aria-hidden="true"
                className="animate-flow-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent dark:via-emerald-300/50"
              />
            )}
            {/* node dots centered under each stage icon */}
            {[10, 30, 50, 70, 90].map((left) => (
              <span
                key={left}
                className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-emerald-500 bg-white dark:bg-brand-navy"
                style={{ left: `${left}%` }}
              />
            ))}
          </div>
          {methodology.map((stage, i) => (
            <Reveal key={stage.number} delay={i * 0.12} as="li" className="relative">
              <div className="flex flex-col items-center text-center">
                <motion.div
                  className="relative z-10"
                  initial={reduce ? false : { scale: 0, rotate: -20 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18, delay: i * 0.12 }}
                  whileHover={reduce ? undefined : { scale: 1.12, rotate: i % 2 === 0 ? -6 : 6 }}
                  whileTap={reduce ? undefined : { scale: 0.94 }}
                  onHoverStart={() => setHovered(i)}
                  onHoverEnd={() => setHovered(null)}
                >
                  {/* pulse ring while hovered */}
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-2xl border border-emerald-400"
                    animate={
                      hovered === i && !reduce
                        ? { opacity: [0, 0.8, 0], scale: [1, 1.3, 1.55] }
                        : { opacity: 0, scale: 1 }
                    }
                    transition={{ duration: 1.1, repeat: hovered === i && !reduce ? Infinity : 0 }}
                  />
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/30 bg-white shadow-card transition-colors duration-300 group-hover:border-emerald-500/60 dark:bg-brand-navy-2 dark:shadow-card-dark">
                    <stage.icon className="h-6 w-6 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  </div>
                </motion.div>
                <span className="mt-4 text-xs font-bold tracking-widest text-emerald-600 dark:text-emerald-400">
                  {stage.number}
                </span>
                <h3 className="mt-1 font-semibold text-slate-900 dark:text-white">{stage.title}</h3>
                <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {stage.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
