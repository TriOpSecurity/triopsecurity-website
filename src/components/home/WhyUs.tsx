import { principles } from '@/data/capabilities'
import { Reveal } from '@/components/ui/Reveal'

/** Principles as a plain two-column list: commitments, not feature tiles. */
export function WhyUs() {
  return (
    <section className="container-page py-20 lg:py-28" aria-labelledby="principles-title">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw]">
        <div className="max-w-md">
          <h2
            id="principles-title"
            className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-5xl"
          >
            How we work
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-400 lg:text-lg">
            Commitments that shape how we run every engagement, not performance claims.
          </p>
        </div>

        <Reveal as="div">
          <dl className="grid gap-x-[3vw] sm:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="border-t border-line py-6">
                <dt className="text-lg font-semibold tracking-[-0.01em] text-slate-50">
                  {p.title}
                </dt>
                <dd className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-slate-400">
                  {p.description}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
