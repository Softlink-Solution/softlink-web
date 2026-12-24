import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { MSection, MHeading } from './bits'
import { ACCENTS } from './accents'
import { whySoftlink } from '../../config/why'

export function MobileWhy() {
  return (
    <MSection className="bg-white dark:bg-brand-navy-2/40">
      <div className="relative">
        <MHeading
          eyebrow="Why Softlink"
          title="The difference is in the details"
          subtitle="What organizations can expect when they work with Softlink Solutions."
        />
        <Reveal delay={0.1}>
          <div className="mt-8 flex justify-center">
            <a href="#contact" className="btn-ghost !rounded-full !px-6 !py-3">
              Start a project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-md grid-cols-2 gap-3">
          {whySoftlink.map((item, i) => {
            const accent = ACCENTS[item.accent]
            return (
              <Reveal key={item.title} delay={Math.min(i, 8) * 0.04} className="h-full">
                <motion.div
                  whileTap={{ scale: 0.96 }}
                  className="card-surface flex h-full flex-col p-4 transition-all duration-300 active:border-mint-500/50"
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${accent.icon} ring-1`}
                  >
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-display text-sm font-semibold leading-snug text-ink dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </MSection>
  )
}
