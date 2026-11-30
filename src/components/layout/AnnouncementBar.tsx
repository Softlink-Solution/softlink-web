import { useState } from 'react'
import { X, ArrowRight } from 'lucide-react'
import { announcement } from '../../config/navigation'

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null
  return (
    <div
      role="region"
      aria-label="Announcement"
      className="relative z-50 flex items-center justify-center gap-3 bg-gradient-to-r from-brand-navy via-brand-navy-2 to-brand-navy px-10 py-2 text-center text-xs font-medium text-slate-300"
    >
      <a
        href={announcement.href}
        className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-400"
      >
        {announcement.text}
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 transition-colors hover:text-white"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  )
}
