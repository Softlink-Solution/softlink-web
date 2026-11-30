import type { LucideIcon } from 'lucide-react'
import {
  MonitorSmartphone, Server, Database, CloudCog, ShieldCheck,
} from 'lucide-react'

export interface TechCategory {
  title: string
  icon: LucideIcon
  items: string[]
}

export const techCategories: TechCategory[] = [
  {
    title: 'Frontend',
    icon: MonitorSmartphone,
    items: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: Server,
    items: ['Node.js', 'Python', 'REST APIs'],
  },
  {
    title: 'Databases',
    icon: Database,
    items: ['MySQL', 'PostgreSQL', 'Redis'],
  },
  {
    title: 'Infrastructure',
    icon: CloudCog,
    items: ['Docker', 'Linux', 'Cloud Hosting', 'CI/CD', 'Vercel'],
  },
  {
    title: 'Security',
    icon: ShieldCheck,
    items: [
      'Application Security',
      'Network Security',
      'Authentication',
      'Access Control',
      'Security Engineering',
    ],
  },
]
