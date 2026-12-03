import { products } from '@/data/products'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { ProductCard } from '@/components/products/ProductCard'

export function DevelopmentPipeline() {
  if (products.length === 0) return null

  return (
    <section className="border-t border-line bg-ink-900/40">
      <div className="container-page py-20">
        <SectionHeading
          eyebrow="Our Tools"
          title="Tools we're building"
          description="We build our own offensive security tools and use them in our testing. All three are in active development and not yet released. Each status is updated as the tool matures."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal as="div" key={p.id} delay={i * 0.05} className="h-full">
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
