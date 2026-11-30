import { Target, Eye, HeartHandshake, Lightbulb } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { company } from '../../config/company'

const values = [
  {
    icon: Target,
    title: 'Mission',
    text: 'To engineer intelligent, reliable software that helps organizations in Somaliland and beyond simplify operations and grow with confidence.',
  },
  {
    icon: Eye,
    title: 'Vision',
    text: 'To be a leading regional technology company known for engineering excellence, trustworthy products and transformative digital solutions.',
  },
  {
    icon: HeartHandshake,
    title: 'Core Values',
    text: 'Integrity, craftsmanship, client focus and continuous learning — the principles behind every system we design and ship.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation Philosophy',
    text: 'We adopt technology deliberately: proven tools applied creatively to solve real business problems, never novelty for its own sake.',
  },
]

export function About() {
  return (
    <section id="about" className="section-pad bg-surface-light dark:bg-brand-navy" aria-labelledby="about-heading">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              align="left"
              eyebrow="About Softlink"
              title="A technology company built in Hargeisa"
              subtitle=""
            />
            <Reveal delay={1}>
              <p className="mt-6 leading-relaxed text-slate-600 dark:text-slate-400">
                {company.name} is a software technology company based in {company.location}.
                We provide software engineering, SaaS platforms, enterprise systems, business
                automation, cybersecurity, IT solutions and digital transformation services —
                serving local, regional and international organizations.
              </p>
              <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
                Our own product ecosystem — including Soft Attendance, Soft Finance, SoftFX,
                TravelPro, Raac, Kaariye, Rola Cafe and Soft Truck AI — reflects the same
                engineering discipline we bring to client work.
              </p>
            </Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <article className="card-surface group h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <v.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{v.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
