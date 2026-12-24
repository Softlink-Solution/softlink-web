import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react'
import { ParticleNetwork } from '../animations/ParticleNetwork'
import { Parallax } from '../animations/Parallax'
import { company } from '../../config/company'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'

const ease = [0.21, 0.47, 0.32, 0.98] as const

const lineVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.15 + i * 0.14, ease },
  }),
}

/** Decorative floating software-UI card */
function FloatingCard({
  className,
  delay,
  children,
}: {
  className: string
  delay: number
  children: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay, ease }}
      className={`absolute hidden lg:block ${className}`}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay }}
        className="card-surface !bg-white/95 p-4 shadow-card backdrop-blur dark:!bg-brand-navy-2/90 dark:shadow-card-dark"
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

export function Hero() {
  const reduce = usePrefersReducedMotion()
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-paper dark:bg-brand-navy"
      aria-label="Introduction"
    >
      {/* background layers */}
      <div className="bg-grid-light absolute inset-0 dark:bg-grid" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-mint-500/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-mint-300/15 blur-[100px]"
      />
      <ParticleNetwork className="absolute inset-0 h-full w-full opacity-40 dark:opacity-70" />

      {/* floating UI previews */}
      <Parallax speed={0.08} className="pointer-events-none absolute inset-0">
        <FloatingCard className="left-[6%] top-[22%] w-64" delay={0.9}>
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-mint-500" />
            <span className="text-xs font-semibold text-ink dark:text-slate-100">Soft Attendance</span>
          </div>
          <div className="mt-3 space-y-2">
            {[92, 78, 64].map((w) => (
              <div key={w} className="h-2 rounded-full bg-ink/10 dark:bg-white/10" style={{ width: `${w}%` }} />
            ))}
          </div>
        </FloatingCard>
        <FloatingCard className="right-[5%] top-[30%] w-60" delay={1.1}>
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-mint-400" />
            <span className="text-xs font-semibold text-ink dark:text-slate-100">SoftFX — Live rates</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {['USD', 'EUR', 'GBP'].map((c) => (
              <div key={c} className="rounded-lg bg-ink/5 px-1 py-1.5 dark:bg-white/5">
                <div className="text-[10px] text-slate-500 dark:text-slate-400">{c}</div>
                <div className="text-xs font-bold text-mint-600 dark:text-mint-400">SOS</div>
              </div>
            ))}
          </div>
        </FloatingCard>
        <FloatingCard className="bottom-[18%] left-[10%] w-56" delay={1.3}>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-mint-500" aria-hidden="true" />
            <span className="text-xs font-semibold text-ink dark:text-slate-100">Soft Truck AI</span>
          </div>
          <div className="mt-3 flex items-end gap-1">
            {[40, 65, 50, 80, 60, 95].map((h, i) => (
              <div
                key={i}
                className="w-full rounded-sm bg-gradient-to-t from-mint-600/40 to-mint-400/70"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </FloatingCard>
      </Parallax>

      {/* content */}
      <div className="container-x relative z-10 pb-24 pt-36">
        <motion.img
          src="/logo-light.png"
          alt={company.name}
          width={2013}
          height={428}
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="h-10 w-auto md:h-14"
        />

        <motion.div
          initial={reduce ? false : 'hidden'}
          animate="visible"
          variants={lineVariants}
          custom={0}
          className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-mint-500/30 bg-mint-50 px-4 py-1.5 text-xs font-semibold text-mint-700 dark:border-mint-400/30 dark:bg-mint-500/10 dark:text-mint-300"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Engineering what&rsquo;s next
        </motion.div>

        <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink dark:text-white sm:text-6xl lg:text-7xl">
          <motion.span className="block" variants={lineVariants} custom={1}>
            Technology That
          </motion.span>
          <motion.span className="block text-gradient" variants={lineVariants} custom={2}>
            Moves Your Business
          </motion.span>
          <motion.span className="block" variants={lineVariants} custom={3}>
            Forward.
          </motion.span>
        </h1>

        <motion.p
          initial={reduce ? false : 'hidden'}
          animate="visible"
          variants={lineVariants}
          custom={4}
          className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg"
        >
          We engineer intelligent software, scalable digital platforms and innovative
          technology solutions that help organizations simplify operations, unlock
          opportunities and accelerate growth.
        </motion.p>

        <motion.div
          initial={reduce ? false : 'hidden'}
          animate="visible"
          variants={lineVariants}
          custom={5}
          className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
        >
          <a
            href="#products"
            className="btn-primary group relative !overflow-hidden !rounded-full !px-7 !py-3.5 text-base"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />
            <span className="relative">Explore Our Solutions</span>
            <ArrowRight
              className="relative h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
          <a
            href={company.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost group !px-7 !py-3.5 !text-base"
          >
            <MessageCircle
              className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
              aria-hidden="true"
            />
            Talk to Our Team
          </a>
        </motion.div>

        <motion.dl
          initial={reduce ? false : 'hidden'}
          animate="visible"
          variants={lineVariants}
          custom={6}
          className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-ink/10 pt-8 dark:border-white/10"
        >
          {[
            ['Software Engineering', 'Custom & product'],
            ['SaaS Platforms', 'Multi-tenant systems'],
            ['Cybersecurity', 'Secure by design'],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">{k}</dt>
              <dd className="mt-1 text-sm font-semibold text-ink dark:text-slate-200">{v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* bottom fade */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-paper to-transparent dark:from-brand-navy"
      />
    </section>
  )
}
