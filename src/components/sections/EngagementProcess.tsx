import { engagementSteps } from '@/data/faq'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'

/** The five steps of an engagement, in order. Used on Home and Services. */
export function EngagementProcess({ bordered = true }: { bordered?: boolean }) {
  return (
    <section className={bordered ? 'border-t border-line' : undefined} aria-labelledby="process-title">
      <div className="container-page py-20 lg:py-28">
        <SectionHeading
          title={<span id="process-title">How an engagement runs</span>}
          description="The same five steps for every test, from the first scoping call to the retest."
        />
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {engagementSteps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.06} className="border-t-2 border-line pt-6 first:border-accent">
              <p className="font-mono text-sm text-accent-soft">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-3 text-lg font-semibold text-slate-50">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-400">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
