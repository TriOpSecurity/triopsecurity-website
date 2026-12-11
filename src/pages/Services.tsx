import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { mailto } from '@/data/company'
import { areaForAnchor, serviceAreas, type ServiceArea } from '@/data/serviceAreas'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { CallToAction } from '@/components/home/CallToAction'
import { SwipeTabs } from '@/components/ui/SwipeTabs'

function areaFromHash(hash: string): ServiceArea {
  return areaForAnchor(hash.replace('#', '')) ?? serviceAreas[0]
}

export function Services() {
  useDocumentMeta({
    title: 'Services',
    description:
      'TriOpSecurity services and solutions: Web & API testing, network and infrastructure assessment, attack surface assessment, red-team assessments, and security consulting.',
  })

  const { hash } = useLocation()
  const [activeId, setActiveId] = useState(() => areaFromHash(hash).id)
  const tabsRef = useRef<HTMLDivElement>(null)

  // A link to /services#<service-or-solution> opens the tab that holds it.
  useEffect(() => {
    if (hash) setActiveId(areaFromHash(hash).id)
  }, [hash])

  // Switching area from further down the page brings the new area's start into view.
  const changeArea = (id: string) => {
    setActiveId(id)
    const top = tabsRef.current?.getBoundingClientRect().top ?? 0
    if (top < 72) {
      window.scrollTo({ top: window.scrollY + top - 72, behavior: 'smooth' })
    }
  }

  return (
    <>
      <PageHeader
        title="What we test, and how"
        description="Our services and the problems they solve, side by side. We scope every engagement with you and stay inside the boundary you sign off."
      >
        <p className="max-w-[62ch] text-base leading-relaxed text-slate-300">
          <span className="font-semibold text-slate-50">Authorized testing only.</span> We
          never test a system without written permission and an agreed scope.
        </p>
      </PageHeader>

      <div ref={tabsRef}>
        <SwipeTabs
          label="Service areas"
          value={activeId}
          onChange={changeArea}
          // Sticky under the navbar so switching area is always one tap away.
          barClassName="sticky top-[72px] z-30 border-b border-line bg-ink-950/85 backdrop-blur-md"
          items={serviceAreas.map((a) => ({
            id: a.id,
            title: a.label,
            meta: a.items.length,
            content: <AreaPanel area={a} />,
          }))}
        />
      </div>

      <CallToAction
        title="Not sure which test you need?"
        body="Tell us what you run and what worries you. We'll suggest a scope that fits, and you decide from there."
        secondary={{ to: '/pricing', label: 'How pricing works' }}
      />
    </>
  )
}

/** One service area: each of its services with scope, deliverables and approach. */
function AreaPanel({ area }: { area: ServiceArea }) {
  return (
    <section className="container-page pb-8 lg:pb-12">
      <span id={area.id} className="block scroll-mt-40" aria-hidden="true" />
      <ol>
        {area.items.map(({ service: s, solution }, i) => {
          const contactMail = mailto('services', `Service enquiry — ${s.title}`)
          return (
            <li key={s.id} id={s.id} className="scroll-mt-40 border-b border-line last:border-b-0">
              {solution && <span id={solution.id} className="block scroll-mt-40" aria-hidden="true" />}
              <Reveal className="grid gap-8 py-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw] lg:py-20">
                <div className="lg:sticky lg:top-44 lg:self-start">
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

                  {solution && (
                    <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-line pt-10 text-base leading-relaxed sm:grid-cols-2">
                      <div>
                        <dt className="font-semibold text-slate-100">The problem</dt>
                        <dd className="mt-1.5 text-slate-400">{solution.problem}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-100">Why it matters</dt>
                        <dd className="mt-1.5 text-slate-400">{solution.whyItMatters}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-100">How we help</dt>
                        <dd className="mt-1.5 text-slate-400">{solution.howWeHelp}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-100">What you get</dt>
                        <dd className="mt-1.5 text-slate-400">{solution.outcome}</dd>
                      </div>
                    </dl>
                  )}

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
  )
}
