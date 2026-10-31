import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '@/data/services'
import { getIcon } from '@/lib/icons'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'

export function ServicesPreview() {
  return (
    <section className="container-page py-20">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Services"
          title="Cybersecurity services"
          description="Hands-on, authorized security testing and advisory services delivered by our team."
        />
        <Button to="/services" variant="secondary" className="shrink-0">
          View all services <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = getIcon(s.icon)
          return (
            <Reveal as="div" key={s.id} delay={i * 0.05}>
              <Link
                to={`/services#${s.id}`}
                className="group flex h-full items-start gap-4 rounded-xl border border-line bg-ink-800/50 p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-soft">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold group-hover:text-white">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {s.summary}
                  </p>
                </div>
              </Link>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
