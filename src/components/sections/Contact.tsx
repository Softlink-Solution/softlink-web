import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { company } from '../../config/company'

export function Contact() {
  return (
    <section id="contact" className="section-pad relative overflow-hidden bg-brand-navy" aria-labelledby="contact-heading">
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/2 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[110px]"
      />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              dark
              eyebrow="Contact"
              title="Let's Build Something Exceptional."
              subtitle="Have an idea, a business challenge or a technology project? Let's discuss how Softlink Solutions can help turn your vision into reality."
            />
            <Reveal delay={0.15}>
              <ul className="mt-8 space-y-4">
                <li className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Phone</p>
                    <a href={company.phoneHref} className="font-semibold text-white transition-colors hover:text-emerald-400">
                      {company.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">WhatsApp</p>
                    <a
                      href={company.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-white transition-colors hover:text-emerald-400"
                    >
                      Chat with us on WhatsApp
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Location</p>
                    <p className="font-semibold text-white">{company.location}</p>
                  </div>
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div className="glow-border relative rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent p-8 sm:p-10">
              <h3 className="text-xl font-bold text-white">Start a conversation</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Tell us about your project or challenge. The fastest way to reach our team is a
                call or WhatsApp message — we respond to every serious inquiry.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href={company.phoneHref} className="btn-primary flex-1">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {company.phone}
                </a>
                <a
                  href={company.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost flex-1 !border-white/20 !text-white hover:!border-emerald-400 hover:!text-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Us
                </a>
              </div>
              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-sm font-medium text-slate-300">
                  Prefer email? Contact details are listed in the footer — an official email
                  address will be published here once confirmed.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
