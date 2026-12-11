import bountyHunterLogo from '@/assets/products/bounty-hunter-logo.webp'
import ghostLogo from '@/assets/products/ghost-logo.webp'
import reaperLogo from '@/assets/products/reaper-logo.webp'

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
  /** Product logo image. When set, it leads the product card instead of the icon. */
  logo?: string
  /** Show the logo larger, for thin line-art logos that look small at the default size. */
  logoLarge?: boolean
  /** Card background silk colours, matched to the logo: fabric colour and highlight tint. */
  silk?: { color: string; sheen: string }
  /** Colour for the card's tagline, headings and ticks when the brand green would clash with the logo. */
  accentText?: string
  /** Card title gradient (from, to) and tagline colour, taken from the logo. */
  highlight?: { title: [string, string]; tagline: string }
  tagline: string
  shortDescription: string
  overview: string
  /** The problem the tool exists to solve (shown on the back of its card). */
  problem: string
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
    dot: 'bg-slate-400',
    badge: 'text-slate-300 bg-slate-500/10 border-dashed border-slate-500/50',
  },
  planned: {
    label: 'Planned',
    dot: 'bg-slate-400',
    badge: 'text-slate-300 bg-slate-500/10 border-slate-500/30',
  },
}

export const products: Product[] = [
  {
    id: 'bounty-hunter',
    name: 'Bounty Hunter',
    icon: 'bug',
    logo: bountyHunterLogo,
    // Bronze fabric with gold highlights, like the BH lettering and its ember glow.
    silk: { color: '#b0601c', sheen: '#f2c46b' },
    highlight: { title: ['#ffe29a', '#f0a030'], tagline: '#ffb366' },
    tagline: 'An AI agent that hunts, verifies, and reports security bugs.',
    shortDescription:
      'An autonomous AI agent for authorized bug-bounty and penetration testing work: it runs recon, tests the target, verifies each finding, and drafts the report.',
    overview:
      'Bounty Hunter is an AI agent for bug-bounty hunters and penetration testers. Given an authorized target and a goal in plain English, it runs reconnaissance, tests for vulnerabilities, confirms each finding with a live check before recording it, and writes a report. A scope gate checks every request, so out-of-scope targets are always blocked.',
    problem:
      'Recon and first-pass testing take up most of a hunt, and automated scanners produce long lists of findings nobody has confirmed. Unverified reports waste the hunter\'s time and the triager\'s.',
    status: 'in-testing',
    capabilities: [
      'Automated recon on authorized targets',
      'Vulnerability testing with live verification of each finding',
      'Refuses to record findings the evidence does not support',
      'Scope gate that blocks any out-of-scope request',
      'Draft reports ready for review',
    ],
    intendedUsers: [
      'Bug-bounty hunters working on authorized programs',
      'Penetration testers',
    ],
    limitations: [
      'In testing and not yet publicly released.',
      'Supports, but does not replace, manual testing and human review.',
    ],
    externalUrl: null,
    docsUrl: null,
    allowRequestInfo: true,
  },
  {
    id: 'vapt-tool',
    name: 'Reaper',
    logo: reaperLogo,
    logoLarge: true,
    // Black-and-silver logo: steel-grey fabric with white highlights, silver text accents.
    silk: { color: '#7d828c', sheen: '#ffffff' },
    accentText: '#d4d4d8',
    highlight: { title: ['#ffffff', '#a1a1aa'], tagline: '#d4d4d8' },
    icon: 'crosshair',
    tagline: 'One platform to run and manage VAPT engagements.',
    shortDescription:
      'A platform for running authorized VAPT engagements end to end: scope, testing workflows, findings, and reporting in one place.',
    overview:
      'Reaper brings an assessment together in one place, from agreed scope through testing workflows to findings and reports. It is built security-first, with multi-factor sign-in, role-based access, a full audit trail, and an emergency kill switch for running activity.',
    problem:
      'VAPT engagements are often run across spreadsheets, chat threads and document templates, so scope, evidence and findings drift apart and the final report takes days to pull together.',
    status: 'in-development',
    capabilities: [
      'Engagement and scope management',
      'Assisted testing workflows for authorized targets',
      'Findings tracking and reporting',
      'Multi-factor sign-in, role-based access, and audit logging',
      'Emergency kill switch to stop running activity',
    ],
    intendedUsers: ['VAPT teams and consultancies', 'In-house security teams'],
    limitations: ['In active development and not yet publicly released.'],
    externalUrl: null,
    docsUrl: null,
    allowRequestInfo: true,
  },
  {
    id: 'asm',
    name: 'GHOST',
    icon: 'radar',
    logo: ghostLogo,
    // Deep green fabric with the logo's toxic-lime highlights.
    silk: { color: '#4f8f16', sheen: '#c8ff3d' },
    highlight: { title: ['#ecffa8', '#8fd630'], tagline: '#c8ff3d' },
    tagline: 'Attack surface discovery and exposure monitoring.',
    shortDescription:
      'Finds your internet-facing assets and shows what is exposed, so you can see your organization the way an attacker would.',
    overview:
      'GHOST focuses on external attack surface visibility: discovering internet-facing assets, identifying exposed services and technologies, and helping teams decide what to review first.',
    problem:
      'Most organizations have no complete, current list of what they expose to the internet. Forgotten subdomains, old test servers and unknown services are often where an attack starts.',
    status: 'in-development',
    capabilities: [
      'External asset discovery and inventory',
      'Exposed service and technology identification',
      'Exposure prioritisation to guide manual review',
      'Exportable findings for assessment workflows',
    ],
    intendedUsers: [
      'Companies that want to know what they expose online',
      'VAPT engineers scoping external assessments',
    ],
    limitations: [
      'In active development and not yet publicly released.',
      'Automated discovery complements, but does not replace, manual assessment.',
    ],
    externalUrl: null,
    docsUrl: null,
    allowRequestInfo: true,
  },
]

/** Training programs. Same status vocabulary as products. */
export interface Program {
  id: string
  icon: string
  name: string
  duration: string
  status: ProductStatus
  summary: string
  audience: string[]
  topics: string[]
}

export const internship: Program = {
  id: 'vapt-internship',
  icon: 'graduation-cap',
  name: 'VAPT Internship',
  duration: '3 months',
  status: 'in-development',
  summary:
    'A structured, hands-on training module for interns who want to work in offensive security. It moves from networking fundamentals to web and API testing, and ends with planning a real engagement.',
  audience: ['Students', 'Working professionals moving into security'],
  topics: [
    'Networking fundamentals, host discovery, and service enumeration',
    'How web apps work: authentication, sessions, and access control',
    'Web vulnerabilities: injection, XSS, CSRF, SSRF, file upload, business logic',
    'API security: authentication, authorization (BOLA), rate limiting',
    'Risk rating with CVSS and writing clear findings',
    'Planning an authorized engagement',
  ],
}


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
