import { Mail } from 'lucide-react'
import { internship, products, solutions } from '@/data/products'
import { mailto } from '@/data/company'
import { StatusBadge } from '@/components/ui/Badge'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { ProductDetail } from '@/components/products/ProductDetail'
import { CallToAction } from '@/components/home/CallToAction'

export function ProductsSolutions() {
  useDocumentMeta({
    title: 'Products & Solutions',
    description:
      'Explore TriOpSecurity products and security solutions — from attack surface management to web, API, and offensive security assessments.',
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
            {internshipMail && (
              <div className="mt-8">
                <Button href={internshipMail} variant="secondary" size="sm">
                  <Mail className="h-4 w-4" aria-hidden="true" /> Ask about the internship
                </Button>
              </div>
            )}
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

      {/* Solutions */}
      <section className="border-t border-line bg-ink-900/40">
        <div className="container-page py-20 lg:py-28">
          <SectionHeading
            title="How we help"
            description="For each area: the problem, why it matters, how our tools and services help, and what you should end up with. No test finds every vulnerability, and we won't claim otherwise."
          />
          <div className="mt-14">
            {solutions.map((s) => (
              <Reveal
                key={s.id}
                className="grid scroll-mt-28 gap-6 border-t border-line py-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw]"
              >
                <h3 id={s.id} className="scroll-mt-28 text-2xl font-semibold tracking-[-0.02em] text-slate-50">
                  {s.title}
                </h3>
                <dl className="grid gap-x-8 gap-y-6 text-base leading-relaxed sm:grid-cols-2">
                  <div>
                    <dt className="font-semibold text-slate-200">The problem</dt>
                    <dd className="mt-1.5 text-slate-400">{s.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-200">Why it matters</dt>
                    <dd className="mt-1.5 text-slate-400">{s.whyItMatters}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-200">How we help</dt>
                    <dd className="mt-1.5 text-slate-400">{s.howWeHelp}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-200">What you get</dt>
                    <dd className="mt-1.5 text-slate-400">{s.outcome}</dd>
                  </div>
                </dl>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CallToAction
        title="Not sure which fits?"
        body="Tell us what you're trying to protect. We'll point you to the right test, or tell you honestly if our tools aren't ready for it yet."
        secondary={{ to: '/services', label: 'See our services' }}
      />
    </>
  )
}
