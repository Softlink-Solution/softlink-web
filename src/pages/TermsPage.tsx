import { useEffect, useState } from 'react'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { Logo } from '../components/ui/Logo'

const SECTIONS = [
  { id: 'acceptance', title: 'Acceptance of Terms' },
  { id: 'use-of-site', title: 'Use of the Site' },
  { id: 'services', title: 'Services and Quotes' },
  { id: 'intellectual-property', title: 'Intellectual Property' },
  { id: 'acceptable-use', title: 'Acceptable Use' },
  { id: 'third-party-links', title: 'Third-Party Links' },
  { id: 'disclaimers', title: 'Disclaimers' },
  { id: 'limitation', title: 'Limitation of Liability' },
  { id: 'governing-law', title: 'Governing Law' },
  { id: 'changes', title: 'Changes to Terms' },
  { id: 'contact', title: 'Contact Us' },
] as const

export function TermsPage() {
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
              Terms of Service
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
            <section id="acceptance" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Acceptance of Terms
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                By accessing or using the Softlink Solutions website at <a href="https://www.softlinksolution.org" className="text-mint-600 dark:text-mint-400 hover:underline">softlinksolution.org</a>, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                These terms constitute a legally binding agreement between you and Softlink Solutions Ltd.
              </p>
            </section>

            <section id="use-of-site" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Use of the Site
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Subject to these terms, we grant you a non-exclusive, non-transferable, revocable licence to access and use our website for personal or commercial purposes.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                You agree not to:
              </p>
              <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400">
                <li>Use the site for any illegal or unauthorised purpose</li>
                <li>Attempt to gain unauthorised access to our servers or systems</li>
                <li>Interfere with or disrupt the site or servers</li>
                <li>Reverse engineer any part of the site</li>
                <li>Use automated tools to scrape or harvest data from the site</li>
              </ul>
            </section>

            <section id="services" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Services and Quotes
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                The content on this website, including descriptions of our services, pricing information, and project timelines, is for informational purposes only and does not constitute a binding offer or contract.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Any proposal, quote, or estimate we provide is subject to change and is not binding until a formal written agreement is signed by both parties.
              </p>
            </section>

            <section id="intellectual-property" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Intellectual Property
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                All content on this website, including text, graphics, logos, images, and software, is the property of Softlink Solutions Ltd or its licensors and is protected by copyright and other intellectual property laws.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                You may not reproduce, distribute, modify, create derivative works of, publicly display, or perform any content from this website without our prior written consent.
              </p>
            </section>

            <section id="acceptable-use" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Acceptable Use
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                You agree to use the site only for lawful purposes and in a manner that does not infringe the rights of others or restrict or inhibit anyone else's use and enjoyment of the site.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Prohibited activities include:
              </p>
              <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400">
                <li>Uploading or transmitting viruses or malicious code</li>
                <li>Impersonating any person or entity</li>
                <li>Harassing, abusing, or harming other users</li>
                <li>Violating any applicable local, state, national, or international law</li>
              </ul>
            </section>

            <section id="third-party-links" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Third-Party Links
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Our website may contain links to third-party websites, including WhatsApp, Google Maps, and external resources. We are not responsible for the content, privacy policies, or practices of any third-party sites.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                We encourage you to review the privacy policies and terms of service of any third-party sites you visit.
              </p>
            </section>

            <section id="disclaimers" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Disclaimers
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                The information on this website is provided on an &quot;as is&quot; basis without warranties of any kind, either express or implied.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                We do not warrant that:
              </p>
              <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400">
                <li>The site will function uninterrupted, secure, or error-free</li>
                <li>Any errors or defects will be corrected</li>
                <li>The site is free of viruses or other harmful components</li>
                <li>The results of using the site will meet your requirements</li>
              </ul>
            </section>

            <section id="limitation" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Limitation of Liability
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                To the fullest extent permitted by law, Softlink Solutions Ltd shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation loss of profits, data, use, goodwill, or other intangible losses, resulting from:
              </p>
              <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400">
                <li>Your access to or use of or inability to access or use the site</li>
                <li>Any conduct or content of any third party on the site</li>
                <li>Any content obtained from the site</li>
                <li>Unauthorised access to or alteration of your transmissions or data</li>
              </ul>
              <p className="text-slate-600 dark:text-slate-400">
                In no event shall our total liability to you for all claims exceed the amount you paid us, if any, for accessing the site.
              </p>
            </section>

            <section id="governing-law" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Governing Law
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                These terms shall be governed by and construed in accordance with the laws of the Republic of Somaliland.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Any dispute arising under these terms shall be subject to the exclusive jurisdiction of the courts of Somaliland.
              </p>
            </section>

            <section id="changes" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Changes to Terms
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                We reserve the right to modify these terms at any time. All changes are effective immediately when posted on the website.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Your continued use of the site after any changes constitutes acceptance of the updated terms.
              </p>
            </section>

            <section id="contact" className="mb-12 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-white">
                Contact Us
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                If you have questions about these Terms of Service, please contact us:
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
