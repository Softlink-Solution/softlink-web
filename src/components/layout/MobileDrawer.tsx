import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useMotionValue, PanInfo } from 'framer-motion'
import { X, Phone, MessageCircle, Mail, ChevronDown, ChevronUp, ArrowRight, Layers, Package } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { ThemeToggle } from '../ui/ThemeToggle'
import { navLinks } from '../../config/navigation'
import { services } from '../../config/services'
import { products } from '../../config/products'
import { company } from '../../config/company'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useScrollLock } from '../../hooks/useScrollLock'
import { useActiveSection } from '../../hooks/useActiveSection'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'

const sectionIds = navLinks.map((l) => l.href.slice(1))

interface MobileDrawerProps {
  open: boolean
  onClose: () => void
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const reduce = usePrefersReducedMotion()
  const active = useActiveSection(sectionIds)
  const drawerRef = useRef<HTMLDivElement>(null)
  const [expandedServices, setExpandedServices] = useState(false)
  const [expandedProducts, setExpandedProducts] = useState(false)

  useFocusTrap(open, drawerRef)
  useScrollLock(open)

  // Close on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // Close on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) onClose()
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [onClose])

  // Swipe-to-close logic
  const x = useMotionValue(0)
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > 120) { // 30% of 380px ~ 114px
      onClose()
    }
  }

  // Handle link click: unlock scroll first, then navigate
  const handleLinkClick = (href: string) => {
    onClose()
    // Small delay to allow scroll unlock before navigation
    setTimeout(() => {
      const element = document.querySelector(href)
      if (element) {
        const headerOffset = 72
        const elementPosition = element.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.scrollY - headerOffset
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
      }
    }, 50)
  }

  const drawerAnimation = reduce ? { duration: 0 } : { duration: 0.35, ease: 'easeOut' as const }
  const staggerDelay = reduce ? 0 : 0.05

  if (!open) return null

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 lg:hidden"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-md dark:bg-black/60"
          aria-hidden="true"
        />

        {/* Drawer Panel */}
        <motion.div
          ref={drawerRef}
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={drawerAnimation}
          drag="x"
          dragConstraints={{ left: 0, right: 380 }}
          dragElastic={0.2}
          onDragEnd={onDragEnd}
          style={{ x }}
          className="absolute right-0 top-0 bottom-0 flex w-[86%] max-w-[380px] flex-col rounded-l-lg bg-paper shadow-2xl dark:bg-brand-navy-2"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Header */}
          <div className="flex h-[72px] items-center justify-between border-b border-ink/10 px-4 dark:border-white/10">
            <Logo variant="light" />
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink/5 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/5"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto overscroll-behavior-contain pb-safe-bottom-6">
            {/* Nav Links */}
            <nav className="p-4" aria-label="Main navigation">
              <ul className="space-y-1">
                {navLinks.map((link, i) => {
                  const id = link.href.slice(1)
                  const isActive = active === id
                  const Icon = link.icon
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * staggerDelay }}
                    >
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault()
                          handleLinkClick(link.href)
                        }}
                        aria-current={isActive ? 'true' : undefined}
                        className="group relative flex min-h-[48px] items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition-colors hover:bg-ink/5 dark:hover:bg-white/5"
                      >
                        <Icon className="h-5 w-5 text-ink/50 group-hover:text-ink dark:text-slate-400 dark:group-hover:text-slate-200" aria-hidden="true" />
                        <span className={isActive ? 'text-mint-600 dark:text-mint-400' : 'text-ink/80 dark:text-slate-300'}>
                          {link.label}
                        </span>
                        {isActive && (
                          <motion.div
                            layoutId="active-indicator"
                            className="absolute left-0 top-0 bottom-0 w-1 rounded-r-full bg-mint-500"
                            initial={false}
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                          />
                        )}
                      </a>
                    </motion.li>
                  )
                })}
              </ul>
            </nav>

            {/* Expandable Services */}
            <div className="px-4 pb-2">
              <motion.button
                type="button"
                onClick={() => setExpandedServices(!expandedServices)}
                className="flex min-h-[48px] w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-ink/80 transition-colors hover:bg-ink/5 dark:text-slate-300 dark:hover:bg-white/5"
                aria-expanded={expandedServices}
              >
                <span className="flex items-center gap-3">
                  <Layers className="h-5 w-5 text-ink/50 dark:text-slate-400" aria-hidden="true" />
                  Services
                </span>
                {expandedServices ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
              </motion.button>
              <AnimatePresence>
                {expandedServices && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <ul className="ml-8 mt-2 space-y-2">
                      {services.map((service) => (
                        <li key={service.id}>
                          <a
                            href="#services"
                            onClick={(e) => {
                              e.preventDefault()
                              handleLinkClick('#services')
                            }}
                            className="block min-h-[44px] rounded-lg px-3 py-2 text-sm text-ink/70 transition-colors hover:bg-ink/5 dark:text-slate-400 dark:hover:bg-white/5"
                          >
                            {service.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Expandable Products */}
            <div className="px-4 pb-4">
              <motion.button
                type="button"
                onClick={() => setExpandedProducts(!expandedProducts)}
                className="flex min-h-[48px] w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-ink/80 transition-colors hover:bg-ink/5 dark:text-slate-300 dark:hover:bg-white/5"
                aria-expanded={expandedProducts}
              >
                <span className="flex items-center gap-3">
                  <Package className="h-5 w-5 text-ink/50 dark:text-slate-400" aria-hidden="true" />
                  Products
                </span>
                {expandedProducts ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
              </motion.button>
              <AnimatePresence>
                {expandedProducts && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <ul className="ml-8 mt-2 space-y-2">
                      {products.map((product) => (
                        <li key={product.id}>
                          <a
                            href="#products"
                            onClick={(e) => {
                              e.preventDefault()
                              handleLinkClick('#products')
                            }}
                            className="block min-h-[44px] rounded-lg px-3 py-2 text-sm text-ink/70 transition-colors hover:bg-ink/5 dark:text-slate-400 dark:hover:bg-white/5"
                          >
                            {product.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-ink/10 p-4 dark:border-white/10">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                handleLinkClick('#contact')
              }}
              className="btn-primary mb-4 flex w-full items-center justify-center gap-2"
            >
              Talk to Our Team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <div className="flex justify-center gap-4">
              <a
                href={company.phoneHref}
                className="flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-ink/10 text-ink/70 transition-colors hover:border-mint-500 hover:text-mint-600 dark:border-white/10 dark:text-slate-400 dark:hover:border-mint-500 dark:hover:text-mint-400"
                aria-label="Call us"
              >
                <Phone className="h-5 w-5" />
              </a>
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-ink/10 text-ink/70 transition-colors hover:border-mint-500 hover:text-mint-600 dark:border-white/10 dark:text-slate-400 dark:hover:border-mint-500 dark:hover:text-mint-400"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${company.email}`}
                className="flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-ink/10 text-ink/70 transition-colors hover:border-mint-500 hover:text-mint-600 dark:border-white/10 dark:text-slate-400 dark:hover:border-mint-500 dark:hover:text-mint-400"
                aria-label="Email us"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  )
}
