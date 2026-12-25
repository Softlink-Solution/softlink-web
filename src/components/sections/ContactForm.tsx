import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import {
  AlertCircle,
  Banknote,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  ClipboardList,
  Gem,
  Handshake,
  HelpCircle,
  Layers,
  Loader2,
  Mail,
  MessageSquareText,
  MonitorPlay,
  Phone,
  PiggyBank,
  Rocket,
  Send,
  Shapes,
  Sparkles,
  User,
  Wallet,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import { projectTypes, budgets } from '../../config/contact'
import { services } from '../../config/services'

interface SelectOption {
  value: string
  label: string
  icon: LucideIcon
}

const serviceOptions: SelectOption[] = [
  ...services.map((s) => ({ value: s.title, label: s.title, icon: s.icon })),
  { value: 'Other / not listed', label: 'Other / not listed', icon: Sparkles },
]

const budgetIcons = [PiggyBank, Wallet, Banknote, Gem, HelpCircle] as const
const budgetOptions: SelectOption[] = budgets.map((b, i) => ({
  value: b,
  label: b,
  icon: budgetIcons[i],
}))

const projectTypeIcons = [Rocket, Wrench, MonitorPlay, Handshake, Shapes] as const
const projectTypeOptions: SelectOption[] = projectTypes.map((t, i) => ({
  value: t,
  label: t,
  icon: projectTypeIcons[i],
}))

type Status = 'idle' | 'sending' | 'success' | 'error'

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

const fieldVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] },
  },
}

const inputClass =
  'w-full rounded-xl border border-ink/15 bg-paper py-3 pl-11 pr-4 text-sm text-ink placeholder:text-slate-500 transition-all duration-300 hover:border-ink/25 focus:border-mint-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-mint-500/20 dark:border-white/15 dark:bg-white/[0.08] dark:text-white dark:placeholder:text-slate-400 dark:hover:border-white/25 dark:focus:border-mint-400/60 dark:focus:bg-white/[0.12] dark:focus:ring-mint-500/25'

const triggerClass =
  'flex w-full items-center rounded-xl border border-ink/15 bg-paper py-3 pl-11 pr-10 text-left text-sm transition-all duration-300 hover:border-ink/25 focus:border-mint-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-mint-500/20 dark:border-white/15 dark:bg-white/[0.08] dark:hover:border-white/25 dark:focus:border-mint-400/60 dark:focus:bg-white/[0.12] dark:focus:ring-mint-500/25'

function Field({
  id,
  label,
  icon,
  children,
  className = '',
}: {
  id: string
  label: string
  icon: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <motion.div variants={fieldVariants} className={className}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">
        {label}
      </label>
      <div className="group relative">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 transition-all duration-300 group-focus-within:-translate-y-[calc(50%+2px)] group-focus-within:text-mint-500 dark:text-slate-400 dark:group-focus-within:text-mint-400" aria-hidden="true">
          {icon}
        </span>
        {children}
      </div>
    </motion.div>
  )
}

