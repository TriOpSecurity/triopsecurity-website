import { products } from '@/data/products'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'
import { ProductFlipCard } from '@/components/products/ProductFlipCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FaqSection } from '@/components/sections/FaqSection'
import { productFaq } from '@/data/faq'

/** Rules every tool is built to. Each one is backed by a capability listed on the cards. */
const buildRules = [
  {
    title: 'Authorized targets only',
    text: 'Scope gates are part of the tools, not an afterthought. Bounty Hunter blocks any request that falls outside the agreed scope.',
  },
  {
    title: 'Evidence before findings',
    text: 'A finding is only recorded when the evidence supports it, and a person reviews it before it reaches a report.',
  },
  {
    title: 'Safety controls built in',
    text: 'Reaper is designed with multi-factor sign-in, role-based access, a full audit trail and an emergency kill switch.',
  },
  {
    title: 'Labelled honestly',
    text: 'Each tool shows its real status. Nothing is called available until it is, and pricing comes at launch.',
  },
]

export function ProductsSolutions() {
  useDocumentMeta({
    title: 'Products',
    description:
      'TriOpSecurity products: Bounty Hunter (in testing), Reaper and GHOST (in development).',
  })

  return (
    <>
      <PageHeader
        title="The tools we're building"
        description="We build our own offensive-security tools and use them alongside manual testing. Each one is labelled with its real status. Right now, Bounty Hunter is in testing and the other two are in development."
      />

      {/* Products as flip cards: front says what it is, back says what it solves. */}
      <section className="container-page pb-24 pt-8 lg:pb-32 lg:pt-12" aria-label="Products">
        <div className="grid justify-items-center gap-x-8 gap-y-16 lg:grid-cols-2 2xl:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="flex w-full justify-center">
              <ProductFlipCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="build-rules-title">
        <div className="container-page py-20 lg:py-28">
          <SectionHeading
            title={<span id="build-rules-title">How we build our tools</span>}
            description="Offensive tools need guardrails. These are the rules each of ours is built to."
          />
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {buildRules.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 0.06} className="border-t-2 border-line pt-6 first:border-accent">
                <p className="font-mono text-sm text-accent-soft">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 text-lg font-semibold text-slate-50">{r.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-400">{r.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection items={productFaq} description="About availability, access and launch." />
    </>
  )
}
