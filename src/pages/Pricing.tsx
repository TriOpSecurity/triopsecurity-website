import { lazy, Suspense, type CSSProperties, type ReactNode } from 'react'
import { Bell, Check, Mail } from 'lucide-react'
import { comparison, plans, type PricingPlan } from '@/data/pricing'
import { products, type Product } from '@/data/products'
import { StatusBadge } from '@/components/ui/Badge'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { mailto } from '@/data/company'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'

// Canvas pixel effect, loaded as its own chunk; the card content renders without it.
const PixelCard = lazy(() => import('@/components/ui/reactbits/PixelCard'))

// Service cards use the brand greens; each tool card uses its own logo colours.
const SERVICE_PIXELS = ['#d9f99d', '#9be23c', '#3f9d16']
const FEATURED_PIXELS = ['#ecffa8', '#9be23c', '#63d019']

/**
 * A PixelCard sized to its grid cell, with the content laid out top to bottom.
 * The card itself is decoration: it never takes keyboard focus (the buttons inside do).
 */
function PixelTile({
  colors,
  glowColor,
  edge,
  delay = 0,
  children,
}: {
  colors: string[]
  glowColor: string
  edge?: string
  delay?: number
  children: ReactNode
}) {
  const style = {
    width: '100%',
    height: '100%',
    // The component centres its children; stretch the content to fill the card instead.
    placeItems: 'stretch',
    userSelect: 'text',
    ...(edge ? { '--pixel-card-edge': edge, '--pixel-card-edge-active': edge } : {}),
  } as CSSProperties
  const body = <div className="flex h-full w-full flex-col p-6 lg:p-7">{children}</div>
  return (
    <Suspense
      fallback={
        <div className="h-full rounded-2xl border border-line bg-ink-900" style={edge ? { borderColor: edge } : undefined}>
          {body}
        </div>
      }
    >
      <PixelCard
        colors={colors}
        glowColor={glowColor}
        gap={6}
        pixelSize={2}
        speed={30}
        opacity={0.55}
        fade={0.75}
        spotlight={0.5}
        glow={0.45}
        radius={16}
        introDelay={delay}
        noFocus
        style={style}
      >
        {body}
      </PixelCard>
    </Suspense>
  )
}

/**
 * What a plan covers, read from the comparison table so the card and table never disagree:
 * fully included test areas first, then deliverables only some plans get.
 */
function coverageFor(planIndex: number, limit = 4): string[] {
  // Included outright, or included with a note; "If scoped" items are optional, so left off the card.
  const included = (rows: (typeof comparison)[number]['rows']) =>
    rows.flatMap((row) => {
      const v = row.values[planIndex]
      if (v === true) return [row.label]
      if (typeof v === 'string' && !v.toLowerCase().startsWith('if scoped')) return [`${row.label} (${v.toLowerCase()})`]
      return []
    })
  const distinctive = (rows: (typeof comparison)[number]['rows']) =>
    rows.filter((row) => row.values[planIndex] === true && row.values.some((v) => v === false)).map((row) => row.label)
  const tested = included(comparison[0].rows)
  const extras = comparison.slice(1).flatMap((group) => distinctive(group.rows))
  return [...tested, ...extras].slice(0, limit)
}

