import { useEffect, useState } from 'react'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { Logo } from '../components/ui/Logo'

const SECTIONS = [
  { id: 'overview', title: 'Overview' },
  { id: 'data-collected', title: 'Data We Collect' },
  { id: 'data-use', title: 'How We Use Your Data' },
  { id: 'data-sharing', title: 'Data Sharing' },
  { id: 'third-parties', title: 'Third-Party Services' },
  { id: 'storage', title: 'Data Storage & Retention' },
  { id: 'security', title: 'Data Security' },
  { id: 'rights', title: 'Your Rights' },
  { id: 'children', title: 'Children' },
  { id: 'changes', title: 'Changes to This Policy' },
  { id: 'contact', title: 'Contact Us' },
] as const

export function PrivacyPage() {
  const [activeSection, setActiveSection] = useState<string>('')
  const [tocOpen, setTocOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3 }
    )

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      setTocOpen(false)
    }
  }

  const effectiveDate = '1 January 2027'

  return (
    <div className="min-h-screen bg-paper dark:bg-[#06182B]">
      <Header />
      <main className="section-pad">
        {/* Hero */}
        <div className="container-x mx-auto mb-16">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 flex items-center gap-4">
              <Logo variant="light" className="h-12" />
              <div className="h-px flex-1 bg-gradient-to-r from-mint-500/50 to-transparent" />
            </div>
            <h1 className="font-display text-4xl font-bold text-ink dark:text-white sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Last updated: {effectiveDate}
            </p>
          </div>
        </div>

        <div className="container-x mx-auto grid gap-12 lg:grid-cols-[240px_1fr]">
          {/* Table of Contents - Desktop */}
          <aside className="hidden lg:block">
            <nav className="sticky top-24" aria-label="Table of Contents">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                On this page
              </p>
              <ul className="space-y-2">
                {SECTIONS.map(({ id, title }) => (
                  <li key={id}>
                    <button
                      onClick={() => scrollToSection(id)}
                      className={`block w-full text-left text-sm transition-colors ${
                        activeSection === id
                          ? 'font-semibold text-mint-600 dark:text-mint-400'
                          : 'text-slate-600 hover:text-ink dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      {title}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Table of Contents - Mobile */}
          <div className="lg:hidden">
            <button
              onClick={() => setTocOpen(!tocOpen)}
              className="mb-6 flex w-full items-center justify-between rounded-xl border border-ink/15 bg-white px-4 py-3 text-left dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span className="text-sm font-semibold text-ink dark:text-white">
                Table of Contents
              </span>
              <svg
                className={`h-4 w-4 text-slate-500 transition-transform ${tocOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {tocOpen && (
              <ul className="mb-6 space-y-2 rounded-xl border border-ink/15 bg-white p-4 dark:border-white/10 dark:bg-white/[0.04]">
                {SECTIONS.map(({ id, title }) => (
                  <li key={id}>
                    <button
                      onClick={() => scrollToSection(id)}
                      className="block w-full text-left text-sm text-slate-600 dark:text-slate-400"
                    >
                      {title}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Content */}
          <div className="prose prose-slate max-w-none dark:prose-invert">
            <section id="overview" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Overview
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                This Privacy Policy explains how Softlink Solutions Ltd (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects, uses, and protects your information when you visit our website at <a href="https://www.softlinksolution.org" className="text-mint-600 dark:text-mint-400 hover:underline">softlinksolution.org</a>.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                We are committed to protecting your privacy and being transparent about our data practices. If you have questions about this policy, please contact us at <a href="mailto:info@softlinksolution.org" className="text-mint-600 dark:text-mint-400 hover:underline">info@softlinksolution.org</a>.
              </p>
            </section>

            <section id="data-collected" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Data We Collect
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                We collect the following types of information when you use our website:
              </p>
              <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400">
                <li>
                  <strong>Contact form data:</strong> When you submit our contact form, we collect your name, email address, phone number (optional), company name (optional), service interest, project type, budget range, and message.
                </li>
                <li>
                  <strong>Theme preference:</strong> We store your theme preference (light or dark mode) in your browser's local storage so your choice persists across visits.
                </li>
                <li>
                  <strong>Technical data:</strong> Our hosting provider (Vercel) may collect standard server logs including IP address, browser type, and device information for security and analytics purposes.
                </li>
              </ul>
            </section>

            <section id="data-use" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                How We Use Your Data
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                We use the information we collect for the following purposes:
              </p>
              <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400">
                <li>To respond to your enquiries and provide the services you request</li>
                <li>To improve our website and user experience</li>
                <li>To maintain the security and integrity of our website</li>
                <li>To comply with legal obligations</li>
              </ul>
            </section>

            <section id="data-sharing" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Data Sharing
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                We do not sell your personal data. We may share your information in the following circumstances:
              </p>
              <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400">
                <li>
                  <strong>Service providers:</strong> We share data with third-party service providers that process data on our behalf, such as Resend (for email delivery) and Vercel (for hosting). These providers are contractually obligated to protect your data.
                </li>
                <li>
                  <strong>Legal requirements:</strong> We may disclose your information if required by law or to protect our rights, property, or safety.
                </li>
                <li>
                  <strong>Business transfers:</strong> If we are involved in a merger, acquisition, or sale of assets, your data may be transferred to the new owner.
                </li>
              </ul>
            </section>

            <section id="third-parties" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Third-Party Services
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Our website uses the following third-party services:
              </p>
              <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400">
                <li>
                  <strong>Google Fonts:</strong> Used to load fonts. See the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-mint-600 dark:text-mint-400 hover:underline">Google Privacy Policy</a>.
                </li>
                <li>
                  <strong>Google Maps:</strong> Used to display our location on the contact page. See the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-mint-600 dark:text-mint-400 hover:underline">Google Privacy Policy</a>.
                </li>
                <li>
                  <strong>OpenFreeMap:</strong> Used as a map tile provider. See the <a href="https://openfreemap.org/" target="_blank" rel="noopener noreferrer" className="text-mint-600 dark:text-mint-400 hover:underline">OpenFreeMap website</a> for their data practices.
                </li>
                <li>
                  <strong>Resend:</strong> Used to send email notifications. See the <a href="https://resend.com/privacy" target="_blank" rel="noopener noreferrer" className="text-mint-600 dark:text-mint-400 hover:underline">Resend Privacy Policy</a>.
                </li>
                <li>
                  <strong>Vercel:</strong> Used for website hosting and serverless functions. See the <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-mint-600 dark:text-mint-400 hover:underline">Vercel Privacy Policy</a>.
                </li>
                <li>
                  <strong>WhatsApp:</strong> We provide a link to WhatsApp for messaging. WhatsApp's data collection practices are governed by their <a href="https://www.whatsapp.com/legal" target="_blank" rel="noopener noreferrer" className="text-mint-600 dark:text-mint-400 hover:underline">privacy policy</a>.
                </li>
              </ul>
            </section>

            <section id="storage" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Data Storage & Retention
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Your contact form submissions are:
              </p>
              <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400">
                <li>Processed by our Vercel serverless function</li>
                <li>Delivered via Resend API to our email inbox</li>
                <li>Held in our email inbox for up to 24 months after the last contact, unless needed longer for a contract or by law</li>
              </ul>
              <p className="text-slate-600 dark:text-slate-400">
                Your theme preference is stored in your browser's local storage and is not transmitted to our servers.
              </p>
            </section>

            <section id="security" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Data Security
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                We implement appropriate technical and organisational measures to protect your data, including:
              </p>
              <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400">
                <li>Input validation and length limits on all form fields</li>
                <li>HTML escaping to prevent injection attacks</li>
                <li>Honeypot fields to detect and block bot submissions</li>
                <li>HTTPS encryption for all data in transit</li>
                <li>Secure email delivery via Resend</li>
              </ul>
              <p className="text-slate-600 dark:text-slate-400">
                However, no method of transmission over the internet is 100% secure. While we strive to protect your data, we cannot guarantee absolute security.
              </p>
            </section>

            <section id="rights" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Your Rights
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                You have the right to:
              </p>
              <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400">
                <li>Request access to your personal data</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Object to processing of your data</li>
                <li>Withdraw consent at any time (for theme preference, use the theme toggle)</li>
              </ul>
              <p className="text-slate-600 dark:text-slate-400">
                To exercise these rights, please contact us at <a href="mailto:info@softlinksolution.org" className="text-mint-600 dark:text-mint-400 hover:underline">info@softlinksolution.org</a>.
              </p>
            </section>

            <section id="children" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Children
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Our website is not intended for children under the age of 13. We do not knowingly collect personal information from children. If we become aware that we have collected data from a child, we will take steps to delete it.
              </p>
            </section>

            <section id="changes" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Changes to This Policy
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page with an updated effective date.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Your continued use of our website after any changes constitutes acceptance of the updated policy.
              </p>
            </section>

            <section id="contact" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Contact Us
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                If you have questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <ul className="list-none space-y-2 text-slate-600 dark:text-slate-400">
                <li>
                  <strong>Email:</strong> <a href="mailto:info@softlinksolution.org" className="text-mint-600 dark:text-mint-400 hover:underline">info@softlinksolution.org</a>
                </li>
                <li>
                  <strong>Phone:</strong> +252 63 8002211
                </li>
                <li>
                  <strong>Address:</strong> Hargeisa, Somaliland
                </li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
