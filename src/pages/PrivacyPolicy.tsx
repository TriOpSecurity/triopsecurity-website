import { company, mailto } from '@/data/company'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { LegalPage, LegalSection } from '@/components/layout/LegalPage'

export function PrivacyPolicy() {
  useDocumentMeta({ title: 'Privacy Policy', description: `Privacy Policy for ${company.name}.` })
  const email = mailto('general', 'Privacy enquiry')

  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated="October 2025"
      intro={`How ${company.name} approaches privacy for visitors to this website.`}
    >
      <LegalSection heading="Overview">
        <p>
          This website is a static, informational website for {company.name}. It does not
          include a contact form, user accounts, or a backend service, and it does not
          collect personal information directly through forms.
        </p>
      </LegalSection>
      <LegalSection heading="Information we do not collect">
        <p>
          We do not operate a server-side application for this website and do not ask you to
          submit personal data through it. Any contact you initiate happens through your own
          email client when you choose to email us.
        </p>
      </LegalSection>
      <LegalSection heading="Hosting and logs">
        <p>
          This website is served as static files by our hosting provider. Hosting providers
          may collect standard technical information (such as IP addresses and request logs)
          for security and operational purposes. Please refer to the hosting provider's own
          policies for details.
        </p>
      </LegalSection>
      <LegalSection heading="Email communications">
        <p>
          If you email us, we will receive the information you include in your message and
          use it only to respond to and manage your enquiry.
        </p>
      </LegalSection>
      <LegalSection heading="External links">
        <p>
          This website may link to external websites or tools. We are not responsible for
          the privacy practices of third-party sites.
        </p>
      </LegalSection>
      <LegalSection heading="Changes">
        <p>
          We may update this Privacy Policy from time to time. Material changes will be
          reflected by updating the date above.
        </p>
      </LegalSection>
      <LegalSection heading="Contact">
        <p>
          {email ? (
            <>
              Questions about this policy can be sent to{' '}
              <a href={email} className="text-accent-soft hover:text-accent">
                {company.email}
              </a>
              .
            </>
          ) : (
            <>Contact details for privacy enquiries will be published once confirmed.</>
          )}
        </p>
      </LegalSection>
    </LegalPage>
  )
}
