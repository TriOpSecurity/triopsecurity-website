import { principles } from '@/data/capabilities'
import { getIcon } from '@/lib/icons'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'

export function WhyUs() {
  return (
    <section className="relative border-y border-line bg-ink-900/40">
      <div className="container-page py-20">
        <SectionHeading
          eyebrow="Why TriOpSecurity"
          title="Principles that guide our work"
          description="We present these as commitments that shape how we build tools and run engagements — not as performance claims."
        />
        <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => {
            const Icon = getIcon(p.icon)
            return (
              <Reveal key={p.title} delay={i * 0.05} className="flex gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-soft">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {p.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
