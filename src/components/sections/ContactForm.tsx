import { useState, type FormEvent, type ReactNode } from 'react'
import { motion, type Variants } from 'framer-motion'
import {
  AlertCircle,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Layers,
  Loader2,
  Mail,
  MessageSquareText,
  Phone,
  Send,
  User,
  Wallet,
} from 'lucide-react'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import { projectTypes, budgets } from '../../config/contact'
import { services } from '../../config/services'

const serviceOptions = [...services.map((s) => s.title), 'Other / not listed']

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
  'w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 transition-all duration-300 focus:border-emerald-400/60 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-emerald-500/20'

const selectClass =
  'w-full appearance-none rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-10 text-sm text-white transition-all duration-300 focus:border-emerald-400/60 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 [&>option]:bg-brand-navy-2 [&>option]:text-white'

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
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true">
          {icon}
        </span>
        {children}
      </div>
    </motion.div>
  )
}

export function ContactForm() {
  const reduce = usePrefersReducedMotion()
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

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
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/30">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-xl font-bold text-white">Message sent</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
          Thanks for reaching out — we've received your message and will get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="btn-ghost mt-6 !border-white/20 !text-white hover:!border-emerald-400 hover:!text-emerald-400"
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
          <select id="cf-service" name="service" defaultValue="" className={selectClass}>
            <option value="" disabled>Select a service</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
        </Field>
        <Field id="cf-budget" label="Budget range" icon={<Wallet className="h-4 w-4" />}>
          <select id="cf-budget" name="budget" defaultValue="" className={selectClass}>
            <option value="" disabled>Select a range</option>
            {budgets.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
        </Field>
        <Field id="cf-project-type" label="Project type" icon={<ClipboardList className="h-4 w-4" />} className="sm:col-span-2">
          <select id="cf-project-type" name="projectType" defaultValue="" className={selectClass}>
            <option value="" disabled>Select a project type</option>
            {projectTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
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
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
          role="alert"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </motion.p>
      )}

      <motion.div variants={fieldVariants}>
        <button type="submit" disabled={status === 'sending'} className="btn-primary w-full !py-3.5">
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
        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
          We typically respond within one business day.
        </p>
      </motion.div>
    </motion.form>
  )
}
