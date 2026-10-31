/**
 * Pricing configuration.
 *
 * No prices are invented. Where a price has not been confirmed, use
 * `price: null` and it renders as "Contact for Pricing". Set an explicit
 * string (e.g. "From $X") only once the company confirms it.
 */

export interface PricingTier {
  id: string
  name: string
  description: string
  /** null => "Contact for Pricing". Never invent amounts. */
  price: string | null
  priceNote?: string
  intendedFor: string
  features: string[]
  limitations?: string[]
  featured?: boolean
  /** CTA email subject line. */
  ctaSubject: string
}

export interface PricingSection {
  id: string
  title: string
  description: string
  tiers: PricingTier[]
}

export const pricingSections: PricingSection[] = [
  {
    id: 'product-pricing',
    title: 'Product Pricing',
    description:
      'Access to TriOpSecurity tools. Pricing is shared directly, based on scope and usage.',
    tiers: [
      {
        id: 'product-starter',
        name: 'Starter',
        description: 'For teams beginning to establish attack-surface visibility.',
        price: null,
        intendedFor: 'Small teams and early adopters',
        features: [
          'Access to the available Version 1 tool',
          'Core attack-surface discovery',
          'Exportable findings',
        ],
        ctaSubject: 'Product pricing enquiry — Starter',
      },
      {
        id: 'product-pro',
        name: 'Professional',
        description: 'For security teams operating continuous exposure review.',
        price: null,
        intendedFor: 'Security and VAPT teams',
        features: [
          'Everything in Starter',
          'Expanded discovery scope',
          'Priority product support',
        ],
        featured: true,
        ctaSubject: 'Product pricing enquiry — Professional',
      },
    ],
  },
  {
    id: 'assessment-packages',
    title: 'Security Assessment Packages',
    description:
      'Scoped VAPT engagements. Final pricing depends on scope, complexity, and timelines.',
    tiers: [
      {
        id: 'assessment-web',
        name: 'Web Application VAPT',
        description: 'Assessment and penetration testing for an authorized web application.',
        price: null,
        intendedFor: 'Teams with web applications to assess',
        features: [
          'Scoped web application testing',
          'Technical report with remediation guidance',
          'Fix-verification retest on request',
        ],
        ctaSubject: 'Assessment enquiry — Web Application VAPT',
      },
      {
        id: 'assessment-api',
        name: 'API Security Testing',
        description: 'Focused testing of authorized REST or GraphQL APIs.',
        price: null,
        intendedFor: 'Teams exposing APIs',
        features: [
          'Authentication & authorization testing',
          'Input-handling analysis',
          'Evidence-based findings',
        ],
        ctaSubject: 'Assessment enquiry — API Security Testing',
      },
      {
        id: 'assessment-network',
        name: 'Network Assessment',
        description: 'Assessment of authorized network infrastructure and exposed services.',
        price: null,
        intendedFor: 'Teams with network infrastructure to review',
        features: [
          'Exposed-service review',
          'Configuration-weakness analysis',
          'Prioritised hardening recommendations',
        ],
        ctaSubject: 'Assessment enquiry — Network Assessment',
      },
    ],
  },
  {
    id: 'enterprise-solutions',
    title: 'Enterprise Solutions',
    description:
      'Programs combining tools and services for larger or ongoing security needs.',
    tiers: [
      {
        id: 'enterprise-program',
        name: 'Enterprise Program',
        description:
          'A combined program of tooling and recurring assessments tailored to your environment.',
        price: null,
        priceNote: 'Scoped to your requirements',
        intendedFor: 'Organizations with ongoing security programs',
        features: [
          'Tooling access across teams',
          'Recurring assessments on an agreed cadence',
          'Dedicated engagement coordination',
        ],
        featured: true,
        ctaSubject: 'Enterprise solutions enquiry',
      },
    ],
  },
  {
    id: 'custom-engagements',
    title: 'Custom Engagements',
    description:
      'Bespoke red-team exercises, consulting, and specialised assessments.',
    tiers: [
      {
        id: 'custom-engagement',
        name: 'Custom Engagement',
        description:
          'Red-team assessments, consulting, and specialised work scoped to your objectives.',
        price: null,
        priceNote: 'Based on objectives and scope',
        intendedFor: 'Teams with specific or advanced requirements',
        features: [
          'Objective-based red-team scenarios',
          'Security consulting and planning',
          'Scope defined collaboratively',
        ],
        ctaSubject: 'Custom engagement enquiry',
      },
    ],
  },
]
