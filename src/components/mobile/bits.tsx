import type { ReactNode } from 'react'
import { Reveal } from '../ui/Reveal'

export function MSection({
  id,
  children,
  className = '',
  labelledBy,
}: {
  id?: string
  children: ReactNode
  className?: string
  labelledBy?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative overflow-hidden py-14 sm:py-16 ${className}`}
    >
      <div className="container-x relative">{children}</div>
    </section>
  )
}

export function MHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
  center = true,
}: {
  eyebrow: string
  title: ReactNode
  subtitle?: string
  dark?: boolean
  center?: boolean
}) {
  return (
    <Reveal className={center ? 'text-center' : ''}>
      <span className="eyebrow">{eyebrow}</span>
      <h2
        className={`mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl ${
          dark ? '!text-white' : 'text-ink dark:text-white'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-sm leading-relaxed sm:text-base ${
            dark ? '!text-slate-400' : 'text-slate-600 dark:text-slate-400'
          } ${center ? 'mx-auto max-w-xl' : 'max-w-xl'}`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
