import { Mail } from 'lucide-react'
import { internship, products } from '@/data/products'
import { mailto } from '@/data/company'
import { StatusBadge } from '@/components/ui/Badge'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { ProductDetail } from '@/components/products/ProductDetail'
import { CallToAction } from '@/components/home/CallToAction'

export function ProductsSolutions() {
  useDocumentMeta({
    title: 'Products',
    description:
      'TriOpSecurity products in development: Bounty Hunter, the TriOp VAPT Platform, TriOp ASM, and a 3-month VAPT internship.',
  })

  const internshipMail = mailto('general', 'VAPT Internship enquiry')

  return (
    <>
      <PageHeader
        title="The tools we're building"
        description="We build our own offensive-security tools and use them alongside manual testing. Each one is labelled with its real status. Right now, all of them are still in development."
      />

      {/* Products */}
      <section className="container-page pt-8 lg:pt-12" aria-label="Products">
        {products.map((p, i) => (
          <Reveal key={p.id} className="border-b border-line">
            <ProductDetail product={p} index={i} />
          </Reveal>
        ))}
      </section>

      {/* Training */}
      <section id={internship.id} className="container-page scroll-mt-28">
        <Reveal className="grid gap-8 py-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw] lg:py-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center gap-4">
              <p className="font-mono text-sm text-slate-500">Training</p>
              <StatusBadge status={internship.status} />
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-slate-50 lg:text-4xl">
              {internship.name}
            </h2>
            <p className="mt-3 text-base text-accent-soft">
              {internship.duration}, for {internship.audience.join(' and ').toLowerCase()}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/careers" variant="secondary" size="sm">
                Program details
              </Button>
              {internshipMail && (
                <Button href={internshipMail} variant="ghost" size="sm">
                  <Mail className="h-4 w-4" aria-hidden="true" /> Ask about it
                </Button>
              )}
            </div>
          </div>
          <div>
            <p className="max-w-[68ch] text-lg leading-relaxed text-slate-300">
              {internship.summary}
            </p>
            <div className="mt-10 border-t border-line pt-10">
              <h3 className="text-base font-semibold text-slate-100">What it covers</h3>
              <ul className="mt-4 grid gap-x-8 gap-y-2.5 text-base leading-relaxed text-slate-400 md:grid-cols-2">
                {internship.topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      <CallToAction
        title="Want to hear when they're ready?"
        body="Tell us which tool interests you and what you'd use it for. We'll let you know when it's available, and we can test your systems by hand in the meantime."
        secondary={{ to: '/services', label: 'See our services' }}
      />
    </>
  )
}
