import { company } from '@/data/company'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { LegalPage, LegalSection } from '@/components/layout/LegalPage'

export function AcceptableUsePolicy() {
  useDocumentMeta({
    title: 'Acceptable Use Policy',
    description: `Acceptable Use Policy governing use of ${company.name}'s security products and services.`,
  })

  return (
    <LegalPage
      title="Acceptable Use Policy"
      lastUpdated="October 2025"
      intro={`How ${company.name}'s offensive security products and services may be used.`}
    >
      <LegalSection heading="Authorized use only">
        <p>
          {company.name} develops offensive security tools and provides security testing
          services. These products and services must only be used for authorized security
          testing — that is, testing of systems you own or for which you have explicit,
          documented permission from the system owner.
        </p>
      </LegalSection>
      <LegalSection heading="Prohibited activities">
        <p>You must not use our products or services to:</p>
        <ul className="ml-5 list-disc space-y-1.5">
          <li>Access, test, or attack systems without proper authorization.</li>
          <li>Violate any applicable law, regulation, or third-party rights.</li>
          <li>Cause harm, disruption, or damage to systems, data, or people.</li>
          <li>Exfiltrate, expose, or misuse data obtained during testing.</li>
          <li>Circumvent the agreed scope of an engagement.</li>
        </ul>
      </LegalSection>
      <LegalSection heading="Scope and authorization">
        <p>
          All engagements are conducted within a clearly defined, mutually agreed scope and
          with appropriate written authorization. It is the responsibility of each party to
          ensure the necessary permissions are in place before any testing begins.
        </p>
      </LegalSection>
      <LegalSection heading="Responsible disclosure">
        <p>
          Findings identified during authorized engagements are handled responsibly and
          shared with the relevant stakeholders through agreed channels.
        </p>
      </LegalSection>
      <LegalSection heading="Enforcement">
        <p>
          Misuse of {company.name}'s products or services in violation of this policy may
          result in suspension or termination of access and, where appropriate, referral to
          relevant authorities.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
