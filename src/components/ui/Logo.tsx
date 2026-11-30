import { company } from '../../config/company'

interface LogoProps {
  variant?: 'light' | 'dark'
  compact?: boolean
  className?: string
}

/** Softlink mark: a linked-node "S" glyph inside a rounded square. */
export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="slg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#slg)" />
      {/* stylized S formed by connected nodes */}
      <path
        d="M25.5 13.5c-3.2 0-5.6 1.5-6.7 3.7-.9 1.8-2.1 3-3.6 3.7-1.3.6-2.9.9-4.7.9-.8 0-1.5-.05-2.1-.15"
        stroke="#071322"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M14.4 16.1c3.2 0 5.6 1.5 6.7 3.7.9 1.8 2.1 3 3.6 3.7 1.3.6 2.9.9 4.7.9.8 0 1.5-.05 2.1-.15"
        stroke="#071322"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="29.4" cy="23.4" r="2.1" fill="#071322" />
      <circle cx="10.6" cy="24.2" r="1.7" fill="#071322" opacity="0.75" />
    </svg>
  )
}

export function Logo({ variant = 'light', compact = false, className = '' }: LogoProps) {
  const textColor = variant === 'dark' ? 'text-white' : 'text-slate-900 dark:text-white'
  const subColor = variant === 'dark' ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'
  return (
    <a href="/#home" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label={`${company.name} — home`}>
      <LogoMark className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={`text-[15px] font-bold tracking-tight ${textColor}`}>
            Softlink<span className="text-emerald-500">.</span>
          </span>
          <span className={`text-[10px] font-medium uppercase tracking-[0.18em] ${subColor}`}>
            Solutions
          </span>
        </span>
      )}
    </a>
  )
}
