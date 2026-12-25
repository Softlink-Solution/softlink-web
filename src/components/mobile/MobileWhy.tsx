import { ArrowRight } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { MSection, MHeading } from './bits'
import { whySoftlink } from '../../config/why'

export function MobileWhy() {
  return (
    <MSection id="why" className="why-core bg-paper">
      <div className="relative">
        <MHeading
          eyebrow="Why Softlink"
          title="The difference is in the details"
          subtitle="What organizations can expect when they work with Softlink Solutions."
        />
        <Reveal delay={0.1}>
          <div className="mt-8 flex justify-center">
            <a href="#contact" className="btn-ghost !px-6 !py-3">
              Start a project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* logo mark */}
        <div className="why-logo" aria-hidden="true">
          <img src="/favicon.svg" alt="" width={72} height={72} />
        </div>

        {/* vertical branching tree — all text visible, no interaction needed */}
        <div className="why-tree">
          <div className="why-tree__spine" aria-hidden="true" />
          {whySoftlink.map((item) => (
            <div key={item.title} className="why-tree__item">
              <span className="why-tree__node" aria-hidden="true" />
              <span className="why-tree__icon" aria-hidden="true">
                <img src="/main-icon.png" alt="" className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="why-tree__title">{item.title}</h3>
                <p className="why-tree__desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MSection>
  )
}
