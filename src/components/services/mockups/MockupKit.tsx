import type { ReactNode } from 'react'

export type SevLevel = 'crit' | 'high' | 'med' | 'low' | 'ok'

export function MockupWindow({
  title,
  badge,
  bodyClass,
  children,
}: {
  title: string
  badge?: ReactNode
  bodyClass?: string
  children: ReactNode
}) {
  return (
    <div className="svc-mock" aria-hidden="true">
      <div className="svc-mock__bar">
        <span className="svc-mock__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="svc-mock__doctitle">{title}</span>
        {badge}
      </div>
      <div className={`svc-mock__body${bodyClass ? ` ${bodyClass}` : ''}`}>{children}</div>
    </div>
  )
}

export function SevChip({ level, children }: { level: SevLevel; children: ReactNode }) {
  return (
    <span className={`svc-mock__sev svc-mock__sev--${level}`}>
      <i />
      {children}
    </span>
  )
}

export type ChipTone = 'ok' | 'info' | 'warn' | 'crit' | 'high' | 'accent' | undefined

export function Chip({ tone, children }: { tone?: ChipTone; children: ReactNode }) {
  return <span className={`svc-mock__chip${tone ? ` svc-mock__chip--${tone}` : ''}`}>{children}</span>
}

export function Kpi({ value, label }: { value: string; label: string }) {
  return (
    <div className="svc-mock__kpi">
      <b>{value}</b>
      <span>{label}</span>
    </div>
  )
}

export function CheckIcon() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8.5l3 3 6-7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SpinnerIcon() {
  return (
    <svg
      className="svc-mock__spinner svc-anim"
      width="1em"
      height="1em"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14 8a6 6 0 1 1-6-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity=".9"
      />
      <path d="M14 3v5h-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
