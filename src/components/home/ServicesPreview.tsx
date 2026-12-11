import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '@/data/services'
import { getIcon } from '@/lib/icons'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { MasonryWall, WallCard } from '@/components/ui/MasonryWall'

/** Services as a masonry wall: what each test covers, with a link to its details. */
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

      <Reveal as="div" className="mt-12">
        <MasonryWall collapsedHeight={520}>
          {services.map((s) => {
            const Icon = getIcon(s.icon)
            return (
              <WallCard
                key={s.id}
                tags={s.scopeExamples}
                icon={<Icon className="h-5 w-5" aria-hidden="true" />}
                title={s.title}
                subtitle={s.summary}
                aside={
                  <Link
                    to={`/services#${s.id}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-slate-400 transition-colors hover:text-accent-soft"
                    aria-label={`${s.title} details`}
                  >
                    Details <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                }
              >
                {s.description}
              </WallCard>
            )
          })}
        </MasonryWall>
      </Reveal>
    </section>
  )
}
