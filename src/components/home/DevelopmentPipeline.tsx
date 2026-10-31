import { products } from '@/data/products'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { ProductCard } from '@/components/products/ProductCard'

export function DevelopmentPipeline() {
  // Show the tools beyond the flagship — those in testing, development, or planned.
  const pipeline = products.filter((p) => !p.featured)

  if (pipeline.length === 0) return null

  return (
    <section className="border-t border-line bg-ink-900/40">
      <div className="container-page py-20">
        <SectionHeading
          eyebrow="Development Pipeline"
          title="What we're building next"
          description="Tools currently in testing, development, or planning. Statuses are updated as each tool matures — we don't present unfinished tools as production-ready."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pipeline.map((p, i) => (
            <Reveal as="div" key={p.id} delay={i * 0.05} className="h-full">
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
