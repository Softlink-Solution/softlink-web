import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { ContactForm } from './ContactForm'
import { ContactMap } from './ContactMap'
import { company } from '../../config/company'

const chip =
  'flex h-11 w-11 items-center justify-center rounded-xl bg-mint-500/10 text-mint-400 ring-1 ring-mint-500/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-mint-500/20 group-hover:ring-mint-500/40'

export function Contact() {
  return (
    <section id="contact" className="section-pad relative overflow-hidden bg-brand-navy" aria-labelledby="contact-heading">
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/2 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-mint-500/15 blur-[110px]"
      />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            {/* ribbon curve above the Contact label — desktop only, drawn on scroll by section-transitions.ts */}
            <svg className="contact-ribbon-wrap mb-6 hidden h-11 w-full lg:block" viewBox="0 0 400 44" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="contact-ribbon-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" style={{ stopColor: 'var(--cine-mint)' }} stopOpacity="0" />
                  <stop offset="18%" style={{ stopColor: 'var(--cine-mint)' }} />
                  {/* light blue — Contact is always navy, so the dark-theme blue value is used in both themes */}
                  <stop offset="82%" stopColor="#7FB2E8" />
                  <stop offset="100%" stopColor="#7FB2E8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className="contact-ribbon" d="M0 34 C 110 8, 290 8, 400 34" stroke="url(#contact-ribbon-grad)" strokeWidth="2.5" strokeLinecap="round" pathLength={1} />
            </svg>
            <SectionHeading
              align="left"
              dark
              eyebrow="Contact"
              title="Let's Build Something Exceptional."
              subtitle="Have an idea, a business challenge or a technology project? Let's discuss how Softlink Solutions can help turn your vision into reality."
            />
            <Reveal delay={0.15}>
              <ul className="mt-8 space-y-4">
                <li className="group flex items-center gap-4 transition-transform duration-300 hover:-translate-y-0.5">
                  <span className={chip}>
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Phone</p>
                    <a href={company.phoneHref} className="font-semibold text-white transition-colors hover:text-mint-400">
                      {company.phone}
                    </a>
                  </div>
                </li>
                <li className="group flex items-center gap-4 transition-transform duration-300 hover:-translate-y-0.5">
                  <span className={chip}>
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-500">WhatsApp</p>
                    <a
                      href={company.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-white transition-colors hover:text-mint-400"
                    >
                      Chat with us on WhatsApp
                    </a>
                  </div>
                </li>
                <li className="group flex items-center gap-4 transition-transform duration-300 hover:-translate-y-0.5">
                  <span className={chip}>
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Email</p>
                    <a href={`mailto:${company.email}`} className="font-semibold text-white transition-colors hover:text-mint-400">
                      {company.email}
                    </a>
                  </div>
                </li>
                <li className="group flex items-center gap-4 transition-transform duration-300 hover:-translate-y-0.5">
                  <span className={chip}>
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Location</p>
                    <p className="font-semibold text-white">{company.location}</p>
                  </div>
                </li>
              </ul>
            </Reveal>
            <ContactMap />
          </div>

          <Reveal delay={0.2}>
            <div className="glow-border relative rounded-3xl border border-ink/15 bg-white p-6 shadow-card dark:border-mint-500/25 dark:bg-white/[0.03] dark:shadow-none dark:bg-gradient-to-br dark:from-mint-500/15 dark:via-transparent dark:to-transparent sm:p-8">
              <h3 className="font-display text-xl font-bold text-ink dark:text-white">Start a conversation</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Tell us about your project or challenge and we'll get back to you.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
              <div className="mt-6 flex flex-col gap-3 border-t border-ink/10 pt-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-500 dark:text-slate-400">Prefer to talk first?</p>
                <div className="flex gap-3">
                  <a href={company.phoneHref} className="btn-ghost !px-4 !py-2 !text-xs">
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
        </div>
      </div>
    </section>
  )
}
