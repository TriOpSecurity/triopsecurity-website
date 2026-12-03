import { Mail } from 'lucide-react'
import { pricingSections } from '@/data/pricing'
import { mailto } from '@/data/company'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { CallToAction } from '@/components/home/CallToAction'

export function Pricing() {
  useDocumentMeta({
    title: 'Pricing',
    description:
      'TriOpSecurity pricing for security assessment packages, enterprise solutions, and custom engagements. Contact us for pricing tailored to your scope.',
  })

  return (
    <>
      <PageHeader
        title="Priced around your scope"
        description="Security work varies a lot, so we quote once we understand what you need tested. There's no checkout here, and no countdowns or made-up discounts."
      />

      {pricingSections.map((section, si) => (
        <section
          key={section.id}
          id={section.id}
          className={si > 0 ? 'scroll-mt-28 border-t border-line' : 'scroll-mt-28'}
        >
          <div className="container-page grid gap-10 py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw] lg:py-24">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono text-sm text-slate-500">{String(si + 1).padStart(2, '0')}</p>
              <div className="mt-3">
                <SectionHeading title={section.title} description={section.description} />
              </div>
            </div>

            <ul>
              {section.tiers.map((tier, i) => {
                const ctaMail = mailto('general', tier.ctaSubject)
                return (
                  <Reveal
                    as="li"
                    key={tier.id}
                    delay={i * 0.04}
                    className="grid gap-6 border-t border-line py-9 first:border-t-0 first:pt-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-8 lg:first:pt-2"
                  >
                    <div>
                      <h3 className="text-2xl font-semibold tracking-[-0.02em] text-slate-50">
                        {tier.name}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-slate-400">
                        {tier.description}
                      </p>
                      <p className="mt-4 text-sm text-slate-500">For {tier.intendedFor.charAt(0).toLowerCase() + tier.intendedFor.slice(1)}</p>
                      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                        <p className="text-lg font-semibold text-slate-100">
                          {tier.price ?? 'Quoted on scope'}
                        </p>
                        {ctaMail ? (
                          <Button href={ctaMail} variant="secondary" size="sm">
                            <Mail className="h-4 w-4" aria-hidden="true" /> Ask for a quote
                          </Button>
                        ) : (
                          <Button to="/contact" variant="secondary" size="sm">
                            Contact us
                          </Button>
                        )}
                      </div>
                      {tier.priceNote && (
                        <p className="mt-2 text-sm text-slate-500">{tier.priceNote}</p>
                      )}
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-slate-100">Includes</h4>
                      <ul className="mt-3 space-y-2 text-base leading-relaxed text-slate-400">
                        {tier.features.map((f) => (
                          <li key={f} className="flex gap-3">
                            <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-accent-soft" aria-hidden="true" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      {tier.limitations && tier.limitations.length > 0 && (
                        <ul className="mt-4 space-y-1.5 text-sm text-slate-500">
                          {tier.limitations.map((l) => (
                            <li key={l}>{l}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Reveal>
                )
              })}
            </ul>
          </div>
        </section>
      ))}

      <section className="border-t border-line">
        <p className="container-page py-8 text-sm text-slate-500">
          Prices are confirmed directly, based on scope and requirements. No payment,
          subscription or billing goes through this website.
        </p>
      </section>

      <CallToAction
        title="Get a quote for your scope"
        body="Tell us what you want tested and roughly how big it is. We'll come back with a scope, a plan and a price."
        subject="Pricing enquiry"
        secondary={{ to: '/services', label: 'See our services' }}
      />
    </>
  )
}
