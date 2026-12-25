import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { MSection, MHeading } from './bits'
import { ParticleNetwork } from '../animations/ParticleNetwork'
import { ContactForm } from '../sections/ContactForm'
import { ContactMapLite } from '../sections/ContactMapLite'
import { company } from '../../config/company'

const contactRows = [
  {
    icon: Phone,
    label: 'Phone',
    value: company.phone,
    href: company.phoneHref,
    external: false,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with us on WhatsApp',
    href: company.whatsapp,
    external: true,
  },
  {
    icon: Mail,
    label: 'Email',
    value: company.email,
    href: `mailto:${company.email}`,
    external: false,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: company.location,
    href: undefined,
    external: false,
  },
] as const

export function MobileContact() {
  return (
    <MSection id="contact" labelledBy="m-contact-heading" className="bg-brand-navy">
      <div className="bg-grid absolute inset-0 opacity-50" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-mint-500/15 blur-[100px]"
      />
      <ParticleNetwork className="absolute inset-0 h-full w-full opacity-50" />
      <div className="relative">
        <MHeading
          dark
          eyebrow="Contact"
          title="Let's Build Something Exceptional."
          subtitle="Have an idea, a business challenge or a technology project? Let's discuss how Softlink Solutions can help."
        />

        {/* tappable contact rows */}
        <div className="mx-auto mt-8 grid max-w-md gap-3">
          {contactRows.map((row, i) => {
            const inner = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint-500/10 text-mint-400 ring-1 ring-mint-500/20">
                  <img src="/main-icon.png" alt="" className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
                    {row.label}
                  </span>
                  <span className="block text-sm font-semibold text-white">{row.value}</span>
                </span>
              </>
            )
            const cls =
              'flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm transition-all active:scale-[0.98] active:border-mint-400/50'
            return (
              <Reveal key={row.label} delay={i * 0.06}>
                {row.href ? (
                  <a
                    href={row.href}
                    {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={cls}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </Reveal>
            )
          })}
        </div>

        {/* form */}
        <Reveal delay={0.15}>
          <div className="glow-border relative mx-auto mt-8 max-w-md rounded-3xl border border-ink/15 bg-white p-5 shadow-card dark:border-mint-500/25 dark:bg-white/[0.03] dark:shadow-none dark:bg-gradient-to-br dark:from-mint-500/15 dark:via-transparent dark:to-transparent">
            <h3 className="font-display text-lg font-bold text-ink dark:text-white">Start a conversation</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Tell us about your project or challenge and we'll get back to you.
            </p>
            <div className="mt-5">
              <ContactForm />
            </div>
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4 dark:border-white/10">
              <p className="text-xs text-slate-500 dark:text-slate-400">Prefer to talk first?</p>
              <div className="flex gap-2">
                <a
                  href={company.phoneHref}
                  className="btn-ghost !px-4 !py-2 !text-xs"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Call
                </a>
                <a
                  href={company.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost !px-4 !py-2 !text-xs"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* lite map card below the contact form */}
        <Reveal delay={0.2}>
          <div className="mx-auto mt-6 max-w-md">
            <ContactMapLite size="phone" />
          </div>
        </Reveal>
      </div>
    </MSection>
  )
}
