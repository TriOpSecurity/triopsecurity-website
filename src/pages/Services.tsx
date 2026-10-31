import { CheckCircle2, ShieldAlert } from 'lucide-react'
import { services } from '@/data/services'
import { mailto } from '@/data/company'
import { getIcon } from '@/lib/icons'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'

export function Services() {
  useDocumentMeta({
    title: 'Services',
    description:
      'TriOpSecurity cybersecurity services: Web Application VAPT, API Security Testing, Network Security Assessment, Red-Team Assessments, Attack Surface Assessment, and Security Consulting.',
  })

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Cybersecurity services"
        description="Hands-on, authorized security testing and advisory services. We scope each engagement with you and work only within an agreed, authorized boundary."
      />

      {/* Authorization notice */}
      <div className="container-page pt-10">
        <Reveal className="flex items-start gap-3 rounded-xl border border-accent/25 bg-accent/5 px-5 py-4">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-accent-soft" />
          <p className="text-sm leading-relaxed text-slate-300">
            <span className="font-semibold text-slate-100">Authorized testing only.</span>{' '}
            All offensive security testing is conducted strictly with appropriate
            authorization and a clearly agreed scope. We do not test systems without written
            permission.
          </p>
        </Reveal>
      </div>

      <section className="container-page py-14">
        <div className="space-y-6">
          {services.map((s, i) => {
            const Icon = getIcon(s.icon)
            const contactMail = mailto('services', `Service enquiry — ${s.title}`)
            return (
              <Reveal as="div" key={s.id} delay={i * 0.03}>
                <article
                  id={s.id}
                  className="scroll-mt-24 rounded-2xl border border-line bg-ink-800/50 p-6 shadow-card sm:p-8"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-ink-700/70 text-accent-soft">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h2 className="text-xl font-bold">{s.title}</h2>
                      <p className="mt-1 text-sm text-slate-400">{s.summary}</p>
                    </div>
                  </div>

                  <p className="mt-5 text-base leading-relaxed text-slate-300">
                    {s.description}
                  </p>

                  <div className="mt-6 grid gap-6 lg:grid-cols-3">
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                        Scope examples
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-slate-400">
                        {s.scopeExamples.map((x) => (
                          <li key={x} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-soft" />
                            {x}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                        Deliverables
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-slate-300">
                        {s.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                        Engagement approach
                      </h3>
                      <ol className="mt-3 space-y-2 text-sm text-slate-400">
                        {s.approach.map((step, idx) => (
                          <li key={step} className="flex items-start gap-2.5">
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line text-xs font-medium text-accent-soft">
                              {idx + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-line pt-6">
                    {contactMail ? (
                      <Button href={contactMail} size="sm">
                        Enquire about {s.title}
                      </Button>
                    ) : (
                      <Button to="/contact" size="sm">
                        Contact us about this service
                      </Button>
                    )}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>
    </>
  )
}
