import { products } from '@/data/products'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'
import { ProductDetail } from '@/components/products/ProductDetail'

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

      {/* Products */}
      <section className="container-page pt-8 lg:pt-12" aria-label="Products">
        {products.map((p, i) => (
          <Reveal key={p.id} className="border-b border-line">
            <ProductDetail product={p} index={i} />
          </Reveal>
        ))}
      </section>
    </>
  )
}
