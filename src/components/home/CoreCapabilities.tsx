import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { capabilities } from '@/data/capabilities'
import { getIcon } from '@/lib/icons'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'

export function CoreCapabilities() {
  return (
    <section className="container-page py-20">
      <SectionHeading
        eyebrow="Core Capabilities"
        title="Where we focus"
        description="A spread of offensive security capabilities — some available today, others actively in development. Each links to the relevant solution or service."
      />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((cap, i) => {
          const Icon = getIcon(cap.icon)
          return (
            <Reveal as="div" key={cap.id} delay={i * 0.05}>
              <Link
                to={cap.to}
                className="group block h-full rounded-xl border border-line bg-ink-800/50 p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-glow"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-ink-700/70 text-accent-soft transition-colors group-hover:border-accent/50">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {cap.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-soft">
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
