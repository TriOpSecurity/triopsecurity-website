import { products } from '@/data/products'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'
import { ProductFlipCard } from '@/components/products/ProductFlipCard'

export function ProductsSolutions() {
  useDocumentMeta({
    title: 'Products',
    description:
      'TriOpSecurity products in development: Bounty Hunter, the TriOp VAPT Platform and TriOp ASM.',
  })

  return (
    <>
      <PageHeader
        title="The tools we're building"
        description="We build our own offensive-security tools and use them alongside manual testing. Each one is labelled with its real status. Right now, all of them are still in development."
      />

      {/* Products as flip cards: front says what it is, back says what it solves. */}
      <section className="container-page pb-24 pt-8 lg:pb-32 lg:pt-12" aria-label="Products">
        <div className="grid justify-items-center gap-x-8 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="flex w-full justify-center">
              <ProductFlipCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
