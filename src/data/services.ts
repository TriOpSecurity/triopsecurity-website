/**
 * Service catalogue. Only advertise services the company is prepared to
 * deliver. All offensive testing is performed strictly under authorization
 * and an agreed scope.
 */

export interface Service {
  id: string
  icon: string
  title: string
  summary: string
  description: string
  scopeExamples: string[]
  deliverables: string[]
  approach: string[]
}

export const services: Service[] = [
  {
    id: 'web-app-vapt',
    icon: 'globe',
    title: 'Web Application VAPT',
    summary:
      'Vulnerability assessment and penetration testing for authorized web applications.',
    description:
      'A combined assessment and penetration test of an authorized web application, covering common and application-specific weaknesses with validated, reproducible findings.',
    scopeExamples: [
      'Authenticated and unauthenticated application roles',
      'Injection, access control, and business-logic flaws',
      'Session management and authentication workflows',
    ],
    deliverables: [
      'Technical report with reproduction steps',
      'Risk-rated findings and remediation guidance',
      'Optional remediation review',
    ],
    approach: [
      'Define authorization and scope',
      'Reconnaissance and mapping',
      'Manual testing supported by tooling',
      'Validation, reporting, and debrief',
    ],
  },
  {
    id: 'api-security-testing',
    icon: 'braces',
    title: 'API Security Testing',
    summary:
      'Testing of APIs for authentication, authorization, and input-handling weaknesses.',
    description:
      'Focused testing of authorized REST or GraphQL APIs, examining authentication, authorization boundaries, input validation, and related security risks.',
    scopeExamples: [
      'Authentication and token handling',
      'Object- and function-level authorization',
      'Input validation and error handling',
    ],
    deliverables: [
      'API-specific findings with evidence',
      'Risk ratings and remediation advice',
      'Retest of fixed issues on request',
    ],
    approach: [
      'Confirm scope and documentation',
      'Enumerate endpoints and roles',
      'Test authorization and input handling',
      'Report and review',
    ],
  },
  {
    id: 'network-security-assessment',
    icon: 'server',
    title: 'Network Security Assessment',
    summary: 'Assessment of authorized network infrastructure and exposed services.',
    description:
      'An assessment of authorized network infrastructure, reviewing exposed services, configuration weaknesses, and opportunities to reduce the attack surface.',
    scopeExamples: [
      'External or internal network ranges (as authorized)',
      'Exposed services and configurations',
      'Common infrastructure weaknesses',
    ],
    deliverables: [
      'Inventory of in-scope exposed services',
      'Findings with severity and remediation steps',
      'Prioritised hardening recommendations',
    ],
    approach: [
      'Agree ranges and rules of engagement',
      'Discovery and service identification',
      'Targeted, authorized testing',
      'Reporting and guidance',
    ],
  },
  {
    id: 'red-team-assessments',
    icon: 'crosshair',
    title: 'Red-Team Assessments',
    summary:
      'Controlled, authorized adversary simulations to evaluate security controls.',
    description:
      'A controlled, authorized adversary simulation designed to evaluate how your security controls and detection capabilities perform against realistic attack scenarios, within an agreed scope.',
    scopeExamples: [
      'Objective-based scenarios (as authorized)',
      'Detection and response evaluation',
      'Agreed boundaries and rules of engagement',
    ],
    deliverables: [
      'Narrative of simulated activity',
      'Detection and response observations',
      'Actionable improvement recommendations',
    ],
    approach: [
      'Define objectives, scope, and constraints',
      'Plan authorized scenarios',
      'Execute under agreed rules of engagement',
      'Debrief and purple-team review',
    ],
  },
  {
    id: 'attack-surface-assessment',
    icon: 'radar',
    title: 'Attack Surface Assessment',
    summary: 'Identify and review internet-facing assets and potential exposures.',
    description:
      'A review that helps your organization identify internet-facing assets and understand potential exposure from an external perspective.',
    scopeExamples: [
      'Known and previously unknown external assets',
      'Exposed services and technologies',
      'Potential exposure hotspots',
    ],
    deliverables: [
      'External asset inventory',
      'Exposure observations and priorities',
      'Recommendations to reduce surface area',
    ],
    approach: [
      'Confirm in-scope domains and assets',
      'External discovery and enumeration',
      'Exposure review and prioritisation',
      'Reporting',
    ],
  },
  {
    id: 'security-consulting',
    icon: 'compass',
    title: 'Security Consulting',
    summary:
      'Technical guidance, remediation recommendations, and security planning.',
    description:
      'Advisory support providing technical guidance, vulnerability remediation recommendations, and security improvement planning tailored to your environment and priorities.',
    scopeExamples: [
      'Remediation planning and prioritisation',
      'Security improvement roadmaps',
      'Technical guidance for engineering teams',
    ],
    deliverables: [
      'Prioritised recommendations',
      'Improvement roadmap',
      'Follow-up guidance as agreed',
    ],
    approach: [
      'Understand context and goals',
      'Review current state',
      'Provide prioritised guidance',
      'Support implementation',
    ],
  },
]
