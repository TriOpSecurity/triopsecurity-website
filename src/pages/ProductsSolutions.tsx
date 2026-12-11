import { products } from '@/data/products'
import hellhoundLogo from '@/assets/partners/hellhound-logo.webp'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'
import { ProductFlipCard } from '@/components/products/ProductFlipCard'
import { Button } from '@/components/ui/Button'
import { ExternalLink, Users } from 'lucide-react'
import { FaqSection } from '@/components/sections/FaqSection'
import { productFaq } from '@/data/faq'

/** Strategic partner whose open project arsenal we point visitors to. */
const PARTNER_PROJECTS_URL = 'https://hellhound.triopsecurity.com/projects.html'

export function ProductsSolutions() {
  useDocumentMeta({
    title: 'Products',
    description:
      'TriOpSecurity products: Bounty Hunter (in testing), Reaper and GHOST (in development).',
  })

  return (
    <>
      <PageHeader title="The tools we're building" />

      {/* Products as flip cards: front says what it is, back says what it solves. */}
      <section className="container-page pb-24 pt-8 lg:pb-32 lg:pt-12" aria-label="Products">
        <div className="grid justify-items-center gap-x-8 gap-y-16 lg:grid-cols-2 2xl:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="flex w-full justify-center">
              <ProductFlipCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Community: more projects from our strategic partner, Project Hellhound. */}
      <section className="border-t border-line" aria-labelledby="community-title">
        <div className="container-page py-20 lg:py-28">
          <Reveal className="surface grid items-center gap-10 rounded-2xl p-8 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:p-14">
            <div>
              <p className="eyebrow">
                <Users className="h-4 w-4" aria-hidden="true" />
                Community
              </p>
              <h2 id="community-title" className="mt-4 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
                Looking for more projects?
              </h2>
              <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-slate-400">
                Visit our strategic partner, Project Hellhound: an offensive-security research
                organisation and community of researchers. Its open arsenal covers crawlers,
                fuzzers, OSINT engines and practice labs.
              </p>
              <div className="mt-8">
                <Button href={PARTNER_PROJECTS_URL} size="lg">
                  Explore Project Hellhound <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
            <a
              href={PARTNER_PROJECTS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="order-first mx-auto block w-40 transition-transform duration-300 hover:scale-[1.03] sm:w-52 lg:order-none lg:w-[min(100%,300px)]"
              aria-label="Project Hellhound projects (opens in a new tab)"
            >
              <img
                src={hellhoundLogo}
                alt="Project Hellhound logo"
                className="h-auto w-full select-none [filter:drop-shadow(0_14px_30px_rgba(0,0,0,0.55))]"
                draggable={false}
                loading="lazy"
                decoding="async"
              />
            </a>
          </Reveal>
        </div>
      </section>

      <FaqSection items={productFaq} description="About availability, access and launch." />
    </>
  )
}
