/**
 * Central company configuration.
 *
 * Fill in the values marked as placeholders when the company confirms them.
 * Any field left as `null` / empty is intentionally hidden from the published
 * site so that no fabricated details are shown. Update values here and they
 * propagate across every page.
 */

export interface SocialLink {
  label: string
  href: string
}

export const company = {
  name: 'TriOpSecurity',
  shortName: 'TriOp',
  tagline: 'Discover Risks. Validate Exposure. Strengthen Security.',
  description:
    'TriOpSecurity develops offensive security tools and delivers cybersecurity solutions that help organizations identify vulnerabilities, assess attack surfaces, and improve their security posture.',

  /**
   * Primary contact email. Supplied by the company.
   * Leave as null to hide every email-based call to action.
   */
  email: 'contact@triopsecurity.com' as string | null,

  /** Optional role-specific inboxes. Set to null to fall back to `email`. */
  inboxes: {
    general: 'contact@triopsecurity.com',
    products: null as string | null,
    services: null as string | null,
    partnerships: null as string | null,
  },

  /**
   * Public link of the internship application form (Google Forms).
   * While null, the Careers page falls back to an email application.
   */
  internshipApplyUrl: null as string | null,

  /** Optional — leave null until publicly confirmed. */
  phone: null as string | null,
  location: null as string | null,

  /** Production domain, used for canonical URLs & SEO. Update when confirmed. */
  productionDomain: 'REPLACE_WITH_PRODUCTION_DOMAIN',

  /** Social profiles. Only links with a non-empty href are rendered. */
  socials: [
    // { label: 'LinkedIn', href: 'https://www.linkedin.com/company/...' },
    // { label: 'GitHub', href: 'https://github.com/...' },
    // { label: 'X', href: 'https://x.com/...' },
  ] as SocialLink[],

  /** Year the company was founded. Set to null to hide. Do not invent. */
  foundedYear: null as number | null,
}

/** Resolve a role inbox, falling back to the primary email, else null. */
export function inboxFor(role: keyof typeof company.inboxes): string | null {
  return company.inboxes[role] ?? company.email
}

/** Build a mailto: link with an optional subject. Returns null if no email. */
export function mailto(role: keyof typeof company.inboxes = 'general', subject?: string): string | null {
  const addr = inboxFor(role)
  if (!addr) return null
  const q = subject ? `?subject=${encodeURIComponent(subject)}` : ''
  return `mailto:${addr}${q}`
}
