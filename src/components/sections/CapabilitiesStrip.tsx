const capabilities = [
  'Software Engineering',
  'Business Automation',
  'Cybersecurity',
  'Enterprise Solutions',
  'Digital Innovation',
]

export function CapabilitiesStrip() {
  const items = [...capabilities, ...capabilities]
  return (
    <section aria-label="Capabilities" className="relative border-y border-slate-200 bg-white dark:border-white/10 dark:bg-brand-navy-2/50">
      <div className="overflow-hidden py-5">
        <div className="animate-marquee-x flex w-max items-center gap-10">
          {items.map((c, i) => (
            <span key={i} className="flex items-center gap-10">
              <span className="whitespace-nowrap text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                {c}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
