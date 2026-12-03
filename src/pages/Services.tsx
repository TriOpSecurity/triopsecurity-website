import { Mail } from 'lucide-react'
import { services } from '@/data/services'
import { mailto } from '@/data/company'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { CallToAction } from '@/components/home/CallToAction'

export function Services() {
  useDocumentMeta({
    title: 'Services',
    description:
      'TriOpSecurity cybersecurity services: Web Application VAPT, API Security Testing, Network Security Assessment, Red-Team Assessments, Attack Surface Assessment, and Security Consulting.',
  })

  return (
    <>
      <PageHeader
        title="What we test, and how"
        description="Hands-on, authorized security testing and advisory work. We scope every engagement with you and stay inside the boundary you sign off."
      >
        <p className="max-w-[62ch] text-base leading-relaxed text-slate-300">
          <span className="font-semibold text-slate-50">Authorized testing only.</span> We
          never test a system without written permission and an agreed scope.
        </p>
      </PageHeader>

      <section className="container-page py-8 lg:py-12" aria-label="Services">
        <ol>
          {services.map((s, i) => {
            const contactMail = mailto('services', `Service enquiry — ${s.title}`)
            return (
              <li key={s.id} id={s.id} className="scroll-mt-28 border-b border-line last:border-b-0">
                <Reveal className="grid gap-8 py-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw] lg:py-20">
                  <div className="lg:sticky lg:top-28 lg:self-start">
                    <p className="font-mono text-sm text-slate-500">
                      {String(i + 1).padStart(2, '0')}
                    </p>
                    <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-slate-50 lg:text-4xl">
                      {s.title}
                    </h2>
                    <p className="mt-4 max-w-[40ch] text-base leading-relaxed text-slate-400">
                      {s.summary}
                    </p>
                    <div className="mt-8">
                      {contactMail ? (
                        <Button href={contactMail} variant="secondary" size="sm">
                          <Mail className="h-4 w-4" aria-hidden="true" /> Ask about this
                        </Button>
                      ) : (
                        <Button to="/contact" variant="secondary" size="sm">
                          Contact us
                        </Button>
                      )}
                    </div>
                  </div>

                  <div>
                    <p className="max-w-[68ch] text-lg leading-relaxed text-slate-300">
                      {s.description}
                    </p>

                    <div className="mt-10 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-8">
                      <div>
                        <h3 className="text-base font-semibold text-slate-100">What's in scope</h3>
                        <ul className="mt-4 space-y-2.5 text-base leading-relaxed text-slate-400">
                          {s.scopeExamples.map((x) => (
                            <li key={x}>{x}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-slate-100">You receive</h3>
                        <ul className="mt-4 space-y-2.5 text-base leading-relaxed text-slate-400">
                          {s.deliverables.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-slate-100">How it runs</h3>
                        <ol className="mt-4 space-y-2.5 text-base leading-relaxed text-slate-400">
                          {s.approach.map((step, idx) => (
                            <li key={step} className="flex gap-3">
                              <span className="w-4 shrink-0 font-mono text-sm text-accent-soft">
                                {idx + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </section>

      <CallToAction
        title="Not sure which test you need?"
        body="Tell us what you run and what worries you. We'll suggest a scope that fits, and you decide from there."
        secondary={{ to: '/pricing', label: 'How pricing works' }}
      />
    </>
  )
}
