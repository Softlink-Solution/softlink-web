export interface Project {
  name: string
  category: string
  description: string
  tags: string[]
  url?: string
  featured?: boolean
}

// Projects shown are Softlink's own products and demonstrable internal work.
// Add real client projects here as they are confirmed — do not fabricate outcomes.
export const projects: Project[] = [
  {
    name: 'Soft Attendance',
    category: 'HR & Workforce',
    description:
      'Workforce attendance and HR management platform developed by Softlink Solutions for organizations that need reliable people operations.',
    tags: ['Web Application', 'HR Management', 'Attendance'],
    featured: true,
  },
  {
    name: 'SoftFX',
    category: 'Fintech',
    description:
      'Foreign exchange and financial technology platform connecting currency operations with modern digital workflows.',
    tags: ['Fintech', 'API Development', 'Web Application'],
  },
  {
    name: 'Soft Truck AI',
    category: 'Logistics',
    description:
      'Intelligent transport and logistics solution applying AI concepts to fleet and shipment management.',
    tags: ['AI', 'Logistics', 'Data'],
  },
  {
    name: 'Rola Cafe',
    category: 'Hospitality',
    description:
      'Business management solution for café operations — ordering, management and day-to-day workflows.',
    tags: ['Business Management', 'Web Application'],
  },
]
