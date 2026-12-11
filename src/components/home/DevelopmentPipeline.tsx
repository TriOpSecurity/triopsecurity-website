import { products } from '@/data/products'
import { getIcon } from '@/lib/icons'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { StatusBadge } from '@/components/ui/Badge'
import { MasonryWall, WallCard } from '@/components/ui/MasonryWall'

/** Tools in development as a masonry wall, each with its current status. */
export function DevelopmentPipeline() {
  if (products.length === 0) return null

  return (
    <section className="border-t border-line bg-ink-900/40">
      <div className="container-page py-20 lg:py-28">
        <SectionHeading
          title="Tools we're building"
          description="We build our own offensive security tools and use them in our testing. All three are in active development and not yet released. Each status is updated as the tool matures."
        />
        <Reveal as="div" className="mt-12">
          <MasonryWall collapsedHeight={560}>
            {products.map((p) => {
              const Icon = getIcon(p.icon)
              return (
                <WallCard
                  key={p.id}
                  tags={p.capabilities.slice(0, 3)}
                  icon={<Icon className="h-5 w-5" aria-hidden="true" />}
                  title={p.name}
                  subtitle={p.tagline}
                  aside={<StatusBadge status={p.status} />}
                  className={p.status === 'in-development' ? 'border-dashed border-slate-600/70' : undefined}
                >
                  {p.overview}
                </WallCard>
              )
            })}
          </MasonryWall>
        </Reveal>
      </div>
    </section>
  )
}
