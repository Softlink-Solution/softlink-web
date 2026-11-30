import type { LucideIcon } from 'lucide-react'
import {
  MonitorSmartphone, Server, Database, CloudCog, ShieldCheck,
} from 'lucide-react'

export type TechAccent = 'emerald' | 'sky' | 'violet' | 'amber' | 'rose'

export interface TechCategory {
  id: string
  title: string
  description: string
  focus: string
  icon: LucideIcon
  accent: TechAccent
  items: string[]
}

export const techCategories: TechCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description:
      'The interfaces your users touch — fast, accessible and responsive web experiences built with modern frameworks.',
    focus: 'User-facing experiences',
    icon: MonitorSmartphone,
    accent: 'sky',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    description:
      'The systems behind the interface — APIs and services that are reliable, testable and built to scale.',
    focus: 'APIs & services',
    icon: Server,
    accent: 'emerald',
    items: ['Node.js', 'Python', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    description:
      'Data layer design and operations — schema architecture, query performance and reliable storage.',
    focus: 'Data architecture',
    icon: Database,
    accent: 'violet',
    items: ['MySQL', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure',
    description:
      'How software ships and runs — containerized deployments, pipelines and hosting that keep releases boring.',
    focus: 'Deployment & operations',
    icon: CloudCog,
    accent: 'amber',
    items: ['Docker', 'Linux', 'Cloud Hosting', 'CI/CD', 'Vercel'],
  },
  {
    id: 'security',
    title: 'Security',
    description:
      'Security engineering woven through the lifecycle — from authentication design to network hardening.',
    focus: 'Secure engineering',
    icon: ShieldCheck,
    accent: 'rose',
    items: [
      'Application Security',
      'Network Security',
      'Authentication',
      'Access Control',
      'Security Engineering',
    ],
  },
]
