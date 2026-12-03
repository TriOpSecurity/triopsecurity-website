import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '@/data/services'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'

/**
 * Services as full-width ruled rows: what it is, what we look at, and a link.
 * Rows run gutter to gutter so the page keeps its width past the hero.
 */
export function ServicesPreview() {
  return (
    <section className="container-page py-20 lg:py-28" aria-labelledby="services-title">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          title={<span id="services-title">What we test</span>}
          description="Hands-on, authorized security testing. Each engagement is scoped with you first and tested manually, with tooling in support."
        />
        <Button to="/services" variant="secondary" className="shrink-0">
          All service details <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>

      <Reveal as="div" className="mt-12 border-t border-slate-700/70">
        <ul>
          {services.map((s) => (
            <li key={s.id}>
              <Link
                to={`/services#${s.id}`}
                className="group grid gap-x-[3vw] gap-y-3 border-b border-line py-7 transition-colors hover:bg-white/[0.02] md:grid-cols-[minmax(0,4fr)_minmax(0,6fr)_auto] md:items-baseline lg:py-8"
              >
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-slate-50 transition-colors group-hover:text-accent-soft lg:text-2xl">
                  {s.title}
                </h3>
                <div className="max-w-[68ch]">
                  <p className="text-base leading-relaxed text-slate-300">{s.summary}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {s.scopeExamples.slice(0, 2).join(' · ')}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors group-hover:text-accent-soft">
                  Details
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
