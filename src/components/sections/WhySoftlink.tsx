import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { whySoftlink } from '../../config/why'

export function WhySoftlink() {
  return (
    <section className="section-pad relative overflow-hidden bg-brand-navy" aria-labelledby="why-heading">
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-emerald-500/10 blur-[110px]"
      />
      <div className="container-x relative">
        <SectionHeading
          dark
          eyebrow="Why Softlink"
          title="The difference is in the details"
          subtitle="What organizations can expect when they work with Softlink Solutions."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whySoftlink.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 0.07}>
              <article className="group relative h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/40 hover:bg-white/[0.06]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20 transition-all duration-300 group-hover:bg-emerald-500 group-hover:text-brand-navy">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
