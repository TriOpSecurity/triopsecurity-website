/**
 * Pricing comparison.
 *
 * Service prices are starting points in INR, before GST, approved by the
 * company on 2026-12-11. `price: null` renders as "Quoted on scope".
 * Products have no prices until launch.
 *
 * Coverage rows only claim what the service descriptions in services.ts
 * already say. Update both together.
 */

export interface PricingPlan {
  id: string
  name: string
  /** One line under the name. */
  description: string
  /** null => "Quoted on scope". Never invent amounts. */
  price: string | null
  priceNote: string
  /** The highlighted column. */
  featured?: boolean
  /** Small label above the featured column. */
  badge?: string
  /** Email subject for the plan's quote button. */
  ctaSubject: string
}

/** true = included, false = not included, string = included with a note. */
export type Cell = boolean | string

export interface ComparisonRow {
  label: string
  /** One value per plan, in the same order as `plans`. */
  values: Cell[]
}

export interface ComparisonGroup {
  title: string
  rows: ComparisonRow[]
}

export const plans: PricingPlan[] = [
  {
    id: 'web',
    name: 'Web Application VAPT',
    description: 'One authorized web application, tested by hand.',
    price: 'From ₹39,999',
    priceNote: 'Final price depends on roles, pages and features in scope',
    ctaSubject: 'Assessment enquiry — Web Application VAPT',
  },
  {
    id: 'api',
    name: 'API Security Testing',
    description: 'Authorized REST or GraphQL APIs.',
    price: 'From ₹49,999',
    priceNote: 'Final price depends on endpoints and roles in scope',
    ctaSubject: 'Assessment enquiry — API Security Testing',
  },
  {
    id: 'network',
    name: 'Network Assessment',
    description: 'External or internal ranges you authorize.',
    price: 'From ₹44,999',
    priceNote: 'Final price depends on ranges and hosts in scope',
    ctaSubject: 'Assessment enquiry — Network Assessment',
  },
  {
    id: 'enterprise',
    name: 'Enterprise Program',
    description: 'Web, API and network testing on an agreed cadence.',
    price: null,
    priceNote: 'Custom quote, scoped to your environment',
    featured: true,
    badge: 'Broadest coverage',
    ctaSubject: 'Enterprise solutions enquiry',
  },
  {
    id: 'custom',
    name: 'Red Team & Consulting',
    description: 'Adversary simulation, consulting and specialised work.',
    price: 'From ₹19,999',
    priceNote: 'Consulting from ₹19,999 per day. Red team from ₹3,49,999.',
    ctaSubject: 'Custom engagement enquiry',
  },
]

const ALL = [true, true, true, true, true]

export const comparison: ComparisonGroup[] = [
  {
    title: 'What gets tested',
    rows: [
      { label: 'Web application testing', values: [true, false, false, true, 'If scoped'] },
      { label: 'REST and GraphQL API testing', values: [false, true, false, true, 'If scoped'] },
      {
        label: 'Authentication and session handling',
        values: [true, true, false, true, 'If scoped'],
      },
      {
        label: 'Access control and authorization',
        values: [true, 'Object and function level', false, true, 'If scoped'],
      },
      { label: 'Injection and input handling', values: [true, true, false, true, 'If scoped'] },
      { label: 'Business-logic flaws', values: [true, false, false, true, 'If scoped'] },
      {
        label: 'Exposed services and configurations',
        values: [false, false, true, true, 'If scoped'],
      },
      {
        label: 'External or internal network ranges',
        values: [false, false, 'As authorized', 'As authorized', 'If scoped'],
      },
      { label: 'Objective-based adversary simulation', values: [false, false, false, false, true] },
      { label: 'Detection and response evaluation', values: [false, false, false, false, true] },
    ],
  },
  {
    title: 'How it runs',
    rows: [
      { label: 'Written authorization and agreed scope', values: ALL },
      { label: 'Manual testing, supported by tooling', values: ALL },
      {
        label: 'Engagement model',
        values: ['One-off', 'One-off', 'One-off', 'Recurring cadence', 'Per engagement'],
      },
      { label: 'Dedicated engagement coordination', values: [false, false, false, true, false] },
      {
        label: 'Access to our tools across teams',
        values: [false, false, false, 'When released', false],
      },
    ],
  },
  {
    title: 'What you receive',
    rows: [
      {
        label: 'Findings with evidence and reproduction steps',
        values: [true, true, true, true, 'Narrative of activity'],
      },
      { label: 'Risk ratings and remediation guidance', values: ALL },
      {
        label: 'Inventory of exposed services',
        values: [false, false, true, true, false],
      },
      { label: 'Fix-verification retest', values: ['On request', 'On request', false, 'On request', false] },
      { label: 'Security improvement roadmap', values: [false, false, false, false, true] },
    ],
  },
]
