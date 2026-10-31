import { ArrowRight } from 'lucide-react'
import { products, solutions } from '@/data/products'
import { getIcon } from '@/lib/icons'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { ProductDetail } from '@/components/products/ProductDetail'

export function ProductsSolutions() {
  useDocumentMeta({
    title: 'Products & Solutions',
    description:
      'Explore TriOpSecurity products and security solutions — from attack surface management to web, API, and offensive security assessments.',
  })

  return (
    <>
      <PageHeader
        eyebrow="Products & Solutions"
        title="Tools and solutions for real-world security"
        description="We build offensive security tooling and apply it to practical solutions. Every product is labelled with an honest development status — we clearly separate what's available today from what's still in development."
      />

      {/* Products */}
      <section className="container-page py-16">
        <SectionHeading
          eyebrow="Product Catalogue"
          title="Our products"
          description="Each product shows its current status: Available, In Testing, In Development, or Planned."
        />
        <div className="mt-10 space-y-6">
          {products.map((p, i) => (
            <Reveal as="div" key={p.id} delay={i * 0.04}>
              <ProductDetail product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Solutions */}
      <section className="border-t border-line bg-ink-900/40">
        <div className="container-page py-16">
          <SectionHeading
            eyebrow="Solutions"
            title="How we help"
            description="For each area we outline the problem, why it matters, how our tools and services help, and the intended outcome. We don't guarantee that any solution finds every vulnerability or prevents every attack."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {solutions.map((s, i) => {
              const Icon = getIcon(s.icon)
              return (
                <Reveal
                  as="div"
                  key={s.id}
                  delay={i * 0.04}
                  className="scroll-mt-24"
                >
                  <div
                    id={s.id}
                    className="h-full scroll-mt-24 rounded-xl border border-line bg-ink-800/50 p-6 shadow-card"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent-soft">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="text-lg font-semibold">{s.title}</h3>
                    </div>
                    <dl className="mt-4 space-y-3 text-sm">
                      <div>
                        <dt className="font-semibold text-slate-200">The problem</dt>
                        <dd className="mt-0.5 text-slate-400">{s.problem}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-200">Why it matters</dt>
                        <dd className="mt-0.5 text-slate-400">{s.whyItMatters}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-200">How we help</dt>
                        <dd className="mt-0.5 text-slate-400">{s.howWeHelp}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-200">Intended outcome</dt>
                        <dd className="mt-0.5 text-slate-400">{s.outcome}</dd>
                      </div>
                    </dl>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-line bg-ink-800/50 px-6 py-10 text-center">
            <h3 className="text-xl font-semibold">Not sure which solution fits?</h3>
            <p className="max-w-xl text-sm text-slate-400">
              Explore our services or get in touch to discuss your requirements and scope.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button to="/services">
                View services <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/contact" variant="secondary">
                Contact us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
