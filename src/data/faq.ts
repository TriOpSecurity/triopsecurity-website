/**
 * FAQ content. Every answer restates something the site already commits to
 * (pricing table, service deliverables, product status). Don't add promises here
 * that the rest of the site doesn't make, such as fixed timelines or guarantees.
 */

export interface FaqItem {
  q: string
  a: string
}

/** Engagement steps, shared by Home and Services. */
export const engagementSteps: { title: string; text: string }[] = [
  {
    title: 'Scope and authorization',
    text: 'We agree what is in scope, what is not, and the testing window. Nothing starts until we have written authorization.',
  },
  {
    title: 'Recon and mapping',
    text: 'We map the agreed targets: pages, endpoints, roles, hosts and services, so testing covers what actually exists.',
  },
  {
    title: 'Manual testing',
    text: 'Testers work through the target by hand, supported by tooling, looking for the issues scanners miss: access control, logic and chained bugs.',
  },
  {
    title: 'Validation and report',
    text: 'Each finding is reproduced before it is reported, with evidence, reproduction steps, a risk rating and remediation guidance.',
  },
  {
    title: 'Fix and retest',
    text: 'Once your team has fixed the issues, we can retest them on request to confirm the fixes hold.',
  },
]

export const generalFaq: FaqItem[] = [
  {
    q: 'Do you test without permission?',
    a: 'No. Every engagement needs written authorization and an agreed scope before any testing starts. Anything outside that scope is left alone.',
  },
  {
    q: 'Is this just an automated scan?',
    a: 'No. Testing is done by hand and supported by tools. Automated output is only a starting point, and nothing goes in the report until a tester has reproduced it.',
  },
  {
    q: 'What do we get at the end?',
    a: 'A report with every finding, its evidence and reproduction steps, a risk rating, and guidance on how to fix it. Network tests also list the exposed services we found.',
  },
  {
    q: 'How much does a test cost?',
    a: 'Web application testing starts from ₹39,999, API testing from ₹49,999 and network testing from ₹44,999, plus GST. The final quote depends on scope. The Pricing page has the full breakdown.',
  },
  {
    q: 'How long does a test take?',
    a: 'It depends on the size of the scope. We give you a timeline together with the quote, before anything is agreed.',
  },
  {
    q: 'Do you retest after we fix things?',
    a: 'Yes, on request. We retest the fixed issues and confirm whether each one is resolved.',
  },
]

export const productFaq: FaqItem[] = [
  {
    q: 'Can I buy these tools today?',
    a: 'Not yet. Bounty Hunter is in testing, and Reaper and GHOST are in development. Pricing will be published when each tool launches.',
  },
  {
    q: 'Who are the tools for?',
    a: 'Security teams, VAPT engineers and bug-bounty hunters working on systems they are authorized to test. They are not built for use against targets without permission.',
  },
  {
    q: 'Do you use them in your own testing?',
    a: 'Yes. We build them to speed up our own engagements, and they run alongside manual testing, not in place of it.',
  },
  {
    q: 'How do I hear when a tool launches?',
    a: 'Flip a tool card and use "Request info", or use "Tell me at launch" on the Pricing page. We will email you when it is available.',
  },
]
