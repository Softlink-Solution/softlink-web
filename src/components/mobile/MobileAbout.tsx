import { ArrowRight, MapPin } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { Counter } from '../ui/Counter'
import { MSection, MHeading } from './bits'
import { company } from '../../config/company'
import { aboutIntro, aboutFacts } from '../../config/about'

export function MobileAbout() {
  return (
    <MSection id="about" labelledBy="m-about-heading" className="bg-paper">
      <MHeading
        eyebrow={aboutIntro.eyebrow}
        title={
          <>
            {aboutIntro.title}{' '}
            <span className="text-gradient">{aboutIntro.titleAccent}</span>
          </>
        }
      />
      <Reveal delay={0.1}>
        <div className="mt-4 space-y-4 text-left text-sm leading-relaxed text-slate-600 sm:text-base">
          {aboutIntro.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-medium text-ink">
            <MapPin className="h-4 w-4 text-mint-500" aria-hidden="true" />
            {company.location}
          </span>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-mint-600"
          >
            Work with our team
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </Reveal>

      {/* stats */}
      <dl className="mx-auto mt-12 grid max-w-md grid-cols-2 gap-3">
        {aboutFacts.map((f, i) => (
          <Reveal key={f.label} delay={i * 0.06} className="h-full">
            <div className="card-surface flex h-full flex-col items-center p-5 text-center">
              <div className="flex items-center justify-center gap-2.5">
                <img src="/main-icon.png" alt="" className="h-5 w-5 shrink-0 text-mint-500" aria-hidden="true" />
                <dd className="font-display text-3xl font-bold tracking-tight text-ink dark:text-white">
                  <Counter value={Number(f.value)} />
                  {'suffix' in f && f.suffix}
                </dd>
              </div>
              <dt className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                {f.label}
              </dt>
            </div>
          </Reveal>
        ))}
      </dl>
    </MSection>
  )
}
