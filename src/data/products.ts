/**
 * Product & solution catalogue.
 *
 * Status is fully configurable — change `status` to control the badge shown
 * across the site. Only publish a product once its details are confirmed by
 * the company; use the clearly-marked placeholder entries during development.
 */

export type ProductStatus = 'available' | 'in-testing' | 'in-development' | 'planned'

export interface Product {
  /** Stable slug used for anchors / keys. */
  id: string
  /** Display name. Use a placeholder flagged with `isPlaceholderName` if unconfirmed. */
  name: string
  isPlaceholderName?: boolean
  /** Short icon identifier mapped to a Lucide icon in the UI. */
  icon: string
  tagline: string
  shortDescription: string
  overview: string
  status: ProductStatus
  /** Version label, e.g. "Version 1". Optional. */
  version?: string
  capabilities: string[]
  intendedUsers: string[]
  /** Honest known limitations. Optional. */
  limitations?: string[]
  /** External product/platform URL. null hides the button. */
  externalUrl?: string | null
  /** Documentation URL. null hides the button. */
  docsUrl?: string | null
  /** Whether a "request information" email CTA should be offered. */
  allowRequestInfo?: boolean
  /** Marks the flagship production-ready tool. */
  featured?: boolean
}

export const STATUS_META: Record<
  ProductStatus,
  { label: string; dot: string; badge: string }
> = {
  available: {
    label: 'Available',
    dot: 'bg-emerald-400',
    badge: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/30',
  },
  'in-testing': {
    label: 'In Testing',
    dot: 'bg-amber-400',
    badge: 'text-amber-300 bg-amber-500/10 border-amber-500/30',
  },
  'in-development': {
    label: 'In Development',
    dot: 'bg-sky-400',
    badge: 'text-sky-300 bg-sky-500/10 border-sky-500/30',
  },
  planned: {
    label: 'Planned',
    dot: 'bg-slate-400',
    badge: 'text-slate-300 bg-slate-500/10 border-slate-500/30',
  },
}

export const products: Product[] = [
  {
    id: 'flagship-v1',
    // Placeholder name — replace with the official product name when supplied.
    name: 'TriOp ASM',
    isPlaceholderName: true,
    icon: 'radar',
    tagline: 'Attack surface discovery and exposure monitoring.',
    shortDescription:
      'Our first production-ready tool. It helps teams discover internet-facing assets and review potential exposure from an attacker’s perspective.',
    overview:
      'The flagship TriOpSecurity tool focuses on external attack surface visibility — enumerating internet-facing assets, surfacing exposed services, and helping security teams prioritise what to review first. Version 1 is production-ready and in active use, while improvements continue in each release.',
    status: 'available',
    version: 'Version 1',
    capabilities: [
      'External asset discovery and inventory',
      'Exposed service and technology identification',
      'Exposure prioritisation to guide manual review',
      'Exportable findings for assessment workflows',
    ],
    intendedUsers: [
      'Security teams establishing attack-surface visibility',
      'VAPT engineers scoping external assessments',
      'Organizations tracking internet-facing exposure over time',
    ],
    limitations: [
      'Version 1 is production-ready but under continuous improvement.',
      'Automated discovery complements, but does not replace, manual assessment.',
    ],
    externalUrl: null, // Set to the live tool/platform URL when available.
    docsUrl: null,
    allowRequestInfo: true,
    featured: true,
  },
  {
    id: 'web-vapt-suite',
    name: 'Web Assessment Toolkit',
    isPlaceholderName: true,
    icon: 'globe',
    tagline: 'Assisted web application security testing.',
    shortDescription:
      'Tooling to support authorized web application vulnerability assessment and penetration testing workflows.',
    overview:
      'A toolkit under active development to streamline authorized web application testing — supporting reconnaissance, issue tracking, and evidence collection for VAPT engagements.',
    status: 'in-development',
    capabilities: [
      'Guided reconnaissance for authorized targets',
      'Finding and evidence organisation',
      'Reporting-ready output for engagements',
    ],
    intendedUsers: ['Penetration testers', 'Application security teams'],
    externalUrl: null,
    docsUrl: null,
    allowRequestInfo: true,
  },
  {
    id: 'api-security-scanner',
    name: 'API Security Analyzer',
    isPlaceholderName: true,
    icon: 'braces',
    tagline: 'API-focused security analysis.',
    shortDescription:
      'An analyzer being built to help identify common API security weaknesses during authorized testing.',
    overview:
      'A tool in internal testing aimed at authentication, authorization, and input-handling weaknesses across REST and GraphQL APIs, designed to fit into authorized assessment workflows.',
    status: 'in-testing',
    capabilities: [
      'Authentication and authorization checks',
      'Input validation analysis',
      'Workflow-aware testing support',
    ],
    intendedUsers: ['API security testers', 'Platform engineering teams'],
    externalUrl: null,
    docsUrl: null,
    allowRequestInfo: true,
  },
  {
    id: 'redteam-ops',
    name: 'Red-Team Operations Console',
    isPlaceholderName: true,
    icon: 'crosshair',
    tagline: 'Coordination for authorized adversary simulation.',
    shortDescription:
      'A planned platform to help plan, coordinate, and document authorized red-team engagements.',
    overview:
      'A planned offering to support engagement planning, scope management, and structured documentation for authorized adversary-simulation exercises.',
    status: 'planned',
    capabilities: [
      'Engagement planning and scope tracking',
      'Structured activity documentation',
      'Reporting and debrief support',
    ],
    intendedUsers: ['Red-team operators', 'Security leadership'],
    externalUrl: null,
    docsUrl: null,
    allowRequestInfo: true,
  },
]

