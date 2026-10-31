import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { Hero } from '@/components/home/Hero'
import { CompanyIntro } from '@/components/home/CompanyIntro'
import { CoreCapabilities } from '@/components/home/CoreCapabilities'
import { FeaturedProduct } from '@/components/home/FeaturedProduct'
import { DevelopmentPipeline } from '@/components/home/DevelopmentPipeline'
import { WhyUs } from '@/components/home/WhyUs'
import { ServicesPreview } from '@/components/home/ServicesPreview'
import { CallToAction } from '@/components/home/CallToAction'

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
      <CoreCapabilities />
      <FeaturedProduct />
      <DevelopmentPipeline />
      <WhyUs />
      <ServicesPreview />
      <CallToAction />
    </>
  )
}
