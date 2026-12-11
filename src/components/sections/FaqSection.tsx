import { Plus } from 'lucide-react'
import type { FaqItem } from '@/data/faq'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'

/**
 * Questions and answers as native <details> rows: keyboard and screen-reader
 * friendly with no script, and every answer stays in the page for search.
 */
export function FaqSection({
  items,
  title = 'Common questions',
  description,
}: {
  items: FaqItem[]
  title?: string
  description?: string
}) {
  return (
    <section className="border-t border-line" aria-labelledby="faq-title">
      <div className="container-page grid gap-12 py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw] lg:py-28">
        <SectionHeading title={<span id="faq-title">{title}</span>} description={description} />
        <Reveal as="div" className="divide-y divide-line border-y border-line">
          {items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg font-medium text-slate-100 transition-colors hover:text-accent-soft [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  className="h-5 w-5 shrink-0 text-accent-soft transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-[65ch] pb-6 text-base leading-relaxed text-slate-400">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