function ServiceCard({ plan, index }: { plan: PricingPlan; index: number }) {
  const ctaMail = mailto('general', plan.ctaSubject)
  return (
    <PixelTile
      colors={plan.featured ? FEATURED_PIXELS : SERVICE_PIXELS}
      glowColor={plan.featured ? '#63d019' : '#3f9d16'}
      edge={plan.featured ? 'rgba(99, 208, 25, 0.55)' : undefined}
      delay={index * 120}
    >
      <div className="flex min-h-[1.75rem] items-start justify-between gap-3">
        <h3 className="text-xl font-semibold leading-tight tracking-[-0.01em] text-slate-50">{plan.name}</h3>
        {plan.badge && (
          <span className="shrink-0 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-ink-950">
            {plan.badge}
          </span>
        )}
      </div>
      <p className="mt-2 text-sm leading-snug text-slate-400">{plan.description}</p>

      <p className="mt-6 text-3xl font-bold tracking-[-0.03em] text-slate-50">
        {plan.price ?? 'Quoted on scope'}
        {plan.price && <span className="ml-2 text-sm font-normal text-slate-500">+ GST</span>}
      </p>
      <p className="mt-1.5 text-xs leading-snug text-slate-500">{plan.priceNote}</p>

      <ul className="mt-6 space-y-2 border-t border-line pt-5 text-sm leading-snug text-slate-300">
        {coverageFor(index).map((item) => (
          <li key={item} className="flex gap-2.5">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        {ctaMail ? (
          <Button href={ctaMail} variant={plan.featured ? 'primary' : 'secondary'} size="sm" className="w-full">
            <Mail className="h-4 w-4" aria-hidden="true" /> Ask for a quote
          </Button>
        ) : (
          <Button to="/about" variant={plan.featured ? 'primary' : 'secondary'} size="sm" className="w-full">
            Contact us
          </Button>
        )}
      </div>
    </PixelTile>
  )
}

function ProductPriceCard({ product: p, index }: { product: Product; index: number }) {
  const notifyMail = mailto('products', `Notify me at launch — ${p.name}`)
  // Pixels in the logo's colours: light highlight, tagline colour, then the silk colour.
  const colors = p.highlight && p.silk ? [p.highlight.title[0], p.highlight.tagline, p.silk.color] : SERVICE_PIXELS
  const glow = p.silk?.color ?? '#3f9d16'
  return (
    <PixelTile colors={colors} glowColor={glow} delay={index * 120}>
      <div className="flex items-start justify-between gap-3">
        {p.logo ? (
          <img
            src={p.logo}
            alt={`${p.name} logo`}
            className="h-20 w-auto select-none object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]"
            draggable={false}
            decoding="async"
            loading="lazy"
          />
        ) : (
          <span />
        )}
        <StatusBadge status={p.status} />
      </div>
      <h3
        className={cn('mt-5 text-2xl font-bold tracking-[-0.02em] text-slate-50', p.highlight && 'bg-clip-text text-transparent')}
        style={p.highlight ? { backgroundImage: `linear-gradient(100deg, ${p.highlight.title[0]}, ${p.highlight.title[1]})` } : undefined}
      >
        {p.name}
      </h3>
      <p className="mt-2 min-h-[3.25em] text-sm leading-relaxed" style={{ color: p.highlight?.tagline }}>
        {p.tagline}
      </p>
      <p className="mt-6 text-2xl font-bold tracking-[-0.02em] text-slate-50">Pricing at launch</p>
      <p className="mt-1 text-xs text-slate-500">Not available to buy yet</p>
      <div className="mt-auto pt-6">
        {notifyMail && (
          <Button href={notifyMail} variant="secondary" size="sm" className="w-full">
            <Bell className="h-4 w-4" aria-hidden="true" /> Tell me at launch
          </Button>
        )}
      </div>
    </PixelTile>
  )
}

export function Pricing() {
  useDocumentMeta({
    title: 'Pricing',
    description:
      'TriOpSecurity pricing: starting prices for web application VAPT, API security testing, network assessment, enterprise programs, red team and consulting. Priced on scope.',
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
          description="Starting prices for each engagement, before GST. Pick the closest fit, then ask for a quote on your scope."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 0.05} className="h-full">
              <ServiceCard plan={plan} index={i} />
            </Reveal>
          ))}
        </div>

        <p className="mt-12 max-w-[72ch] text-sm leading-relaxed text-slate-500">
          Prices are in Indian rupees and exclude GST. "From" prices are starting points: the
          final quote depends on scope and is confirmed in writing before any work starts.
          No payment, subscription or billing goes through this website.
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
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.06} className="h-full">
                <ProductPriceCard product={p} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
