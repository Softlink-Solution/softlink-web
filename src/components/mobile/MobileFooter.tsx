import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUp,
  Mail,
  MessageCircle,
  Minus,
  Navigation,
  Phone,
  Plus,
} from 'lucide-react'
import { Logo } from '../ui/Logo'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import { company } from '../../config/company'
import { navLinks } from '../../config/navigation'
import { services } from '../../config/services'
import { products } from '../../config/products'

const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=9.563312,44.052438'

interface FooterGroup {
  id: string
  label: string
  links: { label: string; href: string }[]
  columns: 1 | 2
}

const groups: FooterGroup[] = [
  {
    id: 'company',
    label: 'Company',
    columns: 2,
    links: navLinks.map((l) => ({ label: l.label, href: l.href })),
  },
  {
    id: 'services',
    label: 'Services',
    columns: 1,
    links: [
      ...services.slice(0, 6).map((s) => ({ label: s.title, href: '#services' })),
      { label: 'View all services', href: '#services' },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    columns: 2,
    links: products.map((p) => ({ label: p.name, href: '#products' })),
  },
]

const quickActions = [
  { label: 'Call', href: company.phoneHref, icon: Phone },
  { label: 'WhatsApp', href: company.whatsapp, icon: MessageCircle, external: true },
  { label: 'Email', href: `mailto:${company.email}`, icon: Mail },
  { label: 'Directions', href: DIRECTIONS_URL, icon: Navigation, external: true },
] as const

function FooterAccordionItem({
  group,
  open,
  onToggle,
}: {
  group: FooterGroup
  open: boolean
  onToggle: () => void
}) {
  const reduce = usePrefersReducedMotion()
  const buttonId = `mfoot-button-${group.id}`
  const panelId = `mfoot-panel-${group.id}`
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white dark:border-white/10 dark:bg-white/[0.03]">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors active:bg-ink/[0.03] dark:active:bg-white/[0.05]"
        >
          <span className="flex items-baseline gap-2">
            <span className="font-display text-sm font-semibold text-ink dark:text-white">
              {group.label}
            </span>
            <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
              {group.links.length}
            </span>
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/10 text-slate-500 transition-colors dark:border-white/15 dark:text-slate-400">
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="minus"
                  initial={reduce ? false : { rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { rotate: 90, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.18 }}
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="plus"
                  initial={reduce ? false : { rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { rotate: -90, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.18 }}
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.32, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <ul
              className={`grid gap-x-4 px-4 pb-4 pt-1 ${
                group.columns === 2 ? 'grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {group.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="flex min-h-[44px] items-center text-[13px] font-medium text-slate-600 transition-colors hover:text-mint-600 dark:text-slate-300 dark:hover:text-mint-400"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function MobileFooter() {
  const [year, setYear] = useState(() => new Date().getFullYear())
  const [expanded, setExpanded] = useState(false)
  const [openId, setOpenId] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const [ribbonDrawn, setRibbonDrawn] = useState(false)
  const ribbonRef = useRef<SVGSVGElement>(null)
  const reduce = usePrefersReducedMotion()

  useEffect(() => setYear(new Date().getFullYear()), [])

  // accordion height changes page height — re-measure scroll triggers
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 420)
    return () => clearTimeout(t)
  }, [openId])

  // ribbon curve draws once when it enters view
  useEffect(() => {
    const el = ribbonRef.current
    if (!el) return
    if (reduce) {
      setRibbonDrawn(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRibbonDrawn(true)
          io.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduce])

  // scroll progress for the back-to-top ring
  useEffect(() => {
    let raf = 0
    const update = () => {
      const el = document.documentElement
      const max = el.scrollHeight - el.clientHeight
      setProgress(max > 0 ? Math.min(1, el.scrollTop / max) : 0)
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })

  const RING_C = 2 * Math.PI * 15

  return (
    <footer className="relative overflow-hidden border-t border-ink/10 bg-white pb-[calc(1.25rem+env(safe-area-inset-bottom))] text-ink dark:border-white/10 dark:bg-brand-navy dark:text-slate-300">
      {/* one soft glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[26rem] -translate-x-1/2 rounded-full bg-mint-500/10 blur-3xl dark:bg-mint-500/15"
      />

      {/* ribbon curve — draws once on scroll */}
      <svg
        ref={ribbonRef}
        viewBox="0 0 400 56"
        fill="none"
        aria-hidden="true"
        className={`mfoot-ribbon ${ribbonDrawn ? 'is-drawn' : ''} absolute inset-x-0 top-0 h-14 w-full`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="mfoot-ribbon-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" style={{ stopColor: 'var(--cine-mint)' }} stopOpacity="0" />
            <stop offset="25%" style={{ stopColor: 'var(--cine-mint)' }} />
            <stop offset="75%" stopColor="#1B4270" />
            <stop offset="100%" stopColor="#1B4270" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-10 48 C 90 8, 310 8, 410 48"
          stroke="url(#mfoot-ribbon-grad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength={1}
        />
      </svg>

      <div className="container-x relative pt-12">
        {/* logo + description */}
        <div>
          <Logo />
          <p
            className={`mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400 ${
              expanded ? '' : 'line-clamp-2'
            }`}
          >
            {company.description}
          </p>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-2 inline-flex min-h-[44px] items-center text-xs font-semibold text-mint-600 transition-colors hover:text-mint-500 dark:text-mint-400"
            aria-expanded={expanded}
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        </div>

        {/* quick actions */}
        <div className="mt-6 grid grid-cols-4 gap-2">
          {quickActions.map((a) => (
            <a
              key={a.label}
              href={a.href}
              {...('external' in a && a.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="flex min-h-[64px] flex-col items-center justify-center gap-1.5 rounded-2xl border border-ink/10 bg-white px-1 py-3 text-ink transition-all duration-200 hover:border-mint-500/50 active:scale-[0.96] dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200"
            >
              <img src="/main-icon.png" alt="" className="h-5 w-5 text-mint-600 dark:text-mint-400" aria-hidden="true" />
              <span className="text-[10px] font-semibold leading-tight">{a.label}</span>
            </a>
          ))}
        </div>

        {/* accordions */}
        <div className="mt-8 space-y-3">
          {groups.map((g) => (
            <FooterAccordionItem
              key={g.id}
              group={g}
              open={openId === g.id}
              onToggle={() => setOpenId(openId === g.id ? null : g.id)}
            />
          ))}
        </div>

        {/* bottom bar */}
        <div className="mt-10 flex flex-col items-center gap-4 border-t border-ink/10 pt-6 dark:border-white/10">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs">
            <a href="#" className="inline-flex min-h-[44px] items-center text-slate-500 transition-colors hover:text-mint-600 dark:text-slate-400 dark:hover:text-mint-400">
              Privacy Policy
            </a>
            <a href="#" className="inline-flex min-h-[44px] items-center text-slate-500 transition-colors hover:text-mint-600 dark:text-slate-400 dark:hover:text-mint-400">
              Terms of Service
            </a>
          </div>
          <p className="text-center text-[11px] leading-relaxed text-slate-400 dark:text-slate-500">
            © {year} {company.name}. All rights reserved. ·{' '}
            <a
              href={company.domain}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-mint-600 dark:hover:text-mint-400"
            >
              softlinksolution.org
            </a>
          </p>
          <button
            type="button"
            onClick={scrollTop}
            aria-label="Back to top"
            className="relative flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-300 active:scale-90 dark:border-white/15 dark:text-slate-200"
          >
            <svg viewBox="0 0 40 40" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
              <circle
                cx="20"
                cy="20"
                r="15"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.15"
                strokeWidth="2.5"
              />
              <circle
                cx="20"
                cy="20"
                r="15"
                fill="none"
                stroke="var(--cine-mint)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={RING_C}
                strokeDashoffset={RING_C * (1 - progress)}
              />
            </svg>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
