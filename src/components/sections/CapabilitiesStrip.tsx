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
    <section aria-label="Capabilities" className="relative border-y border-mint-900/10 bg-ink text-slate-300 dark:border-white/10">
      <div className="overflow-hidden py-5">
        <div className="animate-marquee-x flex w-max items-center gap-10">
          {items.map((c, i) => (
            <span key={i} className="flex items-center gap-10">
              <span className="whitespace-nowrap font-display text-sm font-semibold text-slate-200">
                {c}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-mint-400" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
