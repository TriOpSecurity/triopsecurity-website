/** Core capability cards shown on the home page. */
export interface Capability {
  id: string
  icon: string
  title: string
  description: string
  /** Link to the relevant solution or service page (client-side route). */
  to: string
}

export const capabilities: Capability[] = [
  {
    id: 'asm',
    icon: 'radar',
    title: 'Attack Surface Management',
    description:
      'Identify and review internet-facing assets to understand external exposure.',
    to: '/services#external-asm',
  },
  {
    id: 'va',
    icon: 'search',
    title: 'Vulnerability Assessment',
    description:
      'Risk-focused assessment that surfaces and prioritises real weaknesses.',
    to: '/services#web-app-vapt',
  },
  {
    id: 'pentest',
    icon: 'crosshair',
    title: 'Penetration Testing',
    description:
      'Authorized, scope-bound testing that validates exploitable risk.',
    to: '/services#web-app-vapt',
  },
  {
    id: 'redteam',
    icon: 'swords',
    title: 'Red-Team Security',
    description:
      'Controlled adversary simulation to evaluate controls and detection.',
    to: '/services#red-team-assessments',
  },
  {
    id: 'webappsec',
    icon: 'globe',
    title: 'Web Application Security',
    description:
      'Find injection, access-control, and logic flaws in authorized web apps.',
    to: '/services#web-app-vapt',
  },
  {
    id: 'apisec',
    icon: 'braces',
    title: 'API Security',
    description:
      'Test authentication, authorization, and input handling across APIs.',
    to: '/services#api-security-testing',
  },
]

/** Company principles (the "Why TriOpSecurity" section). */
export const principles: { icon: string; title: string; description: string }[] = [
  {
    icon: 'target',
    title: 'Practical security testing',
    description:
      'We focus on realistic, authorized testing that reflects how risks actually arise.',
  },
  {
    icon: 'gauge',
    title: 'Risk-focused assessment',
    description:
      'Findings are prioritised by real risk so effort goes where it matters most.',
  },
  {
    icon: 'file-text',
    title: 'Clear technical findings',
    description:
      'Reports are precise and reproducible, written for the people who fix issues.',
  },
  {
    icon: 'wrench',
    title: 'Actionable remediation',
    description:
      'Every finding comes with practical, specific guidance on how to address it.',
  },
  {
    icon: 'shield-check',
    title: 'Responsible offensive security',
    description:
      'All offensive work is performed strictly under authorization and agreed scope.',
  },
  {
    icon: 'trending-up',
    title: 'Continuous improvement',
    description:
      'Our tools and methods evolve as threats and technologies change.',
  },
]