function FormSelect({
  id,
  name,
  options,
  placeholder,
  menuClassName = '',
}: {
  id: string
  name: string
  options: SelectOption[]
  placeholder: string
  menuClassName?: string
}) {
  const reduce = usePrefersReducedMotion()
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const [active, setActive] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const selected = options.find((o) => o.value === value)

  useEffect(() => {
    if (!open) return
    function onPointerDown(e: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  function openList() {
    setActive(Math.max(0, options.findIndex((o) => o.value === value)))
    setOpen(true)
  }

  function choose(option: SelectOption) {
    setValue(option.value)
    setOpen(false)
    buttonRef.current?.focus()
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        openList()
      }
      return
    }
    if (e.key === 'Escape') {
      e.preventDefault()
      setOpen(false)
      buttonRef.current?.focus()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => (a + 1) % options.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => (a - 1 + options.length) % options.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      choose(options[active])
    } else if (e.key === 'Home') {
      e.preventDefault()
      setActive(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setActive(options.length - 1)
    }
  }

  return (
    <div ref={rootRef} className="relative" onKeyDown={onKeyDown}>
      <input type="hidden" name={name} value={value} />
      <button
        ref={buttonRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => (open ? setOpen(false) : openList())}
        className={triggerClass}
      >
        <span
          className={`flex-1 truncate ${selected ? 'text-ink dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}
        >
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-300 dark:text-slate-400 ${open ? 'rotate-180 text-mint-600 dark:text-mint-400' : ''}`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-labelledby={id}
            initial={reduce ? false : { opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className={`absolute left-0 right-0 z-50 mt-1.5 max-h-56 overflow-y-auto rounded-lg border border-ink/10 bg-white p-0.5 shadow-card dark:border-white/10 dark:bg-brand-navy-2 dark:shadow-card-dark scrollbar-fintech ${menuClassName}`}
          >
            {options.map((option, i) => {
              const Icon = option.icon
              const isSelected = option.value === value
              const isActive = i === active
              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => choose(option)}
                  className={`flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-xs transition-colors duration-150 ${
                    isActive
                      ? 'bg-mint-500/10 text-ink dark:bg-mint-500/15 dark:text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  } ${isSelected ? 'font-medium' : ''}`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded transition-colors duration-150 ${
                      isActive || isSelected
                        ? 'bg-mint-500/15 text-mint-600 dark:text-mint-400'
                        : 'bg-ink/[0.04] text-slate-500 dark:bg-white/5 dark:text-slate-400'
                    }`}
                  >
                    <Icon className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span className="flex-1 truncate">{option.label}</span>
                  {isSelected && (
                    <Check className="h-3 w-3 shrink-0 text-mint-600 dark:text-mint-400" aria-hidden="true" />
                  )}
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

export function ContactForm() {
  const reduce = usePrefersReducedMotion()
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [formKey, setFormKey] = useState(0)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    setError('')

    const form = e.currentTarget
    const data = new FormData(form)
    const payload = Object.fromEntries(data.entries())

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (res.ok && body.ok) {
        setStatus('success')
        form.reset()
        setFormKey((k) => k + 1)
      } else {
        setError(body.error || 'Something went wrong. Please try again.')
        setStatus('error')
      }
    } catch {
      setError('Network error. Please check your connection and try again.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center py-10 text-center"
        role="status"
      >
        <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-mint-50 text-mint-600 ring-1 ring-mint-500/30 dark:bg-mint-500/10 dark:text-mint-400 dark:ring-mint-500/30">
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-mint-500"
            initial={reduce ? false : { scale: 0.6, opacity: 0.8 }}
            animate={{ scale: 1.9, opacity: 0 }}
            transition={{ duration: 1.1, delay: 0.25, ease: 'easeOut' }}
            aria-hidden="true"
          />
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" aria-hidden="true">
            <circle
              cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" pathLength={1}
              className="animate-draw-circle"
            />
            <path
              d="M7.5 12.5l3 3 6-7" stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" pathLength={1}
              className="animate-draw-check"
            />
          </svg>
        </span>
        <h3 className="mt-5 font-display text-xl font-bold text-ink dark:text-white">Message sent</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Thanks for reaching out — we've received your message and will get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="btn-ghost mt-6"
        >
          Send another message
        </button>
      </motion.div>
    )
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      variants={containerVariants}
      initial={reduce ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="cf-name" label="Full name *" icon={<User className="h-4 w-4" />}>
          <input id="cf-name" name="name" type="text" required maxLength={120} autoComplete="name" placeholder="Jane Doe" className={inputClass} />
        </Field>
        <Field id="cf-email" label="Email *" icon={<Mail className="h-4 w-4" />}>
          <input id="cf-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="jane@company.com" className={inputClass} />
        </Field>
        <Field id="cf-phone" label="Phone" icon={<Phone className="h-4 w-4" />}>
          <input id="cf-phone" name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="+252 ..." className={inputClass} />
        </Field>
        <Field id="cf-company" label="Company" icon={<Building2 className="h-4 w-4" />}>
          <input id="cf-company" name="company" type="text" maxLength={160} autoComplete="organization" placeholder="Your company" className={inputClass} />
        </Field>
        <Field id="cf-service" label="Service interested in" icon={<Layers className="h-4 w-4" />}>
          <FormSelect key={`service-${formKey}`} id="cf-service" name="service" options={serviceOptions} placeholder="Select a service" menuClassName="sm:right-auto sm:w-80" />
        </Field>
        <Field id="cf-budget" label="Budget range" icon={<Wallet className="h-4 w-4" />}>
          <FormSelect key={`budget-${formKey}`} id="cf-budget" name="budget" options={budgetOptions} placeholder="Select a range" menuClassName="sm:right-auto sm:w-48" />
        </Field>
        <Field id="cf-project-type" label="Project type" icon={<ClipboardList className="h-4 w-4" />} className="sm:col-span-2">
          <FormSelect key={`ptype-${formKey}`} id="cf-project-type" name="projectType" options={projectTypeOptions} placeholder="Select a project type" menuClassName="sm:right-auto sm:w-64" />
        </Field>
        <Field id="cf-message" label="Message *" icon={<MessageSquareText className="h-4 w-4" />} className="sm:col-span-2">
          <textarea
            id="cf-message"
            name="message"
            required
            maxLength={5000}
            rows={5}
            placeholder="Tell us about your project, goals and timeline..."
            className={`${inputClass} resize-none py-3.5 leading-relaxed`}
          />
        </Field>
      </div>

      {/* Honeypot — hidden from humans, bots fill it */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      {status === 'error' && (
        <motion.p
          initial={reduce ? false : { opacity: 0, y: -6 }}
          animate={{
            opacity: 1,
            y: 0,
            ...(reduce ? {} : { x: [0, -7, 7, -5, 5, -2, 0] }),
          }}
          transition={{ duration: 0.45 }}
          className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-600 dark:text-rose-300"
          role="alert"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </motion.p>
      )}

      <motion.div variants={fieldVariants}>
        <button type="submit" disabled={status === 'sending'} className="btn-primary group relative w-full overflow-hidden !py-3.5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          />
          {status === 'sending' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send Message
            </>
          )}
        </button>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-slate-400 dark:text-slate-500">
          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
          We typically respond within one business day.
        </p>
      </motion.div>
    </motion.form>
  )
}
