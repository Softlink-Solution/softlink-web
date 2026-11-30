import type { LucideIcon } from 'lucide-react'
import { Compass, PenTool, Code2, Rocket, LifeBuoy } from 'lucide-react'

export interface MethodologyStage {
  number: string
  title: string
  description: string
  icon: LucideIcon
}

export const methodology: MethodologyStage[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We learn your business, users and constraints through workshops and analysis, then define exactly what success looks like.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Design',
    description:
      'We shape architecture, interfaces and user flows — balancing technical excellence with clarity and usability.',
    icon: PenTool,
  },
  {
    number: '03',
    title: 'Develop',
    description:
      'We build iteratively with modern tooling, automated checks and regular demos so you see progress early and often.',
    icon: Code2,
  },
  {
    number: '04',
    title: 'Deploy',
    description:
      'We ship through CI/CD pipelines to reliable hosting with monitoring, backups and a clean release process.',
    icon: Rocket,
  },
  {
    number: '05',
    title: 'Support',
    description:
      'We stay involved after launch — maintenance, improvements and technical support for the systems we build.',
    icon: LifeBuoy,
  },
]
