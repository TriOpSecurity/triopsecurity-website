import {
  Radar,
  Search,
  Crosshair,
  Swords,
  Globe,
  Braces,
  Target,
  Gauge,
  FileText,
  Wrench,
  ShieldCheck,
  TrendingUp,
  Server,
  ListChecks,
  Compass,
  Shield,
  Network,
  Lock,
  Mail,
  ArrowRight,
  Bug,
  GraduationCap,
  type LucideIcon,
} from 'lucide-react'

/**
 * Central registry mapping the string keys used in data files to Lucide
 * components. Keeps data modules free of JSX / component imports.
 */
const registry: Record<string, LucideIcon> = {
  radar: Radar,
  search: Search,
  crosshair: Crosshair,
  swords: Swords,
  globe: Globe,
  braces: Braces,
  target: Target,
  gauge: Gauge,
  'file-text': FileText,
  wrench: Wrench,
  'shield-check': ShieldCheck,
  'trending-up': TrendingUp,
  server: Server,
  'list-checks': ListChecks,
  compass: Compass,
  shield: Shield,
  network: Network,
  lock: Lock,
  mail: Mail,
  'arrow-right': ArrowRight,
  bug: Bug,
  'graduation-cap': GraduationCap,
}

export function getIcon(name: string): LucideIcon {
  return registry[name] ?? Shield
}
