import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { Hero } from '@/components/home/Hero'
import { CompanyGlimpse } from '@/components/home/CompanyGlimpse'
import { WhyUs } from '@/components/home/WhyUs'
import { SampleFinding } from '@/components/home/SampleFinding'
import { EngagementProcess } from '@/components/sections/EngagementProcess'
import { FaqSection } from '@/components/sections/FaqSection'
import { generalFaq } from '@/data/faq'

export function Home() {
  useDocumentMeta({
    title: 'Offensive Security Tools & VAPT Services',
    description:
      'TriOpSecurity develops offensive security tools and delivers VAPT services that help organizations identify vulnerabilities, assess attack surfaces, and strengthen their security posture.',
  })

  return (
    <>
      <Hero />
      <CompanyGlimpse />
      <SampleFinding />
      <EngagementProcess />
      <WhyUs />
      <FaqSection items={generalFaq} description="What teams usually ask before their first test with us." />
    </>
  )
}
