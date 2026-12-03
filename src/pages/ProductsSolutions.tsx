import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { internship, products, solutions } from '@/data/products'
import { mailto } from '@/data/company'
import { StatusBadge } from '@/components/ui/Badge'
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

  const InternshipIcon = getIcon(internship.icon)
  const internshipMail = mailto('general', 'VAPT Internship enquiry')

  return (
    <>
      <PageHeader
        eyebrow="Products & Solutions"
        title="Tools and solutions for real-world security"
        description="We build our own offensive security tools and use them alongside manual testing. Every tool is labelled with its real status, and right now all of them are still in development."
      />

      {/* Products */}
      <section className="container-page py-16">
        <SectionHeading
          eyebrow="Product Catalogue"
          title="Our products"
          description="Bounty Hunter, our VAPT platform, and our attack surface tool. None is publicly released yet; ask us if you would like to hear when they are."
        />
        <div className="mt-10 space-y-6">
          {products.map((p, i) => (
            <Reveal as="div" key={p.id} delay={i * 0.04}>
              <ProductDetail product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Training */}
      <section id={internship.id} className="container-page scroll-mt-24 pb-16">
        <Reveal className="rounded-2xl border border-line bg-ink-800/50 p-6 shadow-card sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-ink-700/70 text-accent-soft">
                <InternshipIcon className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-xl font-bold">
                  {internship.name}
                  <span className="ml-2 text-sm font-normal text-slate-500">
                    {internship.duration}
                  </span>
                </h2>
                <p className="mt-1 text-sm text-accent-soft">
                  For {internship.audience.join(' and ').toLowerCase()}
                </p>
              </div>
            </div>
            <StatusBadge status={internship.status} className="shrink-0" />
          </div>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300">
            {internship.summary}
          </p>
          <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-400">
            What it covers
          </h3>
          <ul className="mt-3 grid gap-x-8 gap-y-2.5 md:grid-cols-2">
            {internship.topics.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          {internshipMail && (
            <div className="mt-7">
              <Button href={internshipMail} variant="secondary">
                Ask about the internship
              </Button>
            </div>
          )}
        </Reveal>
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
