import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { Hero } from '@/components/home/Hero'
import { CompanyIntro } from '@/components/home/CompanyIntro'
import { DevelopmentPipeline } from '@/components/home/DevelopmentPipeline'
import { WhyUs } from '@/components/home/WhyUs'
import { ServicesPreview } from '@/components/home/ServicesPreview'
import { CallToAction } from '@/components/home/CallToAction'
import { SampleFinding } from '@/components/home/SampleFinding'

export function Home() {
  useDocumentMeta({
    title: 'Offensive Security Tools & VAPT Services',
    description:
      'TriOpSecurity develops offensive security tools and delivers VAPT services that help organizations identify vulnerabilities, assess attack surfaces, and strengthen their security posture.',
  })

  return (
    <>
      <Hero />
      <CompanyIntro />
      <ServicesPreview />
      <SampleFinding />
      <DevelopmentPipeline />
      <WhyUs />
      <CallToAction />
    </>
  )
}