export const featuredProduct = products.find((p) => p.featured) ?? products[0]

export interface Solution {
  id: string
  icon: string
  title: string
  problem: string
  whyItMatters: string
  howWeHelp: string
  outcome: string
}

export const solutions: Solution[] = [
  {
    id: 'web-app-security',
    icon: 'globe',
    title: 'Web Application Security',
    problem:
      'Modern web applications expose complex logic and large codebases that are difficult to secure consistently.',
    whyItMatters:
      'Web application flaws are among the most common paths to data exposure and account compromise.',
    howWeHelp:
      'Authorized web application VAPT and supporting tooling help surface injection, access-control, and logic flaws with clear reproduction steps.',
    outcome:
      'A prioritised view of real, validated web risks with practical remediation guidance.',
  },
  {
    id: 'api-security',
    icon: 'braces',
    title: 'API Security',
    problem:
      'APIs power most applications yet frequently lack the same scrutiny as their front ends.',
    whyItMatters:
      'Broken authorization and weak authentication in APIs can expose sensitive data at scale.',
    howWeHelp:
      'API security testing examines authentication, authorization, and input handling across REST and GraphQL interfaces.',
    outcome:
      'Greater confidence that your APIs enforce access control and validate input correctly.',
  },
  {
    id: 'external-asm',
    icon: 'radar',
    title: 'External Attack Surface Management',
    problem:
      'Organizations often lack a complete, current view of their internet-facing assets.',
    whyItMatters:
      'Unknown or forgotten assets are frequently where attackers find an initial foothold.',
    howWeHelp:
      'Attack surface discovery and review help identify exposed assets and services from an external perspective.',
    outcome:
      'A clearer inventory of exposure to focus assessment and remediation effort.',
  },
  {
    id: 'vuln-management',
    icon: 'list-checks',
    title: 'Vulnerability Management',
    problem:
      'Teams can be overwhelmed by findings without a clear way to prioritise them.',
    whyItMatters:
      'Limited remediation capacity should be directed at the risks that matter most.',
    howWeHelp:
      'Risk-focused assessment and clear technical findings help teams understand and rank issues.',
    outcome:
      'A focused remediation plan grounded in validated, business-relevant risk.',
  },
  {
    id: 'infrastructure-security',
    icon: 'server',
    title: 'Infrastructure Security',
    problem:
      'Exposed network services and misconfigurations can quietly widen the attack surface.',
    whyItMatters:
      'Infrastructure weaknesses can enable lateral movement and broader compromise.',
    howWeHelp:
      'Authorized network and infrastructure assessment reviews exposed services and configuration weaknesses.',
    outcome:
      'Reduced exposure across authorized network infrastructure.',
  },
  {
    id: 'offensive-assessments',
    icon: 'crosshair',
    title: 'Offensive Security Assessments',
    problem:
      'Point-in-time scans rarely reflect how a determined attacker would actually operate.',
    whyItMatters:
      'Validating controls against realistic, authorized attack scenarios reveals gaps automation misses.',
    howWeHelp:
      'Controlled, authorized offensive assessments and red-team exercises test detection and response.',
    outcome:
      'Evidence-based insight into how your defences perform under realistic pressure.',
  },
]
