import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { mailto } from '@/data/company'
import { areaForAnchor, serviceAreas, type ServiceArea } from '@/data/serviceAreas'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { CallToAction } from '@/components/home/CallToAction'
import { cn } from '@/lib/cn'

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
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  // A link to /services#<service-or-solution> opens the tab that holds it.
  useEffect(() => {
    if (hash) setActiveId(areaFromHash(hash).id)
  }, [hash])

  const active = serviceAreas.find((a) => a.id === activeId) ?? serviceAreas[0]

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = serviceAreas.length - 1
    const next =
      e.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
      : e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null
    if (next === null) return
    e.preventDefault()
    setActiveId(serviceAreas[next].id)
    tabRefs.current[next]?.focus()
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

      {/* Tabs: sticky under the navbar so switching area is always one tap away */}
      <div className="sticky top-[72px] z-30 border-b border-line bg-ink-950/85 backdrop-blur-md">
        <div className="container-page">
          <div
            role="tablist"
            aria-label="Service areas"
            className="-mb-px flex gap-1 overflow-x-auto [scrollbar-width:none] sm:gap-2"
          >
            {serviceAreas.map((a, i) => {
              const selected = a.id === active.id
              return (
                <button
                  key={a.id}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${a.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${a.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(a.id)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  className={cn(
                    'shrink-0 whitespace-nowrap border-b-2 px-3 py-4 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-4',
                    selected
                      ? 'border-accent text-slate-50'
                      : 'border-transparent text-slate-400 hover:text-slate-200',
                  )}
                >
                  {a.label}
                  <span className="ml-2 font-mono text-xs text-slate-500">{a.items.length}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <section
        key={active.id}
        id={`panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${active.id}`}
        className="container-page pb-8 lg:pb-12"
      >
        <span id={active.id} className="block scroll-mt-40" aria-hidden="true" />
        <ol>
          {active.items.map(({ service: s, solution }, i) => {
            const contactMail = mailto('services', `Service enquiry — ${s.title}`)
            return (
              <li
                key={s.id}
                id={s.id}
                className="scroll-mt-40 border-b border-line last:border-b-0"
              >
                {solution && (
                  <span id={solution.id} className="block scroll-mt-40" aria-hidden="true" />
                )}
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

      <CallToAction
        title="Not sure which test you need?"
        body="Tell us what you run and what worries you. We'll suggest a scope that fits, and you decide from there."
        secondary={{ to: '/pricing', label: 'How pricing works' }}
      />
    </>
  )
}
