import type { LucideIcon } from 'lucide-react'
import { ShieldCheck, Hammer, Users, Compass, Layers, Package, Building2, ListOrdered } from 'lucide-react'

export const aboutIntro = {
  eyebrow: 'About Softlink',
  title: 'A software company rooted in Hargeisa,',
  titleAccent: 'built for the world.',
  paragraphs: [
    'Softlink Solutions is a software technology company based in Hargeisa, Somaliland. We design, build and operate intelligent software — from custom applications and SaaS platforms to enterprise systems, business automation and cybersecurity.',
    'We serve local, regional and international organizations, pairing modern engineering practices with a deep understanding of the markets we work in. Our own products — Soft Attendance, Soft Finance, SoftFX, TravelPro, Raac, Kaariye, Rola Cafe and Soft Truck AI — are built in-house and run on the same standards we bring to client work.',
  ],
}

export const mission =
  'To engineer intelligent, reliable software that helps organizations simplify operations, unlock opportunities and grow with confidence.'

export const vision =
  'To be a leading regional technology company recognized for engineering excellence, trustworthy products and transformative digital solutions.'

export interface Value {
  title: string
  summary: string
  detail: string
  icon: LucideIcon
}

export const values: Value[] = [
  {
    title: 'Craft over shortcuts',
    summary: 'Software that lasts is designed to be changed.',
    detail:
      'We treat maintainability as a first-class requirement: clear module boundaries, typed interfaces, automated checks and documentation that lives beside the code. The result is systems clients can extend for years without a rewrite.',
    icon: Hammer,
  },
  {
    title: 'Security is a constraint, not a feature',
    summary: 'Designed in from the first line of code.',
    detail:
      'Authentication, least-privilege access, input validation and secure defaults are part of every architecture we ship — not bolted on after launch.',
    icon: ShieldCheck,
  },
  {
    title: 'Business outcomes first',
    summary: 'Technology choices serve real problems.',
    detail:
      'We start from your workflow, your users and your constraints — then pick the simplest technology that delivers measurable results. Novelty is never the goal; working software is.',
    icon: Compass,
  },
  {
    title: 'A partner, not a vendor',
    summary: 'We stay after the launch.',
    detail:
      'Support, maintenance and continuous improvement are part of the engagement. When we build a system, we intend to be around to make it better.',
    icon: Users,
  },
]

/** Real counts derived from site configuration — safe to display. */
export const aboutFacts = [
  { value: '10', label: 'Engineering services', icon: Layers },
  { value: '8', label: 'Products in our ecosystem', icon: Package },
  { value: '65', suffix: '+', label: 'Industries served', icon: Building2 },
  { value: '5', label: 'Stages in our process', icon: ListOrdered },
] as const
