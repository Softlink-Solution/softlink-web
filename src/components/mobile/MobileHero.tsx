import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react'
import { company } from '../../config/company'
import { ParticleNetwork } from '../animations/ParticleNetwork'

const ease = [0.21, 0.47, 0.32, 0.98] as const

const stats = [
  ['Software Engineering', 'Custom & product'],
  ['SaaS Platforms', 'Multi-tenant systems'],
  ['Cybersecurity', 'Secure by design'],
] as const

export function MobileHero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92svh] items-center overflow-hidden bg-paper dark:bg-brand-navy"
      aria-label="Introduction"
    >
      {/* background */}
      <div className="bg-grid-light absolute inset-0 dark:bg-grid" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-mint-500/15 blur-[100px] dark:bg-mint-500/20"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-24 -right-16 h-48 w-48 rounded-full bg-mint-300/20 blur-[80px] dark:bg-mint-500/15"
      />

      {/* animated particle node network */}
      <ParticleNetwork className="absolute inset-0 h-full w-full opacity-40 dark:opacity-70" />

      <div className="container-x relative z-10 pb-16 pt-32 text-center">
        <motion.img
          src="/logo-light.png"
          alt={company.name}
          width={2013}
          height={428}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="mx-auto h-9 w-auto"
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-mint-500/30 bg-mint-50 px-4 py-1.5 text-xs font-semibold text-mint-700 dark:border-mint-400/30 dark:bg-mint-500/10 dark:text-mint-300"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Engineering what&rsquo;s next
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="mx-auto mt-6 max-w-xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink dark:text-white"
        >
          Technology That{' '}
          <span className="text-gradient">Moves Your Business Forward.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mx-auto mt-5 max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-400"
        >
          Intelligent software, scalable platforms and technology solutions that
          help organizations simplify operations and accelerate growth.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
          className="mx-auto mt-9 flex max-w-sm flex-col gap-3"
        >
          <a
            href="#products"
            className="btn-primary group relative !overflow-hidden !rounded-full !px-7 !py-4 text-base"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />
            <span className="relative">Explore Our Solutions</span>
            <ArrowRight className="relative h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </a>
          <a
            href={company.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost group !px-7 !py-4 !text-base"
          >
            <motion.span
              animate={{ rotate: [0, -8, 8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            </motion.span>
            Talk to Our Team
          </a>
        </motion.div>

        {/* quick stats */}
        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease }}
          className="mx-auto mt-12 grid max-w-md grid-cols-3 gap-3"
        >
          {stats.map(([k, v]) => (
            <div
              key={k}
              className="rounded-2xl border border-ink/10 bg-white px-3 py-4 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <dt className="text-[10px] font-medium text-slate-500 dark:text-slate-400">{k}</dt>
              <dd className="mt-1 text-xs font-semibold leading-snug text-ink dark:text-slate-200">{v}</dd>
            </div>
          ))}
        </motion.dl>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-10 flex justify-center"
        >
          <a
            href="#about"
            aria-label="Scroll to about section"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink/50 transition-colors hover:border-mint-500 hover:text-mint-600 dark:border-white/15 dark:text-slate-400 dark:hover:border-mint-400 dark:hover:text-mint-400"
          >
            <ChevronDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
          </a>
        </motion.div>

      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-paper to-transparent dark:from-brand-navy"
      />
    </section>
  )
}
