import { Bell, Check, Mail, Minus } from 'lucide-react'
import { comparison, plans, type Cell } from '@/data/pricing'
import { products } from '@/data/products'
import { getIcon } from '@/lib/icons'
import { StatusBadge } from '@/components/ui/Badge'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { mailto } from '@/data/company'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'

// The featured plan's column: tinted, with accent side borders, so it reads as one tall card.
const featuredCol = 'border-x border-accent/40 bg-accent/[0.06]'
// Below lg the table scrolls sideways; the row labels stay pinned on the left.
const stickyLabel = 'max-lg:sticky max-lg:left-0 max-lg:z-10 max-lg:bg-ink-950'

function CellValue({ value }: { value: Cell }) {
  if (value === true) {
    return (
      <>
        <Check className="mx-auto h-5 w-5 text-accent" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </>
    )
  }
  if (value === false) {
    return (
      <>
        <Minus className="mx-auto h-4 w-4 text-slate-600" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </>
    )
  }
  return <span className="text-sm leading-snug text-slate-300">{value}</span>
}

export function Pricing() {
  useDocumentMeta({
    title: 'Pricing',
    description:
      'Compare what each TriOpSecurity engagement covers: web application VAPT, API security testing, network assessment, enterprise programs, red team and consulting. Priced on scope.',
  })

  return (
    <>
      <PageHeader
        title="Pricing"
        description="Services have starting prices, and the final quote depends on your scope. Our tools aren't released yet, so their pricing comes at launch. There's no checkout here, and no countdowns or made-up discounts."
      >
        <nav aria-label="Pricing sections" className="flex flex-wrap gap-3">
          <Button to="/pricing#service-pricing" variant="secondary" size="sm">
            Service pricing
          </Button>
          <Button to="/pricing#product-pricing" variant="secondary" size="sm">
            Product pricing
          </Button>
        </nav>
      </PageHeader>

      <section
        id="service-pricing"
        className="container-page scroll-mt-24 pb-20 pt-8 lg:pb-28 lg:pt-12"
        aria-labelledby="service-pricing-title"
      >
        <SectionHeading
          title={<span id="service-pricing-title">Service pricing</span>}
          description="Starting prices for each engagement, before GST. Compare what each one covers, then ask for a quote on your scope."
        />
        <Reveal className="mt-10">
          {/* relative: anchors the sr-only labels inside the scroller so they don't widen the page. */}
          <div className="relative overflow-x-auto pt-6">
            <table className="w-full min-w-[1000px] table-fixed border-separate border-spacing-0 text-left">
              <caption className="sr-only">
                What each engagement covers. Prices are quoted on scope.
              </caption>
              <thead>
                <tr>
                  <th scope="col" className={cn('w-[170px] pb-6 pr-4 align-bottom lg:w-[24%] lg:pr-6', stickyLabel)}>
                    <span className="text-sm font-normal text-slate-500">
                      Every engagement is authorized in writing and scoped with you first.
                    </span>
                  </th>
                  {plans.map((p) => {
                    const ctaMail = mailto('general', p.ctaSubject)
                    return (
                      <th
                        key={p.id}
                        scope="col"
                        className={cn(
                          'relative px-4 pb-6 pt-7 align-top font-normal',
                          p.featured && cn(featuredCol, 'rounded-t-2xl border-t'),
                        )}
                      >
                        {p.badge && (
                          <span className="absolute -top-3 left-4 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-ink-950">
                            {p.badge}
                          </span>
                        )}
                        <span className="block text-lg font-semibold leading-tight tracking-[-0.01em] text-slate-50">
                          {p.name}
                        </span>
                        <span className="mt-2 block min-h-[2.75rem] text-sm leading-snug text-slate-400">
                          {p.description}
                        </span>
                        <span className="mt-4 block text-xl font-bold tracking-[-0.02em] text-slate-50">
                          {p.price ?? 'Quoted on scope'}
                          {p.price && (
                            <span className="ml-1.5 text-xs font-normal text-slate-500">+ GST</span>
                          )}
                        </span>
                        <span className="mt-1 block min-h-[2.5rem] text-xs leading-snug text-slate-500">
                          {p.priceNote}
                        </span>
                        {ctaMail ? (
                          <Button
                            href={ctaMail}
                            variant={p.featured ? 'primary' : 'secondary'}
                            size="sm"
                            className="mt-4 w-full"
                          >
                            <Mail className="h-4 w-4" aria-hidden="true" /> Ask for a quote
                          </Button>
                        ) : (
                          <Button
                            to="/about"
                            variant={p.featured ? 'primary' : 'secondary'}
                            size="sm"
                            className="mt-4 w-full"
                          >
                            Contact us
                          </Button>
                        )}
                      </th>
                    )
                  })}
                </tr>
              </thead>

              {comparison.map((group) => (
                <tbody key={group.title}>
                  <tr>
                    <th
                      scope="colgroup"
                      className={cn(
                        'border-b border-line pb-3 pt-8 text-xs font-medium uppercase tracking-[0.16em] text-accent-soft',
                        stickyLabel,
                      )}
                    >
                      {group.title}
                    </th>
                    {plans.map((p) => (
                      <td
                        key={p.id}
                        aria-hidden="true"
                        className={cn('border-b border-line', p.featured && featuredCol)}
                      />
                    ))}
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.label} className="group/row">
                      <th
                        scope="row"
                        className={cn(
                          'border-b border-line py-3.5 pr-6 text-[15px] font-normal leading-snug text-slate-300 transition-colors group-hover/row:text-slate-50',
                          stickyLabel,
                        )}
                      >
                        {row.label}
                      </th>
                      {row.values.map((v, i) => (
                        <td
                          key={plans[i].id}
                          className={cn(
                            'border-b border-line px-4 py-3.5 text-center transition-colors group-hover/row:bg-white/[0.02]',
                            plans[i].featured && featuredCol,
                          )}
                        >
                          <CellValue value={v} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}

              <tfoot>
                <tr>
                  <td className={stickyLabel} />
                  {plans.map((p) => (
                    <td
                      key={p.id}
                      className={cn(
                        'px-4 pb-6 pt-5 text-center text-xs text-slate-500',
                        p.featured && cn(featuredCol, 'rounded-b-2xl border-b'),
                      )}
                    >
                      {p.price ?? 'Quoted on scope'}
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
        </Reveal>

        <p className="mt-10 max-w-[72ch] text-sm leading-relaxed text-slate-500">
          Prices are in Indian rupees and exclude GST. "From" prices are starting points: the
          final quote depends on scope and is confirmed in writing before any work starts.
          "If scoped" means we can include it when it's part of the objectives you agree with
          us. No payment, subscription or billing goes through this website.
        </p>
      </section>

      <section
        id="product-pricing"
        className="scroll-mt-24 border-t border-line"
        aria-labelledby="product-pricing-title"
      >
        <div className="container-page py-20 lg:py-28">
          <SectionHeading
            title={<span id="product-pricing-title">Product pricing</span>}
            description="Our tools are in testing or development and not on sale yet. Pricing will be published at launch. Ask to be told when a tool is ready."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {products.map((p, i) => {
              const Icon = getIcon(p.icon)
              const notifyMail = mailto('products', `Notify me at launch — ${p.name}`)
              return (
                <Reveal
                  key={p.id}
                  delay={i * 0.06}
                  className="flex flex-col rounded-2xl border border-dashed border-slate-600/70 bg-ink-800/60 p-6 shadow-card lg:p-7"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-ink-700/70 text-accent-soft">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <StatusBadge status={p.status} />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.01em] text-slate-50">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.tagline}</p>
                  <p className="mt-6 text-xl font-bold tracking-[-0.02em] text-slate-50">
                    Pricing at launch
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Not available to buy yet</p>
                  <div className="mt-6 flex-1" />
                  {notifyMail && (
                    <Button href={notifyMail} variant="secondary" size="sm" className="w-full">
                      <Bell className="h-4 w-4" aria-hidden="true" /> Tell me at launch
                    </Button>
                  )}
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
