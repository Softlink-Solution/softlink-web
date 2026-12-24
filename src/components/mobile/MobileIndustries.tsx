import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { MSection, MHeading } from './bits'
import { industries } from '../../config/industries'

export function MobileIndustries() {
  return (
    <MSection id="industries" labelledBy="m-industries-heading" className="bg-white dark:bg-brand-navy-2/40">
      <MHeading
        eyebrow="Industries"
        title="Experience across sectors"
        subtitle="Domain-aware engineering for organizations in every sector we serve."
      />
      <div className="mx-auto mt-10 grid max-w-md grid-cols-2 gap-3">
        {industries.map((ind, i) => (
          <Reveal key={ind.name} delay={Math.min(i, 8) * 0.04} className="h-full">
            <motion.article
              whileTap={{ scale: 0.97 }}
              className="card-surface flex h-full flex-col items-start p-4 transition-all duration-300 active:border-mint-500/50"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint-50 text-mint-600 ring-1 ring-mint-500/20 transition-colors active:bg-mint-500 active:text-ink dark:bg-mint-500/10 dark:text-mint-400 dark:active:text-ink">
                <ind.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-sm font-semibold leading-snug text-ink dark:text-white">
                {ind.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {ind.description}
              </p>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </MSection>
  )
}
