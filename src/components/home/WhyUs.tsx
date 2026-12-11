import { principles } from '@/data/capabilities'
import { getIcon } from '@/lib/icons'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { MasonryWall, WallCard } from '@/components/ui/MasonryWall'

/** Principles as a masonry wall: commitments, not feature tiles. */
export function WhyUs() {
  return (
    <section className="container-page py-20 lg:py-28" aria-labelledby="principles-title">
      <SectionHeading
        title={<span id="principles-title">How we work</span>}
        description="Commitments that shape how we run every engagement, not performance claims."
      />
      <Reveal as="div" className="mt-12">
        <MasonryWall collapsedHeight={560}>
          {principles.map((p) => {
            const Icon = getIcon(p.icon)
            return (
              <WallCard
                key={p.title}
                icon={<Icon className="h-5 w-5" aria-hidden="true" />}
                title={p.title}
              >
                <p className="text-base text-slate-200 lg:text-lg">{p.description}</p>
              </WallCard>
            )
          })}
        </MasonryWall>
      </Reveal>
    </section>
  )
}
