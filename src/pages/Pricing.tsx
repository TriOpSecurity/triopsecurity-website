import { CheckCircle2 } from 'lucide-react'
import { pricingSections } from '@/data/pricing'
import { mailto } from '@/data/company'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'

export function Pricing() {
  useDocumentMeta({
    title: 'Pricing',
    description:
      'TriOpSecurity pricing for products, security assessment packages, enterprise solutions, and custom engagements. Contact us for pricing tailored to your scope.',
  })

  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Pricing built around your scope"
        description="Security work varies widely in scope, so we share pricing directly once we understand your requirements. This page is informational — there's no checkout, and we never use countdowns or fabricated discounts."
      />

      <div className="container-page space-y-16 py-16">
        {pricingSections.map((section, si) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <SectionHeading
              eyebrow={`0${si + 1}`}
              title={section.title}
              description={section.description}
            />
            <div
              className={cn(
                'mt-8 grid gap-5',
                section.tiers.length === 1
                  ? 'max-w-xl'
                  : section.tiers.length === 2
                    ? 'sm:grid-cols-2'
                    : 'md:grid-cols-2 lg:grid-cols-3',
              )}
            >
              {section.tiers.map((tier, i) => {
                const ctaMail = mailto('general', tier.ctaSubject)
                return (
                  <Reveal
                    as="div"
                    key={tier.id}
                    delay={i * 0.05}
                    className="h-full"
                  >
                    <div
                      className={cn(
                        'flex h-full flex-col rounded-2xl border p-6 shadow-card',
                        tier.featured
                          ? 'border-accent/40 bg-gradient-to-b from-accent/5 to-ink-800/60'
                          : 'border-line bg-ink-800/50',
                      )}
                    >
                      {tier.featured && (
                        <span className="mb-3 inline-flex w-fit rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent-soft">
                          Most popular
                        </span>
                      )}
                      <h3 className="text-lg font-semibold">{tier.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {tier.description}
                      </p>

                      <div className="mt-5">
                        <p className="text-2xl font-bold text-slate-50">
                          {tier.price ?? 'Contact for Pricing'}
                        </p>
                        {tier.priceNote && (
                          <p className="mt-1 text-xs text-slate-500">{tier.priceNote}</p>
                        )}
                      </div>

                      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-500">
                        For: {tier.intendedFor}
                      </p>

                      <ul className="mt-4 flex-1 space-y-2.5">
                        {tier.features.map((f) => (
                          <li
                            key={f}
                            className="flex items-start gap-2.5 text-sm text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft" />
                            {f}
                          </li>
                        ))}
                      </ul>

                      {tier.limitations && tier.limitations.length > 0 && (
                        <ul className="mt-3 space-y-1.5 border-t border-line pt-3 text-xs text-slate-500">
                          {tier.limitations.map((l) => (
                            <li key={l}>{l}</li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-6">
                        {ctaMail ? (
                          <Button
                            href={ctaMail}
                            variant={tier.featured ? 'primary' : 'secondary'}
                            className="w-full"
                          >
                            Contact for Pricing
                          </Button>
                        ) : (
                          <Button
                            to="/contact"
                            variant={tier.featured ? 'primary' : 'secondary'}
                            className="w-full"
                          >
                            Contact us
                          </Button>
                        )}
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </section>
        ))}

        <p className="rounded-xl border border-line bg-ink-800/40 px-5 py-4 text-sm text-slate-400">
          Prices are confirmed directly based on scope and requirements. No payment,
          subscription, or billing is processed through this website.
        </p>
      </div>
    </>
  )
}
