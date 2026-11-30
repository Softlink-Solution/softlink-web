import type { LucideIcon } from 'lucide-react'
import {
  Fingerprint, Wallet, RefreshCcw, Plane, LayoutGrid,
  Coffee, Truck,
} from 'lucide-react'

export type ProductAccent =
  | 'emerald'
  | 'teal'
  | 'sky'
  | 'violet'
  | 'amber'
  | 'rose'
  | 'cyan'
  | 'orange'

export interface Product {
  id: string
  name: string
  tagline: string
  description: string
  category: string
  icon: LucideIcon
  accent: ProductAccent
  featured?: boolean
}

export const products: Product[] = [
  {
    id: 'soft-attendance',
    name: 'Soft Attendance',
    tagline: 'Workforce attendance and HR management',
    description:
      'A workforce management platform for tracking attendance, leave and staff records — built to give organizations clear, reliable people operations.',
    category: 'HR & Workforce',
    icon: Fingerprint,
    accent: 'emerald',
    featured: true,
  },
  {
    id: 'soft-finance',
    name: 'Soft Finance',
    tagline: 'Financial management solutions',
    description:
      'Financial management tools designed to help organizations track, organize and understand their money with clarity.',
    category: 'Finance',
    icon: Wallet,
    accent: 'sky',
  },
  {
    id: 'softfx',
    name: 'SoftFX',
    tagline: 'Foreign exchange and fintech platform',
    description:
      'A foreign exchange and financial technology platform connecting currency operations with modern digital workflows.',
    category: 'Fintech',
    icon: RefreshCcw,
    accent: 'violet',
  },
  {
    id: 'travelpro',
    name: 'TravelPro',
    tagline: 'Travel management platform',
    description:
      'A travel management platform for organizing bookings, itineraries and travel operations in one place.',
    category: 'Travel',
    icon: Plane,
    accent: 'cyan',
  },
  {
    id: 'raac',
    name: 'Raac',
    tagline: 'Digital platform',
    description:
      'A digital platform built by Softlink Solutions to serve its community of users with focused, practical tools.',
    category: 'Platform',
    icon: LayoutGrid,
    accent: 'teal',
  },
  {
    id: 'kaariye',
    name: 'Kaariye',
    tagline: 'Digital software platform',
    description:
      'A digital software platform developed by Softlink Solutions, designed around real user needs.',
    category: 'Platform',
    icon: LayoutGrid,
    accent: 'amber',
  },
  {
    id: 'rola-cafe',
    name: 'Rola Cafe',
    tagline: 'Business management solution',
    description:
      'A business management solution for café operations — ordering, management and day-to-day workflows.',
    category: 'Hospitality',
    icon: Coffee,
    accent: 'orange',
  },
  {
    id: 'soft-truck-ai',
    name: 'Soft Truck AI',
    tagline: 'Intelligent transport and logistics',
    description:
      'An intelligent transport and logistics solution applying AI concepts to fleet and shipment management.',
    category: 'Logistics',
    icon: Truck,
    accent: 'rose',
    featured: true,
  },
]
