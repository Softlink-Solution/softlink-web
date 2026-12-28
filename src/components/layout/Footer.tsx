import { useEffect, useState } from 'react'
import { ArrowUp, Mail, MapPin, Phone, MessageCircle } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { company } from '../../config/company'
import { navLinks } from '../../config/navigation'
import { services } from '../../config/services'
import { products } from '../../config/products'

const socialLinks: { label: string; href: string }[] = [
  // TODO: add verified official social profiles before launch
]

const linkCls =
  'transition-colors hover:text-mint-400'

export function Footer() {
  const [year, setYear] = useState(new Date().getFullYear())
  useEffect(() => setYear(new Date().getFullYear()), [])

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative overflow-hidden bg-brand-navy text-slate-300">
      {/* decorative mint glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-mint-500/10 blur-3xl"
      />
      <div className="container-x relative py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="dark" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              {company.description}
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-mint-400" aria-hidden="true" />
                <a href={company.phoneHref} className={linkCls}>
                  {company.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-mint-400" aria-hidden="true" />
                <a
                  href={company.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkCls}
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-mint-400" aria-hidden="true" />
                <span>{company.location}</span>
              </li>
              {company.email && (
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-mint-400" aria-hidden="true" />
                  <a href={`mailto:${company.email}`} className={linkCls}>
                    {company.email}
                  </a>
                </li>
              )}
            </ul>
            {socialLinks.length > 0 && (
              <div className="mt-6 flex gap-3" aria-label="Social links">
                {socialLinks.map((s) => (
                  <a key={s.href} href={s.href} aria-label={s.label} className="..." />
                ))}
              </div>
            )}
          </div>

          <nav className="lg:col-span-2" aria-label="Footer navigation">
            <h3 className="font-display text-sm font-semibold text-white">Company</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={linkCls}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-3" aria-label="Footer services">
            <h3 className="font-display text-sm font-semibold text-white">Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <a href="#services" className={linkCls}>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Products</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {products.map((p) => (
                <li key={p.id}>
                  <a href="#products" className={linkCls}>
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            © {year} {company.name}. All rights reserved. ·{' '}
            <a
              href={company.domain}
              target="_blank"
              rel="noopener noreferrer"
              className={linkCls}
            >
              softlinksolution.org
            </a>
          </p>
          <div className="flex items-center gap-6">
            <a href="/privacy" className={linkCls}>
              Privacy Policy
            </a>
            <a href="/terms" className={linkCls}>
              Terms of Service
            </a>
            <button
              type="button"
              onClick={scrollTop}
              aria-label="Back to top"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint-400 hover:text-mint-400 active:scale-90"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
