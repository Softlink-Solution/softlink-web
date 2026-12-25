import { Home, Info, Layers, Package, Globe, BookOpen, MessageSquare } from 'lucide-react'

export interface NavLink {
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home', icon: Home },
  { label: 'About', href: '#about', icon: Info },
  { label: 'Services', href: '#services', icon: Layers },
  { label: 'Products', href: '#products', icon: Package },
  { label: 'Industries', href: '#industries', icon: Globe },
  { label: 'Insights', href: '#insights', icon: BookOpen },
  { label: 'Contact', href: '#contact', icon: MessageSquare },
]


