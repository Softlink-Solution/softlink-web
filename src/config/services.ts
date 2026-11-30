import type { LucideIcon } from 'lucide-react'
import {
  Code2, Cloud, Database, Blocks, Globe, ShieldCheck,
  Cpu, LineChart, Headset,
} from 'lucide-react'

export interface Service {
  id: string
  title: string
  description: string
  icon: LucideIcon
  href: string
}

export const services: Service[] = [
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    description:
      'Tailored software built around your business processes — from internal tools to full-scale platforms, engineered for reliability and long-term maintainability.',
    icon: Code2,
    href: '#contact',
  },
  {
    id: 'saas',
    title: 'SaaS Application Development',
    description:
      'Multi-tenant SaaS products with subscription billing, role-based access, dashboards and APIs designed to scale from first user to enterprise.',
    icon: Cloud,
    href: '#contact',
  },
  {
    id: 'enterprise',
    title: 'Enterprise Software Solutions',
    description:
      'Enterprise-grade systems for large organizations: integrated workflows, reporting, governance and architecture designed for complex operations.',
    icon: Blocks,
    href: '#contact',
  },
  {
    id: 'automation',
    title: 'Business Process Automation',
    description:
      'Automate repetitive workflows, approvals and data movement to reduce manual effort, eliminate errors and free your team for higher-value work.',
    icon: Cpu,
    href: '#contact',
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity and Network Security',
    description:
      'Application security reviews, secure architecture, access control hardening and network security practices to protect your systems and data.',
    icon: ShieldCheck,
    href: '#contact',
  },
  {
    id: 'cloud',
    title: 'Cloud Infrastructure and Deployment',
    description:
      'Cloud hosting setup, containerized deployments, CI/CD pipelines and infrastructure configuration for fast, reliable, repeatable releases.',
    icon: Globe,
    href: '#contact',
  },
  {
    id: 'database',
    title: 'Database Architecture and Management',
    description:
      'Database design, performance tuning, migrations and management for MySQL, PostgreSQL and Redis workloads of any scale.',
    icon: Database,
    href: '#contact',
  },
  {
    id: 'api',
    title: 'API Development and System Integration',
    description:
      'REST APIs, webhooks and third-party integrations that connect your tools, payment systems, mobile apps and external services.',
    icon: LineChart,
    href: '#contact',
  },
  {
    id: 'web',
    title: 'Web Application Development',
    description:
      'Fast, accessible, responsive web applications built with modern frameworks — marketing sites, portals, dashboards and e-commerce.',
    icon: Globe,
    href: '#contact',
  },
  {
    id: 'consulting',
    title: 'IT Consulting and Technical Support',
    description:
      'Technical guidance on architecture, technology selection, digital roadmaps and ongoing support for the systems we build and maintain.',
    icon: Headset,
    href: '#contact',
  },
]
