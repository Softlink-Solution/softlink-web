import type { LucideIcon } from 'lucide-react'
import {
  Landmark, HeartPulse, GraduationCap, Landmark as GovIcon,
  ShoppingBag, Truck, Hotel, Building2,
} from 'lucide-react'

export interface Industry {
  name: string
  description: string
  icon: LucideIcon
}

export const industries: Industry[] = [
  {
    name: 'Banking and Financial Services',
    description: 'Secure systems for transactions, compliance, reporting and customer-facing digital services.',
    icon: Landmark,
  },
  {
    name: 'Healthcare',
    description: 'Patient management, records systems and operational tools for healthcare providers.',
    icon: HeartPulse,
  },
  {
    name: 'Education',
    description: 'Learning platforms, student information systems and administrative tooling for institutions.',
    icon: GraduationCap,
  },
  {
    name: 'Government and Public Institutions',
    description: 'Citizen services, internal systems and secure infrastructure for public sector organizations.',
    icon: GovIcon,
  },
  {
    name: 'Retail and Commerce',
    description: 'Point-of-sale, inventory, e-commerce and business management systems for merchants.',
    icon: ShoppingBag,
  },
  {
    name: 'Transportation and Logistics',
    description: 'Fleet management, tracking and intelligent logistics solutions like Soft Truck AI.',
    icon: Truck,
  },
  {
    name: 'Hospitality',
    description: 'Management solutions for hotels, restaurants and travel businesses.',
    icon: Hotel,
  },
  {
    name: 'Small and Medium Enterprises',
    description: 'Affordable, practical software that helps SMEs digitize and grow.',
    icon: Building2,
  },
]
