import { company } from '@/data/company'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { LegalPage, LegalSection } from '@/components/layout/LegalPage'

export function TermsOfUse() {
  useDocumentMeta({ title: 'Terms of Use', description: `Terms of Use for the ${company.name} website.` })

  return (
    <LegalPage
      title="Terms of Use"
      lastUpdated="December 2026"
      intro={`The terms that apply to your use of the ${company.name} website.`}
    >
      <LegalSection heading="Acceptance of terms">
        <p>
          By accessing or using this website, you agree to these Terms of Use. If you do not
          agree, please do not use the website.
        </p>
      </LegalSection>
      <LegalSection heading="Informational purpose">
        <p>
          This website provides general information about {company.name}, its products, and
          its services. Content is provided for informational purposes and may change
          without notice. It does not constitute a binding offer or professional advice.
        </p>
      </LegalSection>
      <LegalSection heading="Products and services">
        <p>
          Product availability and development status described on this website may change.
          Features described as planned or in development are not guaranteed and may differ
          from any final offering. Engagements are governed by separate agreements.
        </p>
      </LegalSection>
      <LegalSection heading="Intellectual property">
        <p>
          The content, branding, and design of this website are the property of{' '}
          {company.name} unless otherwise stated, and may not be copied or reused without
          permission.
        </p>
      </LegalSection>
      <LegalSection heading="Acceptable use">
        <p>
          You agree not to misuse this website, including attempting to disrupt it or access
          it in unauthorized ways. Use of {company.name}'s security products and services is
          additionally governed by our Acceptable Use Policy.
        </p>
      </LegalSection>
      <LegalSection heading="No warranty">
        <p>
          This website is provided "as is" without warranties of any kind. We do not warrant
          that it will be uninterrupted or error-free, and we do not claim that any system
          or website is completely secure.
        </p>
      </LegalSection>
      <LegalSection heading="Limitation of liability">
        <p>
          To the extent permitted by law, {company.name} is not liable for any damages
          arising from the use of, or inability to use, this website.
        </p>
      </LegalSection>
      <LegalSection heading="Governing law and jurisdiction">
        <p>
          These Terms of Use are governed by the laws of India. Any dispute arising from your
          use of this website is subject to the exclusive jurisdiction of the competent
          courts at the place of {company.name}'s registered office in India.
        </p>
      </LegalSection>
      <LegalSection heading="Changes">
        <p>
          We may update these Terms of Use from time to time. Continued use of the website
          constitutes acceptance of the updated terms.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
