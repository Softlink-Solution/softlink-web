import { company } from '../../config/company'

interface LogoProps {
  /** 'dark' renders the logo on a light chip for navy/dark surfaces */
  variant?: 'light' | 'dark'
  className?: string
}

/** Softlink mark: a linked-node "S" glyph inside a rounded square. */
export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="slg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#20BE8C" />
          <stop offset="100%" stopColor="#14A175" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#slg)" />
      {/* stylized S formed by connected nodes */}
      <path
        d="M25.5 13.5c-3.2 0-5.6 1.5-6.7 3.7-.9 1.8-2.1 3-3.6 3.7-1.3.6-2.9.9-4.7.9-.8 0-1.5-.05-2.1-.15"
        stroke="#0A1B33"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M14.4 16.1c3.2 0 5.6 1.5 6.7 3.7.9 1.8 2.1 3 3.6 3.7 1.3.6 2.9.9 4.7.9.8 0 1.5-.05 2.1-.15"
        stroke="#0A1B33"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="29.4" cy="23.4" r="2.1" fill="#0A1B33" />
      <circle cx="10.6" cy="24.2" r="1.7" fill="#0A1B33" opacity="0.75" />
    </svg>
  )
}

export function Logo({ variant = 'light', className = '' }: LogoProps) {
  const img = (
    <img
      src="/logo-light.png"
      alt={company.name}
      width={2013}
      height={428}
      className="h-6 w-auto transition-transform duration-300 group-hover:scale-105 md:h-8"
    />
  )
  return (
    <a href="/#home" className={`group inline-flex items-center ${className}`} aria-label={`${company.name} — home`}>
      {variant === 'dark' ? (
        <span className="inline-flex items-center rounded-xl bg-white/95 px-3 py-1.5 shadow-card">
          {img}
        </span>
      ) : (
        img
      )}
    </a>
  )
}
