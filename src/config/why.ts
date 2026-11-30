import type { LucideIcon } from 'lucide-react'
import {
  ShieldCheck, Layers, Lock, GitBranch, Lightbulb, Headset,
  Palette, TrendingUp,
} from 'lucide-react'

export interface WhyItem {
  title: string
  description: string
  icon: LucideIcon
}

export const whySoftlink: WhyItem[] = [
  {
    title: 'Tailored technology solutions',
    description: 'Every system is designed around your business — not forced into an off-the-shelf mold.',
    icon: Layers,
  },
  {
    title: 'Scalable architecture',
    description: 'We build systems that grow with you, from first users to enterprise scale.',
    icon: TrendingUp,
  },
  {
    title: 'Security-conscious engineering',
    description: 'Security is designed in from the start — authentication, access control and secure practices throughout.',
    icon: Lock,
  },
  {
    title: 'Modern development practices',
    description: 'TypeScript, automated testing, CI/CD and version control — engineering discipline on every project.',
    icon: GitBranch,
  },
  {
    title: 'Business-focused innovation',
    description: 'Technology choices are driven by real business outcomes, not novelty for its own sake.',
    icon: Lightbulb,
  },
  {
    title: 'Long-term support',
    description: 'We remain a partner after launch — maintenance, improvements and technical guidance.',
    icon: Headset,
  },
  {
    title: 'User-centered design',
    description: 'Interfaces are designed for the people who use them every day — clear, fast and accessible.',
    icon: Palette,
  },
  {
    title: 'Practical digital transformation',
    description: 'We help organizations digitize workflows that matter and deliver measurable results.',
    icon: ShieldCheck,
  },
]
